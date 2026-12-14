/**
 * Xử lý mặt nạ tách người, thuần tính toán nên kiểm thử được ngoài trình duyệt.
 * Quy ước: Plane là một lớp số thực 0..1 phủ toàn bộ ảnh (có thể ở độ phân giải thấp hơn ảnh).
 */

export interface Plane {
  data: Float32Array;
  w: number;
  h: number;
}
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const newPlane = (w: number, h: number): Plane => ({ data: new Float32Array(w * h), w, h });

/** Lấy mẫu song tuyến tại toạ độ tính theo tâm điểm ảnh. */
export function sample(p: Plane, x: number, y: number): number {
  const cx = x < 0 ? 0 : x > p.w - 1 ? p.w - 1 : x;
  const cy = y < 0 ? 0 : y > p.h - 1 ? p.h - 1 : y;
  const x0 = cx | 0;
  const y0 = cy | 0;
  const x1 = x0 + 1 < p.w ? x0 + 1 : x0;
  const y1 = y0 + 1 < p.h ? y0 + 1 : y0;
  const fx = cx - x0;
  const fy = cy - y0;
  const a = p.data[y0 * p.w + x0] * (1 - fx) + p.data[y0 * p.w + x1] * fx;
  const b = p.data[y1 * p.w + x0] * (1 - fx) + p.data[y1 * p.w + x1] * fx;
  return a * (1 - fy) + b * fy;
}

export function resizePlane(src: Plane, w: number, h: number): Plane {
  const out = newPlane(w, h);
  for (let y = 0; y < h; y++) {
    const sy = ((y + 0.5) * src.h) / h - 0.5;
    for (let x = 0; x < w; x++) out.data[y * w + x] = sample(src, ((x + 0.5) * src.w) / w - 0.5, sy);
  }
  return out;
}

