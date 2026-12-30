/**
 * Các phép xử lý ảnh chạy ngay trên trình duyệt (canvas). Không gửi ảnh đi đâu và không dùng dữ liệu giả:
 * mỗi hàm trả về kết quả đo hoặc xử lý thật, hoặc nói rõ là không làm được.
 */

import { rotateRgba } from './rotate.ts';
import { measureNeck, type NeckGeometry, type NeckLandmarks, type NeckModel } from './neckFit.ts';
import { openCollarData, type ShirtTpl } from './shirtTemplate.ts';

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Pt {
  x: number;
  y: number;
}
export interface FaceInfo {
  box: Box;
  eyes?: { l: Pt; r: Pt };
}

export function bitmapToCanvas(src: ImageBitmap | HTMLCanvasElement | HTMLVideoElement, maxSide: number): HTMLCanvasElement {
  const sw = src instanceof HTMLVideoElement ? src.videoWidth : src.width;
  const sh = src instanceof HTMLVideoElement ? src.videoHeight : src.height;
  const scale = Math.min(1, maxSide / Math.max(sw, sh));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(sw * scale));
  c.height = Math.max(1, Math.round(sh * scale));
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('canvas');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(src, 0, 0, c.width, c.height);
  return c;
}

export function cropCanvas(src: HTMLCanvasElement, box: Box): HTMLCanvasElement {
  const x = Math.max(0, Math.round(box.x));
  const y = Math.max(0, Math.round(box.y));
  const w = Math.max(1, Math.min(src.width - x, Math.round(box.w)));
  const h = Math.max(1, Math.min(src.height - y, Math.round(box.h)));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  c.getContext('2d')?.drawImage(src, x, y, w, h, 0, 0, w, h);
  return c;
}

/* ---------- Dò khuôn mặt: chỉ dùng được khi trình duyệt có FaceDetector ---------- */

interface RawFace {
  boundingBox: DOMRectReadOnly;
  landmarks?: { type: string; locations: Pt[] }[];
}
type DetectorCtor = new (o?: { fastMode?: boolean; maxDetectedFaces?: number }) => { detect(img: CanvasImageSource): Promise<RawFace[]> };

export async function detectFaces(canvas: HTMLCanvasElement): Promise<{ supported: boolean; faces: FaceInfo[] }> {
  const Ctor = (window as unknown as { FaceDetector?: DetectorCtor }).FaceDetector;
  if (!Ctor) return { supported: false, faces: [] };
  try {
    const detector = new Ctor({ fastMode: true, maxDetectedFaces: 5 });
    const raw = await detector.detect(canvas);
    const faces = raw.map((f): FaceInfo => {
      const b = f.boundingBox;
      const eyes = (f.landmarks ?? []).filter((l) => l.type === 'eye').flatMap((l) => l.locations);
      let pair: FaceInfo['eyes'];
      if (eyes.length >= 2) {
        const sorted = [...eyes].sort((a, c) => a.x - c.x);
        pair = { l: sorted[0], r: sorted[sorted.length - 1] };
      }
      return { box: { x: b.x, y: b.y, w: b.width, h: b.height }, eyes: pair };
    });
    return { supported: true, faces };
  } catch {
    return { supported: false, faces: [] };
  }
}

/* ---------- Đo chất lượng ảnh ---------- */

export interface Metrics {
  sharpness: number;
  meanLuma: number;
  stdLuma: number;
  clipHigh: number;
  clipLow: number;
}

export function measure(src: HTMLCanvasElement): Metrics {
  const small = bitmapToCanvas(src, 480);
  const ctx = small.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('canvas');
  const { width: w, height: h } = small;
  const d = ctx.getImageData(0, 0, w, h).data;
  const g = new Float32Array(w * h);
  let sum = 0;
  let sumSq = 0;
  let hi = 0;
  let lo = 0;
  for (let i = 0; i < w * h; i++) {
    const v = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
    g[i] = v;
    sum += v;
    sumSq += v * v;
    if (v > 250) hi++;
    if (v < 8) lo++;
  }
  const n = w * h;
  const mean = sum / n;
  let sL = 0;
  let sL2 = 0;
  let cnt = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const l = 4 * g[i] - g[i - 1] - g[i + 1] - g[i - w] - g[i + w];
      sL += l;
      sL2 += l * l;
      cnt++;
    }
  }
  const sharpness = cnt ? sL2 / cnt - (sL / cnt) ** 2 : 0;
  return { sharpness, meanLuma: mean, stdLuma: Math.sqrt(Math.max(0, sumSq / n - mean * mean)), clipHigh: hi / n, clipLow: lo / n };
}

/** Độ sáng trung bình (0..255) của má, mũi, miệng trong khung mặt, tránh tóc và nền; null nếu không đo được. */
export function faceLuma(src: HTMLCanvasElement, box: Box): number | null {
  const x = Math.max(0, Math.round(box.x + 0.2 * box.w));
  const y = Math.max(0, Math.round(box.y + 0.45 * box.h));
  const w = Math.min(src.width - x, Math.round(0.6 * box.w));
  const h = Math.min(src.height - y, Math.round(0.4 * box.h));
  if (w < 4 || h < 4) return null;
  const d = src.getContext('2d', { willReadFrequently: true })?.getImageData(x, y, w, h).data;
  if (!d) return null;
  let sum = 0;
  for (let i = 0; i < d.length; i += 4) sum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
  return sum / (d.length / 4);
}

/**
 * Độ sáng trung bình của nửa trái và nửa phải khuôn mặt (vùng giữa mắt và miệng, bỏ viền), để cân bằng mặt bị tối một bên.
 * Trả về hệ số cân bằng trong [-1.5, 1.5]: dương là nửa trái tối hơn, âm là nửa phải tối hơn, 0 là đã đều.
 */
export function faceSide(src: HTMLCanvasElement, box: Box): number {
  const x = Math.max(0, Math.round(box.x + 0.08 * box.w));
  const y = Math.max(0, Math.round(box.y + 0.3 * box.h));
  const w = Math.min(src.width - x, Math.round(0.84 * box.w));
  const h = Math.min(src.height - y, Math.round(0.5 * box.h));
  if (w < 8 || h < 4) return 0;
  const d = src.getContext('2d', { willReadFrequently: true })?.getImageData(x, y, w, h).data;
  if (!d) return 0;
  let l = 0, r = 0, nl = 0, nr = 0;
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const k = (j * w + i) * 4;
      const v = 0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2];
      if (i < w / 2) { l += v; nl++; } else { r += v; nr++; }
    }
  }
  l /= nl || 1;
  r /= nr || 1;
  const m = (l + r) / 2;
  if (m < 20 || Math.abs(l - r) / m < 0.12) return 0;
  return Math.max(-1.5, Math.min(1.5, 2 * (m / l - m / r)));
}

/* ---------- Tách nền cho ảnh có nền tương đối đồng nhất ---------- */

export interface CutoutResult {
  canvas: HTMLCanvasElement;
  applied: boolean;
  reason?: string;
  /** màu trung bình của viền ảnh, dùng khi giữ nền gốc */
  edgeColor: string;
  /** ảnh gốc sau phục hồi nhẹ (khi có), để cọ khôi phục lấy đúng màu với phần người */
  source?: HTMLCanvasElement;
}

export function makeCutout(src: HTMLCanvasElement): CutoutResult {
  const scale = Math.min(1, 360 / Math.max(src.width, src.height));
  const w = Math.max(8, Math.round(src.width * scale));
  const h = Math.max(8, Math.round(src.height * scale));
  const sc = document.createElement('canvas');
  sc.width = w;
  sc.height = h;
  const sctx = sc.getContext('2d', { willReadFrequently: true });
  if (!sctx) throw new Error('canvas');
  sctx.drawImage(src, 0, 0, w, h);
  const data = sctx.getImageData(0, 0, w, h).data;

  // điểm mẫu: viền trên, hai bên (bỏ phần dưới vì có vai và áo)
  const r = Math.max(3, Math.round(Math.min(w, h) * 0.05));
  const seeds: number[] = [];
  for (let x = 0; x < w; x++) for (let y = 0; y < r; y++) seeds.push(y * w + x);
  const sideRows = Math.round(h * 0.7);
  for (let y = 0; y < sideRows; y++) {
    for (let x = 0; x < r; x++) {
      seeds.push(y * w + x);
      seeds.push(y * w + (w - 1 - x));
    }
  }
  let mr = 0;
  let mg = 0;
  let mb = 0;
  for (const s of seeds) {
    mr += data[s * 4];
    mg += data[s * 4 + 1];
    mb += data[s * 4 + 2];
  }
  mr /= seeds.length;
  mg /= seeds.length;
  mb /= seeds.length;
  let v = 0;
  for (const s of seeds) {
    v += (data[s * 4] - mr) ** 2 + (data[s * 4 + 1] - mg) ** 2 + (data[s * 4 + 2] - mb) ** 2;
  }
  const std = Math.sqrt(v / seeds.length / 3);
  const edgeColor = `rgb(${Math.round(mr)},${Math.round(mg)},${Math.round(mb)})`;

  if (std > 32) {
    return { canvas: src, applied: false, reason: 'Nền ảnh có nhiều chi tiết nên chưa tách được tự động. Ảnh giữ nền gốc.', edgeColor };
  }

  const t2 = (36 + std * 1.2) ** 2;
  const dist2 = (i: number) => (data[i * 4] - mr) ** 2 + (data[i * 4 + 1] - mg) ** 2 + (data[i * 4 + 2] - mb) ** 2;
  const bg = new Uint8Array(w * h);
  const q = new Int32Array(w * h);
  let head = 0;
  let tail = 0;
  for (const s of seeds) {
    if (!bg[s] && dist2(s) <= t2) {
      bg[s] = 1;
      q[tail++] = s;
    }
  }
  while (head < tail) {
    const i = q[head++];
    const x = i % w;
    const y = (i - x) / w;
    const nb = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1];
    for (const j of nb) {
      if (j >= 0 && !bg[j] && dist2(j) <= t2) {
        bg[j] = 1;
        q[tail++] = j;
      }
    }
  }
  const frac = tail / (w * h);
  if (frac < 0.1 || frac > 0.88) {
    return { canvas: src, applied: false, reason: 'Chưa phân biệt được người và nền. Ảnh giữ nền gốc.', edgeColor };
  }

  const mc = document.createElement('canvas');
  mc.width = w;
  mc.height = h;
  const mctx = mc.getContext('2d');
  if (!mctx) throw new Error('canvas');
  const img = mctx.createImageData(w, h);
  for (let i = 0; i < w * h; i++) img.data[i * 4 + 3] = bg[i] ? 0 : 255;
  mctx.putImageData(img, 0, 0);

  const big = document.createElement('canvas');
  big.width = src.width;
  big.height = src.height;
  const bctx = big.getContext('2d');
  const out = document.createElement('canvas');
  out.width = src.width;
  out.height = src.height;
  const octx = out.getContext('2d');
  if (!bctx || !octx) throw new Error('canvas');
  bctx.imageSmoothingQuality = 'high';
  bctx.filter = `blur(${Math.max(1, (src.width / w) * 0.7)}px)`;
  bctx.drawImage(mc, 0, 0, src.width, src.height);
  bctx.filter = 'none';
  octx.drawImage(src, 0, 0);
  octx.globalCompositeOperation = 'destination-in';
  octx.drawImage(big, 0, 0);
  return { canvas: out, applied: true, edgeColor };
}

