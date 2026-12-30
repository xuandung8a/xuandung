/**
 * Kiểm tra ảnh chân dung theo tiêu chuẩn ảnh thẻ, chạy ngay trên máy khách bằng MediaPipe:
 * - FaceLandmarker: 478 điểm trên mặt, góc đầu, mắt mở, miệng khép.
 * - Selfie multiclass segmenter: phân vùng tóc, da mặt, da người, quần áo, vật khác để phát hiện che khuất.
 * Thư viện và mô hình nằm trong public/mediapipe. Đây là kiểm tra chất lượng ảnh, không chống giả mạo (liveness).
 */
import type { FaceLandmarker, ImageSegmenter, NormalizedLandmark, PoseLandmarker } from '@mediapipe/tasks-vision';
import { measure, type Box, type FaceInfo, type Pt } from './imageTools';

/** Ngưỡng chấm. Tăng giảm ở đây nếu thấy quá chặt hoặc quá lỏng. */
const LIMIT = {
  faceMin: 0.42, // chiều cao mặt (trán đến cằm) so với chiều cao khung: 42% đến 56%, chụp trực tiếp và tải ảnh lên giống nhau
  faceTiny: 0.18, // nhỏ hơn mức này thì luôn chặn vì cắt ảnh sẽ vỡ nét
  faceMax: 0.56,
  offCenter: 0.06, // tâm mặt phải gần trục giữa khung (lệch quá 8% bề ngang thì báo)
  roll: 10, // độ nghiêng đầu sang bên (độ)
  yaw: 20, // độ quay mặt sang bên
  pitch: 25, // độ ngẩng, cúi
  blink: 0.5,
  gaze: 0.62,
  jawOpen: 0.12,
  lipGap: 0.035,
  jawOpenUpload: 0.18, // ảnh tải lên: môi dày khép lại vẫn hở nhẹ ở điểm đo nên nới hơn chụp trực tiếp
  lipGapUpload: 0.05,
  smile: 0.45,
  // chỉ chặn ánh sáng quá xấu; mức vừa phải thì bước xử lý ảnh tự cân bằng lại
  dark: 60,
  bright: 225,
  glare: 0.06, // phần da mặt bị cháy trắng
  // hai mục dưới có hai mức: quá mức "nhắc" thì cảnh báo nhưng vẫn cho chụp, quá mức "chặn" mới không cho
  unevenWarn: 40,
  unevenBlock: 80, // chênh lệch lớn mới chặn; mức vừa phải được cân bằng tự động ở bước xử lý
  blurWarn: 14, // độ nét thấp hơn mức này; webcam laptop thường cho hình mềm
  blurBlock: 4,
  blurWarnUpload: 12, // ảnh tải lên: chỉ cảnh báo khi mờ rõ; ảnh webcam thiếu sáng bình thường cũng chỉ đo được khoảng 20
  hat: 0.2,
  hairOnBrow: 0.45,
  hairOnForeheadEdge: 0.35,
  hairOnEye: 0.22,
  glasses: 0.1,
  earSkin: 0.08,
  noseOff: 0.09, // mũi lệch khỏi trục giữa hai bên mặt (theo bề rộng mặt)
  frown: 0.55, // nhăn trán, nhíu mày, nhăn mũi (điểm biểu cảm của mô hình)
  squint: 0.55, // nheo mắt
  bodyOff: 0.2, // thân người lệch khỏi trục mặt (theo chiều cao mặt)
  shoulderUpload: 0.1, // ảnh tải lên: độ dốc hai vai (dy/dx) từ mức này trở lên thì cảnh báo, khoảng 6 độ
  shoulderAngle: 0.18, // độ dốc đường nối hai vai (dy/dx, khoảng 10 độ); vai nằm sát mép khung nên mô hình dao động, không đặt thấp hơn
  headOverShoulders: 0.18,
  neckGap: 0.15, // khoảng từ cằm tới khớp vai, theo chiều cao mặt; nhỏ hơn là thụt cổ, rụt vai // đầu lệch khỏi giữa hai vai (theo bề rộng vai)
  bodyNarrow: 1.25, // bề ngang vai so với bề rộng mặt; chỉ báo khi người quay nghiêng rõ (ngồi thẳng thường 1,8-2,6, tùy khoảng cách)
  backlit: 35, // nền sáng hơn mặt quá mức này (thang 0..255) là ngược sáng
  shoulderTilt: 0.1, // hai vai lệch nhau quá mức này (theo chiều cao mặt) thì không cho chụp trực tiếp
  guideTol: 1.06, // khi chụp trực tiếp: mọi điểm viền mặt phải nằm trong vòng oval hướng dẫn, sai số 6%
  offCenterBlock: 0.12, // ảnh tải lên: mặt vẫn lệch quá mức này (so với bề rộng khung) sau khi dịch khung thì chặn
  earGearBlock: 0.15, // ảnh tải lên: mức che tai đủ lớn mới chặn hẳn
  earGear: 0.04, // phần vùng tai bị nhận là vật khác (tai nghe, khuyên to...)
  // quét cả khuôn mặt tìm vật che
  coverLabel: 0.18, // phần mặt bị mô hình nhận là nền, da thân, quần áo, vật khác
  coverChroma: 26, // lệch màu so với da (Cb, Cr)
  coverBlob: 0.04, // mảng liền khác thường lớn hơn mức này so với diện tích xét
};

