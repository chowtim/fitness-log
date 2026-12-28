export const MUSCLES = ["胸部", "背部", "肩部", "臀部", "股四頭肌", "腿後肌群", "二頭肌", "三頭肌", "前臂", "腹肌", "下背", "臀部外側", "大腿內側", "小腿", "上斜方肌", "其他"];
export const TRAINING_PARTS = ["爆發力", "核心", "伸展", "有氧"];
export const PICKER_PARTS = [...MUSCLES, ...TRAINING_PARTS];
export const FILTERS = ["器械", "徒手訓練", "啞鈴", "槓鈴", "其他"];

export const SET_TARGETS = {
  "肩部": 10,
  "臀部": 6,
  "股四頭肌": 10,
  "胸部": 10,
  "背部": 12,
  "腿後肌群": 6,
  "二頭肌": 6,
  "三頭肌": 6,
  "前臂": 4,
  "腹肌": 6,
  "下背": 4,
  "臀部外側": 4,
  "大腿內側": 4,
  "小腿": 6,
  "上斜方肌": 4,
};

export const EXERCISES = [
  {"id": "ex-001", "name": "滑輪下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-002", "name": "寬握坐姿滑輪划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-003", "name": "坐姿划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-004", "name": "蝴蝶機夾胸", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-005", "name": "啞鈴上斜臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["啞鈴"]},
  {"id": "ex-006", "name": "臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["槓鈴"]},
  {"id": "ex-007", "name": "低位纜繩飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-008", "name": "寬握胸推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-009", "name": "上斜臥推機", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-010", "name": "輔助式雙槓撐體", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-011", "name": "下斜纜繩夾胸", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-012", "name": "滑輪上胸飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-013", "name": "纜繩夾胸", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-014", "name": "坐姿胸推機", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-015", "name": "上斜胸推機", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-016", "name": "胸部伸展", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-017", "name": "動態胸部伸展", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-018", "name": "啞鈴臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["啞鈴"]},
  {"id": "ex-019", "name": "雙槓撐體", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-020", "name": "史密斯上斜臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-021", "name": "啞鈴飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["啞鈴"]},
  {"id": "ex-022", "name": "下斜胸推機", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-023", "name": "史密斯臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-024", "name": "滑輪飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-025", "name": "啞鈴過頭上拉", "muscle": "胸部", "muscles": ["胸部", "背部"], "equipment": ["啞鈴"]},
  {"id": "ex-026", "name": "機械式臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-027", "name": "上斜伏地挺身", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-028", "name": "上斜機械飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-029", "name": "上斜悍馬機推舉", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-030", "name": "下斜啞鈴臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["啞鈴"]},
  {"id": "ex-031", "name": "啞鈴上胸飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["啞鈴"]},
  {"id": "ex-032", "name": "站姿纜繩飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-033", "name": "單臂胸推機", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-034", "name": "坐姿纜繩飛鳥推舉", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-035", "name": "鑽石伏地挺身", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-036", "name": "下斜臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["槓鈴"]},
  {"id": "ex-037", "name": "上斜滑輪飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-038", "name": "下斜伏地挺身", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-039", "name": "滾筒胸部放鬆", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["其他"]},
  {"id": "ex-040", "name": "悍馬機臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-041", "name": "跪姿伏地挺身", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-042", "name": "波比跳測試", "muscle": "其他", "muscles": ["其他"], "equipment": ["徒手訓練"]},
  {"id": "ex-043", "name": "啞鈴交叉夾胸", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["啞鈴"]},
  {"id": "ex-044", "name": "寬距伏地挺身", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-045", "name": "纜繩胸推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-046", "name": "單臂滑輪飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-047", "name": "纜繩推舉", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-048", "name": "印度式伏地挺身 (俯衝轟炸機式)", "muscle": "胸部", "muscles": ["胸部", "肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-049", "name": "史密斯機器伏地挺身", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-050", "name": "啞鈴斯文德推舉", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["啞鈴"]},
  {"id": "ex-051", "name": "史密斯下斜臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-052", "name": "滾筒放鬆：胸部", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["其他"]},
  {"id": "ex-053", "name": "下斜啞鈴飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["啞鈴"]},
  {"id": "ex-054", "name": "槓鈴仰臥拉舉", "muscle": "胸部", "muscles": ["胸部", "背部"], "equipment": ["槓鈴"]},
  {"id": "ex-055", "name": "過頭上拉", "muscle": "胸部", "muscles": ["胸部", "背部"], "equipment": ["啞鈴"]},
  {"id": "ex-056", "name": "3:2:0 臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["槓鈴"]},
  {"id": "ex-057", "name": "上斜纜繩夾胸", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-058", "name": "負重伏地挺身", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-059", "name": "滑輪前推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-060", "name": "抬腿臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["槓鈴"]},
  {"id": "ex-061", "name": "胸部", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-062", "name": "寬握臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["槓鈴"]},
  {"id": "ex-063", "name": "滾筒腹胸伸展", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["其他"]},
  {"id": "ex-064", "name": "彈力帶伏地挺身", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["其他"]},
  {"id": "ex-065", "name": "站姿推胸機", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-066", "name": "拉森臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["槓鈴"]},
  {"id": "ex-067", "name": "平板臥推椅纜繩飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["器械"]},
  {"id": "ex-068", "name": "架上推舉", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["槓鈴"]},
  {"id": "ex-069", "name": "Around the World", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["啞鈴"]},
  {"id": "ex-070", "name": "暴力上槓", "muscle": "胸部", "muscles": ["胸部", "背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-071", "name": "史波托臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["槓鈴"]},
  {"id": "ex-072", "name": "陳康推舉", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["槓鈴"]},
  {"id": "ex-073", "name": "TRX 胸部飛鳥", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["其他"]},
  {"id": "ex-074", "name": "TRX 胸推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["其他"]},
  {"id": "ex-075", "name": "TRX 伏地挺身收腹", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["其他"]},
  {"id": "ex-076", "name": "上斜啞鈴划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["啞鈴"]},
  {"id": "ex-077", "name": "纜繩過頭上拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-078", "name": "下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-079", "name": "線性划船機", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-080", "name": "DY 划船機", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-081", "name": "反手坐姿划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-082", "name": "前傾伸展", "muscle": "背部", "muscles": ["背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-083", "name": "單臂滑輪下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-084", "name": "機械式過頭上拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-085", "name": "單臂低位划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-086", "name": "上斜臥推", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["槓鈴"]},
  {"id": "ex-087", "name": "伏地挺身", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-088", "name": "胸前交叉肩部伸展", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-089", "name": "跪姿背部旋轉伸展", "muscle": "背部", "muscles": ["背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-090", "name": "Ｔ槓划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["槓鈴"]},
  {"id": "ex-091", "name": "高位划船機", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-092", "name": "低位划船 (Low Row)", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-093", "name": "槓鈴划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["槓鈴"]},
  {"id": "ex-094", "name": "引體向上", "muscle": "背部", "muscles": ["背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-095", "name": "滑輪直臂下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-096", "name": "單手啞鈴划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["啞鈴"]},
  {"id": "ex-097", "name": "單臂坐姿划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-098", "name": "輔助引體向上機", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-099", "name": "反手槓鈴划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["槓鈴"]},
  {"id": "ex-100", "name": "滑輪高位划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-101", "name": "坐姿划船機", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-102", "name": "窄握高位下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-103", "name": "胸部支撐Ｔ槓划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["槓鈴"]},
  {"id": "ex-104", "name": "寬握滑輪下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-105", "name": "Mag Grip 滑輪下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-106", "name": "反手滑輪下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-107", "name": "啞鈴划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["啞鈴"]},
  {"id": "ex-108", "name": "單臂高位划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-109", "name": "寬握下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-110", "name": "貓式伸展", "muscle": "背部", "muscles": ["背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-111", "name": "胸支撐啞鈴划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["啞鈴"]},
  {"id": "ex-112", "name": "反手引體向上", "muscle": "背部", "muscles": ["背部", "二頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-113", "name": "史密斯機器槓鈴划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-114", "name": "單臂坐姿繩索划船（長拉）", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-115", "name": "潘德雷划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["槓鈴"]},
  {"id": "ex-116", "name": "頸前滑輪下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-117", "name": "滑輪下拉機", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-118", "name": "單臂滑輪划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-119", "name": "架上硬舉", "muscle": "背部", "muscles": ["背部", "下背"], "equipment": ["槓鈴"]},
  {"id": "ex-120", "name": "輔助反手引體向上", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-121", "name": "器械下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-122", "name": "繩索直臂下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-123", "name": "單臂下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-124", "name": "寬握頭後下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-125", "name": "俯身啞鈴划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["啞鈴"]},
  {"id": "ex-126", "name": "前划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-127", "name": "彈力帶引體向上", "muscle": "背部", "muscles": ["背部"], "equipment": ["其他"]},
  {"id": "ex-128", "name": "背部伸展", "muscle": "背部", "muscles": ["背部", "下背"], "equipment": ["徒手訓練"]},
  {"id": "ex-129", "name": "負重引體向上", "muscle": "背部", "muscles": ["背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-130", "name": "頸後下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-131", "name": "反向划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-132", "name": "側向划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-133", "name": "對握引體向上", "muscle": "背部", "muscles": ["背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-134", "name": "海豹划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["槓鈴"]},
  {"id": "ex-135", "name": "划船機", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-136", "name": "胸支撐啞鈴前划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["啞鈴"]},
  {"id": "ex-137", "name": "滾筒放鬆：背部", "muscle": "背部", "muscles": ["背部"], "equipment": ["其他"]},
  {"id": "ex-138", "name": "中段划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-139", "name": "MTS 划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-140", "name": "離心引體向上", "muscle": "背部", "muscles": ["背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-141", "name": "滾筒闊背肌", "muscle": "背部", "muscles": ["背部"], "equipment": ["其他"]},
  {"id": "ex-142", "name": "後三角划船", "muscle": "肩部", "muscles": ["肩部", "背部"], "equipment": ["啞鈴"]},
  {"id": "ex-143", "name": "游泳", "muscle": "背部", "muscles": ["背部", "肩部"], "equipment": ["其他"]},
  {"id": "ex-144", "name": "悍馬機划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-145", "name": "寬握頸前下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-146", "name": "垂直牽引", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-147", "name": "坐姿啞鈴划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["啞鈴"]},
  {"id": "ex-148", "name": "俯身划船機", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-149", "name": "低滑輪", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-150", "name": "負重反手引體向上", "muscle": "背部", "muscles": ["背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-151", "name": "脊椎伸展", "muscle": "背部", "muscles": ["背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-152", "name": "背部", "muscle": "背部", "muscles": ["背部"], "equipment": ["徒手訓練"]},
  {"id": "ex-153", "name": "啞鈴上斜划船飛鳥", "muscle": "背部", "muscles": ["背部", "肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-154", "name": "克羅克划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["啞鈴"]},
  {"id": "ex-155", "name": "滾筒胸椎放鬆", "muscle": "背部", "muscles": ["背部"], "equipment": ["其他"]},
  {"id": "ex-156", "name": "滑雪機", "muscle": "背部", "muscles": ["背部", "腹肌"], "equipment": ["器械"]},
  {"id": "ex-157", "name": "滾筒菱形肌放鬆", "muscle": "背部", "muscles": ["背部"], "equipment": ["其他"]},
  {"id": "ex-158", "name": "彈力帶擴胸", "muscle": "背部", "muscles": ["背部", "肩部"], "equipment": ["其他"]},
  {"id": "ex-159", "name": "戰繩", "muscle": "背部", "muscles": ["背部", "肩部"], "equipment": ["其他"]},
  {"id": "ex-160", "name": "攀岩", "muscle": "其他", "muscles": ["其他", "背部", "前臂"], "equipment": ["其他"]},
  {"id": "ex-161", "name": "柔術", "muscle": "其他", "muscles": ["其他", "背部", "腹肌"], "equipment": ["其他"]},
  {"id": "ex-162", "name": "雪橇拖拉", "muscle": "背部", "muscles": ["背部", "臀部"], "equipment": ["其他"]},
  {"id": "ex-163", "name": "ＴＲＸ 划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["其他"]},
  {"id": "ex-164", "name": "TRX 單臂旋轉划船", "muscle": "背部", "muscles": ["背部"], "equipment": ["其他"]},
  {"id": "ex-165", "name": "站姿啞鈴肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-166", "name": "俯身側平舉器械", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-167", "name": "寬握頸後下拉", "muscle": "背部", "muscles": ["背部"], "equipment": ["器械"]},
  {"id": "ex-168", "name": "史密斯過頭推舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-169", "name": "纜繩 Y 字上舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-170", "name": "維京推舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["槓鈴"]},
  {"id": "ex-171", "name": "頸後推舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["槓鈴"]},
  {"id": "ex-172", "name": "坐姿側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-173", "name": "站姿反向肩部伸展", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-174", "name": "肩部內旋伸展", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-175", "name": "背後肩部伸展", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-176", "name": "繩索面拉", "muscle": "肩部", "muscles": ["肩部", "上斜方肌"], "equipment": ["器械"]},
  {"id": "ex-177", "name": "啞鈴側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-178", "name": "滑輪反向飛鳥", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-179", "name": "肩推機", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-180", "name": "羽球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-181", "name": "反向槓鈴前平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["槓鈴"]},
  {"id": "ex-182", "name": "悍馬式肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-183", "name": "啞鈴肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-184", "name": "反向蝴蝶機飛鳥", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-185", "name": "過頭肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["槓鈴"]},
  {"id": "ex-186", "name": "史密斯機肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-187", "name": "俯身啞鈴側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-188", "name": "側平舉機", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-189", "name": "槓鈴直立划船", "muscle": "肩部", "muscles": ["肩部", "上斜方肌"], "equipment": ["槓鈴"]},
  {"id": "ex-190", "name": "單臂滑輪側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-191", "name": "啞鈴前平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-192", "name": "坐姿啞鈴俯身側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-193", "name": "滑輪前平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-194", "name": "坐姿啞鈴過頭推舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-195", "name": "纜繩側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-196", "name": "阿諾肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-197", "name": "史密斯頸後推舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-198", "name": "靠胸啞鈴後三角飛鳥", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-199", "name": "後三角肌飛鳥", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-200", "name": "肩膀伸展", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-201", "name": "折刀式伏地挺身", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-202", "name": "後三角肌", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-203", "name": "滑輪直立划船", "muscle": "肩部", "muscles": ["肩部", "上斜方肌"], "equipment": ["器械"]},
  {"id": "ex-204", "name": "坐姿過頭推舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["槓鈴"]},
  {"id": "ex-205", "name": "纜繩後三角飛鳥", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-206", "name": "槓片前平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["其他"]},
  {"id": "ex-207", "name": "史密斯機器軍事推舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-208", "name": "單臂滑輪反向飛鳥", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-209", "name": "單臂側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-210", "name": "側向肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-211", "name": "啞鈴直立划船", "muscle": "肩部", "muscles": ["肩部", "上斜方肌"], "equipment": ["啞鈴"]},
  {"id": "ex-212", "name": "啞鈴 Y 字平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-213", "name": "胸部支撐啞鈴側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-214", "name": "站姿肩推機", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-215", "name": "肩外旋", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-216", "name": "站姿側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-217", "name": "滾筒肩部後旋", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["其他"]},
  {"id": "ex-218", "name": "槓鈴前平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["槓鈴"]},
  {"id": "ex-219", "name": "傾斜啞鈴側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-220", "name": "胸支撐啞鈴後三角肌划船", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-221", "name": "單手啞鈴肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-222", "name": "啞鈴前推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-223", "name": "史密斯機直立划船", "muscle": "肩部", "muscles": ["肩部", "上斜方肌"], "equipment": ["器械"]},
  {"id": "ex-224", "name": "彈力帶後三角肌", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["其他"]},
  {"id": "ex-225", "name": "Arsenal 肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-226", "name": "Y字平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-227", "name": "肩部推舉 (掛片式器械)", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-228", "name": "滑輪肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-229", "name": "纜繩 45 度前平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["器械"]},
  {"id": "ex-230", "name": "倒立伏地挺身", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-231", "name": "交替啞鈴肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-232", "name": "開合跳", "muscle": "其他", "muscles": ["其他"], "equipment": ["徒手訓練"]},
  {"id": "ex-233", "name": "壺鈴推舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["其他"]},
  {"id": "ex-234", "name": "肩部", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-235", "name": "彈力帶俯身側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["其他"]},
  {"id": "ex-236", "name": "借力推舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["槓鈴"]},
  {"id": "ex-237", "name": "手臂伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-238", "name": "火箭推", "muscle": "肩部", "muscles": ["肩部", "股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-239", "name": "呂小軍側平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["啞鈴"]},
  {"id": "ex-240", "name": "手臂畫圈伸展", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-241", "name": "抓舉", "muscle": "肩部", "muscles": ["肩部", "股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-242", "name": "拳擊", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-243", "name": "挺舉 (Clean and Jerk)", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["槓鈴"]},
  {"id": "ex-244", "name": "站姿過頭肩部伸展", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-245", "name": "肩部伸展", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-246", "name": "跪姿單臂跨胸伸展", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["徒手訓練"]},
  {"id": "ex-247", "name": "彈力帶前平舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["其他"]},
  {"id": "ex-248", "name": "滾筒肩部後側放鬆", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["其他"]},
  {"id": "ex-249", "name": "彈力帶肩推", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["其他"]},
  {"id": "ex-250", "name": "TRX 反向飛鳥", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["其他"]},
  {"id": "ex-251", "name": "TRX 面拉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["其他"]},
  {"id": "ex-252", "name": "TRX Y 字上舉", "muscle": "肩部", "muscles": ["肩部"], "equipment": ["其他"]},
  {"id": "ex-253", "name": "向後腹肌伸展", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-254", "name": "捲腹", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-255", "name": "坐姿腿後勾", "muscle": "腿後肌群", "muscles": ["腿後肌群"], "equipment": ["器械"]},
  {"id": "ex-256", "name": "臀部（臀肌）伸展", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["徒手訓練"]},
  {"id": "ex-257", "name": "百次呼吸", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-258", "name": "窄距深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-259", "name": "V型深蹲機直腿硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["器械"]},
  {"id": "ex-260", "name": "六角槓硬舉", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-261", "name": "傑克深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-262", "name": "赤字硬舉 (1英吋)", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["槓鈴"]},
  {"id": "ex-263", "name": "側弓步", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-264", "name": "登階運動", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-265", "name": "槓鈴行走弓步蹲", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["槓鈴"]},
  {"id": "ex-266", "name": "皮拉提斯", "muscle": "其他", "muscles": ["其他", "腹肌"], "equipment": ["其他"]},
  {"id": "ex-267", "name": "鳥狗式", "muscle": "臀部", "muscles": ["臀部", "下背"], "equipment": ["徒手訓練"]},
  {"id": "ex-268", "name": "徒手臀推", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["徒手訓練"]},
  {"id": "ex-269", "name": "臀部後踢機", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["器械"]},
  {"id": "ex-270", "name": "後弓步蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-271", "name": "單腿臀橋", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["徒手訓練"]},
  {"id": "ex-272", "name": "高腳杯深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-273", "name": "哈克深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-274", "name": "髖外展", "muscle": "臀部", "muscles": ["臀部", "臀部外側"], "equipment": ["徒手訓練"]},
  {"id": "ex-275", "name": "硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["槓鈴"]},
  {"id": "ex-276", "name": "腿推舉", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-277", "name": "徒手深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-278", "name": "高槓深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-279", "name": "啞鈴寬距深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-280", "name": "弓步蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-281", "name": "跑步機坡度健走", "muscle": "其他", "muscles": ["其他"], "equipment": ["器械"]},
  {"id": "ex-282", "name": "深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-283", "name": "行走弓步蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-284", "name": "保加利亞分腿蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-285", "name": "坐姿腿推", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-286", "name": "羅馬尼亞硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["槓鈴"]},
  {"id": "ex-287", "name": "史密斯深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-288", "name": "按摩球梨狀肌放鬆", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["其他"]},
  {"id": "ex-289", "name": "有氧運動", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-290", "name": "階梯機 (天國的階梯)", "muscle": "其他", "muscles": ["其他", "臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-291", "name": "超人式胸部伸展", "muscle": "胸部", "muscles": ["胸部"], "equipment": ["徒手訓練"]},
  {"id": "ex-292", "name": "Ｖ型深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-293", "name": "臀推機", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["器械"]},
  {"id": "ex-294", "name": "啞鈴直腿硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["啞鈴"]},
  {"id": "ex-295", "name": "直腿硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["槓鈴"]},
  {"id": "ex-296", "name": "髂腰肌伸展", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["徒手訓練"]},
  {"id": "ex-297", "name": "槓鈴臀推", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["槓鈴"]},
  {"id": "ex-298", "name": "啞鈴弓步蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-299", "name": "前頸深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-300", "name": "坡度跑步 (跑步機)", "muscle": "其他", "muscles": ["其他", "股四頭肌", "臀部"], "equipment": ["器械"]},
  {"id": "ex-301", "name": "啞鈴羅馬尼亞硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["啞鈴"]},
  {"id": "ex-302", "name": "健走", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-303", "name": "單腿推舉", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["器械"]},
  {"id": "ex-304", "name": "怪獸臀部訓練機 (Link Outtie)", "muscle": "臀部", "muscles": ["臀部", "臀部外側"], "equipment": ["器械"]},
  {"id": "ex-305", "name": "史密斯機器弓箭步", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["器械"]},
  {"id": "ex-306", "name": "反向 V 型深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-307", "name": "錘擺深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-308", "name": "相撲硬舉", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-309", "name": "分腿蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-310", "name": "啞鈴深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-311", "name": "槓鈴弓步蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-312", "name": "深蹲機", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["器械"]},
  {"id": "ex-313", "name": "橋式", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["徒手訓練"]},
  {"id": "ex-314", "name": "哈克推舉", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-315", "name": "單腳硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["徒手訓練"]},
  {"id": "ex-316", "name": "壺鈴擺盪", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["其他"]},
  {"id": "ex-317", "name": "史密斯羅馬尼亞硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["器械"]},
  {"id": "ex-318", "name": "啞鈴硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["啞鈴"]},
  {"id": "ex-319", "name": "深蹲跳", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-320", "name": "啞鈴行進弓步蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-321", "name": "深蹲推舉機", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-322", "name": "髖關節伸展", "muscle": "臀部", "muscles": ["臀部", "股四頭肌", "腿後肌群"], "equipment": ["徒手訓練"]},
  {"id": "ex-323", "name": "史密斯機器硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["器械"]},
  {"id": "ex-324", "name": "繩索後踢腿 (Cable Leg Kickback)", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["器械"]},
  {"id": "ex-325", "name": "單腳啞鈴硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["啞鈴"]},
  {"id": "ex-326", "name": "半程硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["槓鈴"]},
  {"id": "ex-327", "name": "腰帶深蹲機", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-328", "name": "寬距深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-329", "name": "踏步機", "muscle": "其他", "muscles": ["其他", "股四頭肌", "臀部"], "equipment": ["器械"]},
  {"id": "ex-330", "name": "站姿髖外展", "muscle": "臀部", "muscles": ["臀部", "臀部外側"], "equipment": ["徒手訓練"]},
  {"id": "ex-331", "name": "無腰帶硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["槓鈴"]},
  {"id": "ex-332", "name": "壺鈴深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["其他"]},
  {"id": "ex-333", "name": "啞鈴單腿硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["啞鈴"]},
  {"id": "ex-334", "name": "臀部訓練", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["徒手訓練"]},
  {"id": "ex-335", "name": "啞鈴後弓步蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-336", "name": "史密斯機保加利亞分腿蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-337", "name": "瞬發上博", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-338", "name": "啞鈴登階", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-339", "name": "農夫走路", "muscle": "前臂", "muscles": ["前臂", "上斜方肌"], "equipment": ["啞鈴"]},
  {"id": "ex-340", "name": "橢圓機", "muscle": "其他", "muscles": ["其他", "股四頭肌", "臀部"], "equipment": ["器械"]},
  {"id": "ex-341", "name": "徒手跳躍保加利亞分腿蹲", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["徒手訓練"]},
  {"id": "ex-342", "name": "啞鈴跳躍保加利亞分腿蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-343", "name": "箱式深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-344", "name": "五人制足球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-345", "name": "登山", "muscle": "其他", "muscles": ["其他", "股四頭肌", "臀部"], "equipment": ["其他"]},
  {"id": "ex-346", "name": "反向過度伸展", "muscle": "臀部", "muscles": ["臀部", "下背"], "equipment": ["徒手訓練"]},
  {"id": "ex-347", "name": "抓舉硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["槓鈴"]},
  {"id": "ex-348", "name": "行進側弓步", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-349", "name": "蝦式深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-350", "name": "仰臥對側拉膝伸展", "muscle": "臀部", "muscles": ["臀部", "下背"], "equipment": ["徒手訓練"]},
  {"id": "ex-351", "name": "彈力帶硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["其他"]},
  {"id": "ex-352", "name": "Diagonal", "muscle": "臀部", "muscles": ["臀部", "下背"], "equipment": ["徒手訓練"]},
  {"id": "ex-353", "name": "史密斯機頸前深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-354", "name": "反向哈克深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-355", "name": "波比跳箱", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-356", "name": "動感單車", "muscle": "其他", "muscles": ["其他", "股四頭肌", "臀部"], "equipment": ["器械"]},
  {"id": "ex-357", "name": "骨盆捲動橋式", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["徒手訓練"]},
  {"id": "ex-358", "name": "單腿橋式", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["徒手訓練"]},
  {"id": "ex-359", "name": "哥薩克深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-360", "name": "波比跳遠", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-361", "name": "上博硬舉", "muscle": "臀部", "muscles": ["臀部", "腿後肌群"], "equipment": ["槓鈴"]},
  {"id": "ex-362", "name": "Wall Ball Shot", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["其他"]},
  {"id": "ex-363", "name": "沙袋弓步蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["其他"]},
  {"id": "ex-364", "name": "推雪橇", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["其他"]},
  {"id": "ex-365", "name": "按摩球臀中肌放鬆", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["其他"]},
  {"id": "ex-366", "name": "單車間歇訓練", "muscle": "其他", "muscles": ["其他", "股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-367", "name": "SSB 深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-368", "name": "蹼泳", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-369", "name": "Cable Standing Hip Thrust", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["器械"]},
  {"id": "ex-370", "name": "TRX 保加利亞分腿蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["其他"]},
  {"id": "ex-371", "name": "TRX 深蹲跳", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["其他"]},
  {"id": "ex-372", "name": "TRX 深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["其他"]},
  {"id": "ex-373", "name": "TRX 手槍式深蹲", "muscle": "臀部", "muscles": ["臀部", "股四頭肌"], "equipment": ["其他"]},
  {"id": "ex-374", "name": "騎腳踏車", "muscle": "其他", "muscles": ["其他", "股四頭肌", "腿後肌群"], "equipment": ["其他"]},
  {"id": "ex-375", "name": "雪橇拖曳", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["其他"]},
  {"id": "ex-376", "name": "低槓深蹲", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-377", "name": "坐姿腿部屈伸", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["器械"]},
  {"id": "ex-378", "name": "戶外跑步", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-379", "name": "跑步（跑步機）", "muscle": "其他", "muscles": ["其他", "股四頭肌", "腿後肌群"], "equipment": ["器械"]},
  {"id": "ex-380", "name": "跪姿髖屈肌伸展", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-381", "name": "下半身伸展", "muscle": "股四頭肌", "muscles": ["股四頭肌", "腿後肌群"], "equipment": ["徒手訓練"]},
  {"id": "ex-382", "name": "按摩球髂脛束放鬆", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["其他"]},
  {"id": "ex-383", "name": "按摩球股直肌放鬆", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["其他"]},
  {"id": "ex-384", "name": "單腿伸展", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-385", "name": "四四深蹲", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-386", "name": "大腿（股四頭肌）伸展", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-387", "name": "風扇車", "muscle": "其他", "muscles": ["其他", "股四頭肌", "腿後肌群"], "equipment": ["器械"]},
  {"id": "ex-388", "name": "架上深蹲", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-389", "name": "手槍式深蹲", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-390", "name": "登箱", "muscle": "股四頭肌", "muscles": ["股四頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-391", "name": "啞鈴二頭彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-392", "name": "俯臥腿後彎舉", "muscle": "腿後肌群", "muscles": ["腿後肌群"], "equipment": ["器械"]},
  {"id": "ex-393", "name": "基礎觸趾", "muscle": "腿後肌群", "muscles": ["腿後肌群"], "equipment": ["徒手訓練"]},
  {"id": "ex-394", "name": "俯臥腿後勾", "muscle": "腿後肌群", "muscles": ["腿後肌群"], "equipment": ["器械"]},
  {"id": "ex-395", "name": "早安式屈體", "muscle": "腿後肌群", "muscles": ["腿後肌群", "下背"], "equipment": ["槓鈴"]},
  {"id": "ex-396", "name": "站姿腿後勾", "muscle": "腿後肌群", "muscles": ["腿後肌群"], "equipment": ["器械"]},
  {"id": "ex-397", "name": "腿後側伸展", "muscle": "腿後肌群", "muscles": ["腿後肌群"], "equipment": ["徒手訓練"]},
  {"id": "ex-398", "name": "世界最強伸展", "muscle": "腿後肌群", "muscles": ["腿後肌群"], "equipment": ["徒手訓練"]},
  {"id": "ex-399", "name": "北歐式腿後彎舉", "muscle": "腿後肌群", "muscles": ["腿後肌群"], "equipment": ["徒手訓練"]},
  {"id": "ex-400", "name": "足球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-401", "name": "GHR 挺身 (Glute Ham Raise)", "muscle": "腿後肌群", "muscles": ["腿後肌群"], "equipment": ["器械"]},
  {"id": "ex-402", "name": "硬舉機", "muscle": "腿後肌群", "muscles": ["腿後肌群"], "equipment": ["器械"]},
  {"id": "ex-403", "name": "TRX 腿彎舉", "muscle": "腿後肌群", "muscles": ["腿後肌群"], "equipment": ["其他"]},
  {"id": "ex-404", "name": "交替啞鈴彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-405", "name": "手臂彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-406", "name": "繩索垂式彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["器械"]},
  {"id": "ex-407", "name": "蜘蛛彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-408", "name": "交替啞鈴錘式彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-409", "name": "啞鈴斜向錘式彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-410", "name": "滑輪繩索彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["器械"]},
  {"id": "ex-411", "name": "槓鈴彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-412", "name": "二頭彎舉機", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["器械"]},
  {"id": "ex-413", "name": "啞鈴錘式彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-414", "name": "上斜啞鈴彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-415", "name": "滑輪彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["器械"]},
  {"id": "ex-416", "name": "W 槓彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-417", "name": "滾筒二頭肌放鬆", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["其他"]},
  {"id": "ex-418", "name": "滑輪錘式彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["器械"]},
  {"id": "ex-419", "name": "傳教士彎舉機", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["器械"]},
  {"id": "ex-420", "name": "傳教士彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-421", "name": "啞鈴集中彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-422", "name": "單手啞鈴彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-423", "name": "單手滑輪彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["器械"]},
  {"id": "ex-424", "name": "反手彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-425", "name": "上斜錘式彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-426", "name": "坐姿啞鈴彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-427", "name": "啞鈴傳教士彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-428", "name": "W 槓牧師椅彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-429", "name": "二頭肌", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-430", "name": "拖曳彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-431", "name": "啞鈴侍者彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-432", "name": "貝氏彎舉 (Bayesian Curl)", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["器械"]},
  {"id": "ex-433", "name": "槓片彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["其他"]},
  {"id": "ex-434", "name": "TRX 二頭彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["其他"]},
  {"id": "ex-435", "name": "啞鈴反握集中彎舉", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-436", "name": "啞鈴腕彎舉", "muscle": "前臂", "muscles": ["前臂"], "equipment": ["啞鈴"]},
  {"id": "ex-437", "name": "站姿二頭肌伸展", "muscle": "二頭肌", "muscles": ["二頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-438", "name": "纜繩雙槓撐體", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-439", "name": "JM 推舉", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-440", "name": "三頭肌下拉", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-441", "name": "1CT 窄握臥推", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-442", "name": "滑輪繩索下壓", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-443", "name": "仰臥三頭肌伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-444", "name": "過頭三頭肌伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-445", "name": "滾筒三頭肌放鬆", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["其他"]},
  {"id": "ex-446", "name": "啞鈴過頭三頭肌伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-447", "name": "滑輪三頭下壓", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-448", "name": "滑輪過頭三頭肌伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-449", "name": "滑輪三頭肌伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-450", "name": "啞鈴後踢", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-451", "name": "窄握臥推", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-452", "name": "史密斯機器窄握臥推", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-453", "name": "單手滑輪下壓", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-454", "name": "板凳撐體", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-455", "name": "機械式三頭肌伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-456", "name": "單手啞鈴過頭伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-457", "name": "三頭肌撐體", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-458", "name": "負重雙槓撐體", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-459", "name": "窄距伏地挺身", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-460", "name": "三頭肌", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-461", "name": "滑輪後踢", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-462", "name": "單臂啞鈴後踢", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-463", "name": "滑輪伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-464", "name": "窄距啞鈴臥推", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-465", "name": "坐姿三頭肌伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["啞鈴"]},
  {"id": "ex-466", "name": "窄握臥推 5T2P", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-467", "name": "機械式過頭伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["器械"]},
  {"id": "ex-468", "name": "上斜槓鈴三頭肌伸展 (碎顱者)", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["槓鈴"]},
  {"id": "ex-469", "name": "吊環撐體", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-470", "name": "TRX 三頭肌伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["其他"]},
  {"id": "ex-471", "name": "槓鈴腕彎舉", "muscle": "前臂", "muscles": ["前臂"], "equipment": ["槓鈴"]},
  {"id": "ex-472", "name": "站姿三頭肌伸展", "muscle": "三頭肌", "muscles": ["三頭肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-473", "name": "W槓反手彎舉", "muscle": "前臂", "muscles": ["前臂"], "equipment": ["槓鈴"]},
  {"id": "ex-474", "name": "懸垂 (Dead Hang)", "muscle": "前臂", "muscles": ["前臂"], "equipment": ["徒手訓練"]},
  {"id": "ex-475", "name": "反手腕彎舉", "muscle": "前臂", "muscles": ["前臂"], "equipment": ["啞鈴"]},
  {"id": "ex-476", "name": "前臂", "muscle": "前臂", "muscles": ["前臂"], "equipment": ["徒手訓練"]},
  {"id": "ex-477", "name": "腕力滾筒", "muscle": "前臂", "muscles": ["前臂"], "equipment": ["其他"]},
  {"id": "ex-478", "name": "農夫行", "muscle": "前臂", "muscles": ["前臂", "上斜方肌"], "equipment": ["啞鈴"]},
  {"id": "ex-479", "name": "懸垂抬腿", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-480", "name": "仰臥抬腿", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-481", "name": "捲腹機 (腹部訓練機)", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["器械"]},
  {"id": "ex-482", "name": "棒式", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-483", "name": "死蟲式", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-484", "name": "熊爬式棒式", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-485", "name": "仰臥起坐", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-486", "name": "下斜捲腹", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-487", "name": "健腹輪", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["其他"]},
  {"id": "ex-488", "name": "俄羅斯轉體", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-489", "name": "提膝", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-490", "name": "側棒式", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-491", "name": "空中腳踏車", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-492", "name": "側腹捲腹", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-493", "name": "坐姿轉體", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-494", "name": "腹肌", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-495", "name": "轉臂棒式", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-496", "name": "觸踵捲腹", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-497", "name": "登山者", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-498", "name": "反向捲腹", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-499", "name": "繩索捲腹", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["器械"]},
  {"id": "ex-500", "name": "纜繩伐木式", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["器械"]},
  {"id": "ex-501", "name": "剪刀式踢腿", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-502", "name": "下斜長凳俄羅斯轉體", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-503", "name": "抬膝", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-504", "name": "中空支撐", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-505", "name": "啞鈴捲腹", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["啞鈴"]},
  {"id": "ex-506", "name": "轉體棒式", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-507", "name": "屈膝仰臥起坐", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-508", "name": "負重俄羅斯轉體", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["啞鈴"]},
  {"id": "ex-509", "name": "眼鏡蛇式", "muscle": "下背", "muscles": ["下背", "腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-510", "name": "帕羅夫推舉 (1分鐘)", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["器械"]},
  {"id": "ex-511", "name": "折刀式", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-512", "name": "健身球棒式", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["其他"]},
  {"id": "ex-513", "name": "站姿健腹輪", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["其他"]},
  {"id": "ex-514", "name": "核心訓練", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-515", "name": "龍旗", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["徒手訓練"]},
  {"id": "ex-516", "name": "TRX 伏地挺身收膝", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["其他"]},
  {"id": "ex-517", "name": "TRX 棒式", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["其他"]},
  {"id": "ex-518", "name": "TRX 屈體抬臀", "muscle": "腹肌", "muscles": ["腹肌"], "equipment": ["其他"]},
  {"id": "ex-519", "name": "滾筒側腰放鬆", "muscle": "下背", "muscles": ["下背"], "equipment": ["其他"]},
  {"id": "ex-520", "name": "背部伸展機", "muscle": "下背", "muscles": ["下背"], "equipment": ["器械"]},
  {"id": "ex-521", "name": "超人式", "muscle": "下背", "muscles": ["下背"], "equipment": ["徒手訓練"]},
  {"id": "ex-522", "name": "啞鈴背部伸展", "muscle": "下背", "muscles": ["下背"], "equipment": ["啞鈴"]},
  {"id": "ex-523", "name": "腰部伸展", "muscle": "下背", "muscles": ["下背"], "equipment": ["徒手訓練"]},
  {"id": "ex-524", "name": "超人式停留 (20 秒)", "muscle": "下背", "muscles": ["下背"], "equipment": ["徒手訓練"]},
  {"id": "ex-525", "name": "嬰兒式伸展", "muscle": "下背", "muscles": ["下背"], "equipment": ["徒手訓練"]},
  {"id": "ex-526", "name": "跪姿軀幹旋轉伸展", "muscle": "下背", "muscles": ["下背"], "equipment": ["徒手訓練"]},
  {"id": "ex-527", "name": "側併步", "muscle": "臀部外側", "muscles": ["臀部外側"], "equipment": ["徒手訓練"]},
  {"id": "ex-528", "name": "髖內收 (大腿內側)", "muscle": "大腿內側", "muscles": ["大腿內側"], "equipment": ["器械"]},
  {"id": "ex-529", "name": "蝴蝶式瑜伽伸展", "muscle": "大腿內側", "muscles": ["大腿內側"], "equipment": ["徒手訓練"]},
  {"id": "ex-530", "name": "滾筒髖部與背闊肌伸展", "muscle": "大腿內側", "muscles": ["大腿內側"], "equipment": ["其他"]},
  {"id": "ex-531", "name": "青蛙式伸展", "muscle": "大腿內側", "muscles": ["大腿內側"], "equipment": ["徒手訓練"]},
  {"id": "ex-532", "name": "滾筒放鬆：內收肌", "muscle": "大腿內側", "muscles": ["大腿內側"], "equipment": ["其他"]},
  {"id": "ex-533", "name": "提踵", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["徒手訓練"]},
  {"id": "ex-534", "name": "史密斯機器提踵", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["器械"]},
  {"id": "ex-535", "name": "坐姿提踵", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["器械"]},
  {"id": "ex-536", "name": "坐姿扳腳趾小腿伸展", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["徒手訓練"]},
  {"id": "ex-537", "name": "小腿推舉", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["器械"]},
  {"id": "ex-538", "name": "小腿提踵機", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["器械"]},
  {"id": "ex-539", "name": "按摩球足底放鬆", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["其他"]},
  {"id": "ex-540", "name": "啞鈴提踵", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["啞鈴"]},
  {"id": "ex-541", "name": "滾筒放鬆小腿", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["其他"]},
  {"id": "ex-542", "name": "小腿伸展", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["徒手訓練"]},
  {"id": "ex-543", "name": "跳繩", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["其他"]},
  {"id": "ex-544", "name": "滾筒足底放鬆", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["其他"]},
  {"id": "ex-545", "name": "站姿提踵 (Hammer Strength)", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["器械"]},
  {"id": "ex-546", "name": "騎驢提踵", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["器械"]},
  {"id": "ex-547", "name": "蹲姿後踩小腿伸展", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["徒手訓練"]},
  {"id": "ex-548", "name": "按摩球小腿放鬆", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["其他"]},
  {"id": "ex-549", "name": "滾筒脛前肌放鬆", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["其他"]},
  {"id": "ex-550", "name": "A-Skip (Running Drill)", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["徒手訓練"]},
  {"id": "ex-551", "name": "聳肩", "muscle": "上斜方肌", "muscles": ["上斜方肌"], "equipment": ["槓鈴"]},
  {"id": "ex-552", "name": "史密斯聳肩", "muscle": "上斜方肌", "muscles": ["上斜方肌"], "equipment": ["器械"]},
  {"id": "ex-553", "name": "機器聳肩", "muscle": "上斜方肌", "muscles": ["上斜方肌"], "equipment": ["器械"]},
  {"id": "ex-554", "name": "過頂聳肩", "muscle": "上斜方肌", "muscles": ["上斜方肌"], "equipment": ["槓鈴"]},
  {"id": "ex-555", "name": "啞鈴聳肩", "muscle": "上斜方肌", "muscles": ["上斜方肌"], "equipment": ["啞鈴"]},
  {"id": "ex-556", "name": "滾筒頸部旋轉", "muscle": "上斜方肌", "muscles": ["上斜方肌"], "equipment": ["其他"]},
  {"id": "ex-557", "name": "槓鈴聳肩", "muscle": "上斜方肌", "muscles": ["上斜方肌"], "equipment": ["槓鈴"]},
  {"id": "ex-558", "name": "伸展", "muscle": "其他", "muscles": ["其他"], "equipment": ["徒手訓練"]},
  {"id": "ex-559", "name": "間歇訓練", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-560", "name": "力量訓練", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-561", "name": "功能性力量訓練", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-562", "name": "瑜伽", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-563", "name": "混合健身 (CrossFit)", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-564", "name": "行樓梯", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-565", "name": "高強度間歇訓練 (HIIT)", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-566", "name": "有氧舞蹈", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-567", "name": "交叉訓練", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-568", "name": "高爾夫球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-569", "name": "籃球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-570", "name": "輪椅（步行速度）", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-571", "name": "踢拳", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-572", "name": "網球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-573", "name": "踏板有氧", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-574", "name": "輪椅（跑步速度）", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-575", "name": "手搖單車", "muscle": "其他", "muscles": ["其他"], "equipment": ["器械"]},
  {"id": "ex-576", "name": "匹克球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-577", "name": "乒乓球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-578", "name": "棒球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-579", "name": "武術", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-580", "name": "潛水", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-581", "name": "單板滑雪", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-582", "name": "水上運動", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-583", "name": "體操", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-584", "name": "划艇運動", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-585", "name": "保齡球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-586", "name": "摔角", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-587", "name": "手球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-588", "name": "美式壁球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-589", "name": "滑浪", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-590", "name": "美式足球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-591", "name": "射箭", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-592", "name": "板球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-593", "name": "曲棍球", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-594", "name": "雪上運動", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-595", "name": "越野滑雪", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-596", "name": "帆船運動", "muscle": "其他", "muscles": ["其他"], "equipment": ["其他"]},
  {"id": "ex-597", "name": "B-Skip (Running Drill)", "muscle": "小腿", "muscles": ["小腿"], "equipment": ["徒手訓練"]},
];

export const LEGACY_IDS = {
  "bench-press": "ex-006",
  "incline-bench": "ex-086",
  "db-bench": "ex-018",
  "incline-db-bench": "ex-005",
  "machine-press": "ex-026",
  "db-fly": "ex-021",
  "cable-fly": "ex-013",
  "push-up": "ex-087",
  "dips": "ex-019",
  "deadlift": "ex-275",
  "pull-up": "ex-094",
  "lat-pulldown": "ex-001",
  "barbell-row": "ex-093",
  "seated-row": "ex-003",
  "db-row": "ex-096",
  "face-pull": "ex-176",
  "straight-arm": "ex-095",
  "ohp-bb": "ex-185",
  "ohp-db": "ex-183",
  "machine-shoulder": "ex-179",
  "lateral-raise": "ex-177",
  "front-raise": "ex-191",
  "rear-delt": "ex-199",
  "squat": "ex-282",
  "leg-press": "ex-276",
  "lunge": "ex-280",
  "bulgarian": "ex-284",
  "leg-extension": "ex-377",
  "leg-curl": "ex-392",
  "rdl": "ex-286",
  "calf-raise": "ex-533",
  "body-squat": "ex-277",
  "bb-curl": "ex-411",
  "db-curl": "ex-391",
  "hammer-curl": "ex-413",
  "tricep-pushdown": "ex-440",
  "overhead-tricep": "ex-444",
  "close-pushup": "ex-459",
  "close-grip-bench": "ex-451",
  "plank": "ex-482",
  "crunch": "ex-254",
  "sit-up": "ex-485",
  "russian-twist": "ex-488",
  "dead-bug": "ex-483",
  "mountain-climber": "ex-497",
  "hanging-leg-raise": "ex-479",
  "hip-thrust": "ex-297",
  "glute-bridge": "ex-313",
  "kettlebell-swing": "ex-316",
  "jumping-jack": "ex-232",
  "farmer-carry": "ex-339"
};

export const LEGACY_EXERCISES = [
  {"id": "front-squat", "name": "前蹲", "muscle": "股四頭肌", "muscles": ["股四頭肌", "臀部"], "equipment": ["槓鈴"]},
  {"id": "glute-kickback", "name": "後踢", "muscle": "臀部", "muscles": ["臀部"], "equipment": ["徒手訓練"]},
  {"id": "burpee", "name": "波比", "muscle": "其他", "muscles": ["其他"], "equipment": ["徒手訓練"]},
];

const LEGACY_MUSCLES = {
  "腿部": ["股四頭肌"],
  "手臂": ["二頭肌", "三頭肌"],
  "核心": ["腹肌"],
  "全身": ["其他"],
};

export const PRESETS = [
  {
    "id": "fullbody",
    "name": "全身訓練（每週 3 天）",
    "days": [
      {
        "name": "全身 A",
        "items": [
          {
            "exerciseId": "ex-282",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-006",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-093",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-183",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-482",
            "sets": 3,
            "reps": 30
          }
        ]
      },
      {
        "name": "全身 B",
        "items": [
          {
            "exerciseId": "ex-275",
            "sets": 3,
            "reps": 5
          },
          {
            "exerciseId": "ex-005",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-094",
            "sets": 3,
            "reps": 6
          },
          {
            "exerciseId": "ex-280",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-254",
            "sets": 3,
            "reps": 12
          }
        ]
      },
      {
        "name": "全身 C",
        "items": [
          {
            "exerciseId": "ex-276",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-026",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-001",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-177",
            "sets": 3,
            "reps": 12
          },
          {
            "exerciseId": "ex-488",
            "sets": 3,
            "reps": 12
          }
        ]
      }
    ]
  },
  {
    "id": "fullbody-2",
    "name": "全身訓練（每週 2 天）",
    "days": [
      {
        "name": "全身 A",
        "items": [
          {
            "exerciseId": "ex-282",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-006",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-093",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-183",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-482",
            "sets": 3,
            "reps": 30
          }
        ]
      },
      {
        "name": "全身 B",
        "items": [
          {
            "exerciseId": "ex-275",
            "sets": 3,
            "reps": 5
          },
          {
            "exerciseId": "ex-005",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-094",
            "sets": 3,
            "reps": 6
          },
          {
            "exerciseId": "ex-280",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-254",
            "sets": 3,
            "reps": 12
          }
        ]
      }
    ]
  },
  {
    "id": "ppl",
    "name": "推／拉／腿（每週 3 天）",
    "days": [
      {
        "name": "推力日",
        "items": [
          {
            "exerciseId": "ex-006",
            "sets": 4,
            "reps": 6
          },
          {
            "exerciseId": "ex-185",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-005",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-177",
            "sets": 3,
            "reps": 12
          },
          {
            "exerciseId": "ex-440",
            "sets": 3,
            "reps": 12
          }
        ]
      },
      {
        "name": "拉力日",
        "items": [
          {
            "exerciseId": "ex-275",
            "sets": 3,
            "reps": 5
          },
          {
            "exerciseId": "ex-094",
            "sets": 3,
            "reps": 6
          },
          {
            "exerciseId": "ex-003",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-176",
            "sets": 3,
            "reps": 15
          },
          {
            "exerciseId": "ex-411",
            "sets": 3,
            "reps": 10
          }
        ]
      },
      {
        "name": "腿力日",
        "items": [
          {
            "exerciseId": "ex-282",
            "sets": 4,
            "reps": 6
          },
          {
            "exerciseId": "ex-286",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-276",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-392",
            "sets": 3,
            "reps": 12
          },
          {
            "exerciseId": "ex-533",
            "sets": 3,
            "reps": 15
          }
        ]
      }
    ]
  },
  {
    "id": "upper-lower",
    "name": "上下肢（每週 4 天）",
    "days": [
      {
        "name": "上肢 A",
        "items": [
          {
            "exerciseId": "ex-006",
            "sets": 4,
            "reps": 6
          },
          {
            "exerciseId": "ex-093",
            "sets": 4,
            "reps": 6
          },
          {
            "exerciseId": "ex-183",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-094",
            "sets": 3,
            "reps": 6
          },
          {
            "exerciseId": "ex-440",
            "sets": 3,
            "reps": 12
          },
          {
            "exerciseId": "ex-391",
            "sets": 3,
            "reps": 12
          }
        ]
      },
      {
        "name": "下肢 A",
        "items": [
          {
            "exerciseId": "ex-282",
            "sets": 4,
            "reps": 6
          },
          {
            "exerciseId": "ex-286",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-276",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-392",
            "sets": 3,
            "reps": 12
          },
          {
            "exerciseId": "ex-533",
            "sets": 4,
            "reps": 12
          }
        ]
      },
      {
        "name": "上肢 B",
        "items": [
          {
            "exerciseId": "ex-005",
            "sets": 4,
            "reps": 8
          },
          {
            "exerciseId": "ex-003",
            "sets": 4,
            "reps": 8
          },
          {
            "exerciseId": "ex-177",
            "sets": 3,
            "reps": 12
          },
          {
            "exerciseId": "ex-001",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-444",
            "sets": 3,
            "reps": 12
          },
          {
            "exerciseId": "ex-413",
            "sets": 3,
            "reps": 12
          }
        ]
      },
      {
        "name": "下肢 B",
        "items": [
          {
            "exerciseId": "front-squat",
            "sets": 4,
            "reps": 6
          },
          {
            "exerciseId": "ex-297",
            "sets": 3,
            "reps": 8
          },
          {
            "exerciseId": "ex-280",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-377",
            "sets": 3,
            "reps": 12
          },
          {
            "exerciseId": "ex-533",
            "sets": 4,
            "reps": 12
          }
        ]
      }
    ]
  },
  {
    "id": "home",
    "name": "居家徒手（每週 3 天）",
    "days": [
      {
        "name": "推力日",
        "items": [
          {
            "exerciseId": "ex-087",
            "sets": 4,
            "reps": 12
          },
          {
            "exerciseId": "ex-459",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-482",
            "sets": 3,
            "reps": 40
          },
          {
            "exerciseId": "ex-497",
            "sets": 3,
            "reps": 20
          }
        ]
      },
      {
        "name": "下肢日",
        "items": [
          {
            "exerciseId": "ex-277",
            "sets": 4,
            "reps": 15
          },
          {
            "exerciseId": "ex-280",
            "sets": 3,
            "reps": 12
          },
          {
            "exerciseId": "ex-313",
            "sets": 3,
            "reps": 15
          },
          {
            "exerciseId": "ex-533",
            "sets": 3,
            "reps": 20
          }
        ]
      },
      {
        "name": "核心與全身",
        "items": [
          {
            "exerciseId": "ex-254",
            "sets": 3,
            "reps": 15
          },
          {
            "exerciseId": "ex-488",
            "sets": 3,
            "reps": 20
          },
          {
            "exerciseId": "ex-483",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "burpee",
            "sets": 3,
            "reps": 10
          },
          {
            "exerciseId": "ex-232",
            "sets": 3,
            "reps": 30
          }
        ]
      }
    ]
  }
];

export function exerciseMuscles(item) {
  if (!item) return [];
  const raw = Array.isArray(item.muscles) && item.muscles.length ? item.muscles : (item.muscle ? [item.muscle] : []);
  return [...new Set(raw.flatMap((muscle) => LEGACY_MUSCLES[muscle] || [muscle]))];
}

const SECOND_LAYER = FILTERS;
const LEGACY_EQUIPMENT = {
  "滑輪機": "器械",
  "機械式": "器械",
  "史密斯機器": "器械",
  "有氧運動": "其他",
};

const OTHER_NAME_MARKERS = [
  "壺鈴", "沙袋", "Wall Ball", "槓片", "TRX", "ＴＲＸ", "彈力帶", "滾筒", "按摩球",
  "雪橇", "戰繩", "跳繩", "健身球", "健腹輪", "羽球", "球拍", "輪椅",
  "足球", "籃球", "網球", "棒球", "手球", "板球", "曲棍球", "保齡球", "高爾夫",
  "匹克球", "乒乓球", "壁球", "游泳", "蹼泳", "潛水", "滑浪", "帆船", "划艇",
  "滑雪", "攀岩", "柔術", "拳擊", "踢拳", "武術", "摔角", "體操", "瑜伽",
  "皮拉提斯", "健走", "戶外跑步", "登山", "騎腳踏車", "水上運動", "雪上運動",
  "射箭", "有氧運動", "間歇訓練", "力量訓練", "交叉訓練", "有氧舞蹈", "踏板有氧",
];

export function inferEquipment(name) {
  const text = String(name || "");
  if (text.includes("啞鈴")) return ["啞鈴"];
  if (text.includes("槓鈴") || text.includes("W槓") || text.includes("W 槓") || text.includes("六角槓") || text.includes("Ｔ槓")) return ["槓鈴"];
  if (OTHER_NAME_MARKERS.some((marker) => text.includes(marker))) return ["其他"];
  if (
    text.includes("史密斯")
    || text.includes("滑輪")
    || text.includes("纜繩")
    || text.includes("繩索")
    || text.includes("機械")
    || text.includes("器械")
    || (text.includes("機") && !text.includes("轟炸機"))
  ) return ["器械"];
  return ["徒手訓練"];
}

export function exerciseEquipment(item) {
  const stored = Array.isArray(item?.equipment) ? item.equipment : [];
  const mapped = stored
    .map((tag) => (SECOND_LAYER.includes(tag) ? tag : LEGACY_EQUIPMENT[tag]))
    .filter(Boolean);
  if (mapped.length) return [mapped[0]];
  return inferEquipment(item?.name);
}

export const EXERCISE_CATEGORIES = {
  "爆發力": [
    "ex-042",
    "ex-070",
    "ex-236",
    "ex-238",
    "ex-241",
    "ex-243",
    "ex-316",
    "ex-319",
    "ex-337",
    "ex-341",
    "ex-342",
    "ex-347",
    "ex-355",
    "ex-360",
    "ex-361",
    "ex-371",
    "burpee",
    "ex-362"
  ],
  "核心": [
    "ex-253",
    "ex-254",
    "ex-257",
    "ex-266",
    "ex-267",
    "ex-339",
    "ex-346",
    "ex-478",
    "ex-479",
    "ex-480",
    "ex-481",
    "ex-482",
    "ex-483",
    "ex-484",
    "ex-485",
    "ex-486",
    "ex-487",
    "ex-488",
    "ex-489",
    "ex-490",
    "ex-491",
    "ex-492",
    "ex-493",
    "ex-494",
    "ex-495",
    "ex-496",
    "ex-497",
    "ex-498",
    "ex-499",
    "ex-500",
    "ex-501",
    "ex-502",
    "ex-503",
    "ex-504",
    "ex-505",
    "ex-506",
    "ex-507",
    "ex-508",
    "ex-509",
    "ex-510",
    "ex-511",
    "ex-512",
    "ex-513",
    "ex-514",
    "ex-515",
    "ex-516",
    "ex-517",
    "ex-518",
    "ex-520",
    "ex-521",
    "ex-522",
    "ex-524"
  ],
  "伸展": [
    "ex-016",
    "ex-017",
    "ex-039",
    "ex-052",
    "ex-063",
    "ex-082",
    "ex-088",
    "ex-089",
    "ex-110",
    "ex-128",
    "ex-137",
    "ex-141",
    "ex-151",
    "ex-155",
    "ex-157",
    "ex-173",
    "ex-174",
    "ex-175",
    "ex-200",
    "ex-217",
    "ex-237",
    "ex-240",
    "ex-244",
    "ex-245",
    "ex-246",
    "ex-248",
    "ex-253",
    "ex-256",
    "ex-288",
    "ex-291",
    "ex-296",
    "ex-350",
    "ex-365",
    "ex-380",
    "ex-381",
    "ex-382",
    "ex-383",
    "ex-384",
    "ex-386",
    "ex-393",
    "ex-397",
    "ex-398",
    "ex-417",
    "ex-437",
    "ex-445",
    "ex-472",
    "ex-509",
    "ex-519",
    "ex-523",
    "ex-525",
    "ex-526",
    "ex-529",
    "ex-530",
    "ex-531",
    "ex-532",
    "ex-536",
    "ex-539",
    "ex-541",
    "ex-542",
    "ex-544",
    "ex-547",
    "ex-548",
    "ex-549",
    "ex-556",
    "ex-558",
    "ex-562"
  ],
  "有氧": [
    "ex-079",
    "ex-080",
    "ex-135",
    "ex-143",
    "ex-156",
    "ex-232",
    "ex-281",
    "ex-289",
    "ex-290",
    "ex-300",
    "ex-302",
    "ex-329",
    "ex-340",
    "ex-345",
    "ex-356",
    "ex-366",
    "ex-368",
    "ex-374",
    "ex-378",
    "ex-379",
    "ex-387",
    "ex-543",
    "ex-559",
    "ex-564",
    "ex-565",
    "ex-566",
    "ex-567",
    "ex-570",
    "ex-573",
    "ex-574",
    "ex-575",
    "ex-584",
    "ex-595",
    "ex-042",
    "ex-180",
    "ex-242",
    "ex-344",
    "ex-355",
    "ex-360",
    "ex-400",
    "ex-497",
    "ex-569",
    "ex-571",
    "ex-572",
    "ex-576",
    "ex-577",
    "ex-587",
    "ex-588",
    "ex-590",
    "ex-593",
    "burpee",
    "ex-160",
    "ex-161",
    "ex-550",
    "ex-568",
    "ex-578",
    "ex-579",
    "ex-580",
    "ex-581",
    "ex-582",
    "ex-583",
    "ex-585",
    "ex-586",
    "ex-589",
    "ex-591",
    "ex-592",
    "ex-594",
    "ex-596",
    "ex-597"
  ]
};

const CATEGORY_BY_ID = (() => {
  const map = new Map();
  for (const [category, ids] of Object.entries(EXERCISE_CATEGORIES)) {
    for (const id of ids) {
      const list = map.get(id) || [];
      list.push(category);
      map.set(id, list);
    }
  }
  return map;
})();

export function exerciseCategories(item) {
  if (!item) return [];
  if (Array.isArray(item.categories) && item.categories.length) return item.categories;
  return CATEGORY_BY_ID.get(item.id) || [];
}

export function canonicalExerciseId(id) {
  return LEGACY_IDS[id] || id;
}

export function findExercise(id, customExercises = []) {
  const preserved = LEGACY_EXERCISES.find((item) => item.id === id);
  if (preserved) return preserved;
  const resolved = canonicalExerciseId(id);
  return EXERCISES.find((item) => item.id === resolved)
    || customExercises.find((item) => item.id === id)
    || { id, name: "已移除的動作", muscle: "其他", muscles: ["其他"], equipment: [] };
}