/* ---------- Căn khung và xuất ảnh ---------- */

export interface Auto {
  cx: number;
  cy: number;
  h: number;
}
export interface CropState {
  zoom: number;
  ox: number;
  oy: number;
  /** xoay thẳng, đơn vị độ (dương = theo chiều kim đồng hồ) */
  angle?: number;
  /** lật ngang, cho ảnh tự chụp bị ngược */
  flip?: boolean;
}

/** Khung cắt tự động: có khuôn mặt thì căn đầu chiếm khoảng 74% chiều cao, không thì cắt giữa ảnh. */
/** Tỉ lệ đầu (đỉnh tóc đến cằm) trên chiều cao ảnh: hộ chiếu, visa cần đầu to; ảnh thẻ thường chừa thêm vai. */
export const headRatio = (strict: boolean) => (strict ? 0.74 : 0.65);

/**
 * Khổ visa, hộ chiếu có quy định riêng về đầu: khoảng cách đỉnh đầu đến cằm tính bằng mm.
 * Mỹ 25–35, châu Âu (35×45) 32–36, Trung Quốc (33×48) 28–33, Canada (50×70) 31–36.
 */
const HEAD_MM: Record<string, { min: number; max: number }> = {
  '50.8x50.8': { min: 25, max: 35 },
  '51x51': { min: 25, max: 35 },
  '35x45': { min: 32, max: 36 },
  '33x48': { min: 28, max: 33 },
  '50x70': { min: 31, max: 36 },
};
export const headRule = (wMm: number, hMm: number) => HEAD_MM[`${wMm}x${hMm}`] ?? null;

/** Tỉ lệ đầu dùng để căn khung: theo quy định của khổ nếu có, không thì theo loại giấy tờ. */
export const headTarget = (wMm: number, hMm: number, strict: boolean) => {
  const rule = headRule(wMm, hMm);
  return rule ? (rule.min + rule.max) / 2 / hMm : headRatio(strict);
};

/** Chiều cao đầu ước lượng (mm) trên ảnh in, từ khung mặt dò được và khung cắt. */
export const headMm = (faceH: number, cropH: number, hMm: number) => ((faceH * 1.45) / cropH) * hMm;

/**
 * Đường giữa để đặt người vào khung: giữa hai bên khuôn mặt, để hai phía đầu và vai cách mép ảnh bằng nhau.
 * Không lấy mũi hay mắt vì đầu hơi quay là chúng lệch khỏi giữa; đoán vai thì không ổn định khi vai sát mép ảnh.
 */
export function faceAxis(face?: FaceInfo | null): number | undefined {
  return face ? face.box.x + face.box.w / 2 : undefined;
}

/** `axis`: hoành độ trục giữa mặt (xem faceAxis); chính xác hơn tâm khung mặt khi đầu hơi xoay */
export function autoCrop(sw: number, sh: number, aspect: number, face?: Box | null, ratio = 0.74, axis?: number): Auto {
  if (face) {
    const hc = (face.h * 1.45) / ratio;
    const hairTop = face.y - face.h * 0.45;
    // ảnh gốc thiếu phần vai thì thu khung lại (đầu to thêm, tối đa 80%) để đáy ảnh không bị trống
    const smallest = (face.h * 1.45) / 0.8;
    let fit = Math.min(hc, Math.max(smallest, (sh - hairTop) / 0.91));
    // mặt lệch sang một bên thì khung chạy ra ngoài mép ảnh và bị tô trắng, vai cụt: thu khung cho vừa bề ngang
    // (đầu to thêm, tối đa 80%), rồi dịch khung vào trong ảnh, mặt chỉ lệch khỏi giữa khung một chút
    if (fit * aspect > sw) fit = Math.max(smallest, sw / aspect);
    const faceCx = axis ?? face.x + face.w / 2;
    if (axis !== undefined) {
      // biết trục mặt: giữ đầu đúng chính giữa khung. Mặt lệch thì thu khung lại (đầu to thêm, tối đa 80%) cho hai bên
      // cách trục bằng nhau mà vẫn nằm trong ảnh; nếu vẫn thiếu thì phần ngoài ảnh được tô nền.
      const room = 2 * Math.min(axis, sw - axis);
      if (fit * aspect > room) fit = Math.max(smallest, room / aspect);
      return { cx: axis, cy: hairTop - 0.09 * fit + fit / 2, h: fit };
    }
    const w = fit * aspect;
    const cx = w <= sw ? Math.min(Math.max(faceCx, w / 2), sw - w / 2) : faceCx;
    // chừa khoảng 9% phía trên đỉnh tóc
    return { cx, cy: hairTop - 0.09 * fit + fit / 2, h: fit };
  }
  const hc = Math.min(sh, sw / aspect);
  return { cx: sw / 2, cy: sh / 2, h: hc };
}

export function cropRect(auto: Auto, aspect: number, crop: CropState, sw: number, sh: number): Box {
  const hc = Math.max(32, auto.h / crop.zoom);
  const w = hc * aspect;
  return { x: auto.cx + crop.ox * sw - w / 2, y: auto.cy + crop.oy * sh - hc / 2, w, h: hc };
}

export interface RenderOpts {
  source: HTMLCanvasElement;
  outW: number;
  outH: number;
  auto: Auto;
  crop: CropState;
  bgColor: string;
  enhance?: { brightness: number; contrast: number; saturate?: number } | null;
  watermark?: boolean;
}

const GRADIENT = /^g:(#[0-9a-f]{6}),(#[0-9a-f]{6})$/i;

/** Tô nền đặc hoặc nền chuyển màu (từ trên xuống) cho cả khung. */
export function fillBg(ctx: CanvasRenderingContext2D, color: string, w: number, h: number) {
  const m = GRADIENT.exec(color);
  if (m) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, m[1]);
    g.addColorStop(1, m[2]);
    ctx.fillStyle = g;
  } else ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
}

/** Giá trị CSS `background` tương ứng với màu nền. */
export function bgCss(color: string) {
  const m = GRADIENT.exec(color);
  return m ? `linear-gradient(${m[1]}, ${m[2]})` : color;
}

/**
 * Làm mượt đường viền (alpha) của một lớp: làm nhoè mặt nạ rồi cắt lại quanh ngưỡng 50%, nên đường thẳng giữ nguyên,
 * chỉ răng cưa và góc gấp khúc nhỏ bị bo thành đường cong liên tục (không làm tròn cả cổ, không làm mờ ảnh).
 * Chỉ tác động từ hàng y0 trở xuống, hiệu lực tăng dần trong đoạn ramp để không lộ đường nối.
 */
function smoothEdge(c: HTMLCanvasElement, radius: number, y0: number, ramp: number) {
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx || !('filter' in ctx)) return;
  const top = Math.max(0, Math.floor(y0));
  const rows = c.height - top;
  if (rows <= 0) return;
  const blur = document.createElement('canvas');
  blur.width = c.width;
  blur.height = c.height;
  const bctx = blur.getContext('2d', { willReadFrequently: true });
  if (!bctx) return;
  bctx.filter = `blur(${radius}px)`;
  bctx.drawImage(c, 0, 0);
  const a = ctx.getImageData(0, top, c.width, rows);
  const b = bctx.getImageData(0, top, c.width, rows).data;
  const d = a.data;
  for (let y = 0; y < rows; y++) {
    const k = ramp > 0 ? Math.min(1, (y + top - y0) / ramp) : 1;
    const wgt = k * k * (3 - 2 * k);
    if (wgt <= 0) continue;
    for (let x = 0; x < c.width; x++) {
      const i = (y * c.width + x) * 4;
      const a0 = d[i + 3] / 255;
      const smooth = Math.max(0, Math.min(1, ((b[i + 3] / 255) - 0.5) * 6 + 0.5));
      const na = a0 * (1 - wgt) + smooth * wgt;
      if (a0 < 0.9 && na > 0) {
        d[i] = b[i];
        d[i + 1] = b[i + 1];
        d[i + 2] = b[i + 2];
      }
      d[i + 3] = Math.round(na * 255);
    }
  }
  ctx.putImageData(a, 0, top);
}

/**
 * Làm nét kiểu unsharp mask ở bước xuất ảnh: viền tóc, tai, mắt và nếp áo rõ hơn mà không đổi màu da.
 * Chỉ tác động lên chênh lệch độ sáng (không làm lệch màu); điểm có chênh lệch quá nhỏ được bỏ qua để không nổi hạt.
 */
