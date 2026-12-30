/**
 * Chỉnh sáng riêng cho da mặt và da cổ; nền, tóc và áo giữ nguyên.
 * Vùng da lấy từ mô hình phân vùng chạy ngay trong trình duyệt, tính một lần cho mỗi ảnh.
 */
import { segment } from './cutoutRefine';
import { loadFaceModels } from './faceQuality';
import type { Box } from './imageTools';
import { retouchPixels, type Level, type Zones } from './retouch';

/** brightness, contrast, saturate: hệ số (1 = giữ nguyên); các mục còn lại: độ lệch (0 = giữ nguyên). */
export type Light = {
  brightness: number;
  contrast: number;
  saturate?: number;
  exposure?: number;
  highlights?: number;
  shadows?: number;
  warmth?: number;
  tint?: number;
  sharpness?: number;
  /** cân bằng hai bên mặt: dương làm sáng nửa trái và hạ nhẹ nửa phải (theo khung đầu cổ), âm ngược lại */
  side?: number;
  /** làm đẹp, từ 0 (tắt) đến 1 */
  smooth?: number;
  even?: number;
  whiten?: number;
  matte?: number;
  rosy?: number;
  /** chăm da và tăng nét theo mức; không có = tắt */
  retouch?: Level;
};
/** zones: null khi không định vị được mắt, môi (lúc đó không chăm da tự động) */
type Mask = { canvas: HTMLCanvasElement; x: number; y: number; zones: Zones | null; faceW: number };

const masks = new WeakMap<HTMLCanvasElement, Mask>();
const pending = new WeakMap<HTMLCanvasElement, Promise<void>>();
const lit = new WeakMap<HTMLCanvasElement, { key: string; result: HTMLCanvasElement }>();
// bản đã làm mịn của từng ảnh: chỉ tính một lần, kéo thanh trượt chỉ việc pha trộn
const smoothed = new WeakMap<HTMLCanvasElement, Uint8ClampedArray>();

// bản đã chăm da của từng ảnh, theo mức
const retouched = new WeakMap<HTMLCanvasElement, { base: HTMLCanvasElement; byLevel: Map<Level, HTMLCanvasElement> }>();

const make = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
};

export const hasSkinMask = (base: HTMLCanvasElement) => masks.has(base);

/** Tính mặt nạ da cho ảnh `base` (ảnh đang hiển thị: đã thay áo hay đã tách nền). */
export function ensureSkinMask(base: HTMLCanvasElement, face: Box): Promise<void> {
  if (masks.has(base)) return Promise.resolve();
  let job = pending.get(base);
  if (!job) {
    job = (async () => {
      // ảnh tách nền trong suốt: lót trắng trước để mô hình không thấy nền đen
      const flat = make(base.width, base.height);
      const fc = flat.getContext('2d')!;
      fc.fillStyle = '#fff';
      fc.fillRect(0, 0, flat.width, flat.height);
      fc.drawImage(base, 0, 0);
      const { draw } = await segment(flat, face);
      // chỉ lấy quanh đầu và cổ, không lan xuống tay hay ngực
      const x = Math.max(0, Math.floor(face.x - face.w));
      const y = Math.max(0, Math.floor(face.y - face.h * 0.6));
      const w = Math.min(base.width, Math.ceil(face.x + face.w * 2)) - x;
      const h = Math.min(base.height, Math.ceil(face.y + face.h * 1.55)) - y;
      const hard = make(w, h);
      const hc = hard.getContext('2d')!;
      hc.translate(-x, -y);
      draw(hc, (label) => label === 2 || label === 3); // 2 da thân (cổ), 3 da mặt
      const soft = make(w, h);
      const sc = soft.getContext('2d')!;
      sc.filter = `blur(${Math.max(1, Math.round(face.w * 0.015))}px)`; // viền mềm để không lộ ranh giới
      sc.drawImage(hard, 0, 0);
      const zones = await findZones(flat, { x, y, w, h }, face, soft, (c) => {
        c.translate(-x, -y);
        draw(c, (label) => label === 1); // 1 tóc
      }).catch(() => null);
      masks.set(base, { canvas: soft, x, y, zones, faceW: face.w });
    })().finally(() => pending.delete(base));
    pending.set(base, job);
  }
  return job;
}

const EYES = [
  [33, 246, 161, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7],
  [263, 466, 388, 387, 386, 385, 384, 398, 362, 382, 381, 380, 374, 373, 390, 249],
];
const BROWS = [
  [70, 63, 105, 66, 107, 55, 65, 52, 53, 46],
  [300, 293, 334, 296, 336, 285, 295, 282, 283, 276],
];
const LIPS = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146];
const NOSTRILS = [64, 98, 97, 2, 326, 327, 294];

