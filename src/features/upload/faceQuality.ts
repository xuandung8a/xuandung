/**
 * Kiểm tra ảnh chân dung theo tiêu chuẩn ảnh thẻ, chạy ngay trên máy khách bằng MediaPipe:
 * - FaceLandmarker: 478 điểm trên mặt, góc đầu, mắt mở, miệng khép.
 * - Selfie multiclass segmenter: phân vùng tóc, da mặt, da người, quần áo, vật khác để phát hiện che khuất.
 * Thư viện và mô hình nằm trong public/mediapipe. Đây là kiểm tra chất lượng ảnh, không chống giả mạo (liveness).
 */
import type { FaceLandmarker, ImageSegmenter, NormalizedLandmark } from '@mediapipe/tasks-vision';
import { measure, type Box, type FaceInfo, type Pt } from './imageTools';

/** Ngưỡng chấm. Tăng giảm ở đây nếu thấy quá chặt hoặc quá lỏng. */
const LIMIT = {
  faceMin: 0.28, // chiều cao mặt (trán đến cằm) so với chiều cao khung
  faceTiny: 0.18, // nhỏ hơn mức này thì luôn chặn vì cắt ảnh sẽ vỡ nét
  faceMax: 0.62,
  offCenter: 0.12,
  roll: 4, // độ nghiêng đầu sang bên (độ)
  yaw: 10, // độ quay mặt sang bên
  pitch: 14, // độ ngẩng, cúi
  blink: 0.5,
  gaze: 0.62,
  jawOpen: 0.12,
  lipGap: 0.035,
  smile: 0.45,
  dark: 85,
  bright: 205,
  glare: 0.06, // phần da mặt bị cháy trắng
  // hai mục dưới có hai mức: quá mức "nhắc" thì cảnh báo nhưng vẫn cho chụp, quá mức "chặn" mới không cho
  unevenWarn: 40,
  unevenBlock: 65,
  blurWarn: 14, // độ nét thấp hơn mức này; webcam laptop thường cho hình mềm
  blurBlock: 4,
  hat: 0.2,
  hairOnBrow: 0.45,
  hairOnForeheadEdge: 0.35,
  hairOnEye: 0.22,
  glasses: 0.1,
  earSkin: 0.08,
  // quét cả khuôn mặt tìm vật che
  coverLabel: 0.08, // phần mặt bị mô hình nhận là nền, da thân, quần áo, vật khác
  coverChroma: 26, // lệch màu so với da (Cb, Cr)
  coverBlob: 0.025, // mảng liền khác thường lớn hơn mức này so với diện tích xét
};

/** Khi chụp trực tiếp thì đòi đứng xa hơn và giữ camera ngang mắt hơn, để mặt không bị méo. */
const LIVE = { faceMax: 0.52, pitch: 11 };

export const RULES = [
  ['one', 'Một khuôn mặt trong ảnh'],
  ['position', 'Khuôn mặt đúng vị trí'],
  ['straight', 'Đầu thẳng, nhìn trực diện'],
  ['eyes', 'Mở mắt, nhìn vào camera'],
  ['mouth', 'Khép miệng, nét mặt bình thường'],
  ['light', 'Ánh sáng vừa và đều'],
  ['sharp', 'Ảnh rõ nét'],
  ['head', 'Không đội mũ, khăn'],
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
}

const ASSETS = '/mediapipe';
let models: Promise<Models> | null = null;

/** Hộ chiếu và visa bị trả lại là chuyện lớn, nên mọi mục đều phải đạt. */
export const isStrictDoc = (docId?: string | null) => docId === 'visa' || docId === 'passport';