function sharpen(c: HTMLCanvasElement, amount: number) {
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx || !('filter' in ctx)) return;
  const radius = Math.max(0.7, Math.min(2.2, c.width / 900));
  const blur = document.createElement('canvas');
  blur.width = c.width;
  blur.height = c.height;
  const bctx = blur.getContext('2d', { willReadFrequently: true });
  if (!bctx) return;
  bctx.filter = `blur(${radius}px)`;
  bctx.drawImage(c, 0, 0);
  bctx.filter = 'none';
  const a = ctx.getImageData(0, 0, c.width, c.height);
  const b = bctx.getImageData(0, 0, c.width, c.height).data;
  const d = a.data;
  for (let i = 0; i < d.length; i += 4) {
    const diff = 0.299 * (d[i] - b[i]) + 0.587 * (d[i + 1] - b[i + 1]) + 0.114 * (d[i + 2] - b[i + 2]);
    if (Math.abs(diff) < 3) continue;
    // giới hạn mức tăng để viền tóc trên nền trắng không bị quầng sáng
    const add = Math.max(-28, Math.min(28, diff * amount));
    d[i] += add;
    d[i + 1] += add;
    d[i + 2] += add;
  }
  ctx.putImageData(a, 0, 0);
}

export function renderPhoto(o: RenderOpts): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = o.outW;
  c.height = o.outH;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('canvas');
  fillBg(ctx, o.bgColor, o.outW, o.outH);
  const r = cropRect(o.auto, o.outW / o.outH, o.crop, o.source.width, o.source.height);
  ctx.imageSmoothingQuality = 'high';
  if (o.enhance) ctx.filter = `brightness(${o.enhance.brightness}) contrast(${o.enhance.contrast}) saturate(${o.enhance.saturate ?? 1})`;
  if (o.crop.angle || o.crop.flip) {
    // xoay, lật quanh tâm khung; vẽ cả ảnh nguồn để góc khung vẫn có điểm ảnh khi xoay
    const k = o.outW / r.w;
    ctx.save();
    ctx.translate(o.outW / 2, o.outH / 2);
    ctx.rotate(((o.crop.angle ?? 0) * Math.PI) / 180);
    ctx.scale(o.crop.flip ? -1 : 1, 1);
    ctx.drawImage(o.source, -(r.x + r.w / 2) * k, -(r.y + r.h / 2) * k, o.source.width * k, o.source.height * k);
    ctx.restore();
  } else ctx.drawImage(o.source, r.x, r.y, r.w, r.h, 0, 0, o.outW, o.outH);
  ctx.filter = 'none';
  sharpen(c, 0.65);
  if (o.watermark) drawWatermark(ctx, o.outW, o.outH);
  return c;
}

