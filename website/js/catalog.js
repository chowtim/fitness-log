export const MUSCLES = ["胸部", "背部", "肩部", "腿部", "手臂", "核心", "臀部", "全身"];

export const EXERCISES = [
  { id: "bench-press", name: "槓鈴臥推", muscle: "胸部" },
  { id: "incline-bench", name: "上斜槓鈴臥推", muscle: "胸部" },
  { id: "db-bench", name: "啞鈴臥推", muscle: "胸部" },
  { id: "incline-db-bench", name: "上斜啞鈴臥推", muscle: "胸部" },
  { id: "machine-press", name: "器械推胸", muscle: "胸部" },
  { id: "db-fly", name: "啞鈴飛鳥", muscle: "胸部" },
  { id: "cable-fly", name: "繩索夾胸", muscle: "胸部" },
  { id: "push-up", name: "伏地挺身", muscle: "胸部" },
  { id: "dips", name: "雙槓臂屈伸", muscle: "胸部" },

  { id: "deadlift", name: "傳統硬舉", muscle: "背部" },
  { id: "pull-up", name: "引體向上", muscle: "背部" },
  { id: "lat-pulldown", name: "高位下拉", muscle: "背部" },
  { id: "barbell-row", name: "槓鈴划船", muscle: "背部" },
  { id: "seated-row", name: "坐姿划船", muscle: "背部" },
  { id: "db-row", name: "單臂啞鈴划船", muscle: "背部" },
  { id: "face-pull", name: "面拉", muscle: "背部" },
  { id: "straight-arm", name: "直臂下壓", muscle: "背部" },

  { id: "ohp-bb", name: "槓鈴肩推", muscle: "肩部" },
  { id: "ohp-db", name: "啞鈴肩推", muscle: "肩部" },
  { id: "machine-shoulder", name: "器械推肩", muscle: "肩部" },
  { id: "lateral-raise", name: "啞鈴側平舉", muscle: "肩部" },
  { id: "front-raise", name: "啞鈴前平舉", muscle: "肩部" },
  { id: "rear-delt", name: "俯身飛鳥", muscle: "肩部" },

  { id: "squat", name: "深蹲", muscle: "腿部" },
  { id: "front-squat", name: "前蹲", muscle: "腿部" },
  { id: "leg-press", name: "腿推", muscle: "腿部" },
  { id: "lunge", name: "弓步", muscle: "腿部" },
  { id: "bulgarian", name: "保加利亞分腿蹲", muscle: "腿部" },
  { id: "leg-extension", name: "腿伸展", muscle: "腿部" },
  { id: "leg-curl", name: "腿彎舉", muscle: "腿部" },
  { id: "rdl", name: "羅馬尼亞硬舉", muscle: "腿部" },
  { id: "calf-raise", name: "提踵", muscle: "腿部" },
  { id: "body-squat", name: "徒手深蹲", muscle: "腿部" },

  { id: "bb-curl", name: "槓鈴二頭彎舉", muscle: "手臂" },
  { id: "db-curl", name: "啞鈴二頭彎舉", muscle: "手臂" },
  { id: "hammer-curl", name: "錘式彎舉", muscle: "手臂" },
  { id: "tricep-pushdown", name: "三頭下壓", muscle: "手臂" },
  { id: "overhead-tricep", name: "過頭三頭伸展", muscle: "手臂" },
  { id: "close-pushup", name: "窄距伏地挺身", muscle: "手臂" },
  { id: "close-grip-bench", name: "窄握臥推", muscle: "手臂" },

  { id: "plank", name: "平板支撐（秒）", muscle: "核心" },
  { id: "crunch", name: "捲腹", muscle: "核心" },
  { id: "sit-up", name: "仰臥起坐", muscle: "核心" },
  { id: "russian-twist", name: "俄羅斯轉體", muscle: "核心" },
  { id: "dead-bug", name: "死蟲", muscle: "核心" },
  { id: "mountain-climber", name: "登山者", muscle: "核心" },
  { id: "hanging-leg-raise", name: "懸垂舉腿", muscle: "核心" },

  { id: "hip-thrust", name: "臀推", muscle: "臀部" },
  { id: "glute-bridge", name: "臀橋", muscle: "臀部" },
  { id: "glute-kickback", name: "後踢", muscle: "臀部" },

  { id: "burpee", name: "波比", muscle: "全身" },
  { id: "kettlebell-swing", name: "壺鈴擺盪", muscle: "全身" },
  { id: "jumping-jack", name: "開合跳", muscle: "全身" },
  { id: "farmer-carry", name: "農夫走路", muscle: "全身" },
];

