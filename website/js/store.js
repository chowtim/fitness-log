import { isBackupPayload } from "./logic.js";

const DB_NAME = "jianshen";
const DB_VERSION = 1;
const STORES = ["settings", "workouts", "bodyEntries", "plans", "customExercises", "session"];

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const name of STORES) {
        if (!db.objectStoreNames.contains(name)) db.createObjectStore(name, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function withStore(storeName, mode, run) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    Promise.resolve(run(store)).then(resolve, reject);
    tx.onerror = () => reject(tx.error);
  });
}

export async function getAll(storeName) {
  return withStore(storeName, "readonly", (store) => requestToPromise(store.getAll()));
}

export async function getOne(storeName, id) {
  return withStore(storeName, "readonly", (store) => requestToPromise(store.get(id)));
}

export async function put(storeName, value) {
  return withStore(storeName, "readwrite", (store) => requestToPromise(store.put(value)));
}

export async function remove(storeName, id) {
  return withStore(storeName, "readwrite", (store) => requestToPromise(store.delete(id)));
}

export async function replaceAll(payload) {
  if (!isBackupPayload(payload)) throw new Error("備份格式不正確");
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORES, "readwrite");
    for (const name of STORES) tx.objectStore(name).clear();
    const settings = payload.settings || { id: "settings", weightUnit: "kg", defaultRestSeconds: 90 };
    tx.objectStore("settings").put({ ...settings, id: "settings" });
    for (const workout of payload.workouts || []) tx.objectStore("workouts").put(workout);
    for (const entry of payload.bodyEntries || []) tx.objectStore("bodyEntries").put(entry);
    for (const plan of payload.plans || []) tx.objectStore("plans").put(plan);
    for (const exercise of payload.customExercises || []) tx.objectStore("customExercises").put(exercise);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
