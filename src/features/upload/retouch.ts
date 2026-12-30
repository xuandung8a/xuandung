/**
 * Chăm da và tăng nét trên mảng điểm ảnh RGBA, không dùng DOM nên chạy được trong kiểm thử.
 * Chỉ đổi giá trị màu tại chỗ, không dời điểm ảnh nào: hình dạng khuôn mặt không thể thay đổi.
 */
export type Level = 'light' | 'natural' | 'strong';

/** mid: mảng sần cỡ vừa; fine: hạt và lỗ chân lông (giữ lại gần hết); cap: trần đổi độ sáng; even: làm đều ánh sáng; còn lại đúng theo tên. */
const LEVELS: Record<Level, { mid: number; fine: number; spot: number; under: number; tone: number; lift: number; sharp: number; cap: number; even: number }> = {
  light: { mid: 0.1, fine: 0, spot: 0.4, under: 0.12, tone: 0.15, lift: 0, sharp: 0.7, cap: 12, even: 0.55 },
  natural: { mid: 0.22, fine: 0, spot: 0.55, under: 0.25, tone: 0.3, lift: 0.02, sharp: 1.1, cap: 18, even: 0.75 },
  strong: { mid: 0.45, fine: 0, spot: 0.8, under: 0.35, tone: 0.45, lift: 0.03, sharp: 1.2, cap: 24, even: 0.85 },
};

/** Trọng số 0..1 cho từng điểm: da được xử lý, vùng phải giữ nguyên, quầng mắt, chỗ cần làm nét. */
export interface Zones {
  skin: Float32Array;
  keep: Float32Array;
  under: Float32Array;
  detail: Float32Array;
}

/** Trần thay đổi độ sáng và màu của một điểm, để không bộ lọc nào đổi được diện mạo. */
export const MAX_LUMA = 24;
export const MAX_CHROMA = 14;
export const MAX_SHARPEN = 20;
export const MAX_CAST = 14;

