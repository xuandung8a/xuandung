/**
 * Phục hồi nhẹ ảnh chụp hơi mờ (kiểu webcam) bằng bộ lọc thường: không mô hình tạo sinh, không kéo nắn hình.
 * Chỉ khử mờ và cân bằng trắng. Không khử nhiễu: bản có khử nhiễu làm da phẳng, bệt màu (ngày 02/12/2026, xem ảnh
 * phóng to) nên đã bỏ. Không đổi độ sáng: bước đó web đã có riêng.
 * Số đo và lý do chọn cường độ: D:\pixaid-matting\phuc-hoi.
 */
import type { Box } from './core.ts';

/** Khung mặt rộng từ mức này (điểm ảnh) thì ảnh đủ lớn, không đụng vào. */
const BIG_FACE = 450;
/** Phương sai Laplace vùng mặt từ mức này thì ảnh đã nét. Ảnh webcam đã đo: 45–105; nửa số selfie nét: trên 157. */
const SHARP = 120;

const luma = (r: number, g: number, b: number) => 0.299 * r + 0.587 * g + 0.114 * b;
const clampTo = (v: number, hi: number) => (v < 0 ? 0 : v > hi ? hi : v);

export function needsRestore(rgba: Uint8ClampedArray, W: number, H: number, face: Box): boolean {
  if (face.w >= BIG_FACE) return false;
  const x0 = Math.max(1, Math.floor(face.x));
  const y0 = Math.max(1, Math.floor(face.y));
  const x1 = Math.min(W - 1, Math.ceil(face.x + face.w));
  const y1 = Math.min(H - 1, Math.ceil(face.y + face.h));
  const grey = (x: number, y: number) => {
    const i = (y * W + x) * 4;
    return luma(rgba[i], rgba[i + 1], rgba[i + 2]);
  };
  let n = 0;
  let sum = 0;
  let sumSq = 0;
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const v = grey(x - 1, y) + grey(x + 1, y) + grey(x, y - 1) + grey(x, y + 1) - 4 * grey(x, y);
      n++;
      sum += v;
      sumSq += v * v;
    }
  }
  return n > 0 && sumSq / n - (sum / n) ** 2 < SHARP;
}

/** Khung bao mọi điểm có độ đục, nới thêm 8 điểm; null nếu không có điểm nào. */
export function coverBox(alpha: Uint8ClampedArray, W: number, H: number): Box | null {
  let x0 = W;
  let y0 = H;
  let x1 = -1;
  let y1 = -1;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (!alpha[y * W + x]) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  if (x1 < 0) return null;
  const left = Math.max(0, x0 - 8);
  const top = Math.max(0, y0 - 8);
  return { x: left, y: top, w: Math.min(W, x1 + 9) - left, h: Math.min(H, y1 + 9) - top };
}

/** Ba lớp sáng và màu (YCrCb) của một vùng; toạ độ ngoài ảnh lấy điểm mép. */
function planesOf(rgba: Uint8ClampedArray, W: number, H: number, left: number, top: number, w: number, h: number) {
  const Y = new Float32Array(w * h);
  const Cr = new Float32Array(w * h);
  const Cb = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const sy = clampTo(top + y, H - 1);
    for (let x = 0; x < w; x++) {
      const i = (sy * W + clampTo(left + x, W - 1)) * 4;
      const v = luma(rgba[i], rgba[i + 1], rgba[i + 2]);
      Y[y * w + x] = v;
      Cr[y * w + x] = (rgba[i] - v) * 0.713;
      Cb[y * w + x] = (rgba[i + 2] - v) * 0.564;
    }
  }
  return { Y, Cr, Cb };
}

/** Làm mờ Gauss tách hai chiều, mép phản chiếu. */
function blur(src: Float32Array, dst: Float32Array, tmp: Float32Array, w: number, h: number, kernel: Float32Array) {
  const r = (kernel.length - 1) / 2;
  const mirror = (v: number, n: number) => (n === 1 ? 0 : v < 0 ? Math.min(n - 1, -v) : v >= n ? Math.max(0, 2 * n - 2 - v) : v);
  const pass = (from: Float32Array, to: Float32Array, lines: number, length: number, stepLine: number, step: number) => {
    for (let l = 0; l < lines; l++) {
      const start = l * stepLine;
      for (let k = 0; k < length; k++) {
        let v = 0;
        if (k >= r && k < length - r) {
          // phần giữa: không cần phản chiếu mép
          let at = start + (k - r) * step;
          for (let t = 0; t < kernel.length; t++, at += step) v += kernel[t] * from[at];
        } else {
          for (let t = 0; t < kernel.length; t++) v += kernel[t] * from[start + mirror(k + t - r, length) * step];
        }
        to[start + k * step] = v;
      }
    }
  };
  pass(src, tmp, h, w, w, 1);
  pass(tmp, dst, w, h, 1, w);
}

