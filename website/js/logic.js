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

export function daysBetween(startISO, endISO) {
  return Math.round((parseISO(endISO) - parseISO(startISO)) / 86400000);
}

export function addMonths(iso, amount) {
  const date = parseISO(iso);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + amount);
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, last));
  return todayISO(date);
}

export function periodWindow(range, offset = 0, today = todayISO()) {
  if (range === "1w") {
    const anchor = addDays(today, offset * 7);
    const days = weekDates(anchor);
    return { start: days[0], end: days[6], days };
  }
  let end = today;
  if (range === "1m") end = addDays(today, offset * 30);
  else if (range === "6m") end = addMonths(today, offset * 6);
  else end = addMonths(today, offset * 12);
  return { start: rangeStart(range, end), end, days: null };
}

export function formatPeriodLabel(range, start, end) {
  const startDate = parseISO(start);
  const endDate = parseISO(end);
  if (range === "6m" || range === "1y") {
    return `${startDate.getFullYear()}年${startDate.getMonth() + 1}月 ～ ${endDate.getFullYear()}年${endDate.getMonth() + 1}月`;
  }
  if (startDate.getFullYear() === endDate.getFullYear()) {
    return `${startDate.getFullYear()}年${startDate.getMonth() + 1}月${startDate.getDate()}日 ～ ${endDate.getMonth() + 1}月${endDate.getDate()}日`;
  }
  return `${startDate.getFullYear()}年${startDate.getMonth() + 1}月${startDate.getDate()}日 ～ ${endDate.getFullYear()}年${endDate.getMonth() + 1}月${endDate.getDate()}日`;
}

export function formatChartDate(iso) {
  const date = parseISO(iso);
  const year = String(date.getFullYear()).slice(2);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}.${month}.${day}`;
}

export function formatMonthDay(iso) {
  const date = parseISO(iso);
  return `${date.getMonth() + 1}/${String(date.getDate()).padStart(2, "0")}`;
}

export function formatDurationShort(totalSeconds) {
  const seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0 && minutes > 0) return `${hours}小時${minutes}分`;
  if (hours > 0) return `${hours}小時`;
  if (minutes > 0) return `${minutes}分`;
  return `${seconds}秒`;
}

export function recoveryPercent(lastISO, today = todayISO()) {
  if (!lastISO) return 100;
  const days = Math.max(0, daysBetween(lastISO, today));
  if (days <= 0) return 18;
  if (days === 1) return 60;
  return 100;
}

export function recoveryColor(percent) {
  if (percent >= 80) return "#22c55e";
  if (percent >= 40) return "#fbbf24";
  return "#f472b6";
}

export function recoveryAgoLabel(lastISO, today = todayISO()) {
  if (!lastISO) return "";
  const days = Math.max(0, daysBetween(lastISO, today));
  if (days === 0) return "今天";
  if (days === 1) return "昨天";
  return `${days}天前`;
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