/** Khung bao các điểm mà nhãn `label` chiếm quá nửa. */
export function labelBox(conf: Plane[], label: number): Box | null {
  const p = conf[label];
  let x0 = p.w;
  let y0 = p.h;
  let x1 = -1;
  let y1 = -1;
  for (let y = 0; y < p.h; y++) {
    for (let x = 0; x < p.w; x++) {
      if (p.data[y * p.w + x] <= 0.5) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  return x1 < 0 ? null : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

/** Từ tỉ lệ viền giáp người này trở lên, mảng "vật khác" được coi là đang đeo, đặt trên người. */
const WORN = 0.6;

/**
 * Điểm thuộc lớp "vật khác" vẫn phải giữ dù ở xa mặt:
 *  - mũ: mảng chạm tóc hoặc da mặt, nằm ở đỉnh đầu;
 *  - đồ trên người (quai túi, hình đeo trước ngực): mảng phần lớn được người bao quanh, bỏ đi sẽ thành lỗ thủng.
 */
function keptOthers(conf: Plane[], face: Box | null): Uint8Array {
  const { w, h } = conf[0];
  const best = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) for (let c = 1; c < conf.length; c++) if (conf[c].data[i] > conf[best[i]].data[i]) best[i] = c;
  const keep = new Uint8Array(w * h);
  for (const region of regions(w, h, (i) => best[i] === 5)) {
    let person = 0;
    let background = 0;
    let head = 0;
    let sumX = 0;
    let sumY = 0;
    for (const i of region) {
      const x = i % w;
      sumX += x;
      sumY += (i - x) / w;
      for (const n of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) {
        // điểm cùng lớp kề bên luôn thuộc chính mảng này
        if (n < 0 || n >= w * h || best[n] === 5) continue;
        if (best[n] === 0) background++;
        else {
          person++;
          if (best[n] === 1 || best[n] === 3) head++;
        }
      }
    }
    const cx = sumX / region.length;
    const cy = sumY / region.length;
    const hat =
      !!face && head > 0 && cy < face.y + 0.35 * face.h && cy > face.y - 1.2 * face.h && cx > face.x - 0.4 * face.w && cx < face.x + 1.4 * face.w && region.length < 3 * face.w * face.h;
    const worn = person > 0 && person >= WORN * (person + background);
    if (!hat && !worn) continue;
    // nới 2 điểm để phần viền của mảng cũng không bị trừ
    for (const i of region) {
      const x = i % w;
      const y = (i - x) / w;
      for (let ny = Math.max(0, y - 2); ny <= Math.min(h - 1, y + 2); ny++) for (let nx = Math.max(0, x - 2); nx <= Math.min(w - 1, x + 2); nx++) keep[ny * w + nx] = 1;
    }
  }
  return keep;
}

/**
 * Xác suất "là người" từ 6 lớp của MediaPipe: 0 nền, 1 tóc, 2 da thân, 3 da mặt, 4 quần áo, 5 vật khác.
 * Lớp "vật khác" gồm kính, khuyên tai, mũ, quai túi nhưng cũng gồm đồ vật phía sau,
 * nên chỉ giữ quanh khuôn mặt và ở những mảng gắn với người (xem keptOthers).
 */
export function personProbability(conf: Plane[], face: Box | null): Plane {
  const [bg, , , , , other] = conf;
  const keep = keptOthers(conf, face);
  const out = newPlane(bg.w, bg.h);
  for (let y = 0; y < out.h; y++) {
    const nearY = !!face && y >= face.y - 0.4 * face.h && y <= face.y + 1.2 * face.h;
    for (let x = 0; x < out.w; x++) {
      const i = y * out.w + x;
      const near = nearY && x >= face!.x - 0.35 * face!.w && x <= face!.x + 1.35 * face!.w;
      out.data[i] = clamp01(1 - bg.data[i] - (near || keep[i] ? 0 : other.data[i]));
    }
  }
  return out;
}

/** Ghép kết quả của lượt cắt cận (nét hơn) vào mặt nạ toàn ảnh, chuyển dần ở mép ô. */
export function blendCrop(base: Plane, crop: Plane, rect: Box, feather: number): Plane {
  const out: Plane = { data: base.data.slice(), w: base.w, h: base.h };
  const x0 = Math.max(0, Math.round(rect.x));
  const y0 = Math.max(0, Math.round(rect.y));
  const x1 = Math.min(base.w, Math.round(rect.x + rect.w));
  const y1 = Math.min(base.h, Math.round(rect.y + rect.h));
  for (let y = y0; y < y1; y++) {
    // cạnh ô trùng mép ảnh thì không có gì để chuyển dần
    const top = rect.y > 0 ? y - rect.y + 0.5 : Infinity;
    const bottom = rect.y + rect.h < base.h ? rect.y + rect.h - y - 0.5 : Infinity;
    for (let x = x0; x < x1; x++) {
      const left = rect.x > 0 ? x - rect.x + 0.5 : Infinity;
      const right = rect.x + rect.w < base.w ? rect.x + rect.w - x - 0.5 : Infinity;
      const t = clamp01(Math.min(left, right, top, bottom) / Math.max(1e-6, feather));
      const v = sample(crop, ((x - rect.x + 0.5) * crop.w) / rect.w - 0.5, ((y - rect.y + 0.5) * crop.h) / rect.h - 0.5);
      const i = y * base.w + x;
      out.data[i] = base.data[i] * (1 - t) + v * t;
    }
  }
  return out;
}

/** Các mảng liền (theo 4 hướng) gồm những điểm thoả `inside`, mỗi mảng là danh sách vị trí điểm. */
function regions(w: number, h: number, inside: (i: number) => boolean): Int32Array[] {
  const seen = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  const out: Int32Array[] = [];
  let end = 0;
  for (let first = 0; first < w * h; first++) {
    if (seen[first] || !inside(first)) continue;
    const start = end;
    seen[first] = 1;
    queue[end++] = first;
    for (let k = start; k < end; k++) {
      const i = queue[k];
      const x = i % w;
      for (const n of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) {
        if (n >= 0 && n < w * h && !seen[n] && inside(n)) {
          seen[n] = 1;
          queue[end++] = n;
        }
      }
    }
    out.push(queue.subarray(start, end));
  }
  return out;
}

/**
 * Dịch nội dung lớp sang trái `by` điểm (nội suy theo hàng, mép phải giữ giá trị cuối). Dùng để bù độ lệch ngang của
 * mặt nạ MediaPipe: đầu ra mô hình nằm lệch sang phải khoảng một phần tư điểm của lớp 256×256, khiến một bên người
 * còn sót nền còn bên kia bị cắt lẹm.
 */
export function shiftLeft(p: Plane, by: number): Plane {
  const data = new Float32Array(p.w * p.h);
  const whole = Math.floor(by);
  const part = by - whole;
  for (let y = 0; y < p.h; y++) {
    const row = y * p.w;
    for (let x = 0; x < p.w; x++) {
      const a = p.data[row + Math.min(p.w - 1, x + whole)];
      const b = p.data[row + Math.min(p.w - 1, x + whole + 1)];
      data[row + x] = a + (b - a) * part;
    }
  }
  return { data, w: p.w, h: p.h };
}

/**
 * Bỏ các mảng rời không chạm khuôn mặt (ghế, đồ vật bị nhận nhầm là người). `face` tính theo điểm của mặt nạ.
 * Không thấy mặt thì giữ nguyên, vì không biết mảng nào là người cần lấy.
 */
export function mainPerson(mask: Plane, face: Box | null): Plane {
  if (!face) return mask;
  const { w } = mask;
  const found = regions(w, mask.h, (i) => mask.data[i] > 0.3);
  if (found.length < 2) return mask;
  const onFace = (i: number) => {
    const x = i % w;
    const y = (i - x) / w;
    return x >= face.x && x < face.x + face.w && y >= face.y && y < face.y + face.h;
  };
  let chosen = found.filter((region) => region.some(onFace));
  if (!chosen.length) chosen = [found.reduce((a, b) => (b.length > a.length ? b : a))];
  const data = mask.data.slice();
  for (const region of found) if (!chosen.includes(region)) for (const i of region) data[i] = 0;
  return { data, w, h: mask.h };
}

/**
 * Viền từ cằm trở xuống lấy thẳng theo mặt nạ mô hình (làm gọn), vì bộ lọc theo màu làm xơ, lem mép áo khi áo gần màu nền.
 * Quanh tóc (`hair` là lớp tóc phủ toàn ảnh) vẫn giữ viền đã lọc, kể cả tóc dài xuống vai. `face` tính theo điểm ảnh.
 */
export function bodyEdges(alpha: Uint8ClampedArray, W: number, H: number, mask: Plane, hair: Plane, face: Box): Uint8ClampedArray {
  const { w, h } = mask;
  const nearHair = hairZone(hair, w, h, face.w * (w / W));
  const chin = face.y + face.h;
  const fade = face.h * 0.2;
  const out = alpha.slice();
  for (let y = Math.max(0, Math.floor(chin)); y < H; y++) {
    const down = clamp01((y - chin) / fade);
    const sy = ((y + 0.5) * h) / H - 0.5;
    for (let x = 0; x < W; x++) {
      const sx = ((x + 0.5) * w) / W - 0.5;
      const share = down * (1 - sample(nearHair, sx, sy));
      if (share <= 0) continue;
      const t = clamp01((sample(mask, sx, sy) - 0.35) / 0.3);
      const i = y * W + x;
      out[i] = Math.round(alpha[i] * (1 - share) + t * t * (3 - 2 * t) * 255 * share);
    }
  }
  return out;
}

/**
 * Gọn viền má, hàm, cổ (từ gần ngang mắt xuống quá cằm, trừ quanh tóc) theo đường viền của mô hình: bộ lọc theo màu
 * làm da bán trong suốt, lem nham nhở khi nền gần màu da. Ngoài đường viền thì hạ độ đục; chỗ mô hình chắc là người
 * thì nâng lên cho khỏi mờ. `face` tính theo điểm ảnh.
 */
export function skinEdges(alpha: Uint8ClampedArray, W: number, H: number, mask: Plane, hair: Plane, face: Box): Uint8ClampedArray {
  const { w, h } = mask;
  const nearHair = resizePlane(hairZone(hair, w, h, face.w * (w / W), 0.06), W, H).data;
  const model = resizePlane(mask, W, H).data;
  const top = face.y + 0.3 * face.h;
  const bottom = face.y + 1.7 * face.h;
  const fade = 0.15 * face.h;
  // 0 khi v dưới `lo`, 1 khi từ `hi`, ở giữa chuyển mượt
  const ramp = (v: number, lo: number, hi: number) => {
    const t = clamp01((v - lo) / (hi - lo));
    return t * t * (3 - 2 * t);
  };
  const out = alpha.slice();
  for (let y = 0; y < H; y++) {
    const band = clamp01((y - top) / fade) * clamp01((bottom - y) / fade);
    if (band <= 0) continue;
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const share = band * (1 - nearHair[i]);
      if (share <= 0) continue;
      const value = Math.max(Math.min(alpha[i], ramp(model[i], 0.38, 0.62) * 255), ramp(model[i], 0.5, 0.7) * 255);
      if (value !== alpha[i]) out[i] = Math.round(alpha[i] + share * (value - alpha[i]));
    }
  }
  return out;
}

/**
 * Khử viền sáng quanh tai bằng cách tô lại màu, không cắt: mặt nạ mô hình thô nên còn dính một vòng tường, trời sáng
 * quanh vành tai. Chỉ đổi điểm sát mép, trên da, trong dải hai bên mặt, có màu gần nền cũ và sáng hơn người phía
 * trong; độ đục giữ nguyên nên hình tai không đổi. `colour` là ảnh màu đã khử ám sẽ xuất, `source` là ảnh màu trước
 * đó (để nhận ra màu nền và màu da), `skin` là xác suất da phủ toàn ảnh, `face` tính theo điểm ảnh.
 */
export function defringeEars(colour: Uint8ClampedArray, source: Uint8ClampedArray, alpha: Uint8ClampedArray, skin: Plane, W: number, H: number, face: Box): Uint8ClampedArray {
  const out = colour.slice();
  const reach = Math.max(2, Math.round(face.w * 0.03));
  const window = 4 * reach;
  const top = face.y + 0.15 * face.h;
  const bottom = face.y + 1.05 * face.h;
  const fade = 0.15 * face.h;
  const x0 = Math.max(0, Math.floor(face.x - 0.5 * face.w) - window);
  const x1 = Math.min(W, Math.ceil(face.x + 1.5 * face.w) + window);
  const y0 = Math.max(0, Math.floor(top) - window);
  const y1 = Math.min(H, Math.ceil(bottom) + window);
  const w = x1 - x0;
  const h = y1 - y0;
  if (w <= 0 || h <= 0) return out;
  const clear: Plane = { data: new Float32Array(w * h), w, h };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) clear.data[y * w + x] = alpha[(y + y0) * W + x + x0] <= 128 ? 1 : 0;
  const edge = widen(clear, reach).data;

  // tổng cộng dồn [r, g, b, số điểm] của các điểm được chọn, để lấy màu trung bình quanh từng chỗ
  const sums = (take: (alpha: number, onEdge: boolean) => boolean) => {
    const s = new Float64Array((w + 1) * (h + 1) * 4);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const j = (y + y0) * W + x + x0;
        const on = take(alpha[j], edge[y * w + x] > 0);
        for (let c = 0; c < 4; c++) {
          const v = on ? (c < 3 ? source[j * 4 + c] : 1) : 0;
          s[((y + 1) * (w + 1) + x + 1) * 4 + c] = v + s[(y * (w + 1) + x + 1) * 4 + c] + s[((y + 1) * (w + 1) + x) * 4 + c] - s[(y * (w + 1) + x) * 4 + c];
        }
      }
    }
    return s;
  };
  const behind = sums((a) => a < 10);
  const inner = sums((a, onEdge) => a > 250 && !onEdge);
  const mean = (s: Float64Array, x: number, y: number) => {
    const ax = Math.max(0, x - window);
    const ay = Math.max(0, y - window);
    const bx = Math.min(w, x + window + 1);
    const by = Math.min(h, y + window + 1);
    const get = (c: number) => s[(by * (w + 1) + bx) * 4 + c] - s[(ay * (w + 1) + bx) * 4 + c] - s[(by * (w + 1) + ax) * 4 + c] + s[(ay * (w + 1) + ax) * 4 + c];
    const n = get(3);
    return n ? [get(0) / n, get(1) / n, get(2) / n] : null;
  };

  const prob = resizePlane(skin, W, H).data;
  const luma = (a: ArrayLike<number>, i: number) => 0.299 * a[i] + 0.587 * a[i + 1] + 0.114 * a[i + 2];
  const painted = new Uint8ClampedArray(3);
  for (let y = Math.max(y0, Math.ceil(top)); y < Math.min(y1, bottom); y++) {
    const band = clamp01((y - top) / fade) * clamp01((bottom - y) / fade);
    for (let x = Math.max(x0, Math.ceil(face.x - 0.5 * face.w)); x < Math.min(x1, face.x + 1.5 * face.w); x++) {
      if (x >= face.x + 0.15 * face.w && x <= face.x + 0.85 * face.w) continue;
      const j = y * W + x;
      if (alpha[j] <= 10 || !edge[(y - y0) * w + x - x0]) continue;
      const skinShare = band * clamp01((prob[j] - 0.2) / 0.3);
      if (skinShare <= 0) continue;
      const B = mean(behind, x - x0, y - y0);
      const F = mean(inner, x - x0, y - y0);
      if (!B || !F) continue;
      let dot = 0;
      let span = 0;
      for (let c = 0; c < 3; c++) {
        dot += (source[j * 4 + c] - B[c]) * (F[c] - B[c]);
        span += (F[c] - B[c]) ** 2;
      }
      // nền và người gần màu nhau thì không đoán
      if (span < 40 * 40) continue;
      // 0: giống nền hẳn thì lấy màu người; từ 0,6 trở lên coi là người, giữ nguyên
      const keep = clamp01((dot / span - 0.2) / 0.4);
      for (let c = 0; c < 3; c++) painted[c] = Math.round(F[c] + (colour[j * 4 + c] - F[c]) * keep);
      // chỉ khi điểm này sáng hơn hẳn màu sắp tô thì mới là viền sáng
      const share = skinShare * clamp01((luma(source, j * 4) - luma(painted, 0) - 10) / 20);
      if (share <= 0) continue;
      for (let c = 0; c < 3; c++) out[j * 4 + c] = Math.round(colour[j * 4 + c] + share * (painted[c] - colour[j * 4 + c]));
    }
  }
  return out;
}