/** Trung bình hình vuông bán kính r, tính bằng tổng trượt nên thời gian không phụ thuộc r. */
function boxBlur(src: Float32Array, w: number, h: number, r: number): Float32Array {
  const tmp = new Float32Array(src.length);
  const out = new Float32Array(src.length);
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let sum = 0;
    for (let x = -r; x <= r; x++) sum += src[row + Math.min(w - 1, Math.max(0, x))];
    for (let x = 0; x < w; x++) {
      tmp[row + x] = sum / (2 * r + 1);
      sum += src[row + Math.min(w - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
    }
  }
  const sum = new Float64Array(w);
  for (let y = -r; y <= r; y++) {
    const row = Math.min(h - 1, Math.max(0, y)) * w;
    for (let x = 0; x < w; x++) sum[x] += tmp[row + x];
  }
  for (let y = 0; y < h; y++) {
    const add = Math.min(h - 1, y + r + 1) * w;
    const drop = Math.max(0, y - r) * w;
    for (let x = 0; x < w; x++) {
      out[y * w + x] = sum[x] / (2 * r + 1);
      sum[x] += tmp[add + x] - tmp[drop + x];
    }
  }
  return out;
}

/** Trung bình chỉ tính trên các điểm có trọng số: mắt, tóc, nền không lẫn vào màu da. */
function meanWithin(weight: Float32Array, w: number, h: number) {
  const bottoms = new Map<number, Float32Array>(); // mẫu số chỉ phụ thuộc bán kính, tính một lần
  return (v: Float32Array, r: number) => {
    let bottom = bottoms.get(r);
    if (!bottom) bottoms.set(r, (bottom = boxBlur(weight, w, h, r)));
    const top = boxBlur(v.map((x, i) => x * weight[i]), w, h, r);
    return top.map((x, i) => (bottom[i] > 1e-4 ? x / bottom[i] : v[i]));
  };
}

/** 0 dưới a, 1 trên b, chuyển mềm ở giữa. */
const ramp = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const limit = (v: number, max: number) => Math.min(max, Math.max(-max, v));

/** Sửa `data` tại chỗ. `faceW` là bề rộng khuôn mặt tính bằng điểm ảnh, dùng để chọn bán kính lọc. */
export function retouchPixels(data: Uint8ClampedArray, w: number, h: number, zones: Zones, faceW: number, level: Level) {
  const p = LEVELS[level];
  const n = w * h;
  evenLight(data, w, h, zones, faceW, p.even);
  const Y = new Float32Array(n);
  const Cb = new Float32Array(n);
  const Cr = new Float32Array(n);
  const skin = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    Y[i] = 0.299 * r + 0.587 * g + 0.114 * b;
    Cb[i] = b - Y[i];
    Cr[i] = r - Y[i];
    // điểm trong suốt hay viền tách nền thì không đụng
    skin[i] = data[i * 4 + 3] >= 250 ? zones.skin[i] * (1 - zones.keep[i]) : 0;
  }

  const rFine = Math.max(1, Math.round(faceW / 130));
  const rSpot = Math.max(3, Math.round(faceW / 28));
  const rTone = Math.max(6, Math.round(faceW / 8));

  const meanOf = meanWithin(skin, w, h);
  const small = meanOf(Y, rFine);
  // lọc dẫn hướng: chỗ phẳng (biến thiên nhỏ) được làm mịn, chỗ có đường nét (biến thiên lớn) giữ nguyên
  const mean = meanOf(small, rSpot);
  const square = meanOf(small.map((v) => v * v), rSpot);
  const slope = square.map((v, i) => {
    const variance = Math.max(0, v - mean[i] * mean[i]);
    // da tối thì kết cấu cũng chênh ít hơn: ngưỡng theo độ sáng, không sẽ là phẳng cả khuôn mặt trong ảnh tối
    const flat = Math.min(7, Math.max(2.5, mean[i] * 0.04));
    return variance / (variance + flat * flat);
  });
  const offset = mean.map((v, i) => v * (1 - slope[i]));
  const meanSlope = meanOf(slope, rSpot);
  const meanOffset = meanOf(offset, rSpot);

  const redLocal = meanOf(Cr, rSpot);
  const cbWide = meanOf(Cb, rTone);
  const crWide = meanOf(Cr, rTone);
  const lumaWide = meanOf(Y, rTone);

  for (let i = 0; i < n; i++) {
    const a = skin[i];
    if (a <= 0.004) continue;
    const base = meanSlope[i] * small[i] + meanOffset[i];
    let y = Y[i] - (Y[i] - small[i]) * p.fine - (small[i] - base) * p.mid;
    // đốm tối vừa phải là mụn, thâm tạm thời; đốm rất đậm (nốt ruồi, râu) được giữ vì là đặc điểm nhận dạng
    const dark = mean[i] - small[i];
    y += Math.max(0, dark) * p.spot * ramp(5, 12, dark) * (1 - ramp(24, 40, dark));
    let cr = Cr[i] - Math.max(0, Cr[i] - redLocal[i]) * p.spot * ramp(4, 10, Cr[i] - redLocal[i]);
    y += Math.max(0, lumaWide[i] - small[i]) * p.under * zones.under[i];
    y += (p.lift * y * (255 - y)) / 255;
    cr += (crWide[i] - cr) * p.tone;
    const cb = Cb[i] + (cbWide[i] - Cb[i]) * p.tone;

    const newY = Y[i] + limit(y - Y[i], Math.min(p.cap, 5 + Y[i] * 0.12)) * a;
    const newCb = Cb[i] + limit(cb - Cb[i], MAX_CHROMA) * a;
    const newCr = Cr[i] + limit(cr - Cr[i], MAX_CHROMA) * a;
    const red = newY + newCr;
    const blue = newY + newCb;
    data[i * 4] = red;
    data[i * 4 + 1] = (newY - 0.299 * red - 0.114 * blue) / 0.587;
    data[i * 4 + 2] = blue;
  }

  sharpenDetail(data, w, h, zones.detail, Y, Math.max(1, Math.round(faceW / 150)), p.sharp);
}

/**
 * Làm đều ánh sáng và màu trên cả khuôn mặt: ước lượng lớp sáng tối rộng và mềm của da (bóng một bên, trán tối,
 * ám vàng) rồi san bớt về mức chung. Chỉ sửa lớp rộng đó nên chi tiết da, sống mũi, đường nét vẫn còn, và vì lớp
 * này biến đổi liên tục nên không sinh mảng loang.
 */
