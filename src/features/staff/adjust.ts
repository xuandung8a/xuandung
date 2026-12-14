/** Chỉnh điểm ảnh cho trình sửa của nhân viên: mịn nhiễu, vùng tối, màu, làm nét. Chỉ tính toán, không dùng AI. */
export interface Adjust {
  /** 0..2 */
  sharpness: number;
  /** 0..1 */
  smooth: number;
  /** -1..1, kéo sáng riêng vùng tối */
  shadows: number;
  /** 0..2, 1 là giữ nguyên */
  saturation: number;
  /** -1..1, âm là lạnh, dương là ấm */
  warmth: number;
}

export const NO_ADJUST: Adjust = { sharpness: 0, smooth: 0, shadows: 0, saturation: 1, warmth: 0 };

const luma = (d: Uint8ClampedArray, i: number) => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];

/** Làm mờ Gauss 3×3; điểm trong suốt không được tính, để màu nền không lem vào viền người. */
function blur(d: Uint8ClampedArray, w: number, h: number) {
  const out = new Float32Array(w * h * 3);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let total = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const xx = Math.min(w - 1, Math.max(0, x + dx));
          const yy = Math.min(h - 1, Math.max(0, y + dy));
          const j = (yy * w + xx) * 4;
          const k = (2 - Math.abs(dx)) * (2 - Math.abs(dy)) * (d[j + 3] / 255);
          r += d[j] * k;
          g += d[j + 1] * k;
          b += d[j + 2] * k;
          total += k;
        }
      }
      const i = (y * w + x) * 3;
      const own = (y * w + x) * 4;
      out[i] = total ? r / total : d[own];
      out[i + 1] = total ? g / total : d[own + 1];
      out[i + 2] = total ? b / total : d[own + 2];
    }
  }
  return out;
}

/** Sửa trực tiếp mảng RGBA; độ trong suốt giữ nguyên. */
export function adjustRgba(d: Uint8ClampedArray, w: number, h: number, a: Adjust) {
  if (a.smooth > 0) {
    const soft = blur(d, w, h);
    for (let p = 0; p < w * h; p++) {
      const i = p * 4;
      const diff = Math.abs(luma(d, i) - (0.299 * soft[p * 3] + 0.587 * soft[p * 3 + 1] + 0.114 * soft[p * 3 + 2]));
      // chỗ chênh lệch lớn là đường nét (mắt, tóc) nên giữ lại
      const k = a.smooth * Math.max(0, 1 - diff / 18);
      for (let c = 0; c < 3; c++) d[i + c] += (soft[p * 3 + c] - d[i + c]) * k;
    }
  }
  if (a.shadows || a.warmth || a.saturation !== 1) {
    for (let i = 0; i < d.length; i += 4) {
      const y = luma(d, i);
      const lift = a.shadows * 60 * (1 - y / 255) ** 2;
      for (let c = 0; c < 3; c++) {
        const warm = c === 0 ? a.warmth * 18 : c === 2 ? -a.warmth * 18 : 0;
        d[i + c] = y + (d[i + c] - y) * a.saturation + lift + warm;
      }
    }
  }
  if (a.sharpness > 0) {
    const soft = blur(d, w, h);
    for (let p = 0; p < w * h; p++) {
      const i = p * 4;
      const detail = luma(d, i) - (0.299 * soft[p * 3] + 0.587 * soft[p * 3 + 1] + 0.114 * soft[p * 3 + 2]);
      // bỏ qua chênh lệch rất nhỏ để không làm nổi hạt nhiễu
      if (Math.abs(detail) < 1.5) continue;
      for (let c = 0; c < 3; c++) d[i + c] += detail * a.sharpness * 1.6;
    }
  }
}

/** Độ sáng trung bình (0..255) của phần có hình, null nếu ảnh trống. */
export function meanLuma(d: Uint8ClampedArray) {
  let sum = 0;
  let n = 0;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 128) continue;
    sum += luma(d, i);
    n++;
  }
  return n ? sum / n : null;
}
