import { EXERCISES, MUSCLES, PRESETS, findExercise } from "./catalog.js";
import {
  DEFAULT_SETTINGS,
  addDays,
  displayToKg,
  epley1RM,
  escapeHtml,
  isBackupPayload,
  formatClock,
  formatDateLong,
  formatDuration,
  formatNumber,
  formatWeight,
  inRange,
  inputWeight,
  kgToDisplay,
  rangeStart,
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

const state = {
  tab: "workout",
  screen: "home",
  selectedDate: todayISO(),
  range: "1w",
  settings: { ...DEFAULT_SETTINGS },
  workouts: [],
  bodyEntries: [],
  plans: [],
  customExercises: [],
  session: null,
  editingId: null,
  rest: null,
  picker: { muscle: "胸部", query: "", mode: "workout", dayIndex: 0 },
  planDraft: null,
  planId: null,
  notice: "",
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
  for (const workout of sortedWorkouts()) {
    for (const item of workout.exercises || []) {
      if (item.exerciseId !== exerciseId) continue;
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

function renderTabs() {
  const items = [
    ["workout", "運動", "練"],
    ["analysis", "分析", "析"],
    ["plans", "課表", "課"],
    ["profile", "個人檔案", "我"],
  ];
  tabs.innerHTML = items.map(([id, label, mark]) => `
    <button class="tab ${state.tab === id ? "active" : ""}" data-action="tab" data-tab="${id}" data-testid="tab-${id}">
      <span class="mark">${mark}</span>
      <span>${label}</span>
    </button>
  `).join("");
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

function renderWorkoutHome() {
  const list = workoutsOn(state.selectedDate);
  const resume = state.session ? `
    <button class="btn primary block" data-action="resume-session">繼續未完成的訓練</button>
  ` : "";
  return `
    <div class="top"><h1>運動</h1><span class="small muted">健身紀錄</span></div>
    ${state.notice ? `<div class="notice">${escapeHtml(state.notice)}</div>` : ""}
    ${dateStrip()}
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
            <div class="small muted">${escapeHtml(info.muscle)}</div>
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

function renderPicker() {
  const query = state.picker.query.trim();
  const list = allExercises().filter((item) => {
    const muscleOk = query ? true : item.muscle === state.picker.muscle;
    const queryOk = !query || item.name.includes(query);
    return muscleOk && queryOk;
  });
  return `
    <div class="top">
      <button class="back" data-action="close-picker">返回</button>
      <h1>新增動作</h1>
      <span></span>
    </div>
    <div class="field">
      <label for="exercise-search">搜尋動作名稱</label>
      <input id="exercise-search" data-testid="exercise-search" value="${escapeHtml(state.picker.query)}" placeholder="例如：臥推">
    </div>
    <div class="chips" style="margin-top:10px;">
      ${MUSCLES.map((muscle) => `
        <button class="chip ${!query && state.picker.muscle === muscle ? "active" : ""}" data-action="pick-muscle" data-muscle="${muscle}">${muscle}</button>
      `).join("")}
    </div>
    <div class="card">
      ${list.length ? list.map((item) => `
        <button class="list-btn" data-action="pick-exercise" data-id="${item.id}" data-testid="exercise-${item.id}">
          <span class="row" style="justify-content:flex-start;">
            <span class="badge">${escapeHtml(item.muscle.slice(0, 1))}</span>
            <span>
              <strong>${escapeHtml(item.name)}</strong>
              <div class="small muted">${escapeHtml(item.muscle)}</div>
            </span>
          </span>
        </button>
      `).join("") : `<div class="empty">找不到這個動作。</div>`}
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

function analysisBuckets(range, start, end) {
  const workouts = state.workouts.filter((item) => inRange(item.date, start, end));
  if (range === "1w" || range === "1m") {
    const days = [];
    let cursor = start;
    while (cursor <= end) {
      const volume = workouts.filter((item) => item.date === cursor).reduce((sum, item) => sum + workoutVolumeKg(item), 0);
      days.push({ label: cursor.slice(5), volume });
      cursor = addDays(cursor, 1);
    }
    return days;
  }
  const buckets = new Map();
  for (const workout of workouts) {
    const key = range === "6m" ? workout.date.slice(0, 7) : workout.date.slice(0, 7);
    buckets.set(key, (buckets.get(key) || 0) + workoutVolumeKg(workout));
  }
  const labels = [];
  let cursor = start.slice(0, 7);
  const endKey = end.slice(0, 7);
  while (cursor <= endKey) {
    labels.push({ label: cursor.slice(2), volume: buckets.get(cursor) || 0 });
    const [year, month] = cursor.split("-").map(Number);
    const next = month === 12 ? `${year + 1}-01` : `${year}-${String(month + 1).padStart(2, "0")}`;
    cursor = next;
  }
  return labels;
}

function renderAnalysis() {
  const end = todayISO();
  const start = rangeStart(state.range, end);
  const workouts = state.workouts.filter((item) => inRange(item.date, start, end));
  const total = workouts.reduce((sum, item) => sum + workoutVolumeKg(item), 0);
  const trainedDays = new Set(workouts.map((item) => item.date)).size;
  const average = trainedDays ? total / trainedDays : 0;
  const buckets = analysisBuckets(state.range, start, end);
  const max = Math.max(1, ...buckets.map((item) => item.volume));
  const muscles = {};
  for (const workout of workouts) {
    for (const item of workout.exercises || []) {
      const muscle = exercise(item.exerciseId).muscle;
      const volume = (item.sets || []).reduce((sum, set) => sum + (set.done ? (Number(set.weightKg) || 0) * (Number(set.reps) || 0) : 0), 0);
      muscles[muscle] = (muscles[muscle] || 0) + volume;
    }
  }
  const muscleMax = Math.max(1, ...Object.values(muscles), 1);
  const best = new Map();
  for (const workout of workouts) {
    for (const item of workout.exercises || []) {
      for (const set of item.sets || []) {
        if (!set.done) continue;
        const estimate = epley1RM(set.weightKg, set.reps);
        if (estimate > (best.get(item.exerciseId) || 0)) best.set(item.exerciseId, estimate);
      }
    }
  }
  const oneRm = [...best.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);

  return `
    <div class="top"><h1>分析</h1></div>
    <div class="chips">
      ${["1w", "1m", "6m", "1y"].map((range) => `
        <button class="chip ${state.range === range ? "active" : ""}" data-action="range" data-range="${range}">${rangeLabel(range)}</button>
      `).join("")}
    </div>
    <div class="card">
      <div class="small muted">有訓練日平均訓練量</div>
      <div style="font-size:32px;font-weight:700;margin:6px 0;" data-testid="analysis-average">${formatNumber(kgToDisplay(average, unit()))} ${unitLabel(unit())}</div>
      <div class="small muted">${escapeHtml(start)} ～ ${escapeHtml(end)}</div>
      <div class="bars" data-testid="analysis-chart">
        ${buckets.map((item, index) => {
          const step = Math.max(1, Math.ceil(buckets.length / 6));
          const show = buckets.length <= 8 || index === 0 || index === buckets.length - 1 || index % step === 0;
          return `
          <div class="bar-col">
            <div class="bar" style="height:${Math.max(2, Math.round((item.volume / max) * 110))}px"></div>
            <span>${show ? escapeHtml(item.label) : ""}</span>
          </div>`;
        }).join("")}
      </div>
    </div>
    <div class="card">
      <div class="row"><strong>肌肉訓練量</strong><span class="small muted">${unitLabel(unit())}</span></div>
      ${MUSCLES.map((muscle) => {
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
    <div class="card">
      <h3>估計 1RM</h3>
      <p class="small muted" style="margin:6px 0 8px;">用 Epley 公式：重量 × (1 + 次數 / 30)。只計算已完成的組。</p>
      ${oneRm.length ? oneRm.map(([id, value]) => `
        <div class="row history-item">
          <span>${escapeHtml(exercise(id).name)}</span>
          <strong>${formatWeight(value, unit())}</strong>
        </div>
      `).join("") : `<div class="empty">這個期間還沒有可估算的組數。</div>`}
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

function bodyChart() {
  const points = [...state.bodyEntries]
    .filter((item) => Number(item.weightKg) > 0)
    .sort((a, b) => a.date.localeCompare(b.date));
  if (points.length < 2) {
    return `<div class="empty">至少兩筆體重紀錄後，才會顯示趨勢。</div>`;
  }
  const values = points.map((item) => kgToDisplay(item.weightKg, unit()));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.1, max - min);
  const coords = values.map((value, index) => {
    const x = (index / (values.length - 1)) * 300;
    const y = 120 - ((value - min) / span) * 100;
    return `${x},${y}`;
  }).join(" ");
  return `
    <svg class="chart" viewBox="0 0 300 140" role="img" aria-label="體重趨勢">
      <polyline fill="none" stroke="#3b82f6" stroke-width="3" points="${coords}"></polyline>
    </svg>
    <div class="row small muted"><span>${formatNumber(min)} ${unitLabel(unit())}</span><span>${formatNumber(max)} ${unitLabel(unit())}</span></div>
  `;
}

function renderProfile() {
  const latest = latestBody();
  const history = [...state.bodyEntries].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  return `
    <div class="top"><h1>個人檔案</h1></div>
    ${state.notice ? `<div class="notice">${escapeHtml(state.notice)}</div>` : ""}
    <div class="card">
      <div class="row">
        <div>
          <div class="small muted">最近體重</div>
          <div style="font-size:28px;font-weight:700;" data-testid="latest-body-weight">${latest ? formatWeight(latest.weightKg, unit()) : "—"}</div>
        </div>
        <div>
          <div class="small muted">體脂</div>
          <div style="font-size:28px;font-weight:700;" data-testid="latest-body-fat">${latest?.bodyFatPercent == null ? "—" : `${formatNumber(latest.bodyFatPercent)}%`}</div>
        </div>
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
        <label for="body-fat">體脂 %</label>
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
            <div class="small muted">${formatWeight(item.weightKg, unit())}${item.bodyFatPercent == null ? "" : ` · 體脂 ${formatNumber(item.bodyFatPercent)}%`}</div>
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
    state.picker.query = "";
    render();
    return;
  }
  if (action === "pick-exercise") {
    await addExerciseToTarget(target.dataset.id);
    return;
  }
  if (action === "add-custom") {
    const name = document.querySelector("#custom-name")?.value.trim();
    const muscle = document.querySelector("#custom-muscle")?.value || "全身";
    if (!name) return;
    const item = { id: `custom-${uid()}`, name, muscle };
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
    state.picker.query = target.value;
    const cursor = target.selectionStart;
    render();
    const input = document.querySelector("#exercise-search");
    if (input) {
      input.focus();
      input.setSelectionRange(cursor, cursor);
    }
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
  const fatRaw = document.querySelector("#body-fat")?.value;
  if (!date || !Number.isFinite(weight) || weight <= 0) {
    state.notice = "請填寫日期和體重。";
    render();
    return;
  }
  const entry = {
    id: uid(),
    date,
    weightKg: displayToKg(weight, unit()),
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