/** Dựng các vùng từ 478 điểm mốc: giữ nguyên mắt, lông mày, môi, lỗ mũi; quầng dưới mắt; chỗ cần làm nét. */
async function findZones(
  flat: HTMLCanvasElement,
  area: { x: number; y: number; w: number; h: number },
  face: Box,
  skin: HTMLCanvasElement,
  drawHair: (c: CanvasRenderingContext2D) => void,
): Promise<Zones | null> {
  const { landmarker } = await loadFaceModels();
  const side = Math.max(face.w, face.h) * 2;
  const left = face.x + face.w / 2 - side / 2;
  const top = face.y + face.h / 2 - side / 2;
  const head = make(768, 768);
  head.getContext('2d')!.drawImage(flat, left, top, side, side, 0, 0, 768, 768);
  const points = landmarker.detect(head).faceLandmarks[0];
  if (!points) return null;
  const at = (i: number) => ({ x: left + points[i].x * side - area.x, y: top + points[i].y * side - area.y });

  const layer = (blur: number, paint: (c: CanvasRenderingContext2D) => void) => {
    const hard = make(area.w, area.h);
    const hc = hard.getContext('2d')!;
    hc.fillStyle = hc.strokeStyle = '#000';
    hc.lineJoin = hc.lineCap = 'round';
    paint(hc);
    const soft = make(area.w, area.h);
    const sc = soft.getContext('2d', { willReadFrequently: true })!;
    sc.filter = `blur(${Math.max(1, Math.round(face.w * blur))}px)`;
    sc.drawImage(hard, 0, 0);
    return sc;
  };
  const trace = (c: CanvasRenderingContext2D, ids: number[]) => {
    c.beginPath();
    ids.forEach((id, k) => (k ? c.lineTo(at(id).x, at(id).y) : c.moveTo(at(id).x, at(id).y)));
  };
  // tô đa giác rồi nới ra thêm `grow` lần bề rộng mặt
  const shape = (c: CanvasRenderingContext2D, ids: number[], grow: number) => {
    trace(c, ids);
    c.closePath();
    c.lineWidth = face.w * grow * 2;
    c.fill();
    c.stroke();
  };
  const alpha = (c: CanvasRenderingContext2D) => {
    const d = c.getImageData(0, 0, c.canvas.width, c.canvas.height).data;
    const out = new Float32Array(d.length / 4);
    for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] / 255;
    return out;
  };

  const keep = layer(0.008, (c) => {
    EYES.forEach((ids) => shape(c, ids, 0.022));
    BROWS.forEach((ids) => shape(c, ids, 0.015));
    shape(c, LIPS, 0.012);
    trace(c, NOSTRILS);
    c.lineWidth = face.w * 0.035;
    c.stroke();
  });
  const under = layer(0.035, (c) => {
    for (const ids of EYES) {
      const xs = ids.map((i) => at(i).x);
      const width = Math.max(...xs) - Math.min(...xs);
      const low = Math.max(...ids.map((i) => at(i).y));
      c.beginPath();
      c.ellipse((Math.max(...xs) + Math.min(...xs)) / 2, low + width * 0.3, width * 0.55, width * 0.22, 0, 0, Math.PI * 2);
      c.fill();
    }
  });
  const detail = layer(0.01, (c) => {
    EYES.forEach((ids) => shape(c, ids, 0.02));
    BROWS.forEach((ids) => shape(c, ids, 0.012));
    shape(c, LIPS, 0.008);
    c.save();
    drawHair(c);
    c.restore();
  });
  const sc = make(area.w, area.h).getContext('2d', { willReadFrequently: true })!;
  sc.drawImage(skin, 0, 0);
  return { skin: alpha(sc), keep: alpha(keep), under: alpha(under), detail: alpha(detail) };
}

/** Ảnh `input` đã chăm da ở mức `level`; ngoài vùng đầu cổ giữ nguyên từng điểm ảnh. */
function retouchedCopy(input: HTMLCanvasElement, base: HTMLCanvasElement, mask: Mask, level: Level) {
  let entry = retouched.get(input);
  if (entry?.base !== base) retouched.set(input, (entry = { base, byLevel: new Map() }));
  let out = entry.byLevel.get(level);
  if (!out) {
    out = make(input.width, input.height);
    const c = out.getContext('2d', { willReadFrequently: true })!;
    c.drawImage(input, 0, 0);
    const { canvas: m, x, y, zones, faceW } = mask;
    const pixels = c.getImageData(x, y, m.width, m.height);
    retouchPixels(pixels.data, m.width, m.height, zones!, faceW, level);
    c.putImageData(pixels, x, y);
    entry.byLevel.set(level, out);
  }
  return out;
}

