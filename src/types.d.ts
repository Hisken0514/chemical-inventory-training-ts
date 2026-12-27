// 資料檔、room.wasm、畫面元素與瀏覽器 API 的型別宣告。這個檔只有型別，不會產生任何 JavaScript。

type Vec3 = [number, number, number];
/** 取景範圍或方框 [左, 下, 右, 上] */
type Box = number[];

// ---- sds.json
interface SdsItem {
  id: string;
  name: string;
  en: string;
  cas: string;
  un: string;
  cls: string;
  signal: string;
  pictos: string[];
  label: string;
  use: string;
  hazards: string[];
  precautions: string[];
  comp: string;
  firstAid: Record<string, string>;
  fire: string;
  spill: string;
  handling: string;
  storage: string;
  ppe: string;
  props: Record<string, string>;
  supplier: string;
}

interface SdsData {
  note: string;
  items: SdsItem[];
}

// ---- scene/meta.json
interface Meta {
  textures: string[];
  groups: { name: string; title: string; desc: string; sds?: string }[];
  camera: { pos: Vec3; yaw: number; pitch: number };
  bounds: { min: Vec3; max: Vec3 };
  lights: Vec3[];
}

// ---- 第 1 關：化學品與容器
type ViewName = "rack" | "drums";
type LawId = "alcohol" | "petro1w" | "oxidizer";

interface Law {
  group: number;
  name: string;
  limit: number;
  unit: "L" | "kg";
}

interface Chem {
  id: string;
  name: string;
  /** 瓶身或桶身的顏色名稱 */
  look: string;
  law: LawId;
  bottleColor?: Vec3;
  drumColor?: Vec3;
  /** 置物架上要放的瓶子編號 */
  bottles: string[];
  clue?: string;
  why?: string;
}

/** 現場的一個容器 */
interface Item {
  name: string;
  chem: Chem;
  color: Vec3 | undefined;
  view: ViewName;
  liters: number;
}

type Part = "group" | "amount" | "over";
type Answer = Partial<Record<"count" | Part, boolean>>;

/** 存在 localStorage 的進度 */
interface Progress {
  step: number;
  view: ViewName;
  picked: string[];
  hints: number;
  answers: Record<string, Answer>;
  openId: string | undefined;
  read: string[];
  part: number;
  /** [容器名稱, 化學品 id] */
  items: [string, string][];
}

interface Goal {
  no: string;
  title: string;
  /** 要放標籤圖的化學品 id */
  chem?: string;
  steps: string[];
  ok: string;
}

// ---- 第 2 關
type MapState = "missing" | "there" | "no";

interface Brief {
  goal: string;
  tip: string;
  steps: string[];
}

/** 要在配置圖上點出位置的題目 */
interface Spot {
  zone: string;
  chem?: string;
  title: string;
  why: string;
  clues: string[];
}

// ---- 3D 場景
/** 一個繪製項目 */
interface Piece {
  /** 在繪製表裡的位置 */
  o?: number;
  name: string;
  start: number;
  count: number;
  mat: number;
  m: Float32Array;
  only?: ViewName;
}

/** 這一局要擺的容器 */
interface Container {
  name: string;
  label: string;
  color: Vec3 | undefined;
}

interface Zoom {
  s: number;
  x: number;
  y: number;
  max: number;
}

interface Camera {
  eye: number[];
  dir: number;
  plane: number;
}

// ---- room.wasm 匯出的函式（只列用得到的）
interface RoomExports {
  memory: WebAssembly.Memory;
  alloc(size: number): number;
  load(ptr: number, len: number): number;
  frame(dt: number, aspect: number, strafe: number, forward: number, lift: number): void;
  shadow_matrix(x: number, y: number, z: number): number;
  verts_ptr(): number;
  verts_len(): number;
  inds_ptr(): number;
  inds_len(): number;
  mats_ptr(): number;
  draw_ptr(): number;
  draw_count(): number;
}

// ---- index.html 裡需要特定型別的元素，其他的都當一般 HTMLElement
interface PageElements {
  c: HTMLCanvasElement;
  "load-bar": HTMLProgressElement;
  "task-img": HTMLImageElement;
  doc: HTMLDialogElement;
  judge: HTMLDialogElement;
  result: HTMLDialogElement;
  menu: HTMLDialogElement;
  brief: HTMLDialogElement;
  task: HTMLDialogElement;
  lv: HTMLDialogElement;
  clear: HTMLDialogElement;
  ref: HTMLDialogElement;
  fullhelp: HTMLDialogElement;
}

type PageElement<K extends string> = K extends keyof PageElements ? PageElements[K] : HTMLElement;

// ---- 非標準／舊版瀏覽器 API
interface HTMLElement {
  webkitRequestFullscreen?: () => void;
}

interface Document {
  webkitExitFullscreen?: () => void;
  readonly webkitFullscreenElement?: Element | null;
}

interface Navigator {
  readonly standalone?: boolean;
}
