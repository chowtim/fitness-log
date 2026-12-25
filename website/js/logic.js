export const LB_PER_KG = 2.2046226218487757;

export const DEFAULT_SETTINGS = {
  id: "settings",
  weightUnit: "kg",
  defaultRestSeconds: 90,
};

export function kgToDisplay(kg, unit) {
  const value = Number(kg) || 0;
  return unit === "lb" ? value * LB_PER_KG : value;
}

export function displayToKg(value, unit) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return unit === "lb" ? number / LB_PER_KG : number;
}

export function round1(value) {
  return Math.round((Number(value) || 0) * 10) / 10;
}

export function formatNumber(value) {
  const rounded = round1(value);
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export function unitLabel(unit) {
  return unit === "lb" ? "lb" : "kg";
}

export function formatWeight(kg, unit) {
  return `${formatNumber(kgToDisplay(kg, unit))} ${unitLabel(unit)}`;
}

export function inputWeight(kg, unit) {
  if (kg == null || kg === "") return "";
  return formatNumber(kgToDisplay(kg, unit));
}

export function todayISO(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseISO(iso) {
  const [year, month, day] = String(iso).split("-").map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

export function addDays(iso, amount) {
  const date = parseISO(iso);
  date.setDate(date.getDate() + amount);
  return todayISO(date);
}

export function weekdayLabel(iso) {
  return ["日", "一", "二", "三", "四", "五", "六"][parseISO(iso).getDay()];
}

export function formatDateLong(iso) {
  const date = parseISO(iso);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日（${weekdayLabel(iso)}）`;
}

export function weekDates(iso) {
  const date = parseISO(iso);
  const start = addDays(iso, -date.getDay());
  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}

export function rangeStart(range, endISO) {
  const date = parseISO(endISO);
  if (range === "1w") date.setDate(date.getDate() - 6);
  else if (range === "1m") date.setDate(date.getDate() - 29);
  else if (range === "6m") date.setMonth(date.getMonth() - 6);
  else date.setFullYear(date.getFullYear() - 1);
  return todayISO(date);
}

export function inRange(iso, start, end) {
  return iso >= start && iso <= end;
}

export function setVolumeKg(set) {
  if (!set || !set.done) return 0;
  return (Number(set.weightKg) || 0) * (Number(set.reps) || 0);
}

export function workoutVolumeKg(workout) {
  return (workout?.exercises || []).reduce((total, exercise) => {
    return total + (exercise.sets || []).reduce((sum, set) => sum + setVolumeKg(set), 0);
  }, 0);
}

export function workoutSetCount(workout) {
  return (workout?.exercises || []).reduce((total, exercise) => {
    return total + (exercise.sets || []).filter((set) => set.done).length;
  }, 0);
}

export function epley1RM(weightKg, reps) {
  const weight = Number(weightKg) || 0;
  const count = Number(reps) || 0;
  if (weight <= 0 || count <= 0) return 0;
  if (count === 1) return weight;
  return weight * (1 + count / 30);
}

export function formatDuration(totalSeconds) {
  const seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  }
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export function formatClock(totalSeconds) {
  const seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export function uid() {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function hasId(value) {
  return isPlainObject(value) && typeof value.id === "string" && value.id.length > 0;
}

export function isBackupPayload(payload) {
  if (!isPlainObject(payload)) return false;
  if (payload.app !== "健身紀錄" || payload.version !== 1) return false;
  if (!isPlainObject(payload.settings)) return false;
  if (payload.settings.weightUnit !== "kg" && payload.settings.weightUnit !== "lb") return false;
  if (!Number.isFinite(Number(payload.settings.defaultRestSeconds))) return false;
  if (!Array.isArray(payload.workouts) || !payload.workouts.every((item) => (
    hasId(item) && typeof item.date === "string" && Array.isArray(item.exercises)
  ))) return false;
  if (!Array.isArray(payload.bodyEntries) || !payload.bodyEntries.every((item) => (
    hasId(item) && typeof item.date === "string" && Number.isFinite(Number(item.weightKg))
  ))) return false;
  if (!Array.isArray(payload.plans) || !payload.plans.every((item) => (
    hasId(item) && typeof item.name === "string" && Array.isArray(item.days)
  ))) return false;
  if (!Array.isArray(payload.customExercises) || !payload.customExercises.every((item) => (
    hasId(item) && typeof item.name === "string"
  ))) return false;
  return true;
}

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}