/** Nhỏ nhất (`low`) hay lớn nhất trong đoạn 2r+1 điểm quanh mỗi điểm, theo hàng (`rows`) hoặc theo cột; mép thu lại. */
function extreme(src: Float32Array, w: number, h: number, r: number, low: boolean, rows: boolean): Float32Array {
  const out = new Float32Array(w * h);
  const lines = rows ? h : w;
  const length = rows ? w : h;
  const step = rows ? 1 : w;
  const stepLine = rows ? w : 1;
  for (let l = 0; l < lines; l++) {
    const start = l * stepLine;
    for (let k = 0; k < length; k++) {
      let v = src[start + k * step];
      for (let n = Math.max(0, k - r); n <= Math.min(length - 1, k + r); n++) {
        const a = src[start + n * step];
        if (low ? a < v : a > v) v = a;
      }
      out[start + k * step] = v;
    }
  }
  return out;
}

/**
 * Khử mờ: giải chập Richardson-Lucy trên độ sáng, coi ảnh bị mờ kiểu Gauss. Kết quả bị giữ trong khoảng sáng tối
 * vốn có quanh mỗi điểm nên không sinh quầng viền mới. Chỉ đổi trong `box`.
 */
export function deblur(rgba: Uint8ClampedArray, W: number, H: number, box: Box, sigma: number, iterations: number): Uint8ClampedArray {
  const out = rgba.slice();
  if (iterations <= 0) return out;
  const reach = Math.ceil(4 * sigma);
  const raw = Float32Array.from({ length: 2 * reach + 1 }, (_, i) => Math.exp(-((i - reach) ** 2) / (2 * sigma * sigma)));
  const total = raw.reduce((a, b) => a + b, 0);
  const kernel = raw.map((v) => v / total);
  const edge = 32;
  const left = Math.max(0, box.x - edge);
  const top = Math.max(0, box.y - edge);
  const w = Math.min(W, box.x + box.w + edge) - left;
  const h = Math.min(H, box.y + box.h + edge) - top;
  const seen = planesOf(rgba, W, H, left, top, w, h).Y.map((v) => v + 1);
  const estimate = seen.slice();
  const soft = new Float32Array(w * h);
  const tmp = new Float32Array(w * h);
  for (let k = 0; k < iterations; k++) {
    blur(estimate, soft, tmp, w, h, kernel);
    for (let i = 0; i < soft.length; i++) soft[i] = seen[i] / soft[i];
    blur(soft, soft, tmp, w, h, kernel);
    for (let i = 0; i < soft.length; i++) estimate[i] *= soft[i];
  }
  // khoảng sáng tối quanh mỗi điểm (ô vuông bán kính r), tính tách hai chiều
  const r = Math.round(2 * sigma);
  const lo = extreme(extreme(seen, w, h, r, true, true), w, h, r, true, false);
  const hi = extreme(extreme(seen, w, h, r, false, true), w, h, r, false, false);
  for (let y = box.y; y < box.y + box.h; y++) {
    for (let x = box.x; x < box.x + box.w; x++) {
      const p = (y - top) * w + x - left;
      const change = Math.min(hi[p], Math.max(lo[p], estimate[p])) - seen[p];
      const i = (y * W + x) * 4;
      for (let c = 0; c < 3; c++) out[i + c] = rgba[i + c] + change;
    }
  }
  return out;
}

/**
 * Cân bằng trắng nhẹ cho cả ảnh: lấy các điểm sáng gần trung tính (tường, áo trắng) làm chuẩn, mỗi kênh đổi
 * không quá 5%. Chúng chiếm dưới 5% ảnh thì giữ nguyên.
 */
export function whiteBalance(rgba: Uint8ClampedArray): Uint8ClampedArray {
  const sum = [0, 0, 0];
  let n = 0;
  for (let i = 0; i < rgba.length; i += 4) {
    const high = Math.max(rgba[i], rgba[i + 1], rgba[i + 2]);
    if (high <= 100 || high >= 245 || (high - Math.min(rgba[i], rgba[i + 1], rgba[i + 2])) * 255 >= 64 * high) continue;
    for (let c = 0; c < 3; c++) sum[c] += rgba[i + c];
    n++;
  }
  const out = rgba.slice();
  if (n < 0.05 * (rgba.length / 4)) return out;
  const mean = (sum[0] + sum[1] + sum[2]) / 3;
  const gain = sum.map((v) => Math.min(1.05, Math.max(0.95, mean / v)));
  for (let i = 0; i < rgba.length; i += 4) for (let c = 0; c < 3; c++) out[i + c] = rgba[i + c] * gain[c];
  return out;
}

/** Khử mờ trong `box`, rồi cân bằng trắng cả ảnh. Trả mảng mới, giữ nguyên kênh độ đục. */
export function restore(rgba: Uint8ClampedArray, W: number, H: number, box: Box): Uint8ClampedArray {
  return whiteBalance(deblur(rgba, W, H, box, 1, 5));
}