/** Khi chụp trực tiếp thì đòi đứng xa hơn và giữ camera ngang mắt hơn, để mặt không bị méo. */
const LIVE = { faceMax: 0.56, pitch: 12, roll: 3.5, yaw: 7, smile: 0.3, jawOpen: 0.12, noseOff: 0.08 };

export const RULES = [
  ['one', 'Một khuôn mặt trong ảnh'],
  ['position', 'Khuôn mặt đúng vị trí'],
  ['straight', 'Đầu thẳng, vai ngang, nhìn trực diện'],
  ['eyes', 'Mở mắt, nhìn vào camera'],
  ['mouth', 'Khép miệng, nét mặt bình thường'],
  ['light', 'Ánh sáng vừa và đều'],
  ['sharp', 'Ảnh rõ nét'],
  ['head', 'Không đội mũ, khăn, thấy đủ tóc'],
  ['brows', 'Tóc không che lông mày, mắt'],
  ['clear', 'Không có vật che mặt, mũi, miệng'],
  ['glasses', 'Không đeo kính'],
  ['ears', 'Thấy rõ hai tai'],
] as const;

export type RuleId = (typeof RULES)[number][0];
export interface Rule {
  id: RuleId;
  label: string;
  /** null: chưa xét được vì chưa có đúng một khuôn mặt */
  ok: boolean | null;
  /** cách sửa khi chưa đạt */
  message?: string;
  /** đạt nhưng nên cải thiện */
  warning?: string;
}
export interface QualityReport {
  rules: Rule[];
  passed: boolean;
  face: FaceInfo | null;
}

interface Models {
  landmarker: FaceLandmarker;
  segmenter: ImageSegmenter;
  /** nhận diện tư thế (vai, cổ). Không tải được thì null và dùng phân vùng ảnh thay thế. */
  pose: PoseLandmarker | null;
}

const ASSETS = '/mediapipe';
let models: Promise<Models> | null = null;

/** Hộ chiếu và visa bị trả lại là chuyện lớn, nên mọi mục đều phải đạt. */
export const isStrictDoc = (docId?: string | null) => docId === 'visa' || docId === 'passport';

export function loadFaceModels(): Promise<Models> {
  models ??= (async () => {
    const { FilesetResolver, FaceLandmarker, ImageSegmenter, PoseLandmarker } = await import('@mediapipe/tasks-vision');
    const files = await FilesetResolver.forVisionTasks(`${ASSETS}/wasm`);
    // tạo lần lượt vì hai tác vụ dùng chung bộ nạp WASM
    const landmarker = await FaceLandmarker.createFromOptions(files, {
      baseOptions: { modelAssetPath: `${ASSETS}/face_landmarker.task` },
      runningMode: 'IMAGE',
      numFaces: 2,
      outputFaceBlendshapes: true,
      outputFacialTransformationMatrixes: true,
    });
    const segmenter = await ImageSegmenter.createFromOptions(files, {
      baseOptions: { modelAssetPath: `${ASSETS}/selfie_multiclass_256x256.tflite` },
      runningMode: 'IMAGE',
      outputCategoryMask: true,
      outputConfidenceMasks: false,
    });
    const pose = await PoseLandmarker.createFromOptions(files, {
      baseOptions: { modelAssetPath: `${ASSETS}/pose_landmarker_lite.task` },
      runningMode: 'IMAGE',
      numPoses: 1,
    }).catch(() => null);
    return { landmarker, segmenter, pose };
  })().catch((e: unknown) => {
    models = null; // cho phép thử tải lại lần sau
    throw e;
  });
  return models;
}

// nhãn của mô hình phân vùng
const BG = 0;
const HAIR = 1;
const BODY = 2;
const SKIN = 3;
const CLOTHES = 4;
const OTHER = 5;

const OVAL = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109];
const BROWS = [
  { upper: [70, 63, 105, 66, 107], lower: [46, 53, 52, 65, 55] },
  { upper: [300, 293, 334, 296, 336], lower: [276, 283, 282, 295, 285] },
];

const canvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
};

function inside(p: Pt, poly: Pt[]) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i];
    const b = poly[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) hit = !hit;
  }
  return hit;
}

/** Các điểm lấy mẫu rải đều trong một đa giác. */
function samplesIn(poly: Pt[], n = 18): Pt[] {
  const xs = poly.map((p) => p.x);
  const ys = poly.map((p) => p.y);
  const x0 = Math.min(...xs);
  const y0 = Math.min(...ys);
  const dx = (Math.max(...xs) - x0) / n;
  const dy = (Math.max(...ys) - y0) / n;
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const p = { x: x0 + (i + 0.5) * dx, y: y0 + (j + 0.5) * dy };
      if (inside(p, poly)) out.push(p);
    }
  }
  return out;
}