function drawWatermark(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.save();
  ctx.rotate(-Math.PI / 6);
  ctx.font = `700 ${Math.round(w * 0.1)}px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(255,255,255,0.38)';
  ctx.strokeStyle = 'rgba(30,41,59,0.28)';
  ctx.lineWidth = Math.max(1, w * 0.004);
  const step = h * 0.26;
  for (let y = -h; y < h * 1.6; y += step) {
    for (let x = -w; x < w * 1.6; x += w * 0.62) {
      ctx.strokeText('PixaID', x, y);
      ctx.fillText('PixaID', x, y);
    }
  }
  ctx.restore();
}

export function canvasToBlob(c: HTMLCanvasElement, type = 'image/jpeg', quality = 0.9): Promise<Blob> {
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('toBlob'))), type, quality));
}

/* ---------- Tách nền bằng AI chạy ngay trong trình duyệt ---------- */

/**
 * Tách người khỏi nền bằng mô hình AI (@imgly/background-removal, ONNX/WASM).
 * Ảnh không rời khỏi thiết bị; chỉ tệp mô hình được tải về lần đầu rồi lưu đệm.
 * Trả về null nếu mô hình không chạy được, khi đó dùng makeCutout làm phương án dự phòng.
 */
export async function aiCutout(src: HTMLCanvasElement, onProgress?: (p: number) => void): Promise<CutoutResult | null> {
  try {
    const { removeBackground } = await import('@imgly/background-removal');
    const input = await canvasToBlob(src, 'image/png');
    const out = await removeBackground(input, {
      model: 'isnet_fp16',
      output: { format: 'image/png' },
      progress: (_key: string, current: number, total: number) => {
        if (onProgress && total) onProgress(Math.min(1, current / total));
      },
    });
    const bmp = await createImageBitmap(out);
    const canvas = document.createElement('canvas');
    canvas.width = src.width;
    canvas.height = src.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close();
    // kiểm tra có thật sự tách được người (đủ điểm ảnh đục) hay không
    const probe = document.createElement('canvas');
    probe.width = 64;
    probe.height = 64;
    const pctx = probe.getContext('2d', { willReadFrequently: true });
    if (!pctx) return null;
    pctx.drawImage(canvas, 0, 0, 64, 64);
    const px = pctx.getImageData(0, 0, 64, 64).data;
    let opaque = 0;
    for (let i = 3; i < px.length; i += 4) if (px[i] > 200) opaque++;
    const ratio = opaque / (64 * 64);
    if (ratio < 0.06 || ratio > 0.97) return null;
    return { canvas, applied: true, edgeColor: '#ffffff' };
  } catch {
    return null;
  }
}

/* ---------- Đổi trang phục sang áo sơ mi trắng ---------- */

/**
 * Vẽ áo sơ mi trắng (cổ bẻ, hở cổ chữ V) lên phần thân dưới cằm của ảnh đã tách nền.
 * Chỉ tô trong vùng có người (theo độ đục của ảnh tách nền) nên không tràn ra nền.
 * Đây là phép tô theo hình học từ vị trí khuôn mặt, không phải AI sinh ảnh:
 * tóc dài che vai hoặc tư thế nghiêng nhiều có thể cho kết quả chưa đẹp.
 */
function drawnShirt(cut: HTMLCanvasElement, face: Box): HTMLCanvasElement {
  const w = cut.width;
  const h = cut.height;
  const s = face.w;
  const u = face.h;
  const cx = face.x + face.w / 2;
  const t = face.y + face.h; // cằm

  const layer = document.createElement('canvas');
  layer.width = w;
  layer.height = h;
  const L = layer.getContext('2d');
  if (!L) return cut;

  // thân áo
  const grad = L.createLinearGradient(0, t, 0, h);
  grad.addColorStop(0, '#FFFFFF');
  grad.addColorStop(1, '#E9ECF1');
  L.fillStyle = grad;
  L.beginPath();
  L.moveTo(0, h);
  L.lineTo(0, t + 0.5 * u);
  L.lineTo(cx - 3 * s, t + 0.5 * u);
  L.lineTo(cx - 1.0 * s, t + 0.3 * u);
  L.lineTo(cx - 0.32 * s, t + 0.14 * u);
  L.lineTo(cx, t + 0.42 * u);
  L.lineTo(cx + 0.32 * s, t + 0.14 * u);
  L.lineTo(cx + 1.0 * s, t + 0.3 * u);
  L.lineTo(cx + 3 * s, t + 0.5 * u);
  L.lineTo(w, t + 0.5 * u);
  L.lineTo(w, h);
  L.closePath();
  L.fill();

  // phần cổ lộ ra trong cổ chữ V: lấy màu da ở cổ để vá chỗ còn lộ áo cũ
  const sx = Math.max(0, Math.min(w - 1, Math.round(cx)));
  const sy = Math.max(0, Math.min(h - 1, Math.round(t + 0.06 * u)));
  const px = cut.getContext('2d')?.getImageData(sx, sy, 1, 1).data;
  if (px && px[3] > 128) {
    L.fillStyle = `rgb(${px[0]},${px[1]},${px[2]})`;
    L.beginPath();
    L.moveTo(cx - 0.33 * s, t + 0.13 * u);
    L.lineTo(cx + 0.33 * s, t + 0.13 * u);
    L.lineTo(cx, t + 0.44 * u);
    L.closePath();
    L.fill();
  }

  // hai cánh cổ áo
  L.strokeStyle = 'rgba(120,130,150,0.45)';
  L.lineWidth = Math.max(1.5, s * 0.012);
  L.lineJoin = 'round';
  for (const k of [-1, 1]) {
    L.fillStyle = '#FFFFFF';
    L.beginPath();
    L.moveTo(cx + k * 0.34 * s, t + 0.1 * u);
    L.lineTo(cx + k * 0.02 * s, t + 0.5 * u);
    L.lineTo(cx + k * 0.3 * s, t + 0.62 * u);
    L.lineTo(cx + k * 0.6 * s, t + 0.28 * u);
    L.closePath();
    L.fill();
    L.stroke();
  }
  // đường nẹp giữa áo
  L.beginPath();
  L.moveTo(cx, t + 0.5 * u);
  L.lineTo(cx, h);
  L.stroke();

  // chỉ giữ phần nằm trong hình người
  L.globalCompositeOperation = 'destination-in';
  L.drawImage(cut, 0, 0);

  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const O = out.getContext('2d');
  if (!O) return cut;
  O.drawImage(cut, 0, 0);
  O.drawImage(layer, 0, 0);
  return out;
}

/**
 * Ước lượng ô khuôn mặt từ hình người đã tách nền, dùng khi trình duyệt không dò được mặt.
 * Đầu là đoạn hẹp ở trên cùng; vai là hàng đầu tiên rộng hơn hẳn đầu.
 */
export function estimateFaceFromCutout(cut: HTMLCanvasElement): Box | null {
  const sw = 96;
  const sh = Math.max(16, Math.round((cut.height / cut.width) * sw));
  const sc = document.createElement('canvas');
  sc.width = sw;
  sc.height = sh;
  const ctx = sc.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(cut, 0, 0, sw, sh);
  const d = ctx.getImageData(0, 0, sw, sh).data;
  const rows: { l: number; r: number }[] = [];
  for (let y = 0; y < sh; y++) {
    let l = -1;
    let r = -1;
    for (let x = 0; x < sw; x++) {
      if (d[(y * sw + x) * 4 + 3] > 128) {
        if (l < 0) l = x;
        r = x;
      }
    }
    rows.push({ l, r });
  }
  const top = rows.findIndex((q) => q.l >= 0);
  if (top < 0) return null;
  const span = (q: { l: number; r: number }) => (q.l < 0 ? 0 : q.r - q.l + 1);
  // bề rộng đầu: lớn nhất trong 12% chiều cao người ở phía trên
  const personH = sh - top;
  let headW = 0;
  for (let y = top; y < top + Math.max(3, Math.round(personH * 0.22)) && y < sh; y++) headW = Math.max(headW, span(rows[y]));
  if (headW < 6) return null;
  let shoulder = -1;
  for (let y = top + Math.round(headW * 0.9); y < sh; y++) {
    if (span(rows[y]) > headW * 1.45) {
      shoulder = y;
      break;
    }
  }
  const k = cut.width / sw;
  const headH = headW * 1.25;
  const chin = shoulder > 0 ? Math.min(shoulder - headW * 0.12, top + headH) : top + headH;
  const faceH = Math.max(6, chin - top);
  const cxs = (rows[top + Math.round(faceH * 0.5)].l + rows[top + Math.round(faceH * 0.5)].r) / 2;
  const faceW = headW * 0.9;
  return { x: (cxs - faceW / 2) * k, y: top * k, w: faceW * k, h: faceH * k };
}

/** Hạ nhẹ độ sáng áo để vai áo vẫn tách khỏi nền trắng, kể cả sau khi ảnh được tăng sáng. */
function toneShirt(d: Uint8ClampedArray, amount: number) {
  for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) d[i + c] *= amount;
}

export type Tint = [number, number, number];
export const BLUE_SHIRT: Tint = [205, 226, 250];
export const CREAM_SHIRT: Tint = [246, 238, 222];
export const GRAY_SHIRT: Tint = [208, 211, 216];
export const PINK_SHIRT: Tint = [247, 213, 219];

/** Nhuộm màu áo trắng theo kiểu multiply: giữ nguyên nếp vải, cúc và độ trong suốt. */
function tintCanvas(c: HTMLCanvasElement, tint: Tint) {
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;
  const id = ctx.getImageData(0, 0, c.width, c.height);
  for (let i = 0; i < id.data.length; i += 4) for (let n = 0; n < 3; n++) id.data[i + n] = (id.data[i + n] * tint[n]) / 255;
  ctx.putImageData(id, 0, 0);
}

/** Ảnh nhỏ chỉ có phần áo (đã tách nền), dùng cho ô chọn trang phục. */
export async function shirtThumb(kind: 'female' | 'male', tint: Tint | null = null, tpl?: ShirtTpl): Promise<string | undefined> {
  const shirt = await (tpl ? loadShirtImage(tpl.url, tpl.autoOpen) : kind === 'male' ? loadMaleShirt() : loadShirt());
  if (!shirt) return undefined;
  const c = document.createElement('canvas');
  c.width = 200;
  c.height = 176;
  const [x, y, w, h] = tpl ? tpl.thumb : kind === 'male' ? MALE_TPL.thumb : [0, 180, 1086, 956];
  c.getContext('2d')?.drawImage(shirt, x, y, w, h, 0, 0, 200, 176);
  if (tint) tintCanvas(c, tint);
  return c.toDataURL('image/png');
}

/** Áo sơ mi trắng mẫu: tách khỏi nền trắng của ảnh gốc, chỉ làm một lần rồi dùng lại. */
export const SHIRT_URL = '/ao-so-mi-trang.webp';
let shirtPromise: Promise<HTMLCanvasElement | null> | null = null;

export function loadShirt(): Promise<HTMLCanvasElement | null> {
  shirtPromise ??= new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0);
        const W = c.width;
        const H = c.height;
        const id = ctx.getImageData(0, 0, W, H);
        const d = id.data;
        // nền gần trắng và trung tính; thân áo hơi ngả xanh nên không lẫn vào
        const isBg = (i: number) => Math.min(d[i], d[i + 1], d[i + 2]) >= 248 && Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) <= 2;
        const seen = new Uint8Array(W * H);
        const stack: number[] = [];
        const push = (x: number, y: number) => {
          if (x < 0 || y < 0 || x >= W || y >= H) return;
          const p = y * W + x;
          if (seen[p] || !isBg(p * 4)) return;
          seen[p] = 1;
          stack.push(p);
        };
        // chỉ gieo từ phần trên của ảnh (trên vai) để không lọt vào thân áo
        for (let x = 0; x < W; x++) push(x, 0);
        for (let y = 0; y < H * 0.25; y++) {
          push(0, y);
          push(W - 1, y);
        }
        while (stack.length) {
          const p = stack.pop()!;
          const x = p % W;
          const y = (p - x) / W;
          push(x + 1, y);
          push(x - 1, y);
          push(x, y + 1);
          push(x, y - 1);
        }
        for (let p = 0; p < W * H; p++) if (seen[p]) d[p * 4 + 3] = 0;
        // chỉ giữ mảng liền với thân áo, bỏ các đốm lẻ còn sót
        const keep = new Uint8Array(W * H);
        const st2: number[] = [Math.floor(H * 0.85) * W + Math.floor(W / 2)];
        keep[st2[0]] = 1;
        while (st2.length) {
          const p = st2.pop()!;
          const x = p % W;
          const y = (p - x) / W;
          for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
            if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
            const q = ny * W + nx;
            if (keep[q] || d[q * 4 + 3] === 0) continue;
            keep[q] = 1;
            st2.push(q);
          }
        }
        for (let p = 0; p < W * H; p++) if (!keep[p]) d[p * 4 + 3] = 0;
        toneShirt(d, 0.92);
        ctx.putImageData(id, 0, 0);
        resolve(c);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = SHIRT_URL;
  });
  return shirtPromise;
}

// các điểm trên ảnh áo mẫu (toạ độ pixel của /ao-so-mi-trang.webp, rộng 1086, cao 1448)
const SHIRT_CX = 545; // trục giữa áo
const SHIRT_TOP = 250; // mép trên cổ áo sau
const SHIRT_W = 1086;
const SHIRT_H = 1448;
// phần hở của cổ áo, nơi cổ và ngực người lộ ra
const SHIRT_HOLE: [number, number][] = [[392, 222], [700, 222], [700, 262], [562, 484], [547, 490], [532, 484], [392, 262]];

/** Số đo cổ và cách đặt cổ áo của lần ghép gần nhất, để kiểm thử và báo cáo. */
export interface CollarFit {
  neck: NeckGeometry | null;
  /** cổ dựng từ điểm mốc (nếu có) */
  model: NeckModel | null;
  /** đã dùng phương án dự phòng (không co, không xoay, không dịch cổ áo) và lý do */
  fallback: boolean;
  reasons: string[];
  /** tỉ lệ co ngang vùng cổ áo, độ xoay (độ), dịch dọc (điểm ảnh) */
  collarScale: number;
  rotationDeg: number;
  shiftY: number;
  /** bề rộng miệng cổ áo sau khi đặt, ở hàng dưới cằm 0.16 chiều cao mặt */
  openingW: number;
  ms: number;
  /** mức xử lý: high = co, xoay và dịch theo số đo; medium = chỉ canh tâm và co (thận trọng); low = phương án dự phòng cũ */
  level: 'high' | 'medium' | 'low';
}
export let lastCollarFit: CollarFit | null = null;
/** tắt `adaptive` để so sánh với cách cũ (chỉ co dãn nhẹ theo bề rộng cổ, không xoay, không dịch) */
export const collarOptions = { adaptive: true, landmarks: true, /** cổ hẹp hơn cổ áo mẫu nhưng đo sạch thì co cổ áo thận trọng (tối thiểu narrowFloor), để cổ áo ôm cổ thay vì để khe thừa */ conservative: true, narrowFloor: 0.85, /** hạ cánh cổ cả ở ảnh dự phòng: thử trên 101, 089, 027, 041 thấy gần như không đổi nên để tắt */ lowerWings: false, /** cánh cổ nhô cao hơn cằm quá ngưỡng này (theo chiều cao mặt) thì hạ */ wingTrigger: 0.12, /** độ cao đích của đỉnh cánh so với cằm */ wingTop: 0.08, /** cắt bỏ phần cổ sau thừa: phần cánh cổ nhô cao hơn (cằm - wingCut) bị cắt vát chéo thay vì giữ; 0 = tắt */ wingCut: 0.005, /** chỉ cắt khi cánh nhô cao hơn cằm quá ngưỡng này (theo chiều cao mặt) */ wingCutTrigger: 0.05, };

/**
 * Mặc áo sơ mi trắng mẫu cho người đã tách nền: giữ đầu và cổ, bỏ quần áo cũ,
 * đặt áo mẫu sao cho cổ áo ôm đúng cổ theo vị trí cằm và bề rộng khuôn mặt.
 */
export async function whiteShirt(cut: HTMLCanvasElement, face: Box, kind: 'female' | 'male' = 'female', masks: { head: HTMLCanvasElement; front: HTMLCanvasElement; skin: HTMLCanvasElement; neck?: { model: NeckModel; lm: NeckLandmarks } | null } | null = null, tint: Tint | null = null, tpl?: ShirtTpl): Promise<HTMLCanvasElement> {
  const male = kind === 'male' || !!tpl;
  const T = tpl ?? MALE_TPL;
  const shirt = await (male ? loadShirtImage(T.url, T.autoOpen) : loadShirt());
  if (!shirt) return male ? cut : drawnShirt(cut, face);
  // áo chụp phẳng giữ cổ sau: `shirt` là ảnh nguyên vẹn (lớp sau), `front` là bản đã khoét miệng cổ (lớp trước)
  const flat = male && !!T.flat;
  const front = flat ? ((await loadShirtImage(T.url, true)) ?? shirt) : shirt;
  const w = cut.width;
  const h = cut.height;
  const s = face.w;
  const u = face.h;
  const cx = face.x + face.w / 2;
  const t = face.y + face.h; // cằm

  // tỉ lệ và vị trí đặt áo mẫu lên ảnh người; áo nam đặt khớp theo cằm và bề rộng mặt của ảnh mẫu
  const k = male ? s / T.faceW : (2.7 * s) / 1010;
  const t0 = performance.now();
  const cxT = male ? T.cx : SHIRT_CX;
  // vùng cổ áo co dãn riêng theo từng người (kc), xoay theo trục cổ (ang), dịch dọc (dy); thân áo giữ nguyên tỉ lệ
  let kc = 1;
  let ang = 0;
  let dy = 0;
  let pivotX = cx;
  // hạ riêng từng cánh cổ (trái, phải của ảnh) khi nó nhô lên quá cằm mà không có mặt hay tóc che; 1 là giữ nguyên
  let svL = 1;
  let svR = 1;
  let ox = cx - cxT * k;
  const oy0 = male ? t - T.chin * k : t - 0.04 * u - SHIRT_TOP * k;
  const oy = () => oy0 + dy;
  const neckLine = male ? T.neck : SHIRT_HOLE;
  const collarEnd = male ? T.neck[2][1] : 0;
  const blend = male ? 1.2 * (T.neck[3][1] - T.neck[2][1]) + 40 : 1;
  /** hệ số co ngang tại hàng y của ảnh áo: kc ở cổ áo, mượt dần về 1 ở thân */
  const kxAt = (y: number) => {
    if (!male || kc === 1 || y <= collarEnd) return kc;
    const f = Math.min(1, (y - collarEnd) / blend);
    return kc + (1 - kc) * f * f * (3 - 2 * f);
  };
  const rot = (x: number, y: number): [number, number] => {
    if (!ang) return [x, y];
    const py = t;
    const c = Math.cos(ang);
    const sn = Math.sin(ang);
    return [pivotX + (x - pivotX) * c - (y - py) * sn, py + (x - pivotX) * sn + (y - py) * c];
  };
  /** hàng y của ảnh áo sau khi hạ riêng từng cánh cổ: phần cao hơn chân cổ co lại về phía chân cổ */
  const yv = (y: number, left: boolean) => {
    const sv = left ? svL : svR;
    return !male || sv === 1 || y >= collarEnd ? y : collarEnd - sv * (collarEnd - y);
  };
  const pt = ([x, y]: [number, number]): [number, number] => rot(ox + (cxT + (x - cxT) * kxAt(y)) * k, oy() + yv(y, x < cxT) * k);
  /** áo đã co dãn theo cổ, xoay, kéo dài vạt xuống hết khung: vẽ một lần ra khung ảnh rồi dùng lại */
  let frontMemo: HTMLCanvasElement | null = null;
  /** các đường cắt cổ sau thừa: phần áo phía trên đường nối (inner, y) và (outer, y + slope) bị xoá */
  let wingCuts: { inner: number; outer: number; far: number; y: number; yo: number; yf: number }[] = [];
  const cutWings = (c: HTMLCanvasElement) => {
    const g = c.getContext('2d');
    if (!g || !wingCuts.length) return c;
    g.save();
    g.globalCompositeOperation = 'destination-out';
    for (const wg of wingCuts) {
      g.beginPath();
      const top = Math.min(wg.y, wg.yo, wg.yf) - 0.6 * u;
      g.moveTo(wg.inner, wg.y);
      g.lineTo(wg.outer, wg.yo);
      g.lineTo(wg.far, wg.yf);
      g.lineTo(wg.far, top);
      g.lineTo(wg.inner, top);
      g.closePath();
      g.fill();
    }
    g.restore();
    return c;
  };
  const warpedFront = () => (frontMemo ??= cutWings(warp(front)));
  const warp = (img: HTMLCanvasElement) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    if (!g) return c;
    g.imageSmoothingQuality = 'high';
    if (ang) {
      g.translate(pivotX, t);
      g.rotate(ang);
      g.translate(-pivotX, -t);
    }
    const top = oy();
    const edge = Math.min(img.height, collarEnd + blend);
    if (kc === 1 && svL === 1 && svR === 1) g.drawImage(img, ox, top, img.width * k, img.height * k);
    else {
      const band = 2;
      for (let y = 0; y < edge; y += band) {
        const kk = kxAt(y);
        const rows = Math.min(band, edge - y);
        // nửa trái và nửa phải vẽ riêng để mỗi cánh cổ hạ độc lập
        const yl = yv(y, true);
        const yl2 = yv(y + rows, true);
        const yr = yv(y, false);
        const yr2 = yv(y + rows, false);
        g.drawImage(img, 0, y, cxT, rows, ox + (cxT - cxT * kk) * k, top + yl * k, cxT * kk * k + 0.6, (yl2 - yl) * k + 0.6);
        g.drawImage(img, cxT, y, img.width - cxT, rows, ox + cxT * k - 0.3, top + yr * k, (img.width - cxT) * kk * k + 0.3, (yr2 - yr) * k + 0.6);
      }
      g.drawImage(img, 0, edge, img.width, img.height - edge, ox, top + edge * k, img.width * k, (img.height - edge) * k);
    }
    // ảnh khách cao hơn áo mẫu thì kéo dài vạt áo xuống hết khung
    const end = top + img.height * k;
    if (end < h + 60) g.drawImage(img, 0, img.height - 3, img.width, 2, ox, end - 1, img.width * k, h + 60 - end);
    return c;
  };

  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const O = out.getContext('2d');
  const src = cut.getContext('2d', { willReadFrequently: true });
  if (!O || !src) return cut;

  /** vẽ đè tóc và mặt thật lên trên áo, để tóc dài không bị cắt ngang và cổ áo không che cằm */
  const drawFront = () => {
    if (!masks) return;
    const f = document.createElement('canvas');
    f.width = w;
    f.height = h;
    const F = f.getContext('2d');
    if (!F) return;
    F.drawImage(cut, 0, 0);
    F.globalCompositeOperation = 'destination-in';
    F.drawImage(masks.front, 0, 0);
    O.drawImage(f, 0, 0);
  };

  const holePath = (c: CanvasRenderingContext2D) => {
    c.beginPath();
    neckLine.forEach((p, i) => {
      const [x, y] = pt(p);
      if (i) c.lineTo(x, y);
      else c.moveTo(x, y);
    });
    c.closePath();
  };

  // 1. màu da lấy ở hai má và sống mũi: chắc chắn là da, kể cả khi ước lượng cằm hơi lệch
  const samples: number[][] = [];
  for (const [fx, fy] of [[-0.22, 0.36], [0.22, 0.36], [-0.16, 0.28], [0.16, 0.28], [0, 0.5]]) {
    const x = Math.max(0, Math.min(w - 1, Math.round(cx + fx * s)));
    const y = Math.max(0, Math.min(h - 1, Math.round(t - fy * u)));
    const p = src.getImageData(x, y, 1, 1).data;
    if (p[3] > 128) samples.push([p[0], p[1], p[2]]);
  }
  samples.sort((p, q) => p[0] + p[1] + p[2] - (q[0] + q[1] + q[2]));
  const skin = samples[Math.floor(samples.length / 2)] ?? [226, 184, 160];
  const cheek = [...skin];
  let neck: HTMLCanvasElement | null = null;
  let neckGeo: NeckGeometry | null = null;
  let fitModel: NeckModel | null = null;
  let fitFallback = false;
  let fitReasons: string[] = [];
  let hiddenNeck = false;
  let bareChest = false;
  if (masks) {
    neck = document.createElement('canvas');
    neck.width = w;
    neck.height = h;
    const N = neck.getContext('2d', { willReadFrequently: true });
    if (N) {
      N.save();
      N.beginPath();
      N.rect(cx - 0.6 * s, t - 0.08 * u, 1.2 * s, 0.8 * u);
      N.clip();
      N.drawImage(cut, 0, 0);
      N.restore();
      N.globalCompositeOperation = 'destination-in';
      N.drawImage(masks.skin, 0, 0);
      // màu vá lấy trung bình da ngay dưới cằm
      const x0 = Math.max(0, Math.round(cx - 0.18 * s));
      const y0 = Math.max(0, Math.min(h - 1, Math.round(t + 0.05 * u)));
      const patch = N.getImageData(x0, y0, Math.max(1, Math.min(w - x0, Math.round(0.36 * s))), Math.max(1, Math.min(h - y0, Math.round(0.12 * u)))).data;
      const sum = [0, 0, 0];
      let count = 0;
      for (let i = 0; i < patch.length; i += 4) {
        if (patch[i + 3] < 220) continue;
        for (let c = 0; c < 3; c++) sum[c] += patch[i + c];
        count++;
      }
      // trộn với màu má để cổ không tối hơn mặt (dưới cằm thường bị bóng)
      if (count > 20) for (let c = 0; c < 3; c++) skin[c] = Math.round((sum[c] / count) * 0.35 + cheek[c] * 0.65);
    }
  }
  if (male && neck) {
    // đo bề rộng cổ thật ở vài hàng dưới cằm, so với miệng cổ áo mẫu ở cùng độ cao rồi co dãn áo cho vừa
    const N = neck.getContext('2d', { willReadFrequently: true });
    const SC = front.getContext('2d', { willReadFrequently: true });
    const run = (d: Uint8ClampedArray, W: number, y: number, x0: number, solid: boolean) => {
      const ok = (x: number) => (d[(y * W + x) * 4 + 3] > 128) === solid;
      if (x0 < 0 || x0 >= W || !ok(x0)) return 0;
      let a = x0;
      let b = x0;
      while (a > 0 && ok(a - 1)) a--;
      while (b < W - 1 && ok(b + 1)) b++;
      return b - a + 1;
    };
    if (N && SC) {
      const nd = N.getImageData(0, 0, w, h);
      const sd = SC.getImageData(0, 0, front.width, front.height);
      const ratios: number[] = [];
      for (const f of [0.1, 0.16, 0.22]) {
        const y = Math.round(t + f * u);
        const yt = Math.round(T.chin + (y - t) / k);
        if (y < 0 || y >= h || yt < 0 || yt >= front.height) continue;
        const nw = run(nd.data, w, y, Math.round(cx), true);
        const hw = run(sd.data, front.width, yt, Math.round(T.cx), false);
        if (nw > 0.25 * s && hw > 20) ratios.push((nw * 1.08) / (hw * k));
      }
      let handled = false;
      const nm = collarOptions.adaptive && collarOptions.landmarks ? (masks?.neck?.model ?? null) : null;
      if (nm && masks?.neck) {
        // cổ dựng từ điểm mốc hàm, vai và mặt nạ da: dùng số đo thật; thiếu tin cậy thì dự phòng và ghi lý do
        const reasons = [...nm.reasons];
        let usable = !nm.fallback;
        // so bề rộng cổ thật (quy về hệ toạ độ mẫu) với cửa sổ cổ của mẫu ở hàng ngay dưới cằm, cả hai lấy từ hình học thật, không có hằng số
        const winW = (T.neck[2][0] - T.neck[5][0]) * k;
        const occluded = nm.occludedL || nm.occludedR;
        let ratio = winW > 20 && nm.width > 0 ? (nm.width * 1.08) / winW : 0;
        // mép cổ bị tóc che thì bề rộng đo chỉ là cận dưới: không được thu hẹp cổ áo theo số đo đó
        if (occluded && ratio > 0) ratio = Math.max(ratio, 1);
        // mức tin cậy trung bình: cổ hẹp hơn cổ áo mẫu nhưng đo sạch (vùng cổ tin cậy cao, mép không bị tóc che) thì co thận trọng, không co sát số đo
        if (collarOptions.conservative && usable && !occluded && nm.segConfidence >= 0.7 && ratio >= 0.5 && ratio < 0.7) {
          reasons.push(`conservative-scaling-narrow-neck-measured-${ratio.toFixed(2)}-applied-${collarOptions.narrowFloor}`);
          ratio = collarOptions.narrowFloor;
        }
        if (usable && !(ratio >= 0.7 && ratio <= 1.3)) {
          // cổ quá hẹp hoặc quá rộng so với cổ áo mẫu: không ép co dãn mạnh, dùng phương án an toàn
          usable = false;
          reasons.push(ratio ? `neck-to-collar-ratio-${ratio.toFixed(2)}-outside-0.70-1.30` : 'no-collar-window');
        }
        fitModel = nm;
        fitReasons = reasons;
        fitFallback = !usable;
        if (usable) {
          handled = true;
          // da cổ chỉ giữ trong hai bờ cổ đã đo và đến chân cổ đã đo (không kéo da ngực, vai vào miệng cổ áo); mép làm mềm
          const m = document.createElement('canvas');
          m.width = w;
          m.height = h;
          const M = m.getContext('2d');
          if (M) {
            const ya = t - 0.08 * u;
            const yb = Math.min(t + 0.8 * u, Math.max(nm.yBase + 0.06 * u, t + 0.25 * u));
            const marL = (nm.occludedL ? 0.14 : 0.03) * s;
            const marR = (nm.occludedR ? 0.14 : 0.03) * s;
            const xl = (y: number) => nm.left.a + nm.left.b * y - marL;
            const xr = (y: number) => nm.right.a + nm.right.b * y + marR;
            M.filter = `blur(${Math.max(1.5, 0.03 * s)}px)`;
            M.fillStyle = '#000';
            M.beginPath();
            M.moveTo(xl(ya), ya);
            M.lineTo(xr(ya), ya);
            M.lineTo(xr(yb), yb);
            M.lineTo(xl(yb), yb);
            M.closePath();
            M.fill();
            N.globalCompositeOperation = 'destination-in';
            N.drawImage(m, 0, 0);
            N.globalCompositeOperation = 'source-over';
          }
          kc = ratio;
          pivotX = nm.cx;
          ox = nm.cx - cxT * k;
          // xoay và dịch dọc chỉ khi đo rất chắc và nghiêng nhỏ; ngoài ra chỉ canh tâm và co theo bề rộng cổ
          if (nm.confidence >= 0.8 && Math.abs(nm.tilt) <= 0.12 && !occluded) {
            ang = -nm.tilt;
            // đưa đáy miệng cổ áo về gần chân cổ thật, nhích nhẹ (giới hạn an toàn) và không để cổ áo lên chạm cằm
            const base = oy0 + T.u.bot[1] * k;
            dy = Math.max(-0.02 * u, Math.min(0.05 * u, 0.5 * nm.confidence * (nm.yBase - base)));
          } else fitReasons = [...fitReasons, 'rotation-and-shift-withheld'];
        }
      }
      // phương án an toàn (cách ghép cũ, không co/xoay/dịch cổ áo theo số đo) khi chưa dựng được cổ đủ tin cậy
      if (!handled) {
      // đo cổ thật của người này: bề rộng, trục, độ nghiêng, chiều cao cổ lộ ra
      const geo = measureNeck({ data: nd.data, w, h, cx, chin: t, faceW: s, faceH: u });
      const good = collarOptions.adaptive && !nm && !!geo && geo.quality >= 0.45;
      neckGeo = geo;
      if (good && geo && N) {
        // da cổ chỉ giữ trong bề ngang cổ đã đo (cộng lề), mép làm mềm: thay cho khung chữ nhật cố định gây cạnh dọc thẳng cạnh hàm
        const m = document.createElement('canvas');
        m.width = w;
        m.height = h;
        const M = m.getContext('2d');
        if (M) {
          const slope = Math.tan(geo.tilt);
          const half = 0.5 * geo.width + 0.12 * s;
          const ya = t - 0.08 * u;
          const yb = t + 0.8 * u;
          const cAt = (y: number) => geo.cx + slope * (y - (t + 0.1 * u));
          M.filter = `blur(${Math.max(1.5, 0.035 * s)}px)`;
          M.fillStyle = '#000';
          M.beginPath();
          M.moveTo(cAt(ya) - half, ya);
          M.lineTo(cAt(ya) + half, ya);
          M.lineTo(cAt(yb) + half, yb);
          M.lineTo(cAt(yb) - half, yb);
          M.closePath();
          M.fill();
          N.globalCompositeOperation = 'destination-in';
          N.drawImage(m, 0, 0);
          N.globalCompositeOperation = 'source-over';
        }
      }
      if (ratios.length || good) {
        ratios.sort((p, q) => p - q);
        // đo chắc thì co dãn miệng cổ rộng hơn một chút (0.8 đến 1.15); bề rộng cổ đo từ mặt nạ da còn hay phồng (lẫn hàm, vai) nên không mở rộng hơn
        const sureW = good && !!geo && geo.quality >= 0.6;
        const lo = sureW ? 0.8 : 0.85;
        const hi = sureW ? 1.15 : 1.1;
        if (ratios.length) kc = Math.max(lo, Math.min(hi, ratios[Math.floor(ratios.length / 2)]));
        if (good && geo) {
          pivotX = geo.cx;
          ox = geo.cx - cxT * k;
          // xoay và dịch dọc chỉ khi số đo chắc chắn: độ nghiêng chạm trần (8 độ) thường là mặt nạ da lẫn tóc, tay, vai
          const sure = geo.quality >= 0.6 && Math.abs(geo.tilt) < 0.135;
          if (sure) {
            ang = -geo.tilt;
            // cổ lộ ra ngắn hay dài: đưa đáy miệng cổ áo về gần chân cổ thật, nhích nhẹ và không để cổ áo lên chạm cằm
            const base = oy0 + T.u.bot[1] * k;
            dy = Math.max(-0.02 * u, Math.min(0.05 * u, 0.5 * geo.quality * (t + geo.height - base)));
          }
        } else ox = cx - cxT * k;
      }
      }
      if (collarOptions.adaptive) {
        // cổ bị tóc hoặc áo tối che: dưới cằm gần như không có da
        const rx = Math.max(0, Math.round(cx - 0.2 * s));
        const ry = Math.max(0, Math.min(h - 1, Math.round(t + 0.05 * u)));
        const rw = Math.min(w - rx, Math.round(0.4 * s));
        const rh = Math.min(h - ry, Math.round(0.15 * u));
        if (rw > 0 && rh > 0) {
          const d = N.getImageData(rx, ry, rw, rh).data;
          let c = 0;
          for (let i = 3; i < d.length; i += 4) if (d[i] > 128) c++;
          if (c / (rw * rh) < 0.35) {
            hiddenNeck = true;
            fitReasons = [...fitReasons, 'neck-hidden-by-hair-or-clothing'];
          }
        }
        // người cởi trần: mặt nạ da tràn xuống ngực. Chỉ giữ da ngay dưới cằm, phần dưới là mặt trong cổ áo, không phải ngực
        if (!hiddenNeck && fitModel?.reasons.includes('skin-mask-overflows-jaw')) {
          N.save();
          N.globalCompositeOperation = 'destination-out';
          bareChest = true;
          const fade = N.createLinearGradient(0, t + 0.08 * u, 0, t + 0.17 * u);
          fade.addColorStop(0, 'rgba(0,0,0,0)');
          fade.addColorStop(1, 'rgba(0,0,0,1)');
          N.fillStyle = fade;
          N.fillRect(0, t + 0.08 * u, w, h);
          N.restore();
          fitReasons = [...fitReasons, 'bare-chest-skin-limited'];
        }
        // cánh cổ nhô cao hơn cằm mà không có mặt hay tóc che thì hạ riêng cánh đó, thân áo giữ nguyên
        if ((handled || collarOptions.lowerWings) && masks) {
          const x0 = Math.max(0, Math.round(cx - s));
          const x1 = Math.min(w, Math.round(cx + s));
          const y0 = Math.max(0, Math.round(t - 0.35 * u));
          const y1 = Math.min(h, Math.round(t + 0.02 * u));
          const wc = warp(front).getContext('2d', { willReadFrequently: true });
          const fc = masks.front.getContext('2d', { willReadFrequently: true });
          if (x1 > x0 && y1 > y0 && wc && fc) {
            const wd = wc.getImageData(x0, y0, x1 - x0, y1 - y0).data;
            const fd = fc.getImageData(x0, y0, x1 - x0, y1 - y0).data;
            const topExp = [Infinity, Infinity];
            for (let y = 0; y < y1 - y0; y++) {
              for (let x = 0; x < x1 - x0; x++) {
                const side = x0 + x < cx ? 0 : 1;
                if (topExp[side] !== Infinity) continue;
                const a = (y * (x1 - x0) + x) * 4 + 3;
                if (wd[a] > 128 && fd[a] < 128) topExp[side] = y0 + y;
              }
            }
            const yRc = oy() + collarEnd * k;
            const target = t - collarOptions.wingTop * u;
            const calc = (top: number) => (t - top > collarOptions.wingTrigger * u && yRc > top ? Math.max(0.35, Math.min(1, (yRc - target) / (yRc - top))) : 1);
            svL = collarOptions.wingCut > 0 ? 1 : calc(topExp[0]);
            svR = collarOptions.wingCut > 0 ? 1 : calc(topExp[1]);
            wingCuts = [];
            if (collarOptions.wingCut > 0) {
              const yCut = t - collarOptions.wingCut * u;
              for (const side of [0, 1]) {
                const top = topExp[side];
                if (top === Infinity || t - top <= collarOptions.wingCutTrigger * u) continue;
                let xa = Infinity;
                let xb = -Infinity;
                const rowEnd = Math.min(y1 - y0 - 1, Math.round(yCut + 0.1 * u - y0));
                for (let row = top - y0; row <= rowEnd; row++) {
                  for (let x = 0; x < x1 - x0; x++) {
                    if ((x0 + x < cx ? 0 : 1) !== side) continue;
                    const a = (row * (x1 - x0) + x) * 4 + 3;
                    if (wd[a] > 128 && fd[a] < 128) {
                      xa = Math.min(xa, x0 + x);
                      xb = Math.max(xb, x0 + x);
                    }
                  }
                }
                if (xb - xa < 0.01 * s) continue;
                const yd = yCut + 0.1 * u;
                wingCuts.push(side === 0 ? { inner: xb + 0.15 * s, outer: xa - 0.04 * s, far: xa - 0.16 * s, y: yCut, yo: yd, yf: yd } : { inner: xa - 0.15 * s, outer: xb + 0.04 * s, far: xb + 0.16 * s, y: yCut, yo: yd, yf: yd });
                fitReasons = [...fitReasons, side === 0 ? 'left-rear-collar-trimmed' : 'right-rear-collar-trimmed'];
              }
              if (wingCuts.length) frontMemo = null;
            }
            if (svL !== 1 || svR !== 1) {
              frontMemo = null;
              fitReasons = [...fitReasons, ...(svL !== 1 ? ['left-collar-wing-lowered'] : []), ...(svR !== 1 ? ['right-collar-wing-lowered'] : [])];
            }
          }
        }
      }
    }
  }
  const g = O.createLinearGradient(0, t, 0, pt(neckLine[male ? 3 : 4])[1]);
  g.addColorStop(0, `rgb(${skin[0]},${skin[1]},${skin[2]})`);
  g.addColorStop(1, `rgb(${Math.round(skin[0] * 0.96)},${Math.round(skin[1] * 0.95)},${Math.round(skin[2] * 0.95)})`);
  // cổ bị che hoặc người cởi trần: không tô da lên khối phẳng dưới cằm; lớp này đổ bóng dưới cằm và mờ dần ở mép trên
  const shadowFill = hiddenNeck || bareChest;
  // cằm thật thấp hơn ước lượng (hộp mặt lệch): lấy hàng thấp nhất của mặt, tóc ở giữa khung làm gốc mờ dần
  let tEff = t;
  if (shadowFill && masks) {
    const fx0 = Math.max(0, Math.round(cx - 0.1 * s));
    const fw = Math.min(w - fx0, Math.round(0.2 * s));
    const fy1 = Math.min(h, Math.round(t + 0.6 * u));
    const fh = fy1 - Math.round(t);
    const fcx = masks.front.getContext('2d', { willReadFrequently: true });
    if (fcx && fw > 0 && fh > 0) {
      const fd = fcx.getImageData(fx0, Math.round(t), fw, fh).data;
      let last = -1;
      for (let y = 0; y < fh; y++) {
        let hit = 0;
        for (let x = 0; x < fw; x++) if (fd[(y * fw + x) * 4 + 3] > 128) hit++;
        if (hit > 0.5 * fw) last = y;
        else if (last >= 0 && y - last > 0.04 * u) break;
      }
      if (last > 0) tEff = t + last;
    }
  }
  const backLayer = shadowFill ? document.createElement('canvas') : null;
  if (backLayer) {
    backLayer.width = w;
    backLayer.height = h;
  }
  const B = (backLayer?.getContext('2d') ?? O) as CanvasRenderingContext2D;
  if (flat && neck) {
    // chỗ cổ thật không phủ tới thì thấy mặt trong áo, không tô màu da
    const lining = B.createLinearGradient(0, t, 0, pt(neckLine[3])[1]);
    if (shadowFill) {
      // cổ bị che: dưới cằm là bóng da, dần về mặt trong cổ áo ở đáy miệng cổ (không để khối xám phẳng dưới cằm)
      lining.addColorStop(0, 'rgb(168,164,168)');
      lining.addColorStop(0.45, 'rgb(204,204,210)');
    } else lining.addColorStop(0, 'rgb(214,214,220)');
    lining.addColorStop(1, 'rgb(232,234,240)');
    B.fillStyle = lining;
  } else B.fillStyle = g;
  holePath(B);
  B.fill();
  if (flat && neck) {
    // cổ sau: phần trong cổ áo lộ qua miệng cổ, nằm sau cổ người (không phủ da kín miệng cổ); bỏ phần cao hơn cằm để không chạm mặt, hàm
    B.save();
    holePath(B);
    B.clip();
    B.beginPath();
    const backTop = t - (collarOptions.wingCut > 0 ? collarOptions.wingCut : 0.04) * u;
    B.rect(0, backTop, w, (T.backTo !== undefined ? pt([cxT, T.backTo])[1] : h) - backTop);
    B.clip();
    B.drawImage(warp(shirt), 0, 0);
    B.restore();
  }

  if (backLayer) {
    const Bc = backLayer.getContext('2d');
    if (Bc) {
      const ramp = Bc.createLinearGradient(0, tEff - 0.04 * u, 0, tEff + 0.07 * u);
      ramp.addColorStop(0, 'rgba(0,0,0,1)');
      ramp.addColorStop(1, 'rgba(0,0,0,0)');
      Bc.globalCompositeOperation = 'destination-out';
      Bc.fillStyle = ramp;
      Bc.fillRect(0, 0, w, tEff + 0.07 * u);
      Bc.fillStyle = 'rgba(0,0,0,0)';
    }
    O.drawImage(backLayer, 0, 0);
  }

  // 2. đầu và cổ thật: mọi thứ từ cằm trở lên, và đoạn cổ ngay dưới cằm; bỏ áo cũ
  const head = document.createElement('canvas');
  head.width = w;
  head.height = h;
  const H = head.getContext('2d');
  if (H) {
    H.save();
    H.beginPath();
    H.rect(0, 0, w, t + 0.02 * u);
    if (!neck) H.rect(cx - 0.5 * s, t, s, 0.3 * u);
    H.clip();
    H.drawImage(cut, 0, 0);
    H.restore();
    // chỉ giữ đầu thật; tường, ghế, vai áo cũ cao hơn cằm đều bỏ
    if (masks) {
      H.globalCompositeOperation = 'destination-in';
      H.drawImage(masks.head, 0, 0);
      H.globalCompositeOperation = 'source-over';
    }
    if (!neck) {
      // không có mặt nạ da: giữ điểm có màu gần da để cổ áo cũ không lọt vào
      const nx = Math.max(0, Math.floor(cx - 0.5 * s));
      const ny = Math.max(0, Math.floor(t + 0.02 * u));
      const nw = Math.min(w - nx, Math.ceil(s));
      const nh = Math.min(h - ny, Math.ceil(0.3 * u));
      if (nw > 0 && nh > 0) {
        const area = H.getImageData(nx, ny, nw, nh);
        const n = area.data;
        for (let i = 0; i < n.length; i += 4) {
          const dist = Math.hypot(n[i] - skin[0], n[i + 1] - skin[1], n[i + 2] - skin[2]);
          if (dist > 80) n[i + 3] = Math.round(n[i + 3] * Math.max(0, 1 - (dist - 80) / 30));
        }
        H.putImageData(area, nx, ny);
      }
    }
    // phần cổ phía dưới mờ dần vào lớp da vá để không lộ đường cắt
    H.globalCompositeOperation = 'destination-out';
    const fade = H.createLinearGradient(0, t + 0.16 * u, 0, t + 0.32 * u);
    fade.addColorStop(0, 'rgba(0,0,0,0)');
    fade.addColorStop(1, 'rgba(0,0,0,1)');
    H.fillStyle = fade;
    H.fillRect(0, t + 0.16 * u, w, 0.2 * u);
    // làm mượt đường biên cổ ở chỗ giáp cổ áo: bỏ răng cưa, góc gấp của mặt nạ; chỉ tác động từ cằm trở xuống
    const edge = Math.max(1.5, 0.03 * s);
    smoothEdge(head, edge, t - 0.02 * u, 0.08 * u);
    if (neck) smoothEdge(neck, edge, 0, 0);
    O.drawImage(head, 0, 0);
    if (neck) {
      // cổ thật ngay dưới cằm thường bị bóng, kéo sáng nhẹ cho gần màu mặt
      O.filter = male ? 'brightness(1.1) contrast(0.96)' : 'none';
      O.drawImage(neck, 0, 0);
      O.filter = 'none';
    }
    if (male) {
      // đáy cổ: da kết thúc ở đường cong tròn nông; phần chữ V sâu bên dưới là mặt trong cổ áo, không phải da
      const P = (x: number, y: number) => pt([x, y]);
      const q = (c: CanvasRenderingContext2D, cx: number, cy: number, x: number, y: number) => c.quadraticCurveTo(...P(cx, cy), ...P(x, y));
      const inner = O.createLinearGradient(0, P(...T.u.ur)[1], 0, P(...T.neck[3])[1]);
      inner.addColorStop(0, shadowFill ? 'rgb(172,168,172)' : 'rgb(205,205,211)');
      inner.addColorStop(1, 'rgb(232,234,240)');
      // khi cổ bị che hoặc cởi trần: vẽ ra lớp riêng để mờ mép trên, không còn khối phẳng dưới cằm
      const innerLayer = shadowFill ? document.createElement('canvas') : null;
      if (innerLayer) {
        innerLayer.width = w;
        innerLayer.height = h;
      }
      const I = (innerLayer?.getContext('2d') ?? O) as CanvasRenderingContext2D;
      I.save();
      // mặt trong cổ áo không nhô lên cao hơn đường cắt cổ sau, nếu không thành mảnh vải dựng đứng cạnh hàm
      if (collarOptions.wingCut > 0) {
        I.beginPath();
        I.rect(0, t - collarOptions.wingCut * u, w, h);
        I.clip();
      }
      I.filter = `blur(${Math.max(0.6, 1.6 * k)}px)`;
      I.fillStyle = inner;
      I.beginPath();
      neckLine.forEach((p, i) => {
        const [x, y] = pt(p);
        if (i) I.lineTo(x, y);
        else I.moveTo(x, y);
      });
      I.closePath();
      I.moveTo(...P(...T.neck[0]));
      I.lineTo(...P(...T.neck[1]));
      I.lineTo(...P(...T.neck[2]));
      I.lineTo(...P(...T.u.ur));
      q(I, ...T.u.c1, ...T.u.bot);
      q(I, ...T.u.c2, ...T.u.ul);
      I.lineTo(...P(...T.neck[5]));
      I.closePath();
      I.fill('evenodd');
      I.restore();
      if (innerLayer) {
        I.globalCompositeOperation = 'destination-out';
        const ramp = I.createLinearGradient(0, tEff - 0.02 * u, 0, tEff + 0.1 * u);
        ramp.addColorStop(0, 'rgba(0,0,0,1)');
        ramp.addColorStop(1, 'rgba(0,0,0,0)');
        I.fillStyle = ramp;
        I.fillRect(0, 0, w, tEff + 0.1 * u);
        O.drawImage(innerLayer, 0, 0);
      }
    }
  }

  // bóng mềm do cổ áo đổ lên cổ: chỉ vẽ trong phần cổ hở, nên cổ áo ôm tự nhiên thay vì dán đè
  if (male) {
    O.save();
    holePath(O);
    O.clip();
    O.shadowColor = 'rgba(70, 40, 30, 0.26)';
    O.shadowBlur = 16 * k;
    O.drawImage(warpedFront(), 0, 0);
    O.restore();
  }

  // 3. áo mẫu, khoét phần cổ hở
  const layer = document.createElement('canvas');
  layer.width = w;
  layer.height = h;
  const L = layer.getContext('2d');
  if (!L) return cut;
  L.imageSmoothingQuality = 'high';
  if (male) {
    L.drawImage(warpedFront(), 0, 0);
    if (tint) tintCanvas(layer, tint);
    O.drawImage(layer, 0, 0);
    drawFront();
    if (neckGeo || fitModel || flat) {
      const [lx] = pt([T.neck[0][0], T.neck[0][1] + (T.neck[2][1] - T.neck[0][1]) * 0.5]);
      const [rx] = pt([T.neck[1][0], T.neck[1][1] + (T.neck[2][1] - T.neck[0][1]) * 0.5]);
      lastCollarFit = { neck: neckGeo, model: fitModel, fallback: fitFallback, reasons: fitReasons, collarScale: kc, rotationDeg: (ang * 180) / Math.PI, shiftY: dy, openingW: Math.abs(rx - lx), ms: performance.now() - t0, level: fitFallback || !fitModel ? 'low' : ang !== 0 || dy !== 0 ? 'high' : 'medium' };
    }
    return out;
  }
  L.drawImage(shirt, ox, oy(), SHIRT_W * k, SHIRT_H * k);
  // kéo dài hai bên vai và thân nếu ảnh rộng hơn áo
  const bodyTop = oy() + 600 * k;
  const bodyH = (SHIRT_H - 600) * k;
  if (ox > 0) L.drawImage(shirt, 1, 600, 2, SHIRT_H - 600, 0, bodyTop, ox + 1, bodyH);
  if (ox + SHIRT_W * k < w) L.drawImage(shirt, SHIRT_W - 3, 600, 2, SHIRT_H - 600, ox + SHIRT_W * k - 1, bodyTop, w - (ox + SHIRT_W * k) + 1, bodyH);
  const bottom = oy() + SHIRT_H * k;
  if (bottom < h) {
    L.fillStyle = '#EEF0F6';
    L.fillRect(0, bottom - 1, w, h - bottom + 1);
  }
  L.globalCompositeOperation = 'destination-out';
  holePath(L);
  L.fill();
  if (tint) tintCanvas(layer, tint);
  O.drawImage(layer, 0, 0);
  drawFront();
  return out;
}

/**
 * Xoay cho hai mắt nằm ngang khi đầu chỉ nghiêng nhẹ. Chỉ xoay, không bóp méo khuôn mặt.
 * Trả về ảnh mới kèm vị trí khuôn mặt đã xoay theo.
 */
export function straighten(src: HTMLCanvasElement, face: FaceInfo, maxDeg = 6): { canvas: HTMLCanvasElement; face: FaceInfo; degrees: number } {
  const eyes = face.eyes;
  const angle = eyes ? Math.atan2(eyes.r.y - eyes.l.y, eyes.r.x - eyes.l.x) : 0;
  const degrees = (angle * 180) / Math.PI;
  if (!eyes || Math.abs(degrees) < 0.6 || Math.abs(degrees) > maxDeg) return { canvas: src, face, degrees: 0 };

  const cx = face.box.x + face.box.w / 2;
  const cy = face.box.y + face.box.h / 2;
  const out = document.createElement('canvas');
  out.width = src.width;
  out.height = src.height;
  const ctx = out.getContext('2d');
  if (!ctx) return { canvas: src, face, degrees: 0 };
  const pixels = src.getContext('2d', { willReadFrequently: true })?.getImageData(0, 0, src.width, src.height);
  if (!pixels) return { canvas: src, face, degrees: 0 };
  // bicubic thay cho nội suy của canvas: xoay vài độ bằng canvas làm mặt mất gần nửa độ nét
  ctx.putImageData(new ImageData(new Uint8ClampedArray(rotateRgba(pixels.data, src.width, src.height, angle, cx, cy)), src.width, src.height), 0, 0);

  const turn = (p: Pt): Pt => ({
    x: cx + (p.x - cx) * Math.cos(angle) + (p.y - cy) * Math.sin(angle),
    y: cy - (p.x - cx) * Math.sin(angle) + (p.y - cy) * Math.cos(angle),
  });
  return { canvas: out, face: { box: face.box, eyes: { l: turn(eyes.l), r: turn(eyes.r) } }, degrees };
}

/** Áo sơ mi nam mẫu: ảnh áo thật đã bỏ đầu và tách nền sẵn (nền trong suốt), chỉ nạp và chỉnh sáng nhẹ. */
export const MALE_SHIRT_URL = '/ao-nam-trang.webp';
// vị trí cằm và bề rộng mặt trên ảnh mẫu (1024×1536), dùng để đặt áo theo mặt khách
const MALE_TPL: ShirtTpl = {
  url: MALE_SHIRT_URL,
  cx: 512,
  chin: 835,
  faceW: 405,
  neck: [[386, 722], [640, 722], [660, 860], [525, 990], [521, 990], [364, 860]],
  u: { ur: [600, 900], c1: [585, 950], bot: [512, 955], c2: [439, 950], ul: [424, 900] },
  thumb: [3, 640, 1018, 896],
};
const shirtImages = new Map<string, Promise<HTMLCanvasElement | null>>();

/** Nạp ảnh áo (nền đã trong suốt) và chỉnh sáng nhẹ; mỗi ảnh chỉ nạp một lần. */
export function loadShirtImage(url: string, autoOpen = false): Promise<HTMLCanvasElement | null> {
  const key = autoOpen ? `${url}#open` : url;
  let hit = shirtImages.get(key);
  if (!hit) {
    hit = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = img.naturalWidth;
          c.height = img.naturalHeight;
          const ctx = c.getContext('2d', { willReadFrequently: true });
          if (!ctx) return resolve(null);
          ctx.drawImage(img, 0, 0);
          const id = ctx.getImageData(0, 0, c.width, c.height);
          // áo chụp phẳng: tự khoét cổ hở trong bộ nhớ, tệp ảnh gốc không đổi
          if (autoOpen) openCollarData(id.data, c.width, c.height);
          toneShirt(id.data, 0.94);
          ctx.putImageData(id, 0, 0);
          resolve(c);
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = url;
    });
    shirtImages.set(key, hit);
  }
  return hit;
}

export const loadMaleShirt = () => loadShirtImage(MALE_SHIRT_URL);