/** Nới mảng nhị phân: điểm nào trong cửa sổ bán kính r quanh nó có điểm bật thì bật. */
function widen(bits: Plane, r: number): Plane {
  const around = boxMean(bits, r);
  return { data: around.data.map((v) => (v > 1e-6 ? 1 : 0)), w: bits.w, h: bits.h };
}

/** Vùng quanh tóc ở cỡ w×h: lớp tóc trên 0,2 nới thêm `reach` bề rộng mặt. `faceWidth` theo điểm của cỡ w×h. */
function hairZone(hair: Plane, w: number, h: number, faceWidth: number, reach = 0.1): Plane {
  const small = resizePlane(hair, w, h);
  return widen({ data: small.data.map((v) => (v > 0.2 ? 1 : 0)), w, h }, Math.max(2, Math.round(faceWidth * reach)));
}

/**
 * Hạ độ đục nơi mô hình gần như chắc là nền (dưới `lo` thành trong, từ `hi` giữ nguyên, ở giữa chuyển mượt).
 * Dùng cho chỗ bộ lọc theo màu lan sang vật nền cùng màu tóc hay da. Chỉ hạ, không tăng.
 * `weight` (cỡ ảnh, 0..1) giới hạn vùng được hạ.
 */
export function capByModel(alpha: Uint8ClampedArray, mask: Plane, W: number, H: number, lo: number, hi: number, weight?: Float32Array): Uint8ClampedArray {
  const out = alpha.slice();
  for (let y = 0; y < H; y++) {
    const sy = ((y + 0.5) * mask.h) / H - 0.5;
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (!alpha[i]) continue;
      const t = clamp01((sample(mask, ((x + 0.5) * mask.w) / W - 0.5, sy) - lo) / (hi - lo));
      const keep = t * t * (3 - 2 * t);
      out[i] = Math.round(alpha[i] * (1 - (weight ? weight[i] : 1) * (1 - keep)));
    }
  }
  return out;
}