const disk = (c: Pt, r: number): Pt[] => {
  const out: Pt[] = [];
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (i * i + j * j <= 9) out.push({ x: c.x + (i / 3) * r, y: c.y + (j / 3) * r });
  return out;
};

const rect = (x0: number, y0: number, x1: number, y1: number): Pt[] => [
  { x: x0, y: y0 },
  { x: x1, y: y0 },
  { x: x1, y: y1 },
  { x: x0, y: y1 },
];

/** Phân vùng một ô vuông quanh đầu (nét hơn nhiều so với phân vùng cả khung). */
function segmentHead(segmenter: ImageSegmenter, src: HTMLCanvasElement, box: Box) {
  const side = Math.max(box.w, box.h) * 2.1;
  const left = box.x + box.w / 2 - side / 2;
  const top = box.y + box.h * 0.45 - side / 2;
  const size = 384;
  const crop = canvas(size, size);
  crop.getContext('2d')?.drawImage(src, left, top, side, side, 0, 0, size, size);
  const res = segmenter.segment(crop);
  const mask = res.categoryMask;
  if (!mask) {
    res.close();
    throw new Error('segment');
  }
  const data = Uint8Array.from(mask.getAsUint8Array());
  const mw = mask.width;
  const mh = mask.height;
  res.close();
  /** nhãn tại một điểm của ảnh gốc; ngoài ảnh coi như nền */
  return (p: Pt) => {
    if (p.x < 0 || p.y < 0 || p.x >= src.width || p.y >= src.height) return BG;
    const x = Math.min(mw - 1, Math.max(0, Math.floor(((p.x - left) / side) * mw)));
    const y = Math.min(mh - 1, Math.max(0, Math.floor(((p.y - top) / side) * mh)));
    return data[y * mw + x];
  };
}

/** Độ sáng của vùng da trong khuôn mặt, tách nửa trái và nửa phải. */
function faceLight(src: HTMLCanvasElement, box: Box, oval: Pt[], at: (p: Pt) => number) {
  const w = 90;
  const h = Math.max(1, Math.round((w * box.h) / box.w));
  const c = canvas(w, h);
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('canvas');
  ctx.drawImage(src, box.x, box.y, box.w, box.h, 0, 0, w, h);
  const d = ctx.getImageData(0, 0, w, h).data;
  const sum = [0, 0];
  const count = [0, 0];
  let glare = 0;
  for (let y = 0; y < h; y += 2) {
    for (let x = 0; x < w; x += 2) {
      const p = { x: box.x + ((x + 0.5) / w) * box.w, y: box.y + ((y + 0.5) / h) * box.h };
      if (!inside(p, oval) || at(p) !== SKIN) continue;
      const i = (y * w + x) * 4;
      const v = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      const side = x < w / 2 ? 0 : 1;
      sum[side] += v;
      count[side]++;
      if (v > 243) glare++;
    }
  }
  const n = count[0] + count[1];
  if (!n) return null;
  return {
    mean: (sum[0] + sum[1]) / n,
    glare: glare / n,
    // mỗi nửa phải có đủ điểm da mới so sánh, nếu không (tóc, râu, khẩu độ nhận da lệch) sẽ báo nhầm
    uneven: count[0] >= 0.25 * n && count[1] >= 0.25 * n ? Math.abs(sum[0] / count[0] - sum[1] / count[1]) : 0,
  };
}

/**
 * Mặc định chỉ chặn lỗi nặng (không thấy mặt, nhiều người, nghiêng đầu, nhắm mắt, vật che mặt,
 * quá tối, quá chói, quá mờ); các mục còn lại chỉ nhắc. strict: mục nào chưa đạt cũng chặn.
 */
/**
 * Quét trán, sống mũi, má, cằm (bỏ vùng mắt, lông mày, môi, lỗ mũi) để tìm vật che:
 * phần mô hình không nhận là da mặt, và mảng liền có màu hoặc độ sáng khác hẳn da.
 */