/**
 * Làm mịn giữ cạnh (lọc song phương tách theo hai chiều): chỉ trộn các điểm có độ sáng gần nhau,
 * nên lỗ chân lông và đốm nhỏ mờ đi còn mắt, lông mày, môi vẫn nét.
 */
function smoothSkin(src: Uint8ClampedArray, w: number, h: number, radius: number) {
  const range = new Float32Array(256).map((_, d) => Math.exp(-(d * d) / (2 * 14 * 14)));
  const luma = (a: Uint8ClampedArray, i: number) => (a[i] * 77 + a[i + 1] * 150 + a[i + 2] * 29) >> 8;
  const pass = (from: Uint8ClampedArray, horizontal: boolean) => {
    const out = from.slice();
    const step = horizontal ? 4 : w * 4;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const at = horizontal ? x : y;
        const end = (horizontal ? w : h) - 1;
        const center = luma(from, i);
        let r = 0, g = 0, b = 0, sum = 0;
        for (let d = Math.max(-radius, -at); d <= Math.min(radius, end - at); d++) {
          const j = i + d * step;
          if (from[j + 3] < 200) continue; // bỏ vùng trong suốt quanh người
          const k = range[Math.abs(luma(from, j) - center)] * (1 - Math.abs(d) / (radius + 1));
          r += from[j] * k;
          g += from[j + 1] * k;
          b += from[j + 2] * k;
          sum += k;
        }
        if (sum > 0) {
          out[i] = r / sum;
          out[i + 1] = g / sum;
          out[i + 2] = b / sum;
        }
      }
    }
    return out;
  };
  return pass(pass(src, true), false);
}

/** Mịn da, đều màu (kéo sắc da về trung bình, chừa môi và mắt), giảm bóng dầu, trắng da và hồng hào. */
function beautify(img: ImageData, skin: Uint8ClampedArray, soft: Uint8ClampedArray | undefined, l: Light) {
  const d = img.data;
  const smooth = (l.smooth ?? 0) * 0.8; // giữ lại chút kết cấu da, tránh bóng nhựa
  if (soft && smooth) for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) d[i + c] += (soft[i + c] - d[i + c]) * smooth;

  const even = (l.even ?? 0) * 0.75;
  if (even) {
    let cb = 0, cr = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) {
      if (skin[i + 3] < 200) continue;
      const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      cb += d[i + 2] - y;
      cr += d[i] - y;
      n++;
    }
    if (n) {
      cb /= n;
      cr /= n;
      for (let i = 0; i < d.length; i += 4) {
        const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        const u = d[i + 2] - y;
        const v = d[i] - y;
        const k = even * Math.max(0, 1 - Math.hypot(u - cb, v - cr) / 45);
        const blue = y + u + (cb - u) * k;
        const red = y + v + (cr - v) * k;
        d[i] = red;
        d[i + 2] = blue;
        d[i + 1] = (y - 0.299 * red - 0.114 * blue) / 0.587;
      }
    }
  }

  // giảm bóng dầu: ép bớt những mảng sáng hơn hẳn sắc da trung bình (trán, mũi, gò má)
  const matte = (l.matte ?? 0) * 0.45;
  if (matte) {
    let sum = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) {
      if (skin[i + 3] < 200) continue;
      sum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      n++;
    }
    const knee = n ? sum / n + 22 : 255;
    for (let i = 0; i < d.length; i += 4) {
      const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      if (y <= knee) continue;
      const k = (knee + (y - knee) * (1 - matte)) / y;
      for (let c = 0; c < 3; c++) d[i + c] *= k;
    }
  }

  const white = (l.whiten ?? 0) * 0.45;
  if (white) for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) d[i + c] = 255 * (1 - Math.pow(1 - d[i + c] / 255, 1 + white));

  // hồng hào: thêm sắc đỏ ở vùng sáng vừa, giữ nguyên chỗ rất tối và rất sáng
  const rosy = l.rosy ?? 0;
  if (rosy) {
    for (let i = 0; i < d.length; i += 4) {
      const t = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      const k = rosy * 4 * t * (1 - t);
      d[i] += 16 * k;
      d[i + 1] -= 6 * k;
      d[i + 2] += 2 * k;
    }
  }
}