/**
 * Bỏ người hay vật đứng bên cạnh chỉ dính qua vệt mờ. Người chính gồm mọi mảng "chắc là người" (xác suất trên `core`)
 * có phần nằm trong cột của khuôn mặt, từ mặt trở xuống: đầu, và thân dù mô hình không nối chắc với đầu. Mảng khác mà
 * quá nửa nằm ngoài bề ngang của người chính (xét từng hàng) thì bỏ, cùng viền mờ quanh nó. Chỗ mô hình phân vân nối liền
 * với người chính (vạt áo, tay) được giữ. `grow`: bề rộng viền tính theo điểm của mặt nạ. `face` tính theo điểm ảnh.
 */
export function keepMainBody(alpha: Uint8ClampedArray, mask: Plane, face: Box, W: number, H: number, core: number, grow: number): Uint8ClampedArray {
  const { w, h } = mask;
  const x0 = Math.floor((face.x * w) / W);
  const x1 = Math.ceil(((face.x + face.w) * w) / W);
  const y0 = Math.floor((face.y * h) / H);
  const y1 = Math.ceil(((face.y + face.h) * h) / H);
  // trong cột của khuôn mặt, từ mặt trở xuống: đầu và thân của chính người đó
  const own = (i: number) => {
    const x = i % w;
    return x >= x0 && x < x1 && (i - x) / w >= y0;
  };
  const onFace = (i: number) => own(i) && (i - (i % w)) / w < y1;
  const main = new Float32Array(w * h);
  const others: Int32Array[] = [];
  // bề ngang người chính ở từng hàng
  const left = new Int32Array(h).fill(w);
  const right = new Int32Array(h).fill(-1);
  let first = w;
  let last = -1;
  const found = regions(w, h, (i) => mask.data[i] > core);
  for (const region of found) {
    if (!region.some(own)) {
      others.push(region);
      continue;
    }
    for (const i of region) {
      const x = i % w;
      const y = (i - x) / w;
      main[i] = 1;
      left[y] = Math.min(left[y], x);
      right[y] = Math.max(right[y], x);
      first = Math.min(first, x);
      last = Math.max(last, x);
    }
  }
  // không thấy chỗ nào chắc là người ở khuôn mặt thì không biết đâu là người cần giữ
  if (!found.some((region) => region.some(onFace))) return alpha.slice();
  const stray = new Float32Array(w * h);
  for (const region of others) {
    let within = 0;
    for (const i of region) {
      const x = i % w;
      const y = (i - x) / w;
      // hàng không có người chính thì so với bề ngang chung
      const there = right[y] >= 0;
      if (x >= (there ? left[y] : first) && x <= (there ? right[y] : last)) within++;
    }
    if (within < region.length / 2) for (const i of region) stray[i] = 1;
  }
  const drop = widen({ data: stray, w, h }, grow);
  const hold = widen({ data: main, w, h }, grow);
  const gone = { data: drop.data.map((v, i) => v * (1 - hold.data[i])), w, h };
  const out = alpha.slice();
  for (let y = 0; y < H; y++) {
    const sy = ((y + 0.5) * h) / H - 0.5;
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (alpha[i]) out[i] = Math.round(alpha[i] * (1 - sample(gone, ((x + 0.5) * w) / W - 0.5, sy)));
    }
  }
  return out;
}