export const PRESETS = [
  {
    id: "fullbody",
    name: "全身訓練（每週 3 天）",
    days: [
      {
        name: "全身 A",
        items: [
          { exerciseId: "squat", sets: 3, reps: 8 },
          { exerciseId: "bench-press", sets: 3, reps: 8 },
          { exerciseId: "barbell-row", sets: 3, reps: 8 },
          { exerciseId: "ohp-db", sets: 3, reps: 10 },
          { exerciseId: "plank", sets: 3, reps: 30 },
        ],
      },
      {
        name: "全身 B",
        items: [
          { exerciseId: "deadlift", sets: 3, reps: 5 },
          { exerciseId: "incline-db-bench", sets: 3, reps: 8 },
          { exerciseId: "pull-up", sets: 3, reps: 6 },
          { exerciseId: "lunge", sets: 3, reps: 10 },
          { exerciseId: "crunch", sets: 3, reps: 12 },
        ],
      },
      {
        name: "全身 C",
        items: [
          { exerciseId: "leg-press", sets: 3, reps: 10 },
          { exerciseId: "machine-press", sets: 3, reps: 10 },
          { exerciseId: "lat-pulldown", sets: 3, reps: 10 },
          { exerciseId: "lateral-raise", sets: 3, reps: 12 },
          { exerciseId: "russian-twist", sets: 3, reps: 12 },
        ],
      },
    ],
  },
  {
    id: "ppl",
    name: "推／拉／腿（每週 3 天）",
    days: [
      {
        name: "推力日",
        items: [
          { exerciseId: "bench-press", sets: 4, reps: 6 },
          { exerciseId: "ohp-bb", sets: 3, reps: 8 },
          { exerciseId: "incline-db-bench", sets: 3, reps: 10 },
          { exerciseId: "lateral-raise", sets: 3, reps: 12 },
          { exerciseId: "tricep-pushdown", sets: 3, reps: 12 },
        ],
      },
      {
        name: "拉力日",
        items: [
          { exerciseId: "deadlift", sets: 3, reps: 5 },
          { exerciseId: "pull-up", sets: 3, reps: 6 },
          { exerciseId: "seated-row", sets: 3, reps: 10 },
          { exerciseId: "face-pull", sets: 3, reps: 15 },
          { exerciseId: "bb-curl", sets: 3, reps: 10 },
        ],
      },
      {
        name: "腿力日",
        items: [
          { exerciseId: "squat", sets: 4, reps: 6 },
          { exerciseId: "rdl", sets: 3, reps: 8 },
          { exerciseId: "leg-press", sets: 3, reps: 10 },
          { exerciseId: "leg-curl", sets: 3, reps: 12 },
          { exerciseId: "calf-raise", sets: 3, reps: 15 },
        ],
      },
    ],
  },
  {
    id: "upper-lower",
    name: "上下肢（每週 4 天）",
    days: [
      {
        name: "上肢 A",
        items: [
          { exerciseId: "bench-press", sets: 4, reps: 6 },
          { exerciseId: "barbell-row", sets: 4, reps: 6 },
          { exerciseId: "ohp-db", sets: 3, reps: 8 },
          { exerciseId: "pull-up", sets: 3, reps: 6 },
          { exerciseId: "tricep-pushdown", sets: 3, reps: 12 },
          { exerciseId: "db-curl", sets: 3, reps: 12 },
        ],
      },
      {
        name: "下肢 A",
        items: [
          { exerciseId: "squat", sets: 4, reps: 6 },
          { exerciseId: "rdl", sets: 3, reps: 8 },
          { exerciseId: "leg-press", sets: 3, reps: 10 },
          { exerciseId: "leg-curl", sets: 3, reps: 12 },
          { exerciseId: "calf-raise", sets: 4, reps: 12 },
        ],
      },
      {
        name: "上肢 B",
        items: [
          { exerciseId: "incline-db-bench", sets: 4, reps: 8 },
          { exerciseId: "seated-row", sets: 4, reps: 8 },
          { exerciseId: "lateral-raise", sets: 3, reps: 12 },
          { exerciseId: "lat-pulldown", sets: 3, reps: 10 },
          { exerciseId: "overhead-tricep", sets: 3, reps: 12 },
          { exerciseId: "hammer-curl", sets: 3, reps: 12 },
        ],
      },
      {
        name: "下肢 B",
        items: [
          { exerciseId: "front-squat", sets: 4, reps: 6 },
          { exerciseId: "hip-thrust", sets: 3, reps: 8 },
          { exerciseId: "lunge", sets: 3, reps: 10 },
          { exerciseId: "leg-extension", sets: 3, reps: 12 },
          { exerciseId: "calf-raise", sets: 4, reps: 12 },
        ],
      },
    ],
  },
  {
    id: "home",
    name: "居家徒手（每週 3 天）",
    days: [
      {
        name: "推力日",
        items: [
          { exerciseId: "push-up", sets: 4, reps: 12 },
          { exerciseId: "close-pushup", sets: 3, reps: 10 },
          { exerciseId: "plank", sets: 3, reps: 40 },
          { exerciseId: "mountain-climber", sets: 3, reps: 20 },
        ],
      },
      {
        name: "下肢日",
        items: [
          { exerciseId: "body-squat", sets: 4, reps: 15 },
          { exerciseId: "lunge", sets: 3, reps: 12 },
          { exerciseId: "glute-bridge", sets: 3, reps: 15 },
          { exerciseId: "calf-raise", sets: 3, reps: 20 },
        ],
      },
      {
        name: "核心與全身",
        items: [
          { exerciseId: "crunch", sets: 3, reps: 15 },
          { exerciseId: "russian-twist", sets: 3, reps: 20 },
          { exerciseId: "dead-bug", sets: 3, reps: 10 },
          { exerciseId: "burpee", sets: 3, reps: 10 },
          { exerciseId: "jumping-jack", sets: 3, reps: 30 },
        ],
      },
    ],
  },
];

export function findExercise(id, customExercises = []) {
  return EXERCISES.find((item) => item.id === id)
    || customExercises.find((item) => item.id === id)
    || { id, name: "已移除的動作", muscle: "全身" };
}
