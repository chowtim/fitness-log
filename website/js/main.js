import { EXERCISES, FILTERS, MUSCLES, PRESETS, SET_TARGETS, canonicalExerciseId, exerciseCategories, exerciseEquipment, exerciseMuscles, findExercise } from "./catalog.js";
import {
  DEFAULT_SETTINGS,
  addDays,
  displayToKg,
  epley1RM,
  escapeHtml,
  formatChartDate,
  formatClock,
  formatDateLong,
  formatDuration,
  formatDurationShort,
  formatMonthDay,
  formatNumber,
  formatPeriodLabel,
  formatWeight,
  inRange,
  inputWeight,
  isBackupPayload,
  kgToDisplay,
  periodWindow,
  recoveryColor,
  recoveryPercent,
  todayISO,
  uid,
  unitLabel,
  weekdayLabel,
  weekDates,
  workoutSetCount,
  workoutVolumeKg,
} from "./logic.js";
import { getAll, getOne, put, remove, replaceAll } from "./store.js";

const screen = document.querySelector("#screen");
const tabs = document.querySelector("#tabs");
const restBox = document.querySelector("#rest");
let renderedNav = "";
let pickerComposing = false;

const state = {
  tab: "workout",
  screen: "home",
  selectedDate: todayISO(),
  range: "1w",
  analysisOffset: 0,
  settings: { ...DEFAULT_SETTINGS },
  workouts: [],
  bodyEntries: [],
  plans: [],
  customExercises: [],
  session: null,
  editingId: null,
  rest: null,
  picker: { muscle: "胸部", musclePicked: false, filter: "", query: "", mode: "workout", dayIndex: 0 },
  planDraft: null,
  planId: null,
  notice: "",
  bodySeries: "weight",
  recoverySide: "front",
};

function unit() {
  return state.settings.weightUnit === "lb" ? "lb" : "kg";
}

function exercise(id) {
  return findExercise(id, state.customExercises);
}

function allExercises() {
  return [...EXERCISES, ...state.customExercises];
}

function sortedWorkouts() {
  return [...state.workouts].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}

function workoutsOn(date) {
  return state.workouts
    .filter((item) => item.date === date)
    .sort((a, b) => b.id.localeCompare(a.id));
}

function latestBody() {
  return [...state.bodyEntries].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))[0] || null;
}

function elapsedSeconds(session) {
  if (!session?.timer) return 0;
  const extra = session.timer.paused ? 0 : Date.now() - session.timer.runningSince;
  return Math.max(0, Math.floor((session.timer.accumulatedMs + extra) / 1000));
}

function lastSetFor(exerciseId) {
  const key = canonicalExerciseId(exerciseId);
  for (const workout of sortedWorkouts()) {
    for (const item of workout.exercises || []) {
      if (canonicalExerciseId(item.exerciseId) !== key) continue;
      const done = [...(item.sets || [])].reverse().find((set) => set.done) || item.sets?.[item.sets.length - 1];
      if (done) return done;
    }
  }
  return null;
}

async function refresh() {
  state.settings = (await getOne("settings", "settings")) || { ...DEFAULT_SETTINGS };
  state.workouts = await getAll("workouts");
  state.bodyEntries = await getAll("bodyEntries");
  state.plans = await getAll("plans");
  state.customExercises = await getAll("customExercises");
}

async function saveSettings() {
  await put("settings", { ...state.settings, id: "settings" });
}

async function persistSession() {
  if (!state.session) {
    await remove("session", "active");
    return;
  }
  await put("session", { id: "active", session: state.session, editingId: state.editingId });
}

function startRest() {
  const seconds = Math.max(10, Number(state.settings.defaultRestSeconds) || 90);
  state.rest = {
    remaining: seconds,
    running: true,
    endsAt: Date.now() + seconds * 1000,
  };
  renderRest();
}

function restRemaining() {
  if (!state.rest) return 0;
  if (!state.rest.running) return state.rest.remaining;
  return Math.max(0, Math.ceil((state.rest.endsAt - Date.now()) / 1000));
}

function newSession(name, exercises = []) {
  return {
    id: uid(),
    date: state.selectedDate,
    name,
    exercises,
    timer: {
      accumulatedMs: 0,
      runningSince: Date.now(),
      paused: false,
    },
  };
}

function setsFromPlan(item) {
  const previous = lastSetFor(item.exerciseId);
  return Array.from({ length: Math.max(1, Number(item.sets) || 1) }, () => ({
    weightKg: previous ? Number(previous.weightKg) || 0 : 0,
    reps: Number(item.reps) || 0,
    done: false,
  }));
}