/**
 * Dọn vật nền còn dính ở viền, nhất là đồ tối sau đầu:
 *  1. cả ảnh: bỏ vệt mờ ở nơi mô hình gần như chắc là nền (ngưỡng thấp để giữ tóc con);
 *  2. viền da xa tóc giáp nền, từ trên xuống quá cằm một đoạn (tai, hàm, cổ): đòi mô hình tin hơn;
 *  3. bỏ phần chỉ dính người chính qua vệt mờ (người đứng sau, đồ vật).
 */
export function cleanEdges(alpha: Uint8ClampedArray, W: number, H: number, mask: Plane, hair: Plane, face: Box): Uint8ClampedArray {
  const soft = capByModel(alpha, mask, W, H, 0.08, 0.35);
  const nearHair = resizePlane(hairZone(hair, mask.w, mask.h, face.w * (mask.w / W)), W, H).data;
  const end = Math.ceil(face.y + 1.2 * face.h);
  // chỉ ở sát nền: giữa mặt dù mô hình phân vân cũng không được hạ
  const outside = widen({ data: mask.data.map((v) => (v < 0.2 ? 1 : 0)), w: mask.w, h: mask.h }, Math.max(1, Math.round((face.w * 0.12 * mask.w) / W)));
  const nearOutside = resizePlane(outside, W, H).data;
  const bare = new Float32Array(W * H);
  for (let i = 0; i < W * Math.min(H, end); i++) bare[i] = (1 - nearHair[i]) * nearOutside[i];
  const skin = capByModel(soft, mask, W, H, 0.3, 0.65, bare);
  return keepMainBody(skin, mask, face, W, H, 0.7, Math.max(1, Math.round((face.w * 0.06 * mask.w) / W)));
}

