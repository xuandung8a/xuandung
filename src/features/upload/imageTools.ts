/**
 * Các phép xử lý ảnh chạy ngay trên trình duyệt (canvas). Không gửi ảnh đi đâu và không dùng dữ liệu giả:
 * mỗi hàm trả về kết quả đo hoặc xử lý thật, hoặc nói rõ là không làm được.
 */

import { rotateRgba } from './rotate.ts';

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

export function autoCrop(sw: number, sh: number, aspect: number, face?: Box | null, ratio = 0.74): Auto {
  if (face) {
    const hc = (face.h * 1.45) / ratio;
    const hairTop = face.y - face.h * 0.45;
    // ảnh gốc thiếu phần vai thì thu khung lại (đầu to thêm, tối đa 80%) để đáy ảnh không bị trống
    const smallest = (face.h * 1.45) / 0.8;
    const fit = Math.min(hc, Math.max(smallest, (sh - hairTop) / 0.91));
    // chừa khoảng 9% phía trên đỉnh tóc
    return { cx: face.x + face.w / 2, cy: hairTop - 0.09 * fit + fit / 2, h: fit };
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
export async function shirtThumb(kind: 'female' | 'male', tint: Tint | null = null): Promise<string | undefined> {
  const shirt = await (kind === 'male' ? loadMaleShirt() : loadShirt());
  if (!shirt) return undefined;
  const c = document.createElement('canvas');
  c.width = 200;
  c.height = 176;
  const [x, y, w, h] = kind === 'male' ? [112, 400, 800, 704] : [0, 180, 1086, 956];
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

/**
 * Mặc áo sơ mi trắng mẫu cho người đã tách nền: giữ đầu và cổ, bỏ quần áo cũ,
 * đặt áo mẫu sao cho cổ áo ôm đúng cổ theo vị trí cằm và bề rộng khuôn mặt.
 */
export async function whiteShirt(cut: HTMLCanvasElement, face: Box, kind: 'female' | 'male' = 'female', masks: { head: HTMLCanvasElement; front: HTMLCanvasElement; skin: HTMLCanvasElement } | null = null, tint: Tint | null = null): Promise<HTMLCanvasElement> {
  const male = kind === 'male';
  const shirt = await (male ? loadMaleShirt() : loadShirt());
  if (!shirt) return male ? cut : drawnShirt(cut, face);
  const w = cut.width;
  const h = cut.height;
  const s = face.w;
  const u = face.h;
  const cx = face.x + face.w / 2;
  const t = face.y + face.h; // cằm

  // tỉ lệ và vị trí đặt áo mẫu lên ảnh người; áo nam đặt khớp theo cằm và bề rộng mặt của ảnh mẫu
  const k = male ? s / MALE.faceW : (2.7 * s) / 1010;
  const ox = cx - (male ? MALE.cx : SHIRT_CX) * k;
  const oy = male ? t - MALE.chin * k : t - 0.04 * u - SHIRT_TOP * k;
  const neckLine = male ? MALE_NECK : SHIRT_HOLE;
  const pt = ([x, y]: [number, number]): [number, number] => [ox + x * k, oy + y * k];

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
  let neck: HTMLCanvasElement | null = null;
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
      if (count > 20) for (let c = 0; c < 3; c++) skin[c] = Math.round(sum[c] / count);
    }
  }
  const g = O.createLinearGradient(0, t, 0, pt(neckLine[male ? 3 : 4])[1]);
  g.addColorStop(0, `rgb(${skin[0]},${skin[1]},${skin[2]})`);
  g.addColorStop(1, `rgb(${Math.round(skin[0] * 0.93)},${Math.round(skin[1] * 0.92)},${Math.round(skin[2] * 0.92)})`);
  O.fillStyle = g;
  holePath(O);
  O.fill();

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
    O.drawImage(head, 0, 0);
    if (neck) O.drawImage(neck, 0, 0);
  }

  // 3. áo mẫu, khoét phần cổ hở
  const layer = document.createElement('canvas');
  layer.width = w;
  layer.height = h;
  const L = layer.getContext('2d');
  if (!L) return cut;
  L.imageSmoothingQuality = 'high';
  if (male) {
    L.drawImage(shirt, ox, oy, shirt.width * k, shirt.height * k);
    // ảnh khách cao hơn áo mẫu thì kéo dài vạt áo xuống hết khung
    const end = oy + shirt.height * k;
    if (end < h) L.drawImage(shirt, 0, shirt.height - 3, shirt.width, 2, ox, end - 1, shirt.width * k, h - end + 1);
    if (tint) tintCanvas(layer, tint);
    O.drawImage(layer, 0, 0);
    drawFront();
    return out;
  }
  L.drawImage(shirt, ox, oy, SHIRT_W * k, SHIRT_H * k);
  // kéo dài hai bên vai và thân nếu ảnh rộng hơn áo
  const bodyTop = oy + 600 * k;
  const bodyH = (SHIRT_H - 600) * k;
  if (ox > 0) L.drawImage(shirt, 1, 600, 2, SHIRT_H - 600, 0, bodyTop, ox + 1, bodyH);
  if (ox + SHIRT_W * k < w) L.drawImage(shirt, SHIRT_W - 3, 600, 2, SHIRT_H - 600, ox + SHIRT_W * k - 1, bodyTop, w - (ox + SHIRT_W * k) + 1, bodyH);
  const bottom = oy + SHIRT_H * k;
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

/** Áo sơ mi trắng nam: cắt từ ảnh chân dung mẫu nền xanh (áo trắng nên tách theo màu rất gọn). */
export const MALE_SHIRT_URL = '/id_2x3_photo.png';
// vị trí khuôn mặt trên ảnh mẫu đó (đo bằng bộ dò khuôn mặt), dùng để đặt áo theo mặt khách
const MALE = { cx: 511, chin: 534, faceW: 260, top: 470 };
const MALE_NECK: [number, number][] = [[432, 495], [595, 495], [598, 555], [524, 668], [508, 668], [430, 555]];
let malePromise: Promise<HTMLCanvasElement | null> | null = null;

export function loadMaleShirt(): Promise<HTMLCanvasElement | null> {
  malePromise ??= new Promise((resolve) => {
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
        const white = (p: number) => {
          const i = p * 4;
          const hi = Math.max(d[i], d[i + 1], d[i + 2]);
          const lo = Math.min(d[i], d[i + 1], d[i + 2]);
          return p >= MALE.top * W && 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2] > 130 && hi - lo < 40;
        };
        const flood = (seeds: number[], pass: (p: number) => boolean) => {
          const seen = new Uint8Array(W * H);
          const stack = seeds.filter((p) => pass(p));
          for (const p of stack) seen[p] = 1;
          while (stack.length) {
            const p = stack.pop()!;
            const x = p % W;
            for (const n of [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, p - W, p + W]) {
              if (n >= 0 && n < W * H && !seen[n] && pass(n)) {
                seen[n] = 1;
                stack.push(n);
              }
            }
          }
          return seen;
        };
        const at = (x: number, y: number) => y * W + x;
        const shirt = flood([at(300, 850), at(730, 850), at(515, 900), at(300, 720), at(730, 720)], white);
        // lỗ nằm lọt trong áo (cúc, đường chỉ sẫm) cũng là áo
        const border: number[] = [];
        for (let x = 0; x < W; x++) border.push(at(x, 0));
        for (let y = 0; y < H; y++) border.push(at(0, y), at(W - 1, y));
        const outside = flood(border, (p) => !shirt[p]);
        const solid = (p: number) => shirt[p] || !outside[p];
        for (let p = 0; p < W * H; p++) {
          const x = p % W;
          // gọt một điểm ảnh ở mép để không dính viền xanh của nền
          const keep = solid(p) && (x === 0 || solid(p - 1)) && (x === W - 1 || solid(p + 1)) && p >= W && solid(p - W) && (p + W >= W * H || solid(p + W));
          if (!keep) d[p * 4 + 3] = 0;
        }
        toneShirt(d, 0.94);
        ctx.putImageData(id, 0, 0);
        resolve(c);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = MALE_SHIRT_URL;
  });
  return malePromise;
}