function evenLight(data: Uint8ClampedArray, w: number, h: number, zones: Zones, faceW: number, strength: number) {
  const n = w * h;
  const Y = new Float32Array(n);
  const Cr = new Float32Array(n);
  const Cb = new Float32Array(n);
  const weight = new Float32Array(n);
  let total = 0, mass = 0;
  for (let i = 0; i < n; i++) {
    Y[i] = 0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2];
    Cr[i] = data[i * 4] - Y[i];
    Cb[i] = data[i * 4 + 2] - Y[i];
    if (data[i * 4 + 3] >= 250) weight[i] = zones.skin[i] * (1 - zones.keep[i]);
    total += Y[i] * weight[i];
    mass += weight[i];
  }
  if (mass < 50) return;
  const mean = total / mass;
  // chỗ tối hẳn so với sắc da chung là tóc mái, râu lẫn vào mặt nạ: không tính vào lớp sáng
  let red = 0, blue = 0, used = 0;
  for (let i = 0; i < n; i++) {
    weight[i] *= ramp(0.3, 0.5, Y[i] / mean);
    if (!weight[i]) continue;
    used += Y[i] * weight[i];
    red += Cr[i] * weight[i];
    blue += Cb[i] * weight[i];
  }
  if (used <= 0) return;
  const r = Math.max(2, Math.round(faceW * 0.09));
  const twice = (v: Float32Array) => boxBlur(boxBlur(v, w, h, r), w, h, r);
  const covered = twice(weight);
  const [ly, lr, lb] = [Y, Cr, Cb].map((v) => twice(v.map((x, i) => x * weight[i])).map((x, i) => (covered[i] > 1e-4 ? x / covered[i] : 0)));
  // đích sáng hơn trung bình một nửa độ lệch: mặt càng lệch càng được nâng, mặt đã đều thì giữ nguyên
  let spread = 0;
  for (let i = 0; i < n; i++) spread += weight[i] * (ly[i] - mean) ** 2;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += weight[i];
  const target = mean + 0.5 * Math.sqrt(spread / sum);
  for (let i = 0; i < n; i++) {
    const a = zones.skin[i];
    if (a <= 0.004 || data[i * 4 + 3] < 250 || covered[i] <= 1e-4) continue;
    const low = Math.max(40, ly[i]);
    // nâng chỗ tối là chính, hạ chỗ sáng chỉ một nửa mức để mặt không xỉn đi
    const power = low < target ? strength : strength * 0.5;
    const gain = 1 + (Math.min(1.55, Math.max(0.9, (target / low) ** power)) - 1) * a;
    const newY = Y[i] * gain;
    // mắt, lông mày, môi chỉ đổi độ sáng cho khớp xung quanh, không đổi màu
    const tint = strength * a * (1 - zones.keep[i]) * newY;
    const newRed = newY + Cr[i] * gain + limit(tint * (red / used - lr[i] / low), MAX_CAST);
    const newBlue = newY + Cb[i] * gain + limit(tint * (blue / used - lb[i] / low), MAX_CAST);
    data[i * 4] = newRed;
    data[i * 4 + 1] = (newY - 0.299 * newRed - 0.114 * newBlue) / 0.587;
    data[i * 4 + 2] = newBlue;
  }
}

/**
 * Làm nét mắt, lông mày, tóc, đường nét. Chỉ đổi độ sáng (giữ nguyên màu) và không cho vượt quá
 * điểm sáng nhất, tối nhất quanh nó nên không sinh viền trắng.
 */
function sharpenDetail(data: Uint8ClampedArray, w: number, h: number, detail: Float32Array, luma: Float32Array, r: number, amount: number) {
  const blur = boxBlur(luma, w, h, r);
  for (let y = r; y < h - r; y++) {
    for (let x = r; x < w - r; x++) {
      const i = y * w + x;
      const k = detail[i];
      if (k <= 0.004 || data[i * 4 + 3] < 250) continue;
      const diff = luma[i] - blur[i];
      if (Math.abs(diff) < 1.5) continue; // hạt nhiễu li ti thì bỏ qua
      let lo = 255;
      let hi = 0;
      let edge = false;
      for (let dy = -r; dy <= r && !edge; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const j = i + dy * w + dx;
          if (data[j * 4 + 3] < 250) edge = true;
          if (luma[j] < lo) lo = luma[j];
          if (luma[j] > hi) hi = luma[j];
        }
      }
      if (edge) continue;
      const add = limit(Math.min(hi + 3, Math.max(lo - 3, luma[i] + diff * amount)) - luma[i], MAX_SHARPEN) * k;
      data[i * 4] += add;
      data[i * 4 + 1] += add;
      data[i * 4 + 2] += add;
    }
  }
}