/** Trung bình trong cửa sổ vuông bán kính r (cửa sổ tự thu lại ở mép). */
function boxMean(p: Plane, r: number): Plane {
  const { w, h } = p;
  const tmp = new Float32Array(w * h);
  const out = newPlane(w, h);
  const pass = (src: Float32Array, dst: Float32Array, lines: number, length: number, stepLine: number, step: number) => {
    for (let l = 0; l < lines; l++) {
      const start = l * stepLine;
      let sum = 0;
      for (let k = 0; k <= Math.min(r, length - 1); k++) sum += src[start + k * step];
      for (let k = 0; k < length; k++) {
        const lo = Math.max(0, k - r);
        const hi = Math.min(length - 1, k + r);
        dst[start + k * step] = sum / (hi - lo + 1);
        if (k + r + 1 < length) sum += src[start + (k + r + 1) * step];
        if (k - r >= 0) sum -= src[start + (k - r) * step];
      }
    }
  };
  pass(p.data, tmp, h, w, w, 1);
  pass(tmp, out.data, w, h, 1, w);
  return out;
}

const autoSub = (W: number, H: number) => Math.max(1, Math.round(Math.max(W, H) / 640));

export interface GuidedOptions {
  /** bán kính cửa sổ tính theo điểm ảnh của ảnh gốc */
  radius: number;
  eps: number;
  /** khoảng siết độ mờ của viền */
  tighten?: [number, number];
}