function faceCover(src: HTMLCanvasElement, box: Box, allowed: (p: Pt) => boolean, upperLimit: number, at: (p: Pt) => number) {
  const w = 80;
  const h = Math.max(1, Math.round((w * box.h) / box.w));
  const c = canvas(w, h);
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('canvas');
  ctx.drawImage(src, box.x, box.y, box.w, box.h, 0, 0, w, h);
  const d = ctx.getImageData(0, 0, w, h).data;

  const cells: { i: number; label: number; upper: boolean; y: number; cb: number; cr: number }[] = [];
  for (let gy = 0; gy < h; gy++) {
    for (let gx = 0; gx < w; gx++) {
      const p = { x: box.x + ((gx + 0.5) / w) * box.w, y: box.y + ((gy + 0.5) / h) * box.h };
      if (!allowed(p)) continue;
      const i = gy * w + gx;
      const [r, g, b] = [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]];
      cells.push({
        i,
        label: at(p),
        upper: p.y < upperLimit,
        y: 0.299 * r + 0.587 * g + 0.114 * b,
        cb: -0.169 * r - 0.331 * g + 0.5 * b,
        cr: 0.5 * r - 0.419 * g - 0.081 * b,
      });
    }
  }
  const skin = cells.filter((x) => x.label === SKIN);
  if (!cells.length || !skin.length) return { notSkin: 0, blob: 0 };
  const median = (v: number[]) => v.sort((a, b) => a - b)[Math.floor(v.length / 2)];
  const my = median(skin.map((x) => x.y));
  const mcb = median(skin.map((x) => x.cb));
  const mcr = median(skin.map((x) => x.cr));

  const odd = new Uint8Array(w * h);
  let notSkin = 0;
  for (const x of cells) {
    if (x.label !== SKIN && x.label !== HAIR) notSkin++;
    if (x.label === HAIR) continue; // tóc đã có mục riêng
    const dist = Math.hypot(x.cb - mcb, x.cr - mcr);
    // vệt bóng sáng trên da cũng nhạt màu, chỉ tính khi lệch hẳn
    const colour = dist > LIMIT.coverChroma && !(x.y > 225 && dist < 36);
    const white = x.y > 200 && x.y > my * 1.5;
    // nửa dưới mặt có thể có râu nên không xét mảng tối ở đó
    const black = x.upper && x.y < my * 0.45;
    if (colour || white || black) odd[x.i] = 1;
  }

  // mảng liền lớn nhất; đốm nhỏ như nốt ruồi, mụn không tính
  let largest = 0;
  for (const start of cells) {
    if (odd[start.i] !== 1) continue;
    let size = 0;
    const stack = [start.i];
    odd[start.i] = 2;
    while (stack.length) {
      const i = stack.pop()!;
      size++;
      const x = i % w;
      for (const n of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) {
        if (n >= 0 && n < odd.length && odd[n] === 1) {
          odd[n] = 2;
          stack.push(n);
        }
      }
    }
    largest = Math.max(largest, size);
  }
  return { notSkin: notSkin / cells.length, blob: largest / cells.length };
}

/** Vòng oval hướng dẫn trong khung camera (CameraDialog), tính theo tỉ lệ khung: tâm ở 40% chiều cao, bán kính ngang 0.205 và dọc 0.3 chiều cao khung. */
const GUIDE = { cy: 0.375, rx: 0.225, ry: 0.275 };

// chụp trực tiếp: mô hình tư thế nặng nên chỉ chạy ở nhịp chẵn, nhịp lẻ dùng lại kết quả gần nhất
let poseTick = 0;
let poseLast: NormalizedLandmark[] | undefined;