export function loadFaceModels(): Promise<Models> {
  models ??= (async () => {
    const { FilesetResolver, FaceLandmarker, ImageSegmenter } = await import('@mediapipe/tasks-vision');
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
    return { landmarker, segmenter };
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
    uneven: count[0] && count[1] ? Math.abs(sum[0] / count[0] - sum[1] / count[1]) : 0,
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

export async function analyzeFace(src: HTMLCanvasElement, { live = false, strict = false } = {}): Promise<QualityReport> {
  const limit = live ? { ...LIMIT, ...LIVE } : LIMIT;
  const { landmarker, segmenter } = await loadFaceModels();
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
  check('position', ratio < LIMIT.faceMin, 'Lại gần hơn một chút.', true);
  check('position', ratio > limit.faceMax, 'Lùi ra xa một chút.', true);
  check('position', Math.abs(cx / W - 0.5) > LIMIT.offCenter, 'Đưa mặt vào giữa khung.', true);
  check('position', top / H < 0.08, 'Hạ mặt xuống một chút.', true);
  check('position', chin / H > 0.87, 'Nâng mặt lên một chút.', true);

  // góc đầu
  const roll = (Math.atan2(eyes.r.y - eyes.l.y, eyes.r.x - eyes.l.x) * 180) / Math.PI;
  check('straight', Math.abs(roll) > LIMIT.roll, 'Giữ đầu thẳng.');
  const m = res.facialTransformationMatrixes[0]?.data;
  if (m) {
    const deg = 180 / Math.PI;
    const yaw = Math.atan2(-m[2], Math.hypot(m[6], m[10])) * deg;
    const pitch = Math.atan2(m[6], m[10]) * deg;
    check('straight', Math.abs(yaw) > LIMIT.yaw, 'Nhìn thẳng, không quay mặt.');
    check('straight', Math.abs(pitch) > limit.pitch, 'Để camera ngang tầm mắt.');
  }

  // mắt và miệng
  check('eyes', score('eyeBlinkLeft') > LIMIT.blink || score('eyeBlinkRight') > LIMIT.blink, 'Mở rõ hai mắt.');
  const gaze = ['eyeLookInLeft', 'eyeLookInRight', 'eyeLookOutLeft', 'eyeLookOutRight', 'eyeLookUpLeft', 'eyeLookUpRight'];
  check('eyes', gaze.some((n) => score(n) > LIMIT.gaze), 'Nhìn thẳng vào camera.', true);
  const lipGap = Math.hypot(pt(13).x - pt(14).x, pt(13).y - pt(14).y) / box.h;
  check('mouth', score('jawOpen') > LIMIT.jawOpen || lipGap > LIMIT.lipGap, 'Khép miệng lại.', true);
  check('mouth', (score('mouthSmileLeft') + score('mouthSmileRight')) / 2 > LIMIT.smile, 'Không cười.', true);

  // các mục cần phân vùng
  const at = segmentHead(segmenter, src, box);
  const share = (points: Pt[], labels: number[]) => (points.length ? points.filter((p) => labels.includes(at(p))).length / points.length : 0);

  const light = faceLight(src, box, oval, at);
  if (light) {
    check('light', light.mean < LIMIT.dark, 'Quá tối, ra chỗ sáng hơn.');
    check('light', light.mean > LIMIT.bright || light.glare > LIMIT.glare, 'Quá chói, tránh đèn chiếu thẳng.');
    check('light', light.uneven > LIMIT.unevenBlock, 'Mặt bị tối một bên. Hãy quay mặt về phía cửa sổ hoặc đèn.');
    if (light.uneven > LIMIT.unevenWarn) warns.set('light', 'Ánh sáng hơi lệch.');
  }

  const sharpCrop = canvas(240, (240 * box.h) / box.w);
  sharpCrop.getContext('2d')?.drawImage(src, box.x, box.y, box.w, box.h, 0, 0, sharpCrop.width, sharpCrop.height);
  const { sharpness } = measure(sharpCrop);
  check('sharp', sharpness < LIMIT.blurBlock, 'Ảnh quá mờ, giữ yên máy.');
  if (sharpness < LIMIT.blurWarn) warns.set('sharp', 'Ảnh hơi mờ.');

  const { w, h } = box;
  check('head', share(samplesIn(rect(cx - 0.25 * w, top - 0.26 * h, cx + 0.25 * w, top - 0.08 * h)), [CLOTHES, OTHER]) > LIMIT.hat, 'Bỏ mũ, khăn ra.', true);

  for (const b of BROWS) {
    const brow = [...b.upper.map(pt), ...b.lower.map(pt).reverse()];
    const upper = b.upper.map(pt);
    const above = [...upper.map((p) => ({ x: p.x, y: p.y - 0.07 * h })), ...upper.map((p) => ({ x: p.x, y: p.y - 0.015 * h })).reverse()];
    // lông mày rậm dễ bị nhận là tóc, nên chỉ báo khi cả dải trán ngay phía trên cũng là tóc
    check('brows', share(samplesIn(brow), [HAIR]) > LIMIT.hairOnBrow && share(samplesIn(above), [HAIR]) > LIMIT.hairOnForeheadEdge, 'Vén tóc khỏi lông mày.', true);
  }
  for (const [a, b] of [[159, 145], [386, 374]]) check('brows', share(disk(mid(a, b), 0.07 * w), [HAIR]) > LIMIT.hairOnEye, 'Tóc đang che mắt.', true);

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
  check('clear', cover.notSkin > LIMIT.coverLabel || cover.blob > LIMIT.coverBlob, 'Có vật che trên mặt.');
  check('clear', share(samplesIn(eyeBand.map((p) => ({ x: centre.x + (p.x - centre.x) * 0.8, y: p.y }))), [BODY, CLOTHES]) > 0.12, 'Có vật che vùng mắt.');

  const eyeZone = [...disk(eyes.l, 0.11 * w), ...disk(eyes.r, 0.11 * w), ...disk(pt(168), 0.06 * w)];
  check('glasses', share(eyeZone, [OTHER]) > LIMIT.glasses, 'Tháo kính ra.', true);

  const earTop = (eyes.l.y + eyes.r.y) / 2;
  const earBottom = pt(1).y;
  const earLeft = share(samplesIn(rect(minX - 0.11 * w, earTop, minX + 0.01 * w, earBottom)), [BODY, SKIN]);
  const earRight = share(samplesIn(rect(maxX - 0.01 * w, earTop, maxX + 0.11 * w, earBottom)), [BODY, SKIN]);
  check('ears', Math.min(earLeft, earRight) < LIMIT.earSkin, 'Vén tóc để lộ hai tai.', true);

  return report({ box, eyes });
}