/**
 * Lọc dẫn hướng màu (fast guided filter): dùng chính ảnh gốc để đưa viền mặt nạ thô về đúng mép tóc, vai.
 * Hệ số tính ở ảnh thu nhỏ, alpha tính cho từng điểm ảnh gốc nên không giảm độ phân giải.
 */
export function guidedAlpha(rgba: Uint8ClampedArray, W: number, H: number, coarse: Plane, { radius, eps, tighten = [0.15, 0.85] }: GuidedOptions): Uint8ClampedArray {
  const sub = autoSub(W, H);
  const w = Math.ceil(W / sub);
  const h = Math.ceil(H / sub);
  const r = Math.max(1, Math.round(radius / sub));
  const I = [newPlane(w, h), newPlane(w, h), newPlane(w, h)];
  const count = new Float32Array(w * h);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const j = ((y / sub) | 0) * w + ((x / sub) | 0);
      const i = (y * W + x) * 4;
      for (let c = 0; c < 3; c++) I[c].data[j] += rgba[i + c] / 255;
      count[j]++;
    }
  }
  for (let j = 0; j < w * h; j++) for (let c = 0; c < 3; c++) I[c].data[j] /= count[j];
  const p = resizePlane(coarse, w, h);

  const product = (a: Plane, b: Plane) => {
    const out = newPlane(w, h);
    for (let j = 0; j < w * h; j++) out.data[j] = a.data[j] * b.data[j];
    return boxMean(out, r);
  };
  const mI = I.map((c) => boxMean(c, r));
  const mp = boxMean(p, r);
  const mIp = I.map((c) => product(c, p));
  const pairs = [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2], [2, 2]] as const;
  const mII = pairs.map(([a, b]) => product(I[a], I[b]));

  const A = [newPlane(w, h), newPlane(w, h), newPlane(w, h)];
  const B = newPlane(w, h);
  for (let j = 0; j < w * h; j++) {
    const m = [mI[0].data[j], mI[1].data[j], mI[2].data[j]];
    const [rr, rg, rb, gg, gb, bb] = pairs.map(([a, b], k) => mII[k].data[j] - m[a] * m[b] + (a === b ? eps : 0));
    const cov = [0, 1, 2].map((c) => mIp[c].data[j] - m[c] * mp.data[j]);
    // nghịch đảo ma trận hiệp phương sai 3×3 đối xứng
    const i00 = gg * bb - gb * gb;
    const i01 = rb * gb - rg * bb;
    const i02 = rg * gb - rb * gg;
    const i11 = rr * bb - rb * rb;
    const i12 = rb * rg - rr * gb;
    const i22 = rr * gg - rg * rg;
    const det = rr * i00 + rg * i01 + rb * i02 || 1e-12;
    const a0 = (i00 * cov[0] + i01 * cov[1] + i02 * cov[2]) / det;
    const a1 = (i01 * cov[0] + i11 * cov[1] + i12 * cov[2]) / det;
    const a2 = (i02 * cov[0] + i12 * cov[1] + i22 * cov[2]) / det;
    A[0].data[j] = a0;
    A[1].data[j] = a1;
    A[2].data[j] = a2;
    B.data[j] = mp.data[j] - a0 * m[0] - a1 * m[1] - a2 * m[2];
  }
  const meanA = A.map((c) => boxMean(c, r));
  const meanB = boxMean(B, r);

  const [lo, hi] = tighten;
  const out = new Uint8ClampedArray(W * H);
  for (let y = 0; y < H; y++) {
    const sy = (y + 0.5) / sub - 0.5;
    for (let x = 0; x < W; x++) {
      const sx = (x + 0.5) / sub - 0.5;
      const local = sample(mp, sx, sy);
      // xa viền (cả vùng đều là nền hoặc đều là người) thì giữ nguyên quyết định của mô hình
      let q = local < 0.005 ? 0 : local > 0.995 ? 1 : -1;
      if (q < 0) {
        const i = (y * W + x) * 4;
        q = sample(meanB, sx, sy);
        for (let c = 0; c < 3; c++) q += (sample(meanA[c], sx, sy) * rgba[i + c]) / 255;
        const t = clamp01((q - lo) / (hi - lo));
        q = t * t * (3 - 2 * t);
      }
      out[y * W + x] = Math.round(q * 255);
    }
  }
  return out;
}