export async function analyzeFace(src: HTMLCanvasElement, { live = false, strict = false, guide = false, fit = false } = {}): Promise<QualityReport> {
  const limit = live ? { ...LIMIT, ...LIVE } : LIMIT;
  const { landmarker, segmenter, pose } = await loadFaceModels();
  const res = landmarker.detect(src);
  const W = src.width;
  const H = src.height;
  const fails = new Map<RuleId, string>();
  const warns = new Map<RuleId, string>();
  const report = (face: FaceInfo | null): QualityReport => {
    const rules: Rule[] = RULES.map(([id, label]) => ({ id, label, ok: fails.has(id) ? false : face || id === 'one' ? true : null, message: fails.get(id), warning: fails.has(id) ? undefined : warns.get(id) }));
    return { rules, passed: !!face && fails.size === 0, face };
  };

  if (res.faceLandmarks.length !== 1) {
    fails.set('one', res.faceLandmarks.length ? 'Chỉ để một người trong khung.' : 'Đưa mặt vào giữa khung.');
    return report(null);
  }

  const lm: NormalizedLandmark[] = res.faceLandmarks[0];
  const pt = (i: number): Pt => ({ x: lm[i].x * W, y: lm[i].y * H });
  const mid = (a: number, b: number): Pt => ({ x: (pt(a).x + pt(b).x) / 2, y: (pt(a).y + pt(b).y) / 2 });
  const oval = OVAL.map(pt);
  const minX = Math.min(...oval.map((p) => p.x));
  const maxX = Math.max(...oval.map((p) => p.x));
  const top = pt(10).y;
  const chin = pt(152).y;
  const box: Box = { x: minX, y: top, w: maxX - minX, h: Math.max(1, chin - top) };
  const eyes = { l: mid(33, 133), r: mid(362, 263) };
  const cx = box.x + box.w / 2;
  const shape = new Map((res.faceBlendshapes[0]?.categories ?? []).map((c) => [c.categoryName, c.score]));
  const score = (name: string) => shape.get(name) ?? 0;
  const check = (id: RuleId, bad: boolean, message: string, minor = false) => {
    if (!bad) return;
    const list = minor && !strict ? warns : fails;
    if (!list.has(id)) list.set(id, message);
  };

  // vị trí và khoảng cách
  const ratio = box.h / H;
  check('position', ratio < LIMIT.faceTiny, 'Mặt quá xa, lại gần hơn.');
  // chụp trực tiếp: mặt phải chiếm 36-48% chiều cao khung, xa hơn hoặc gần hơn đều chặn
  check('position', ratio < LIMIT.faceMin, 'Lại gần hơn một chút.', !guide);
  check('position', ratio > limit.faceMax, 'Lùi ra xa một chút.', !guide);
  if (!guide) {
    // ảnh tải lên: mặt lệch thì khung cắt được dịch vào trong ảnh (xem autoCrop); chỉ chặn khi dịch rồi mặt vẫn lệch quá nhiều
    const hc = (box.h * 1.45) / 0.74;
    const hairTop = box.y - box.h * 0.45;
    const smallest = (box.h * 1.45) / 0.8;
    const fitH = Math.min(hc, Math.max(smallest, (H - hairTop) / 0.91));
    const cw = Math.min(Math.max(fitH * 0.75, 0), Math.max(W, smallest * 0.75));
    const shift = Math.max(0, cw / 2 - cx, cx - (W - cw / 2)) / cw;
    check('position', shift > LIMIT.offCenterBlock, `Mặt lệch nhiều về bên ${cx < W / 2 ? 'trái' : 'phải'} ảnh, hãy chụp lại để mặt ở chính giữa.`);
  }
  check('position', Math.abs(cx / W - 0.5) > (guide ? 0.04 : LIMIT.offCenter), guide ? 'Mặt đang lệch ngang, dịch vào chính giữa khung.' : `Mặt hơi lệch về bên ${cx < W / 2 ? 'trái' : 'phải'} ảnh, nên để mặt ở chính giữa.`, !guide);
  check('position', top / H < (guide ? 0.1 : 0.08), 'Hạ mặt xuống một chút.', !guide);
  check('position', chin / H > (guide ? 0.84 : 0.87), 'Nâng mặt lên một chút.', !guide);
  // chụp trực tiếp: mặt phải vào giữa khung theo cả chiều dọc (tâm mặt khoảng 38-52% chiều cao)
  {
    // tâm cả đầu: từ đỉnh tóc (ước lượng cao hơn điểm trán khoảng 28% chiều cao mặt) tới cằm
    const mid = (top - 0.28 * box.h + chin) / 2 / H;
    if (guide) (globalThis as { __faceMetrics?: unknown }).__faceMetrics = { mid: +mid.toFixed(3), top: +(top / H).toFixed(3), chin: +(chin / H).toFixed(3), ratio: +ratio.toFixed(3), cx: +(cx / W).toFixed(3), w: W, h: H };
    check('position', mid < 0.38, 'Đầu đang quá cao, hạ xuống chính giữa khung.', !guide);
    check('position', mid > 0.55, 'Đầu đang quá thấp, nâng lên chính giữa khung.', !guide);
  }

  // chụp trực tiếp: cả khuôn mặt (viền mặt từ trán đến cằm, hai má) phải nằm trong vòng oval khách đang nhìn thấy
  if (fit) {
    const gx = W / 2;
    const gy = GUIDE.cy * H;
    const grx = GUIDE.rx * H;
    const gry = GUIDE.ry * H;
    const worst = Math.max(...oval.map((p) => ((p.x - gx) / grx) ** 2 + ((p.y - gy) / gry) ** 2));
    if (Math.sqrt(worst) > LIMIT.guideTol) {
      const tooBig = box.w > 2 * grx * 0.9 || box.h > 2 * gry * 0.88;
      check('position', true, tooBig ? 'Lùi ra một chút, cả khuôn mặt phải nằm trong vòng.' : 'Dịch mặt vào giữa vòng, cả khuôn mặt phải nằm trong vòng.');
    }
  }

  // góc đầu
  const roll = (Math.atan2(eyes.r.y - eyes.l.y, eyes.r.x - eyes.l.x) * 180) / Math.PI;
  check('straight', Math.abs(roll) > limit.roll, 'Giữ đầu thẳng.');
  const m = res.facialTransformationMatrixes[0]?.data;
  if (m) {
    const deg = 180 / Math.PI;
    const yaw = Math.atan2(-m[2], Math.hypot(m[6], m[10])) * deg;
    const pitch = Math.atan2(m[6], m[10]) * deg;
    check('straight', Math.abs(yaw) > limit.yaw, 'Nhìn thẳng, không quay mặt.');
    check('straight', Math.abs(pitch) > limit.pitch, 'Để camera ngang tầm mắt.');
  }
  // mũi phải nằm gần trục giữa khuôn mặt (giữa hai má), nếu không là mặt đang xoay hoặc lệch
  const faceMid = (pt(234).x + pt(454).x) / 2;
  const faceWidth = Math.abs(pt(454).x - pt(234).x) || 1;
  check('straight', Math.abs(pt(1).x - faceMid) / faceWidth > limit.noseOff, 'Nhìn thẳng, để mũi nằm giữa khuôn mặt.', true);

  // mắt và miệng
  check('eyes', score('eyeBlinkLeft') > LIMIT.blink || score('eyeBlinkRight') > LIMIT.blink, 'Mở rõ hai mắt.');
  // nụ cười tự nhiên làm mắt nheo lại nên không tính nheo khi đang cười
  const smiling = (score('mouthSmileLeft') + score('mouthSmileRight')) / 2 > 0.3;
  check('eyes', !smiling && (score('eyeSquintLeft') + score('eyeSquintRight')) / 2 > LIMIT.squint, 'Mở mắt bình thường, không nheo.', true);
  const gaze = ['eyeLookInLeft', 'eyeLookInRight', 'eyeLookOutLeft', 'eyeLookOutRight', 'eyeLookUpLeft', 'eyeLookUpRight'];
  // chụp trực tiếp thì chặn hẳn: mắt phải nhìn thẳng vào camera
  check('eyes', gaze.some((n) => score(n) > LIMIT.gaze), 'Nhìn thẳng vào camera.', true);
  const lipGap = Math.hypot(pt(13).x - pt(14).x, pt(13).y - pt(14).y) / box.h;
  // ảnh tải lên: hàm đo ở góc nhìn từ dưới lên hay bị nhầm là mở miệng dù môi đã khép, nên chỉ tính khi khe môi cũng hở
  const mouthOpen = guide ? score('jawOpen') > limit.jawOpen || lipGap > LIMIT.lipGap : lipGap > LIMIT.lipGapUpload || (score('jawOpen') > LIMIT.jawOpenUpload && lipGap > 0.02);
  check('mouth', mouthOpen, 'Khép miệng lại.', !guide);
  check('mouth', (score('browDownLeft') + score('browDownRight')) / 2 > LIMIT.frown || (score('mouthFrownLeft') + score('mouthFrownRight')) / 2 > LIMIT.frown || (score('noseSneerLeft') + score('noseSneerRight')) / 2 > LIMIT.frown, 'Thả lỏng nét mặt, không nhăn.', true);
  check('mouth', (score('mouthSmileLeft') + score('mouthSmileRight')) / 2 > limit.smile, 'Không cười.', !guide);

  // các mục cần phân vùng
  const at = segmentHead(segmenter, src, box);
  const share = (points: Pt[], labels: number[]) => (points.length ? points.filter((p) => labels.includes(at(p))).length / points.length : 0);

  // hai vai ngang, đầu giữa hai vai, thấy cổ, người quay thẳng: chụp trực tiếp thì chặn, ảnh tải lên chỉ báo vàng
  {
    const minor = !guide;
    const hh = box.h;
    const isBody = (p: Pt) => at(p) === BODY || at(p) === CLOTHES;
    const topAt = (dx: number) => {
      for (let y = chin + 0.04 * hh; y < chin + 0.5 * hh; y += hh / 60) {
        if (isBody({ x: cx + dx, y }) && isBody({ x: cx + dx, y: y + hh / 40 })) return y;
      }
      return null;
    };
    const side = (sign: number) => {
      const ys = [0.65, 0.8, 0.95].map((k) => topAt(sign * k * hh)).filter((v): v is number => v !== null).sort((a, b) => a - b);
      return ys.length >= 2 ? ys[Math.floor(ys.length / 2)] : null;
    };
    const yl = side(-1);
    const yr = side(1);
    // ưu tiên điểm vai thật từ mô hình tư thế; không có thì dùng phép đo từ phân vùng ảnh
    let poseUsed = false;
    if (pose) {
      if (!live || poseTick++ % 2 === 0) poseLast = pose.detect(src).landmarks[0];
      const lm = poseLast;
      const L = lm?.[11];
      const Rr = lm?.[12];
      if (L && Rr && (L.visibility ?? 0) > 0.6 && (Rr.visibility ?? 0) > 0.6 && L.y < 1 && Rr.y < 1) {
        poseUsed = true;
        const dx = Math.abs(L.x - Rr.x) * W;
        const dy = Math.abs(L.y - Rr.y) * H;
        if (dx > 0.05 * W) {
          const slope = dy / dx;
          if (!guide) {
            const dbg = (globalThis as { __faceMetrics?: Record<string, unknown> }).__faceMetrics;
            if (dbg) Object.assign(dbg, { shoulder: +slope.toFixed(3) });
          }
          check('straight', slope > (guide ? LIMIT.shoulderAngle : LIMIT.shoulderUpload), guide ? 'Thả lỏng, để hai vai ngang nhau.' : 'Hai vai chưa ngang, nên chụp lại cho thẳng vai.', minor);
          const mid = ((L.x + Rr.x) / 2) * W;
          check('straight', Math.abs(pt(1).x - mid) / dx > LIMIT.headOverShoulders, 'Ngồi thẳng, để đầu nằm giữa hai vai.', minor);
          // thụt cổ, rụt vai: khớp vai gần sát cằm nên không thấy cổ
          check('straight', ((L.y + Rr.y) / 2) * H - chin < LIMIT.neckGap * box.h, 'Cổ phải lộ rõ: không mặc áo cao cổ che cổ, ngồi thẳng, hạ vai xuống.', minor);
          check('straight', dx / box.w < LIMIT.bodyNarrow, 'Xoay người thẳng về phía camera.', minor);
        }
      }
    }
    if (guide && !poseUsed && yl !== null && yr !== null) check('straight', Math.abs(yl - yr) / hh > LIMIT.shoulderTilt, 'Thả lỏng, để hai vai ngang nhau.');

    // thân người: ngang ngực phải nằm giữa dưới mặt (cổ và lưng thẳng) và đủ rộng (đang quay thẳng về camera)
    const ry = chin + 0.42 * hh;
    if (!poseUsed && isBody({ x: cx, y: ry })) {
      const step = hh * 0.02;
      const edge = (dir: number) => {
        let d = 0;
        while (d < 1.0 * hh && isBody({ x: cx + dir * (d + step), y: ry })) d += step;
        return d < 1.0 * hh ? d : null; // chạm mép vùng đo thì không biết bề rộng thật
      };
      const l = edge(-1);
      const r = edge(1);
      if (l !== null && r !== null) {
        check('straight', Math.abs((r - l) / 2) / hh > LIMIT.bodyOff, 'Ngồi thẳng, để người và cổ nằm giữa dưới khuôn mặt.', minor);
        check('straight', (l + r) / box.w < LIMIT.bodyNarrow, 'Xoay người thẳng về phía camera.', minor);
      }
    }
  }

  const light = faceLight(src, box, oval, at);
  if (light) {
    // ngược sáng: nền sáng hơn mặt rõ rệt (đèn, cửa sổ phía sau) khiến mặt tối dù ảnh nhìn chung sáng
    if (guide && light.mean < 130 && measure(src).meanLuma - light.mean > LIMIT.backlit) check('light', true, 'Ngược sáng, hãy quay mặt về phía ánh sáng.');
    check('light', light.mean < LIMIT.dark, 'Quá tối, ra chỗ sáng hơn.');
    check('light', light.mean > LIMIT.bright || light.glare > LIMIT.glare, 'Quá chói, tránh đèn chiếu thẳng.');
    check('light', light.uneven > LIMIT.unevenBlock, 'Mặt bị tối một bên. Hãy quay mặt về phía cửa sổ hoặc đèn.');
  }

  const sharpCrop = canvas(240, (240 * box.h) / box.w);
  sharpCrop.getContext('2d')?.drawImage(src, box.x, box.y, box.w, box.h, 0, 0, sharpCrop.width, sharpCrop.height);
  const { sharpness } = measure(sharpCrop);
  check('sharp', sharpness < LIMIT.blurBlock, 'Ảnh quá mờ, giữ yên máy.');
  if (sharpness < (live ? LIMIT.blurWarn : LIMIT.blurWarnUpload)) warns.set('sharp', 'Ảnh hơi mờ.');

  const { w, h } = box;
  check('head', share(samplesIn(rect(cx - 0.25 * w, top - 0.26 * h, cx + 0.25 * w, top - 0.08 * h)), [CLOTHES, OTHER]) > LIMIT.hat, 'Bỏ mũ, khăn ra.');

  // tóc phải nằm trọn trong ảnh: dải sát mép trên mà vẫn là tóc nghĩa là đỉnh đầu đã bị cắt
  {
    const strip: Pt[] = [];
    for (let i = 0; i <= 8; i++) for (const yy of [0.008, 0.025]) strip.push({ x: cx - 0.35 * w + (i / 8) * 0.7 * w, y: yy * H });
    check('head', share(strip, [HAIR]) > 0.3, 'Chưa thấy hết tóc, lùi ra hoặc hạ máy xuống để thấy cả đỉnh đầu.', !guide);
  }

  for (const b of BROWS) {
    const brow = [...b.upper.map(pt), ...b.lower.map(pt).reverse()];
    const upper = b.upper.map(pt);
    const above = [...upper.map((p) => ({ x: p.x, y: p.y - 0.07 * h })), ...upper.map((p) => ({ x: p.x, y: p.y - 0.015 * h })).reverse()];
    // lông mày rậm dễ bị nhận là tóc, nên chỉ báo khi cả dải trán ngay phía trên cũng là tóc
    check('brows', share(samplesIn(brow), [HAIR]) > LIMIT.hairOnBrow && share(samplesIn(above), [HAIR]) > LIMIT.hairOnForeheadEdge, 'Vén tóc khỏi lông mày.', true);
  }
  for (const [a, b] of [[159, 145], [386, 374]]) check('brows', share(disk(mid(a, b), 0.07 * w), [HAIR]) > LIMIT.hairOnEye, 'Tóc đang che mắt.');

  const r = 0.055 * w;
  const covered: [number[], number[], number, string][] = [
    [[1, 4, 197], [BG, HAIR, BODY, CLOTHES, OTHER], 0.3, 'mũi'],
    [[0, 17], [BG, BODY, CLOTHES, OTHER], 0.35, 'miệng'],
    [[50], [BG, HAIR, BODY, CLOTHES, OTHER], 0.4, 'má'],
    [[280], [BG, HAIR, BODY, CLOTHES, OTHER], 0.4, 'má'],
    [[199], [BG, BODY, CLOTHES, OTHER], 0.55, 'cằm'],
  ];
  for (const [ids, labels, limit, part] of covered) {
    check('clear', share(ids.flatMap((i) => disk(pt(i), r)), labels) > limit, `Có vật che ${part}.`);
  }

  // quét cả khuôn mặt: vật ở trán, thái dương, má... mà các điểm kiểm tra phía trên bỏ sót
  // (bỏ dải sát chân tóc vì tóc sáng màu hay bị nhận nhầm là da)
  const boundsOf = (ids: number[], padX: number, padY: number) => {
    const ps = ids.map(pt);
    return rect(
      Math.min(...ps.map((p) => p.x)) - padX * w,
      Math.min(...ps.map((p) => p.y)) - padY * h,
      Math.max(...ps.map((p) => p.x)) + padX * w,
      Math.max(...ps.map((p) => p.y)) + padY * h,
    );
  };
  const centre = { x: cx, y: box.y + box.h / 2 };
  const inner = oval.map((p) => ({ x: centre.x + (p.x - centre.x) * 0.86, y: centre.y + (p.y - centre.y) * 0.9 }));
  const eyeBand = rect(minX, Math.min(pt(105).y, pt(334).y) - 0.01 * h, maxX, Math.max(pt(145).y, pt(374).y) + 0.09 * h);
  const skip = [eyeBand, boundsOf([61, 291, 0, 17], 0.05, 0.04), boundsOf([98, 327, 1, 164], 0.04, 0.02)];
  const cover = faceCover(src, box, (p) => p.y > top + 0.06 * h && inside(p, inner) && !skip.some((z) => inside(p, z)), pt(1).y, at);
  // webcam lệch màu, thiếu sáng làm vùng tối và bóng bị coi là vật lạ: chụp trực tiếp chỉ chặn khi diện tích rất lớn
  const coverLabel = live ? 0.3 : LIMIT.coverLabel;
  const coverBlob = live ? 0.09 : LIMIT.coverBlob;
  const metrics = (globalThis as { __faceMetrics?: Record<string, unknown> }).__faceMetrics;
  if (metrics) Object.assign(metrics, { notSkin: +cover.notSkin.toFixed(3), blob: +cover.blob.toFixed(3) });
  check('clear', cover.notSkin > coverLabel || cover.blob > coverBlob, 'Có vật che trên mặt.');
  check('clear', share(samplesIn(eyeBand.map((p) => ({ x: centre.x + (p.x - centre.x) * 0.8, y: p.y }))), [BODY, CLOTHES]) > 0.12, 'Có vật che vùng mắt.');

  const eyeZone = [...disk(eyes.l, 0.11 * w), ...disk(eyes.r, 0.11 * w), ...disk(pt(168), 0.06 * w)];
  check('glasses', share(eyeZone, [OTHER]) > LIMIT.glasses, 'Tháo kính ra.');

  const earTop = (eyes.l.y + eyes.r.y) / 2;
  const earBottom = pt(1).y;
  const earLeft = share(samplesIn(rect(minX - 0.11 * w, earTop, minX + 0.01 * w, earBottom)), [BODY, SKIN]);
  const earRight = share(samplesIn(rect(maxX - 0.01 * w, earTop, maxX + 0.11 * w, earBottom)), [BODY, SKIN]);
  check('ears', Math.min(earLeft, earRight) < LIMIT.earSkin, 'Vén tóc để lộ hai tai.', !guide);
  // chụp trực tiếp: quay mặt nhẹ cũng làm một tai bị che, hai tai phải lộ ra tương đương nhau
  check('ears', Math.min(earLeft, earRight) < 0.6 * Math.max(earLeft, earRight), guide ? 'Quay thẳng mặt, phải thấy rõ cả hai tai.' : 'Mặt hơi quay nên một tai bị che, nên chụp chính diện để thấy rõ cả hai tai.', !guide);
  // tai nghe nhỏ vẫn để lộ da quanh tai nên điều kiện trên không bắt được: đo riêng phần bị nhận là vật khác
  const gearLeft = share(samplesIn(rect(minX - 0.11 * w, earTop, minX + 0.03 * w, earBottom)), [OTHER, CLOTHES]);
  const gearRight = share(samplesIn(rect(maxX - 0.03 * w, earTop, maxX + 0.11 * w, earBottom)), [OTHER, CLOTHES]);
  if (metrics) Object.assign(metrics, { gear: +Math.max(gearLeft, gearRight).toFixed(3) });
  // ảnh tải lên: vật lạ ở vùng tai (tai nghe nhét tai, chụp tai, khăn trùm) thì chặn, khách phải chọn ảnh khác; mức rất nhỏ chỉ cảnh báo
  const gear = Math.max(gearLeft, gearRight);
  if (guide) check('ears', gear > LIMIT.earGear, 'Tháo tai nghe ra.');
  else {
    check('ears', gear > LIMIT.earGearBlock, gear > 0.7 ? 'Tháo tai nghe, khăn trùm đầu ra.' : 'Tháo tai nghe ra.');
    check('ears', gear > 3 * LIMIT.earGear, 'Tháo tai nghe ra.', true);
  }

  // đeo kính thì vùng má, mắt cũng bị nhận là có vật: chỉ giữ một thông báo "Tháo kính ra"
  const clearMsg = fails.get('clear');
  if (fails.has('glasses') && clearMsg && /má|trên mặt|vùng mắt/.test(clearMsg)) fails.delete('clear');

  return report({ box, eyes });
}