/** Áp các mức chỉnh lên từng điểm ảnh (không dùng ctx.filter vì có trình duyệt không hỗ trợ). */
function adjust(img: ImageData, l: Light) {
  const d = img.data;
  const w = img.width;
  const sharp = (l.sharpness ?? 0) * 4; // âm = làm mịn, dương = làm nét
  const src = sharp ? d.slice() : d;
  const gain = l.brightness * 2 ** ((l.exposure ?? 0) * 2);
  const sat = l.saturate ?? 1;
  const warm = (l.warmth ?? 0) * 80;
  const tint = (l.tint ?? 0) * 60;
  const hi = (l.highlights ?? 0) * 160;
  const lo = (l.shadows ?? 0) * 160;
  const px = [0, 0, 0];
  const side = (l.side ?? 0) * 0.5;
  for (let i = 0; i < d.length; i += 4) {
    // dải sáng chạy ngang khung đầu cổ: mép trái nhân (1 + side), mép phải nhân (1 - side), giữa giữ nguyên
    const fx = side ? 1 + side * (1 - (2 * (((i >> 2) % w) + 0.5)) / w) : 1;
    for (let c = 0; c < 3; c++) {
      let v = src[i + c] * fx;
      if (sharp) {
        let sum = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) sum += src[i + c + (dy * w + dx) * 4] ?? v;
        v += sharp * (v - sum / 9);
      }
      px[c] = (v * gain - 128) * l.contrast + 128;
    }
    const luma = 0.299 * px[0] + 0.587 * px[1] + 0.114 * px[2];
    const t = Math.max(0, Math.min(1, luma / 255));
    const tone = hi * t * t + lo * (1 - t) * (1 - t);
    d[i] = luma + (px[0] - luma) * sat + tone + warm;
    d[i + 1] = luma + (px[1] - luma) * sat + tone - tint;
    d[i + 2] = luma + (px[2] - luma) * sat + tone - warm;
  }
}

/**
 * Trả về `input` đã chỉnh sáng ở vùng da. `base` là ảnh đã tính mặt nạ (cùng khổ với `input`).
 * Chưa có mặt nạ thì trả nguyên ảnh, không bao giờ chỉnh cả khung.
 */
export function skinLit(input: HTMLCanvasElement, base: HTMLCanvasElement, light: Light | null): HTMLCanvasElement {
  const mask = masks.get(base);
  if (!light || !mask) return input;
  const key = JSON.stringify(light);
  if (light.retouch && mask.zones) input = retouchedCopy(input, base, mask, light.retouch);
  const hit = lit.get(input);
  if (hit?.key === key) return hit.result;

  const { canvas: m, x, y, zones } = mask;
  const layer = make(m.width, m.height);
  const lc = layer.getContext('2d', { willReadFrequently: true })!;
  lc.drawImage(input, x, y, m.width, m.height, 0, 0, m.width, m.height);
  const pixels = lc.getImageData(0, 0, m.width, m.height);
  if (light.smooth || light.even || light.whiten || light.matte || light.rosy) {
    let soft = smoothed.get(input);
    if (light.smooth && !soft) {
      // bán kính theo bề rộng khung đầu cổ (khoảng ba lần bề rộng mặt)
      soft = smoothSkin(pixels.data, m.width, m.height, Math.max(2, Math.round(m.width / 120)));
      smoothed.set(input, soft);
    }
    const before = zones && pixels.data.slice();
    beautify(pixels, m.getContext('2d')!.getImageData(0, 0, m.width, m.height).data, soft, light);
    // các thanh làm đẹp cũng không được đổi mắt, lông mày, môi
    if (before) {
      const d = pixels.data;
      for (let i = 0; i < d.length; i += 4) {
        const k = zones.keep[i / 4];
        if (k) for (let c = 0; c < 3; c++) d[i + c] += (before[i + c] - d[i + c]) * k;
      }
    }
  }
  adjust(pixels, light.retouch && zones ? { ...light, side: 0 } : light);
  lc.putImageData(pixels, 0, 0);
  lc.globalCompositeOperation = 'destination-in';
  lc.drawImage(m, 0, 0);

  const result = make(input.width, input.height);
  const rc = result.getContext('2d')!;
  rc.drawImage(input, 0, 0);
  rc.globalCompositeOperation = 'source-atop';
  rc.drawImage(layer, x, y);
  lit.set(input, { key, result });
  return result;
}