/**
 * Viền bán trong suốt còn mang màu nền cũ. Ước lượng màu nền và màu người quanh đó rồi gỡ phần nền ra.
 * Chỉ đổi màu ở điểm bán trong suốt; điểm đặc (mặt, áo) giữ nguyên từng byte.
 */
export function decontaminate(rgba: Uint8ClampedArray, alpha: Uint8ClampedArray, W: number, H: number, radius: number): Uint8ClampedArray {
  const sub = autoSub(W, H);
  const w = Math.ceil(W / sub);
  const h = Math.ceil(H / sub);
  const r = Math.max(1, Math.round(radius / sub));
  const sums = () => [newPlane(w, h), newPlane(w, h), newPlane(w, h), newPlane(w, h)];
  const back = sums();
  const front = sums();
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const a = alpha[y * W + x];
      const target = a <= 5 ? back : a >= 250 ? front : null;
      if (!target) continue;
      const j = ((y / sub) | 0) * w + ((x / sub) | 0);
      const i = (y * W + x) * 4;
      for (let c = 0; c < 3; c++) target[c].data[j] += rgba[i + c];
      target[3].data[j]++;
    }
  }
  const mb = back.map((p) => boxMean(p, r));
  const mf = front.map((p) => boxMean(p, r));

  const out = rgba.slice();
  for (let y = 0; y < H; y++) {
    const sy = (y + 0.5) / sub - 0.5;
    for (let x = 0; x < W; x++) {
      const a = alpha[y * W + x] / 255;
      if (a <= 5 / 255 || a >= 250 / 255) continue;
      const sx = (x + 0.5) / sub - 0.5;
      const bw = sample(mb[3], sx, sy);
      if (bw <= 1e-6) continue;
      const fw = sample(mf[3], sx, sy);
      const i = (y * W + x) * 4;
      for (let c = 0; c < 3; c++) {
        const unmixed = Math.min(255, Math.max(0, (rgba[i + c] - (1 - a) * (sample(mb[c], sx, sy) / bw)) / a));
        // điểm càng trong thì phép gỡ càng nhiễu, nên nghiêng về màu người ở gần đó
        out[i + c] = fw > 1e-6 ? unmixed * a + (sample(mf[c], sx, sy) / fw) * (1 - a) : unmixed;
      }
    }
  }
  return out;
}

/** Đặt người lên nền một màu, giữ nguyên kích thước ảnh. */
export function composite(rgba: Uint8ClampedArray, alpha: Uint8ClampedArray, bg: [number, number, number]): Uint8ClampedArray {
  const out = new Uint8ClampedArray(rgba.length);
  for (let i = 0; i < alpha.length; i++) {
    const a = alpha[i] / 255;
    for (let c = 0; c < 3; c++) out[i * 4 + c] = a === 1 ? rgba[i * 4 + c] : rgba[i * 4 + c] * a + bg[c] * (1 - a);
    out[i * 4 + 3] = 255;
  }
  return out;
}