function tabIcon(id) {
  if (id === "workout") {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9v6M17 9v6M4 10.5v3M20 10.5v3M7 12h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  }
  if (id === "analysis") {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18V11M12 18V7M18 18V13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  }
  if (id === "plans") {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="6" height="6" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="13" y="5" width="6" height="6" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="5" y="13" width="6" height="6" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="13" y="13" width="6" height="6" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6.5 18.5c.8-3 2.8-4.5 5.5-4.5s4.7 1.5 5.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}

function renderTabs() {
  const items = [
    ["workout", "運動"],
    ["analysis", "分析"],
    ["plans", "課表"],
    ["profile", "個人檔案"],
  ];
  tabs.innerHTML = items.map(([id, label]) => `
    <button class="tab ${state.tab === id ? "active" : ""}" data-action="tab" data-tab="${id}" data-testid="tab-${id}">
      <span class="mark">${tabIcon(id)}</span>
      <span>${label}</span>
    </button>
  `).join("");
}

function muscleList(item) {
  return exerciseMuscles(item);
}

function lastTrainedByMuscle() {
  const map = {};
  for (const workout of state.workouts) {
    for (const item of workout.exercises || []) {
      if (!(item.sets || []).some((set) => set.done)) continue;
      for (const muscle of muscleList(exercise(item.exerciseId))) {
        if (!map[muscle] || workout.date > map[muscle]) map[muscle] = workout.date;
      }
    }
  }
  return map;
}

function recoveryMap(today = todayISO()) {
  const last = lastTrainedByMuscle();
  const map = {};
  for (const muscle of MUSCLES) {
    if (muscle === "其他") continue;
    map[muscle] = recoveryPercent(last[muscle], today);
  }
  return map;
}

function weekVolumeDays(anchor = todayISO()) {
  const days = weekDates(anchor);
  return days.map((iso) => ({
    iso,
    label: weekdayLabel(iso),
    volume: state.workouts.filter((item) => item.date === iso).reduce((sum, item) => sum + workoutVolumeKg(item), 0),
  }));
}

function silhouette(muscle) {
  return `<svg class="silhouette" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="8" r="4" fill="currentColor" opacity=".85"/><path d="M12 15h12l2 14H10z" fill="currentColor" opacity=".35"/><text x="18" y="33" text-anchor="middle" font-size="7" fill="currentColor">${escapeHtml((muscle || "動").slice(0, 1))}</text></svg>`;
}

function renderRest() {
  if (!state.rest || state.screen !== "session") {
    restBox.hidden = true;
    restBox.innerHTML = "";
    return;
  }
  const remaining = restRemaining();
  restBox.hidden = false;
  restBox.innerHTML = `
    <div class="row">
      <div>
        <div class="small muted">休息</div>
        <div class="rest-time" data-testid="rest-time">${formatClock(remaining)}</div>
      </div>
      <div class="small muted">預設 ${formatClock(state.settings.defaultRestSeconds)}</div>
    </div>
    <div class="rest-actions">
      <button class="btn" data-action="rest-minus">−10 秒</button>
      <button class="btn" data-action="rest-pause" data-testid="rest-pause">${state.rest.running ? "暫停" : "繼續"}</button>
      <button class="btn" data-action="rest-plus">+10 秒</button>
      <button class="btn" data-action="rest-close">關閉</button>
    </div>
  `;
}

function dateStrip() {
  const days = weekDates(state.selectedDate);
  return `
    <div class="row">
      <button class="btn smallbtn" data-action="week" data-dir="-7">上一週</button>
      <div class="small muted">${formatDateLong(state.selectedDate)}</div>
      <button class="btn smallbtn" data-action="week" data-dir="7">下一週</button>
    </div>
    <div class="date-strip" data-testid="date-strip">
      ${days.map((iso) => `
        <button class="day ${iso === state.selectedDate ? "active" : ""}" data-action="pick-date" data-date="${iso}">
          <span>${weekdayLabel(iso)}</span>
          <strong>${Number(iso.slice(8))}</strong>
        </button>
      `).join("")}
    </div>
    <div class="field">
      <label for="workout-date">訓練日期</label>
      <input id="workout-date" data-testid="workout-date" type="date" value="${state.selectedDate}">
    </div>
  `;
}

function workoutCard(workout) {
  const unitText = unitLabel(unit());
  const lines = (workout.exercises || []).map((item) => {
    const info = exercise(item.exerciseId);
    const sets = (item.sets || []).map((set, index) => {
      const mark = index === 0 ? `data-testid="saved-set-weight"` : "";
      return `<span ${mark}>${formatWeight(set.weightKg, unit())}</span> × ${Number(set.reps) || 0}`;
    }).join("、");
    return `<div class="small">${escapeHtml(info.name)}：${sets}</div>`;
  }).join("");
  return `
    <article class="card workout-card" data-testid="workout-card" data-date="${escapeHtml(workout.date)}">
      <div class="row">
        <div>
          <h3>${escapeHtml(workout.name)}</h3>
          <div class="small muted">${escapeHtml(workout.date)} · ${formatDuration(workout.durationSeconds)} · ${formatNumber(kgToDisplay(workoutVolumeKg(workout), unit()))} ${unitText} · ${workoutSetCount(workout)} 組</div>
        </div>
      </div>
      ${lines}
      <div class="plan-actions">
        <button class="btn smallbtn" data-action="edit-workout" data-id="${workout.id}">編輯</button>
        <button class="btn smallbtn danger" data-action="delete-workout" data-id="${workout.id}">刪除</button>
      </div>
    </article>
  `;
}

function homeSummaryCards() {
  const days = weekVolumeDays(state.selectedDate);
  const max = Math.max(1, ...days.map((item) => item.volume));
  const recovery = recoveryMap(state.selectedDate);
  const ranked = Object.entries(recovery).sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0], "zh-Hant"));
  const trained = ranked.filter(([, percent]) => percent < 100);
  const shown = (trained.length ? trained : [["肩部", recovery["肩部"]], ["胸部", recovery["胸部"]], ["背部", recovery["背部"]]]).slice(0, 3);
  return `
    <div class="home-cards" data-testid="home-cards">
      <section class="card home-card" data-testid="week-volume-card">
        <div class="small muted">本週訓練量</div>
        <div class="mini-bars">
          ${days.map((item) => `
            <div class="mini-bar-col">
              <div class="mini-bar" style="height:${Math.max(3, Math.round((item.volume / max) * 42))}px"></div>
              <span>${item.label}</span>
            </div>
          `).join("")}
        </div>
      </section>
      <section class="card home-card" data-testid="muscle-recovery-card">
        <div class="small muted">肌肉恢復</div>
        <div class="recovery-mini">
          ${shown.map(([muscle, percent]) => `
            <div>
              <div class="small">${escapeHtml(muscle)}</div>
              <strong style="color:${recoveryColor(percent)}">${percent}%</strong>
            </div>
          `).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderWorkoutHome() {
  const list = workoutsOn(state.selectedDate);
  const resume = state.session ? `
    <button class="btn primary block" data-action="resume-session">繼續未完成的訓練</button>
  ` : "";
  return `
    <div class="top"><h1>運動</h1><span class="small muted">健身紀錄</span></div>
    ${state.notice ? `<div class="notice">${escapeHtml(state.notice)}</div>` : ""}
    ${dateStrip()}
    ${homeSummaryCards()}
    <div class="actions">
      <button class="btn primary" data-action="start-free" data-testid="start-free">自由訓練</button>
      <button class="btn" data-action="open-previous" data-testid="open-previous">載入上次紀錄</button>
    </div>
    ${resume}
    <h2 style="margin:16px 0 10px;font-size:18px;">已完成的運動</h2>
    <div data-testid="workout-list">
      ${list.length ? list.map(workoutCard).join("") : `<div class="empty">這一天還沒有訓練紀錄。</div>`}
    </div>
  `;
}

function renderSession() {
  const session = state.session;
  const volume = workoutVolumeKg(session);
  const exercises = (session.exercises || []).map((item, exIndex) => {
    const info = exercise(item.exerciseId);
    const rows = (item.sets || []).map((set, setIndex) => `
      <div class="set-row">
        <div>${setIndex + 1}</div>
        <input class="set-weight" data-ex="${exIndex}" data-set="${setIndex}" data-testid="set-weight-${exIndex}-${setIndex}" inputmode="decimal" value="${escapeHtml(inputWeight(set.weightKg, unit()))}" aria-label="重量 ${unitLabel(unit())}">
        <input class="set-reps" data-ex="${exIndex}" data-set="${setIndex}" inputmode="numeric" value="${Number(set.reps) || 0}" aria-label="次數">
        <button class="check ${set.done ? "on" : ""}" data-action="toggle-set" data-ex="${exIndex}" data-set="${setIndex}" data-testid="toggle-set-${exIndex}-${setIndex}" aria-label="完成這一組">${set.done ? "✓" : ""}</button>
      </div>
    `).join("");
    return `
      <section class="card">
        <div class="row">
          <div>
            <h3>${escapeHtml(info.name)}</h3>
            <div class="small muted">${escapeHtml(muscleList(info).join("、"))}</div>
          </div>
          <button class="btn smallbtn danger" data-action="remove-exercise" data-ex="${exIndex}">移除</button>
        </div>
        <div class="set-head"><span>組</span><span>重量 (${unitLabel(unit())})</span><span>次數</span><span>完成</span></div>
        ${rows}
        <div class="plan-actions">
          <button class="btn smallbtn" data-action="add-set" data-ex="${exIndex}">加一組</button>
          <button class="btn smallbtn" data-action="remove-set" data-ex="${exIndex}">減一組</button>
        </div>
      </section>
    `;
  }).join("");

  return `
    <div class="top">
      <button class="back" data-action="leave-session">返回</button>
      <button class="btn primary" data-action="finish-workout" data-testid="finish-workout">完成</button>
    </div>
    <div class="field">
      <label for="session-name">訓練名稱</label>
      <input id="session-name" value="${escapeHtml(session.name)}">
    </div>
    <div class="field" style="margin-top:10px;">
      <label for="session-date">訓練日期</label>
      <input id="session-date" data-testid="session-date" type="date" value="${session.date}">
    </div>
    <div class="stats" style="margin-top:12px;">
      <div class="stat"><b id="elapsed">${formatDuration(elapsedSeconds(session))}</b><span>時間</span></div>
      <div class="stat"><b id="session-volume">${formatNumber(kgToDisplay(volume, unit()))} ${unitLabel(unit())}</b><span>訓練量</span></div>
      <div class="stat"><b id="session-sets">${workoutSetCount(session)}</b><span>完成組數</span></div>
    </div>
    <button class="btn block" data-action="toggle-pause">${session.timer?.paused ? "繼續計時" : "暫停計時"}</button>
    ${exercises || `<div class="empty">先新增動作，再記錄組數。</div>`}
    <button class="btn primary block" data-action="open-picker" data-mode="workout" data-testid="add-exercise">新增動作</button>
  `;
}

function matchesFilter(item, filter) {
  if (!filter) return true;
  const tags = exerciseEquipment(item);
  if (filter === "運動器材") return tags.length > 0;
  if (filter === "運動地點") return tags.length === 0;
  if (tags.includes(filter)) return true;
  return exerciseCategories(item).includes(filter);
}

const TRAINING_FILTERS = new Set(["爆發力", "核心", "伸展", "有氧"]);

function pickerQuery() {
  return state.picker.query.trim();
}

function pickerMuscleApplies() {
  if (pickerQuery()) return false;
  if (TRAINING_FILTERS.has(state.picker.filter) && !state.picker.musclePicked) return false;
  return true;
}

function filteredPickerExercises() {
  const query = pickerQuery();
  const muscleApplies = pickerMuscleApplies();
  return allExercises().filter((item) => {
    const muscles = muscleList(item);
    const muscleOk = !muscleApplies || muscles.includes(state.picker.muscle) || item.muscle === state.picker.muscle;
    const queryOk = !query || item.name.includes(query);
    const filterOk = query ? true : matchesFilter(item, state.picker.filter);
    return muscleOk && queryOk && filterOk;
  });
}

function pickerListHtml(list) {
  return list.length ? list.map((item) => `
        <button class="list-btn" data-action="pick-exercise" data-id="${item.id}" data-testid="exercise-${item.id}">
          <span class="row" style="justify-content:flex-start;">
            <span class="badge">${silhouette(muscleList(item)[0] || item.muscle)}</span>
            <span>
              <strong>${escapeHtml(item.name)}</strong>
              <div class="small muted">${escapeHtml(muscleList(item).join("、") || item.muscle || "")}</div>
            </span>
          </span>
        </button>
      `).join("") : `<div class="empty">找不到這個動作。</div>`;
}

function refreshPickerResults() {
  if (state.screen !== "picker") return;
  const query = pickerQuery();
  const label = document.querySelector(".chip-label");
  if (label) label.textContent = query ? "肌肉部位" : "肌肉部位 1";
  for (const button of document.querySelectorAll("[data-testid=muscle-chips] .chip")) {
    button.classList.toggle("active", pickerMuscleApplies() && state.picker.muscle === button.dataset.muscle);
  }
  for (const button of document.querySelectorAll("[data-testid=filter-chips] .chip")) {
    button.classList.toggle("active", !query && state.picker.filter === button.dataset.filter);
  }
  const listNode = document.querySelector("[data-testid=exercise-list]");
  if (listNode) listNode.innerHTML = pickerListHtml(filteredPickerExercises());
}

function applyPickerSearch(value) {
  state.picker.query = value;
  refreshPickerResults();
}

function confirmReplaceActiveSession() {
  if (!state.session) return true;
  return confirm("目前有未完成的訓練。要放棄它再繼續嗎？");
}

function renderPicker() {
  const query = pickerQuery();
  const list = filteredPickerExercises();
  return `
    <div class="top">
      <button class="back" data-action="close-picker">返回</button>
      <h1>新增動作</h1>
      <span></span>
    </div>
    <div class="field">
      <label for="exercise-search">搜尋動作名稱</label>
      <input id="exercise-search" data-testid="exercise-search" value="${escapeHtml(state.picker.query)}" placeholder="例如：深蹲" autocomplete="off" autocapitalize="off" spellcheck="false">
    </div>
    <div class="chip-label">肌肉部位 ${query ? "" : "1"}</div>
    <div class="chips" data-testid="muscle-chips" style="margin-top:6px;">
      ${MUSCLES.map((muscle) => `
        <button class="chip ${pickerMuscleApplies() && state.picker.muscle === muscle ? "active" : ""}" data-action="pick-muscle" data-muscle="${muscle}">${muscle}</button>
      `).join("")}
    </div>
    <div class="chips" data-testid="filter-chips">
      ${FILTERS.map((filter) => `
        <button class="chip ${!query && state.picker.filter === filter ? "active" : ""}" data-action="pick-filter" data-filter="${filter}">${filter}</button>
      `).join("")}
    </div>
    <div class="card" data-testid="exercise-list">
      ${pickerListHtml(list)}
    </div>
    <div class="card stack">
      <h3>自訂動作</h3>
      <input id="custom-name" placeholder="動作名稱">
      <select id="custom-muscle">
        ${MUSCLES.map((muscle) => `<option value="${muscle}">${muscle}</option>`).join("")}
      </select>
      <button class="btn" data-action="add-custom">加入並選用</button>
    </div>
  `;
}

function renderPrevious() {
  const list = sortedWorkouts().slice(0, 20);
  return `
    <div class="top">
      <button class="back" data-action="go-home">返回</button>
      <h1>載入上次紀錄</h1>
      <span></span>
    </div>
    <p class="small muted" style="margin-bottom:12px;">會把上次的動作、重量和次數帶入新的訓練，日期用目前選擇的 ${escapeHtml(state.selectedDate)}。</p>
    ${list.length ? list.map((workout) => `
      <button class="card" style="width:100%;text-align:left;" data-action="load-previous" data-id="${workout.id}">
        <strong>${escapeHtml(workout.name)}</strong>
        <div class="small muted">${escapeHtml(workout.date)} · ${formatWeight(workoutVolumeKg(workout), unit())} · ${workoutSetCount(workout)} 組</div>
      </button>
    `).join("") : `<div class="empty">還沒有可以載入的紀錄。</div>`}
  `;
}

function rangeLabel(range) {
  return { "1w": "1週", "1m": "1個月", "6m": "6個月", "1y": "1年" }[range];
}

function workoutsIn(start, end) {
  return state.workouts.filter((item) => inRange(item.date, start, end));
}

function volumeOn(date, workouts) {
  return workouts.filter((item) => item.date === date).reduce((sum, item) => sum + workoutVolumeKg(item), 0);
}

function weekBuckets(start, end, workouts) {
  const buckets = [];
  let cursor = weekDates(start)[0];
  while (cursor <= end) {
    const days = weekDates(cursor);
    const volume = days.reduce((sum, iso) => sum + (inRange(iso, start, end) ? volumeOn(iso, workouts) : 0), 0);
    buckets.push({ start: days[0], label: formatMonthDay(days[0]), month: Number(days[0].slice(5, 7)), volume });
    cursor = addDays(days[0], 7);
  }
  return buckets;
}

function analysisBuckets(range, start, end, workouts) {
  if (range === "1w") {
    return weekDates(start).map((iso) => ({
      label: weekdayLabel(iso),
      volume: volumeOn(iso, workouts),
      show: true,
    }));
  }
  const weeks = weekBuckets(start, end, workouts);
  if (range === "1m") {
    return weeks.map((item) => ({ ...item, show: true }));
  }
  if (range === "6m") {
    let lastMonth = 0;
    return weeks.map((item) => {
      const show = item.month !== lastMonth;
      lastMonth = item.month;
      return { ...item, label: `${item.month}月`, show };
    });
  }
  return weeks.map((item, index) => {
    const month = item.month;
    const show = month !== weeks[index - 1]?.month && [1, 4, 7, 10].includes(month);
    return { ...item, label: `${month}月`, show };
  });
}

function trainedWeekCount(workouts) {
  return new Set(workouts.map((item) => weekDates(item.date)[0])).size;
}

function muscleVolumeMap(workouts) {
  const muscles = {};
  for (const workout of workouts) {
    for (const item of workout.exercises || []) {
      const volume = (item.sets || []).reduce((sum, set) => sum + (set.done ? (Number(set.weightKg) || 0) * (Number(set.reps) || 0) : 0), 0);
      for (const muscle of muscleList(exercise(item.exerciseId))) {
        muscles[muscle] = (muscles[muscle] || 0) + volume;
      }
    }
  }
  return muscles;
}

function muscleSetMap(workouts) {
  const counts = {};
  for (const workout of workouts) {
    for (const item of workout.exercises || []) {
      const done = (item.sets || []).filter((set) => set.done).length;
      for (const muscle of muscleList(exercise(item.exerciseId))) {
        counts[muscle] = (counts[muscle] || 0) + done;
      }
    }
  }
  return counts;
}

function bestOneRm(workouts) {
  const best = new Map();
  for (const workout of workouts) {
    for (const item of workout.exercises || []) {
      for (const set of item.sets || []) {
        if (!set.done) continue;
        const estimate = epley1RM(set.weightKg, set.reps);
        const key = canonicalExerciseId(item.exerciseId);
        if (estimate > (best.get(key) || 0)) best.set(key, estimate);
      }
    }
  }
  return best;
}

function improvedStrength(currentWorkouts, previousWorkouts) {
  const current = bestOneRm(currentWorkouts);
  const previous = bestOneRm(previousWorkouts);
  const lifts = [];
  const muscles = new Set();
  for (const [id, value] of current.entries()) {
    const before = previous.get(id) || 0;
    if (before > 0 && value > before + 0.05) {
      lifts.push({ id, value, delta: value - before, sets: currentWorkouts.reduce((sum, workout) => {
        return sum + (workout.exercises || [])
          .filter((entry) => canonicalExerciseId(entry.exerciseId) === id)
          .reduce((inner, entry) => inner + (entry.sets || []).filter((set) => set.done).length, 0);
      }, 0) });
      for (const muscle of muscleList(exercise(id))) muscles.add(muscle);
    }
  }
  lifts.sort((a, b) => b.delta - a.delta);
  return { muscles: [...muscles], lifts };
}

function durationIn(start, end) {
  return workoutsIn(start, end).reduce((sum, item) => sum + (Number(item.durationSeconds) || 0), 0);
}

function bodyFigure(side, recovery) {
  const fill = (muscle) => recoveryColor(recovery[muscle] ?? 100);
  if (side === "back") {
    return `
      <svg class="body-figure" viewBox="0 0 160 260" role="img" aria-label="背面恢復圖">
        <circle cx="80" cy="26" r="14" fill="#4b5568"/>
        <rect x="73" y="40" width="14" height="12" rx="4" fill="#4b5568"/>
        <path d="M52 56c8-8 48-8 56 0l8 22-16 8H60L44 78z" fill="${fill("上斜方肌")}"/>
        <path d="M58 86h44v46H58z" fill="${fill("背部")}"/>
        <path d="M36 70c-8 8-10 28-8 52h14c0-22 2-38 8-48z" fill="${fill("三頭肌")}"/>
        <path d="M124 70c8 8 10 28 8 52h-14c0-22-2-38-8-48z" fill="${fill("三頭肌")}"/>
        <path d="M62 132h36v18H62z" fill="${fill("下背")}"/>
        <path d="M54 150h52v26H54z" fill="${fill("臀部")}"/>
        <path d="M42 154h14v22H42z" fill="${fill("臀部外側")}"/>
        <path d="M104 154h14v22h-14z" fill="${fill("臀部外側")}"/>
        <path d="M56 176h22v42H56z" fill="${fill("腿後肌群")}"/>
        <path d="M82 176h22v42H82z" fill="${fill("腿後肌群")}"/>
        <path d="M58 218h18v28H58z" fill="${fill("小腿")}"/>
        <path d="M84 218h18v28H84z" fill="${fill("小腿")}"/>
      </svg>`;
  }
  return `
    <svg class="body-figure" viewBox="0 0 160 260" role="img" aria-label="正面恢復圖">
      <circle cx="80" cy="26" r="14" fill="#4b5568"/>
      <rect x="73" y="40" width="14" height="12" rx="4" fill="#4b5568"/>
      <path d="M48 56h22v16H48z" fill="${fill("肩部")}"/>
      <path d="M90 56h22v16H90z" fill="${fill("肩部")}"/>
      <path d="M56 72h48v32H56z" fill="${fill("胸部")}"/>
      <path d="M36 70c-8 8-10 26-8 48h14c0-20 2-34 8-44z" fill="${fill("二頭肌")}"/>
      <path d="M124 70c8 8 10 26 8 48h-14c0-20-2-34-8-44z" fill="${fill("二頭肌")}"/>
      <path d="M30 118h14v30H30z" fill="${fill("前臂")}"/>
      <path d="M116 118h14v30h-14z" fill="${fill("前臂")}"/>
      <path d="M62 104h36v42H62z" fill="${fill("腹肌")}"/>
      <path d="M56 148h22v48H56z" fill="${fill("股四頭肌")}"/>
      <path d="M82 148h22v48H82z" fill="${fill("股四頭肌")}"/>
      <path d="M72 156h16v36H72z" fill="${fill("大腿內側")}"/>
      <path d="M58 196h18v30H58z" fill="${fill("小腿")}"/>
      <path d="M84 196h18v30H84z" fill="${fill("小腿")}"/>
    </svg>`;
}

function renderAnalysis() {
  const window = periodWindow(state.range, state.analysisOffset);
  const { start, end } = window;
  const previous = periodWindow(state.range, state.analysisOffset - 1);
  const workouts = workoutsIn(start, end);
  const previousWorkouts = workoutsIn(previous.start, previous.end);
  const total = workouts.reduce((sum, item) => sum + workoutVolumeKg(item), 0);
  const trainedDays = new Set(workouts.map((item) => item.date)).size;
  const trainedWeeks = trainedWeekCount(workouts);
  const average = state.range === "1w"
    ? (trainedDays ? total / trainedDays : 0)
    : (trainedWeeks ? total / trainedWeeks : 0);
  const title = state.range === "1w" ? "每日平均訓練量" : "每週平均訓練量";
  const buckets = analysisBuckets(state.range, start, end, workouts);
  const max = Math.max(1, ...buckets.map((item) => item.volume));
  const muscles = muscleVolumeMap(workouts);
  const muscleMax = Math.max(1, ...Object.values(muscles), 1);
  const recovery = recoveryMap(todayISO());
  const setCounts = muscleSetMap(workouts);
  const strength = improvedStrength(workouts, previousWorkouts);
  const thisWeek = weekDates(todayISO());
  const lastWeek = weekDates(addDays(thisWeek[0], -1));
  const thisDuration = durationIn(thisWeek[0], thisWeek[6]);
  const lastDuration = durationIn(lastWeek[0], lastWeek[6]);
  const durationChange = lastDuration ? Math.round(((thisDuration - lastDuration) / lastDuration) * 100) : null;
  const durationMax = Math.max(1, thisDuration, lastDuration);
  const frontMuscles = ["肩部", "胸部", "二頭肌"];
  const backMuscles = ["上斜方肌", "背部", "三頭肌"];
  const sideMuscles = state.recoverySide === "back" ? backMuscles : frontMuscles;

  return `
    <div class="top"><h1>分析</h1></div>
    <div class="chips">
      ${["1w", "1m", "6m", "1y"].map((range) => `
        <button class="chip ${state.range === range ? "active" : ""}" data-action="range" data-range="${range}">${rangeLabel(range)}</button>
      `).join("")}
    </div>
    <div class="card analysis-swipe" data-swipe-analysis data-testid="analysis-period">
      <div class="row">
        <button class="btn smallbtn" data-action="analysis-shift" data-dir="-1">上一期</button>
        <button class="btn smallbtn" data-action="analysis-shift" data-dir="1" ${state.analysisOffset >= 0 ? "disabled" : ""}>下一期</button>
      </div>
      <div class="small muted" style="margin-top:10px;" data-testid="analysis-title">${title}</div>
      <div style="font-size:32px;font-weight:700;margin:6px 0;" data-testid="analysis-average">${formatNumber(kgToDisplay(average, unit()))} ${unitLabel(unit())}</div>
      <div class="small muted" data-testid="analysis-period-label">${escapeHtml(formatPeriodLabel(state.range, start, end))}</div>
      <div class="bars" data-testid="analysis-chart">
        ${buckets.map((item) => `
          <div class="bar-col">
            <div class="bar" style="height:${Math.max(2, Math.round((item.volume / max) * 110))}px"></div>
            <span>${item.show ? escapeHtml(item.label) : ""}</span>
          </div>
        `).join("")}
      </div>
    </div>
    <div class="card">
      <div class="row"><strong>肌肉訓練量</strong><span class="small muted">${unitLabel(unit())}</span></div>
      ${MUSCLES.filter((muscle) => muscle !== "其他").map((muscle) => {
        const volume = muscles[muscle] || 0;
        return `
          <div class="muscle-row">
            <span>${muscle}</span>
            <div class="track"><i style="width:${Math.round((volume / muscleMax) * 100)}%"></i></div>
            <span class="small">${formatNumber(kgToDisplay(volume, unit()))} ${unitLabel(unit())}</span>
          </div>
        `;
      }).join("")}
      <div class="row" style="margin-top:12px;">
        <span>總訓練量</span>
        <strong data-testid="analysis-total">${formatNumber(kgToDisplay(total, unit()))} ${unitLabel(unit())}</strong>
      </div>
    </div>
    <div class="card" data-testid="recovery-block">
      <h3>從已恢復的肌群開始訓練吧！</h3>
      <p class="small muted" style="margin:8px 0;">什麼是肌肉恢復度？依距離上次訓練的日數估算，兩天後視為完全恢復。</p>
      <div class="seg" style="margin:10px 0;">
        <button class="btn ${state.recoverySide === "front" ? "active" : ""}" data-action="recovery-side" data-side="front">正面</button>
        <button class="btn ${state.recoverySide === "back" ? "active" : ""}" data-action="recovery-side" data-side="back">背面</button>
      </div>
      <div class="recovery-map">
        <div class="recovery-side">
          ${sideMuscles.map((muscle) => `
            <div>
              <div class="small">${muscle}</div>
              <strong style="color:${recoveryColor(recovery[muscle])}">${recovery[muscle]}%</strong>
            </div>
          `).join("")}
        </div>
        ${bodyFigure(state.recoverySide, recovery)}
      </div>
    </div>
    <div class="card" data-testid="set-targets">
      <h3>完成各部位的目標組數。</h3>
      <div class="target-grid">
        ${Object.entries(SET_TARGETS).map(([muscle, target]) => {
          const done = setCounts[muscle] || 0;
          const ratio = Math.min(1, done / target);
          return `
            <div class="target-item">
              <div class="ring" style="--p:${Math.round(ratio * 100)}">
                <span>${silhouette(muscle)}</span>
              </div>
              <div class="small">${muscle}</div>
              <div class="small muted">${done} / ${target} 組數</div>
            </div>`;
        }).join("")}
      </div>
    </div>
    <div class="card" data-testid="strength-card">
      ${strength.muscles.length ? `
        <h3>${escapeHtml(strength.muscles.join(", "))} 肌力變強了。</h3>
        <p class="small muted" style="margin:6px 0 8px;">查看你的 1RM 紀錄。</p>
        ${strength.lifts.slice(0, 8).map((item) => `
          <div class="row history-item">
            <span>${escapeHtml(exercise(item.id).name)}</span>
            <strong>↑${formatWeight(item.delta, unit())}</strong>
            <span class="small muted">${item.sets} 組數</span>
          </div>
        `).join("")}
      ` : `
        <h3>肌力變化</h3>
        <div class="empty">這個期間還沒有比上一期更高的 1RM 紀錄。</div>
      `}
    </div>
    <div class="card" data-testid="duration-card">
      <h3>總運動時間比上週</h3>
      <div style="font-size:22px;font-weight:700;margin:8px 0;color:${durationChange == null ? "var(--muted)" : durationChange < 0 ? "#60a5fa" : "var(--good)"}">
        ${durationChange == null ? "上週還沒有訓練時長可比較。" : `${durationChange < 0 ? "減少了" : durationChange > 0 ? "增加了" : "持平"} ${Math.abs(durationChange)}%`}
      </div>
      <div class="duration-row">
        <span>${formatDurationShort(thisDuration)}</span>
        <span class="small muted">本週</span>
      </div>
      <div class="track"><i style="width:${Math.round((thisDuration / durationMax) * 100)}%"></i></div>
      <div class="duration-row" style="margin-top:10px;">
        <span>${formatDurationShort(lastDuration)}</span>
        <span class="small muted">上週</span>
      </div>
      <div class="track"><i style="width:${Math.round((lastDuration / durationMax) * 100)}%;background:#64748b"></i></div>
    </div>
  `;
}

function renderPlans() {
  const mine = [...state.plans].sort((a, b) => a.name.localeCompare(b.name, "zh-Hant"));
  return `
    <div class="top">
      <h1>課表</h1>
      <button class="btn primary smallbtn" data-action="new-plan" data-testid="new-plan">新增課表</button>
    </div>
    ${state.notice ? `<div class="notice">${escapeHtml(state.notice)}</div>` : ""}
    <h2 style="font-size:18px;margin-bottom:10px;">我的課表</h2>
    <div data-testid="plan-list">
      ${mine.length ? mine.map((plan) => `
        <article class="card" data-testid="plan-card" data-name="${escapeHtml(plan.name)}">
          <div class="row">
            <div>
              <strong>${escapeHtml(plan.name)}</strong>
              <div class="small muted">${plan.origin === "preset" ? "預設課表" : "自訂課表"} · ${plan.days.length} 天</div>
            </div>
          </div>
          <div class="plan-actions">
            <button class="btn smallbtn" data-action="open-plan" data-id="${plan.id}">查看</button>
            <button class="btn smallbtn" data-action="edit-plan" data-id="${plan.id}">編輯</button>
            <button class="btn smallbtn" data-action="duplicate-plan" data-id="${plan.id}">複製</button>
            <button class="btn smallbtn danger" data-action="delete-plan" data-id="${plan.id}">刪除</button>
          </div>
        </article>
      `).join("") : `<div class="empty">還沒有課表。可以加入預設，或自己新增。</div>`}
    </div>
    <h2 style="font-size:18px;margin:16px 0 10px;">預設課表</h2>
    ${PRESETS.map((preset) => `
      <article class="card">
        <strong>${escapeHtml(preset.name)}</strong>
        <div class="small muted">${preset.days.map((day) => escapeHtml(day.name)).join(" · ")}</div>
        <div class="plan-actions">
          <button class="btn primary smallbtn" data-action="add-preset" data-preset="${preset.id}" data-testid="add-preset-${preset.id}">加入課表</button>
        </div>
      </article>
    `).join("")}
  `;
}

function renderPlanDetail() {
  const plan = state.plans.find((item) => item.id === state.planId);
  if (!plan) return renderPlans();
  return `
    <div class="top">
      <button class="back" data-action="go-plans">返回</button>
      <h1>${escapeHtml(plan.name)}</h1>
      <span></span>
    </div>
    ${plan.days.map((day, index) => `
      <section class="card">
        <div class="row">
          <strong>${escapeHtml(day.name)}</strong>
          <button class="btn primary smallbtn" data-action="start-plan-day" data-id="${plan.id}" data-day="${index}" data-testid="start-plan-day">開始這天</button>
        </div>
        ${day.items.map((item) => `
          <div class="small" style="margin-top:8px;">${escapeHtml(exercise(item.exerciseId).name)} · ${item.sets} 組 × ${item.reps} 次</div>
        `).join("")}
      </section>
    `).join("")}
  `;
}

function renderPlanEditor() {
  const draft = state.planDraft;
  return `
    <div class="top">
      <button class="back" data-action="go-plans">取消</button>
      <button class="btn primary" data-action="save-plan" data-testid="save-plan">儲存</button>
    </div>
    <div class="field">
      <label for="plan-name">課表名稱</label>
      <input id="plan-name" data-testid="plan-name" value="${escapeHtml(draft.name)}">
    </div>
    ${draft.days.map((day, dayIndex) => `
      <section class="card" style="margin-top:12px;">
        <div class="field">
          <label>訓練日名稱</label>
          <input class="day-name" data-day="${dayIndex}" value="${escapeHtml(day.name)}">
        </div>
        ${day.items.map((item, itemIndex) => `
          <div class="day-block">
            <div class="row">
              <strong>${escapeHtml(exercise(item.exerciseId).name)}</strong>
              <button class="btn smallbtn danger" data-action="remove-plan-item" data-day="${dayIndex}" data-item="${itemIndex}">移除</button>
            </div>
            <div class="row" style="margin-top:8px;">
              <label class="small muted">組數 <input class="plan-sets" data-day="${dayIndex}" data-item="${itemIndex}" type="number" min="1" value="${item.sets}" style="width:72px;display:inline-block;"></label>
              <label class="small muted">次數 <input class="plan-reps" data-day="${dayIndex}" data-item="${itemIndex}" type="number" min="1" value="${item.reps}" style="width:72px;display:inline-block;"></label>
            </div>
          </div>
        `).join("")}
        <div class="plan-actions">
          <button class="btn smallbtn" data-action="add-plan-exercise" data-day="${dayIndex}" data-testid="add-plan-exercise">新增動作</button>
          <button class="btn smallbtn danger" data-action="remove-plan-day" data-day="${dayIndex}">刪除這天</button>
        </div>
      </section>
    `).join("")}
    <button class="btn block" data-action="add-plan-day" style="margin-top:12px;">新增訓練日</button>
  `;
}

function seriesValue(entry, series) {
  if (series === "fat") return entry.bodyFatPercent == null ? null : Number(entry.bodyFatPercent);
  if (series === "muscle") return entry.skeletalMuscleKg == null ? null : kgToDisplay(entry.skeletalMuscleKg, unit());
  return Number(entry.weightKg) > 0 ? kgToDisplay(entry.weightKg, unit()) : null;
}

function seriesLabel(series) {
  if (series === "fat") return "體脂率";
  if (series === "muscle") return "骨骼肌量";
  return "體重";
}

function seriesUnit(series) {
  return series === "fat" ? "%" : unitLabel(unit());
}

function bodyChart() {
  const series = state.bodySeries;
  const points = [...state.bodyEntries]
    .map((item) => ({ ...item, value: seriesValue(item, series) }))
    .filter((item) => item.value != null && Number.isFinite(item.value))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (points.length < 2) {
    return `<div class="empty">至少兩筆${seriesLabel(series)}紀錄後，才會顯示趨勢。</div>`;
  }
  const values = points.map((item) => item.value);
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const pad = Math.max(1, (rawMax - rawMin) * 0.2);
  const min = Math.max(0, rawMin - pad);
  const max = rawMax + pad;
  const span = Math.max(0.1, max - min);
  const left = 36;
  const right = 300;
  const top = 16;
  const bottom = 132;
  const coords = values.map((value, index) => {
    const x = left + (index / (values.length - 1)) * (right - left);
    const y = bottom - ((value - min) / span) * (bottom - top);
    return `${x},${y}`;
  }).join(" ");
  const yTicks = [max, (max + min) / 2, min];
  return `
    <svg class="chart" viewBox="0 0 320 168" role="img" aria-label="${seriesLabel(series)}趨勢" data-testid="body-chart">
      ${yTicks.map((tick) => {
        const y = bottom - ((tick - min) / span) * (bottom - top);
        return `<text x="4" y="${y + 4}" fill="#93a0b8" font-size="10">${formatNumber(tick)}</text>
          <line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#2a3346" stroke-width="1"/>`;
      }).join("")}
      <polyline fill="none" stroke="#3b82f6" stroke-width="3" points="${coords}"></polyline>
      ${points.map((item, index) => {
        const x = left + (index / (points.length - 1)) * (right - left);
        const y = bottom - ((item.value - min) / span) * (bottom - top);
        return `<circle cx="${x}" cy="${y}" r="3.5" fill="#3b82f6"/>`;
      }).join("")}
      <text x="${left}" y="158" fill="#93a0b8" font-size="10" data-testid="chart-x-start">${formatChartDate(points[0].date)}</text>
      <text x="${right}" y="158" fill="#93a0b8" font-size="10" text-anchor="end" data-testid="chart-x-end">${formatChartDate(points[points.length - 1].date)}</text>
    </svg>
  `;
}

function renderProfile() {
  const latest = latestBody();
  const history = [...state.bodyEntries].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  return `
    <div class="top"><h1>個人檔案</h1></div>
    ${state.notice ? `<div class="notice">${escapeHtml(state.notice)}</div>` : ""}
    <div class="card">
      <div class="metrics">
        <button class="metric ${state.bodySeries === "weight" ? "active" : ""}" data-action="body-series" data-series="weight">
          <div class="small muted">體重</div>
          <div class="metric-value" data-testid="latest-body-weight">${latest ? formatWeight(latest.weightKg, unit()) : "—"}</div>
        </button>
        <button class="metric ${state.bodySeries === "muscle" ? "active" : ""}" data-action="body-series" data-series="muscle">
          <div class="small muted">骨骼肌量</div>
          <div class="metric-value" data-testid="latest-skeletal-muscle">${latest?.skeletalMuscleKg == null ? "—" : formatWeight(latest.skeletalMuscleKg, unit())}</div>
        </button>
        <button class="metric ${state.bodySeries === "fat" ? "active" : ""}" data-action="body-series" data-series="fat">
          <div class="small muted">體脂率</div>
          <div class="metric-value" data-testid="latest-body-fat">${latest?.bodyFatPercent == null ? "—" : `${formatNumber(latest.bodyFatPercent)}%`}</div>
        </button>
      </div>
      ${bodyChart()}
    </div>
    <form class="card stack" id="body-form" data-testid="body-form">
      <h3>新增身體紀錄</h3>
      <div class="field">
        <label for="body-date">紀錄日期</label>
        <input id="body-date" data-testid="body-date" type="date" value="${todayISO()}">
      </div>
      <div class="field">
        <label for="body-weight">體重 (${unitLabel(unit())})</label>
        <input id="body-weight" data-testid="body-weight" inputmode="decimal" placeholder="例如 70.8">
      </div>
      <div class="field">
        <label for="body-muscle">骨骼肌量 (${unitLabel(unit())})</label>
        <input id="body-muscle" data-testid="body-muscle" inputmode="decimal" placeholder="例如 32.4">
      </div>
      <div class="field">
        <label for="body-fat">體脂率 %</label>
        <input id="body-fat" data-testid="body-fat" inputmode="decimal" placeholder="例如 22.3">
      </div>
      <button class="btn primary" type="submit" data-testid="save-body">儲存身體紀錄</button>
    </form>
    <div class="card" data-testid="body-history">
      <h3>身體紀錄</h3>
      ${history.length ? history.map((item) => `
        <div class="history-item row">
          <div>
            <strong>${escapeHtml(item.date)}</strong>
            <div class="small muted">${formatWeight(item.weightKg, unit())}${item.skeletalMuscleKg == null ? "" : ` · 骨骼肌量 ${formatWeight(item.skeletalMuscleKg, unit())}`}${item.bodyFatPercent == null ? "" : ` · 體脂率 ${formatNumber(item.bodyFatPercent)}%`}</div>
          </div>
          <button class="btn smallbtn danger" data-action="delete-body" data-id="${item.id}">刪除</button>
        </div>
      `).join("") : `<div class="empty">還沒有身體紀錄。</div>`}
    </div>
    <div class="card stack" data-testid="settings">
      <h3>設定</h3>
      <div class="label">重量單位</div>
      <div class="seg">
        <button class="btn ${unit() === "kg" ? "active" : ""}" data-action="set-unit" data-unit="kg" data-testid="unit-kg">公斤 kg</button>
        <button class="btn ${unit() === "lb" ? "active" : ""}" data-action="set-unit" data-unit="lb" data-testid="unit-lb">磅 lb</button>
      </div>
      <div class="field">
        <label for="default-rest">預設休息時間（秒）</label>
        <input id="default-rest" data-testid="default-rest" type="number" min="10" max="600" step="5" value="${Number(state.settings.defaultRestSeconds) || 90}">
      </div>
      <button class="btn" data-action="export-backup" data-testid="export-backup">匯出備份</button>
      <button class="btn" data-action="import-backup" data-testid="import-backup">匯入備份</button>
      <input class="hidden-file" id="import-file" type="file" accept="application/json,.json">
      <p class="small muted">資料只儲存在這部裝置的瀏覽器裡，不會上傳。用 Safari 打開後，可按分享，再選「加入主畫面」。</p>
    </div>
  `;
}

function render() {
  renderTabs();
  let html = "";
  if (state.tab === "workout") {
    if (state.screen === "session" && state.session) html = renderSession();
    else if (state.screen === "picker") html = renderPicker();
    else if (state.screen === "previous") html = renderPrevious();
    else html = renderWorkoutHome();
  } else if (state.tab === "analysis") {
    html = renderAnalysis();
  } else if (state.tab === "plans") {
    if (state.screen === "plan") html = renderPlanDetail();
    else if (state.screen === "planEdit") html = renderPlanEditor();
    else if (state.screen === "picker") html = renderPicker();
    else html = renderPlans();
  } else {
    html = renderProfile();
  }
  screen.innerHTML = html;
  renderRest();
  bindAnalysisSwipe();
  const nav = `${state.tab}:${state.screen}`;
  if (nav !== renderedNav) {
    renderedNav = nav;
    window.scrollTo(0, 0);
  }
}

function bindAnalysisSwipe() {
  const block = document.querySelector("[data-swipe-analysis]");
  if (!block) return;
  let startX = 0;
  let startY = 0;
  block.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
    startY = event.clientY;
  });
  block.addEventListener("pointerup", (event) => {
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx > 0) {
      state.analysisOffset -= 1;
      render();
      return;
    }
    if (state.analysisOffset < 0) {
      state.analysisOffset += 1;
      render();
    }
  });
}

function updateSessionStats() {
  const volume = document.querySelector("#session-volume");
  const sets = document.querySelector("#session-sets");
  if (!state.session || !volume || !sets) return;
  volume.textContent = `${formatNumber(kgToDisplay(workoutVolumeKg(state.session), unit()))} ${unitLabel(unit())}`;
  sets.textContent = String(workoutSetCount(state.session));
}

async function finishWorkout() {
  if (!state.session) return;
  const workout = {
    id: state.editingId || state.session.id,
    date: state.session.date,
    name: state.session.name || "自由訓練",
    durationSeconds: elapsedSeconds(state.session),
    exercises: (state.session.exercises || []).map((item) => ({
      exerciseId: item.exerciseId,
      sets: (item.sets || []).map((set) => ({
        weightKg: Number(set.weightKg) || 0,
        reps: Number(set.reps) || 0,
        done: Boolean(set.done),
      })),
    })),
  };
  await put("workouts", workout);
  state.selectedDate = workout.date;
  state.session = null;
  state.editingId = null;
  state.rest = null;
  state.screen = "home";
  state.tab = "workout";
  state.notice = "訓練已儲存。";
  await persistSession();
  await refresh();
  render();
}

async function addExerciseToTarget(exerciseId) {
  if (state.picker.mode === "plan" && state.planDraft) {
    const day = state.planDraft.days[state.picker.dayIndex];
    if (day) day.items.push({ exerciseId, sets: 3, reps: 10 });
    state.screen = "planEdit";
    state.tab = "plans";
    render();
    return;
  }
  if (!state.session) return;
  const previous = lastSetFor(exerciseId);
  state.session.exercises.push({
    exerciseId,
    sets: [{
      weightKg: previous ? Number(previous.weightKg) || 0 : 0,
      reps: previous ? Number(previous.reps) || 10 : 10,
      done: false,
    }],
  });
  state.screen = "session";
  await persistSession();
  render();
}

async function onClick(event) {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "tab") {
    state.tab = target.dataset.tab;
    state.screen = "home";
    state.notice = "";
    render();
    return;
  }
  if (action === "pick-date") {
    state.selectedDate = target.dataset.date;
    render();
    return;
  }
  if (action === "week") {
    state.selectedDate = addDays(state.selectedDate, Number(target.dataset.dir));
    render();
    return;
  }
  if (action === "start-free") {
    if (!confirmReplaceActiveSession()) return;
    state.session = newSession("自由訓練");
    state.editingId = null;
    state.screen = "session";
    state.notice = "";
    await persistSession();
    render();
    return;
  }
  if (action === "resume-session") {
    state.screen = "session";
    render();
    return;
  }
  if (action === "leave-session") {
    state.screen = "home";
    render();
    return;
  }
  if (action === "open-previous") {
    state.screen = "previous";
    render();
    return;
  }
  if (action === "go-home") {
    state.screen = "home";
    state.tab = "workout";
    render();
    return;
  }
  if (action === "load-previous") {
    const workout = state.workouts.find((item) => item.id === target.dataset.id);
    if (!workout) return;
    if (!confirmReplaceActiveSession()) return;
    state.session = newSession(workout.name, (workout.exercises || []).map((item) => ({
      exerciseId: item.exerciseId,
      sets: (item.sets || []).map((set) => ({
        weightKg: Number(set.weightKg) || 0,
        reps: Number(set.reps) || 0,
        done: false,
      })),
    })));
    state.editingId = null;
    state.screen = "session";
    await persistSession();
    render();
    return;
  }
  if (action === "open-picker") {
    state.picker.mode = target.dataset.mode || "workout";
    state.picker.query = "";
    state.picker.musclePicked = false;
    state.screen = "picker";
    render();
    return;
  }
  if (action === "close-picker") {
    state.screen = state.picker.mode === "plan" ? "planEdit" : "session";
    render();
    return;
  }
  if (action === "pick-muscle") {
    state.picker.muscle = target.dataset.muscle;
    state.picker.musclePicked = true;
    state.picker.query = "";
    render();
    return;
  }
  if (action === "pick-filter") {
    state.picker.filter = state.picker.filter === target.dataset.filter ? "" : target.dataset.filter;
    state.picker.query = "";
    if (TRAINING_FILTERS.has(state.picker.filter)) state.picker.musclePicked = false;
    render();
    return;
  }
  if (action === "pick-exercise") {
    await addExerciseToTarget(target.dataset.id);
    return;
  }
  if (action === "add-custom") {
    const name = document.querySelector("#custom-name")?.value.trim();
    const muscle = document.querySelector("#custom-muscle")?.value || "其他";
    if (!name) return;
    const item = { id: `custom-${uid()}`, name, muscle, muscles: [muscle], equipment: [] };
    await put("customExercises", item);
    state.customExercises.push(item);
    await addExerciseToTarget(item.id);
    return;
  }
  if (action === "toggle-set") {
    const ex = Number(target.dataset.ex);
    const setIndex = Number(target.dataset.set);
    const set = state.session?.exercises?.[ex]?.sets?.[setIndex];
    if (!set) return;
    set.done = !set.done;
    if (set.done) startRest();
    await persistSession();
    render();
    return;
  }
  if (action === "add-set") {
    const item = state.session?.exercises?.[Number(target.dataset.ex)];
    if (!item) return;
    const last = item.sets[item.sets.length - 1] || { weightKg: 0, reps: 10 };
    item.sets.push({ weightKg: last.weightKg, reps: last.reps, done: false });
    await persistSession();
    render();
    return;
  }
  if (action === "remove-set") {
    const item = state.session?.exercises?.[Number(target.dataset.ex)];
    if (!item || item.sets.length <= 1) return;
    item.sets.pop();
    await persistSession();
    render();
    return;
  }
  if (action === "remove-exercise") {
    state.session?.exercises.splice(Number(target.dataset.ex), 1);
    await persistSession();
    render();
    return;
  }
  if (action === "toggle-pause") {
    const timer = state.session?.timer;
    if (!timer) return;
    if (timer.paused) {
      timer.paused = false;
      timer.runningSince = Date.now();
    } else {
      timer.accumulatedMs += Date.now() - timer.runningSince;
      timer.paused = true;
    }
    await persistSession();
    render();
    return;
  }
  if (action === "finish-workout") {
    await finishWorkout();
    return;
  }
  if (action === "edit-workout") {
    const workout = state.workouts.find((item) => item.id === target.dataset.id);
    if (!workout) return;
    if (!confirmReplaceActiveSession()) return;
    state.session = {
      id: workout.id,
      date: workout.date,
      name: workout.name,
      exercises: structuredClone(workout.exercises || []),
      timer: { accumulatedMs: (workout.durationSeconds || 0) * 1000, runningSince: Date.now(), paused: true },
    };
    state.editingId = workout.id;
    state.screen = "session";
    state.tab = "workout";
    await persistSession();
    render();
    return;
  }
  if (action === "delete-workout") {
    if (!confirm("刪除這次訓練？")) return;
    await remove("workouts", target.dataset.id);
    await refresh();
    render();
    return;
  }
  if (action === "rest-minus" || action === "rest-plus") {
    if (!state.rest) return;
    const delta = action === "rest-plus" ? 10 : -10;
    const next = Math.max(0, restRemaining() + delta);
    state.rest.remaining = next;
    if (state.rest.running) state.rest.endsAt = Date.now() + next * 1000;
    renderRest();
    return;
  }
  if (action === "rest-pause") {
    if (!state.rest) return;
    if (state.rest.running) {
      state.rest.remaining = restRemaining();
      state.rest.running = false;
    } else {
      state.rest.running = true;
      state.rest.endsAt = Date.now() + state.rest.remaining * 1000;
    }
    renderRest();
    return;
  }
  if (action === "rest-close") {
    state.rest = null;
    renderRest();
    return;
  }
  if (action === "range") {
    state.range = target.dataset.range;
    state.analysisOffset = 0;
    render();
    return;
  }
  if (action === "analysis-shift") {
    const next = state.analysisOffset + Number(target.dataset.dir);
    if (next > 0) return;
    state.analysisOffset = next;
    render();
    return;
  }
  if (action === "recovery-side") {
    state.recoverySide = target.dataset.side === "back" ? "back" : "front";
    render();
    return;
  }
  if (action === "body-series") {
    state.bodySeries = target.dataset.series === "muscle" || target.dataset.series === "fat" ? target.dataset.series : "weight";
    render();
    return;
  }
  if (action === "add-preset") {
    const preset = PRESETS.find((item) => item.id === target.dataset.preset);
    if (!preset) return;
    const plan = {
      id: uid(),
      name: preset.name,
      origin: "preset",
      days: structuredClone(preset.days),
    };
    await put("plans", plan);
    await refresh();
    state.notice = `已加入「${preset.name}」。`;
    render();
    return;
  }
  if (action === "new-plan") {
    state.planDraft = {
      id: uid(),
      name: "",
      origin: "custom",
      days: [{ name: "第 1 天", items: [] }],
    };
    state.screen = "planEdit";
    render();
    return;
  }
  if (action === "open-plan") {
    state.planId = target.dataset.id;
    state.screen = "plan";
    render();
    return;
  }
  if (action === "go-plans") {
    state.screen = "home";
    state.planDraft = null;
    render();
    return;
  }
  if (action === "edit-plan") {
    const plan = state.plans.find((item) => item.id === target.dataset.id);
    if (!plan) return;
    state.planDraft = structuredClone(plan);
    state.screen = "planEdit";
    render();
    return;
  }
  if (action === "duplicate-plan") {
    const plan = state.plans.find((item) => item.id === target.dataset.id);
    if (!plan) return;
    const copy = structuredClone(plan);
    copy.id = uid();
    copy.name = `${plan.name} 副本`;
    copy.origin = "custom";
    await put("plans", copy);
    await refresh();
    render();
    return;
  }
  if (action === "delete-plan") {
    if (!confirm("刪除這個課表？")) return;
    await remove("plans", target.dataset.id);
    await refresh();
    render();
    return;
  }
  if (action === "add-plan-day") {
    state.planDraft.days.push({ name: `第 ${state.planDraft.days.length + 1} 天`, items: [] });
    render();
    return;
  }
  if (action === "remove-plan-day") {
    if (state.planDraft.days.length <= 1) return;
    state.planDraft.days.splice(Number(target.dataset.day), 1);
    render();
    return;
  }
  if (action === "add-plan-exercise") {
    state.picker.mode = "plan";
    state.picker.dayIndex = Number(target.dataset.day);
    state.picker.query = "";
    state.picker.musclePicked = false;
    state.screen = "picker";
    render();
    return;
  }
  if (action === "remove-plan-item") {
    state.planDraft.days[Number(target.dataset.day)].items.splice(Number(target.dataset.item), 1);
    render();
    return;
  }
  if (action === "save-plan") {
    const name = document.querySelector("#plan-name")?.value.trim();
    if (!name) {
      state.notice = "請先填寫課表名稱。";
      render();
      return;
    }
    state.planDraft.name = name;
    if (state.planDraft.origin === "preset") state.planDraft.origin = "custom";
    await put("plans", state.planDraft);
    state.planDraft = null;
    state.screen = "home";
    await refresh();
    state.notice = "課表已儲存。";
    render();
    return;
  }
  if (action === "start-plan-day") {
    const plan = state.plans.find((item) => item.id === target.dataset.id);
    const day = plan?.days?.[Number(target.dataset.day)];
    if (!day) return;
    if (!confirmReplaceActiveSession()) return;
    state.session = newSession(`${plan.name} · ${day.name}`, day.items.map((item) => ({
      exerciseId: item.exerciseId,
      sets: setsFromPlan(item),
    })));
    state.editingId = null;
    state.tab = "workout";
    state.screen = "session";
    await persistSession();
    render();
    return;
  }
  if (action === "set-unit") {
    state.settings.weightUnit = target.dataset.unit === "lb" ? "lb" : "kg";
    await saveSettings();
    render();
    return;
  }
  if (action === "delete-body") {
    if (!confirm("刪除這筆身體紀錄？")) return;
    await remove("bodyEntries", target.dataset.id);
    await refresh();
    render();
    return;
  }
  if (action === "export-backup") {
    const payload = {
      app: "健身紀錄",
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: state.settings,
      workouts: state.workouts,
      bodyEntries: state.bodyEntries,
      plans: state.plans,
      customExercises: state.customExercises,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "健身紀錄-備份.json";
    link.click();
    URL.revokeObjectURL(url);
    return;
  }
  if (action === "import-backup") {
    document.querySelector("#import-file")?.click();
  }
}

async function onInput(event) {
  const target = event.target;
  if (target.id === "exercise-search") {
    if (event.isComposing || pickerComposing) return;
    applyPickerSearch(target.value);
    return;
  }
  if (target.id === "session-name" && state.session) {
    state.session.name = target.value;
    await persistSession();
    return;
  }
  if (target.id === "plan-name" && state.planDraft) {
    state.planDraft.name = target.value;
    return;
  }
  if (target.classList.contains("day-name") && state.planDraft) {
    state.planDraft.days[Number(target.dataset.day)].name = target.value;
    return;
  }
  if (target.classList.contains("plan-sets") && state.planDraft) {
    state.planDraft.days[Number(target.dataset.day)].items[Number(target.dataset.item)].sets = Math.max(1, Number(target.value) || 1);
    return;
  }
  if (target.classList.contains("plan-reps") && state.planDraft) {
    state.planDraft.days[Number(target.dataset.day)].items[Number(target.dataset.item)].reps = Math.max(1, Number(target.value) || 1);
    return;
  }
  if (target.classList.contains("set-weight") && state.session) {
    const set = state.session.exercises[Number(target.dataset.ex)]?.sets?.[Number(target.dataset.set)];
    if (!set) return;
    set.weightKg = displayToKg(target.value, unit());
    await persistSession();
    updateSessionStats();
    return;
  }
  if (target.classList.contains("set-reps") && state.session) {
    const set = state.session.exercises[Number(target.dataset.ex)]?.sets?.[Number(target.dataset.set)];
    if (!set) return;
    set.reps = Math.max(0, Number(target.value) || 0);
    await persistSession();
    updateSessionStats();
  }
}

function onCompositionStart(event) {
  if (event.target.id === "exercise-search") pickerComposing = true;
}

function onCompositionEnd(event) {
  if (event.target.id !== "exercise-search") return;
  pickerComposing = false;
  applyPickerSearch(event.target.value);
}

async function onChange(event) {
  const target = event.target;
  if (target.id === "workout-date" && target.value) {
    state.selectedDate = target.value;
    render();
    return;
  }
  if (target.id === "session-date" && state.session && target.value) {
    state.session.date = target.value;
    await persistSession();
    return;
  }
  if (target.id === "default-rest") {
    const seconds = Math.min(600, Math.max(10, Number(target.value) || 90));
    state.settings.defaultRestSeconds = seconds;
    target.value = String(seconds);
    await saveSettings();
    return;
  }
  if (target.id === "import-file" && target.files?.[0]) {
    const file = target.files[0];
    target.value = "";
    try {
      const payload = JSON.parse(await file.text());
      if (!isBackupPayload(payload)) throw new Error("格式不正確");
      if (!confirm("匯入會取代這部裝置上現有的紀錄。要繼續嗎？")) return;
      await replaceAll(payload);
      state.session = null;
      state.editingId = null;
      await refresh();
      state.notice = "備份已匯入。";
      state.tab = "profile";
      render();
    } catch (error) {
      state.notice = "無法匯入這個備份檔。";
      state.tab = "profile";
      render();
    }
  }
}

async function onSubmit(event) {
  if (event.target.id !== "body-form") return;
  event.preventDefault();
  const date = document.querySelector("#body-date")?.value;
  const weight = Number(document.querySelector("#body-weight")?.value);
  const muscleRaw = document.querySelector("#body-muscle")?.value;
  const fatRaw = document.querySelector("#body-fat")?.value;
  if (!date || !Number.isFinite(weight) || weight <= 0) {
    state.notice = "請填寫日期和體重。";
    render();
    return;
  }
  const muscleValue = muscleRaw === "" || muscleRaw == null ? null : Number(muscleRaw);
  const entry = {
    id: uid(),
    date,
    weightKg: displayToKg(weight, unit()),
    skeletalMuscleKg: muscleValue == null || !Number.isFinite(muscleValue) || muscleValue <= 0 ? null : displayToKg(muscleValue, unit()),
    bodyFatPercent: fatRaw === "" || fatRaw == null ? null : Number(fatRaw),
  };
  await put("bodyEntries", entry);
  await refresh();
  state.notice = "身體紀錄已儲存。";
  render();
}

function tick() {
  const elapsed = document.querySelector("#elapsed");
  if (elapsed && state.session) elapsed.textContent = formatDuration(elapsedSeconds(state.session));
  if (state.rest?.running) {
    const remaining = restRemaining();
    state.rest.remaining = remaining;
    if (remaining <= 0) state.rest.running = false;
    const node = document.querySelector("[data-testid=rest-time]");
    if (node) node.textContent = formatClock(remaining);
    const pause = document.querySelector("[data-testid=rest-pause]");
    if (pause) pause.textContent = state.rest.running ? "暫停" : "繼續";
  }
}

async function boot() {
  await refresh();
  if (!(await getOne("settings", "settings"))) await saveSettings();
  const saved = await getOne("session", "active");
  if (saved?.session) {
    state.session = saved.session;
    state.editingId = saved.editingId || null;
  }
  render();
  document.querySelector("#app").addEventListener("click", (event) => {
    onClick(event).catch((error) => console.error(error));
  });
  document.querySelector("#app").addEventListener("input", (event) => {
    onInput(event).catch((error) => console.error(error));
  });
  document.querySelector("#app").addEventListener("compositionstart", onCompositionStart);
  document.querySelector("#app").addEventListener("compositionend", onCompositionEnd);
  document.querySelector("#app").addEventListener("change", (event) => {
    onChange(event).catch((error) => console.error(error));
  });
  document.querySelector("#app").addEventListener("submit", (event) => {
    onSubmit(event).catch((error) => console.error(error));
  });
  setInterval(tick, 250);
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch((error) => console.error(error));
  }
}

boot().catch((error) => {
  screen.innerHTML = `<div class="card">無法開啟本機資料庫。${escapeHtml(error.message || error)}</div>`;
});
