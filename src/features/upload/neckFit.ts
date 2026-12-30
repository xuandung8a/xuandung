/**
 * Đo cổ thật của từng người từ mặt nạ da, để cổ áo được dựng theo đúng người đó: không dùng bề rộng hay chiều cao cổ cố định.
 * Hàm thuần (chỉ đọc mảng điểm ảnh) nên kiểm thử được ngoài trình duyệt.
 */

export interface NeckInput {
  /** kênh alpha RGBA của mặt nạ da quanh cổ (điểm da đặc, ngoài vùng cổ trong suốt) */
  data: Uint8ClampedArray;
  w: number;
  h: number;
  /** trục giữa mặt, điểm cằm, bề rộng và chiều cao khuôn mặt (điểm ảnh) */
  cx: number;
  chin: number;
  faceW: number;
  faceH: number;
}

export interface NeckGeometry {
  /** bề rộng cổ (điểm ảnh), trung vị ở đoạn ngay dưới cằm */
  width: number;
  /** chiều cao cổ lộ ra, từ cằm xuống chỗ cổ loe ra vai hoặc mặt nạ hết */
  height: number;
  /** tâm cổ ở khoảng 0.1 chiều cao mặt dưới cằm */
  cx: number;
  /** độ nghiêng của trục cổ so với phương thẳng đứng (radian, dương = đáy cổ lệch sang phải ảnh) */
  tilt: number;
  /** các hàng đã đo */
  rows: { y: number; l: number; r: number }[];
  /** 0..1: tỉ lệ hàng đo được và độ ổn định của bề rộng */
  quality: number;
}

const MAX_TILT = 0.14; // khoảng 8 độ

export function measureNeck(i: NeckInput): NeckGeometry | null {
  const { data, w, h, cx, chin, faceW, faceH } = i;
  const solid = (x: number, y: number) => x >= 0 && x < w && y >= 0 && y < h && data[(y * w + x) * 4 + 3] > 128;
  const step = Math.max(2, Math.round(faceH / 100));
  const y0 = Math.round(chin + 0.04 * faceH);
  const y1 = Math.min(h - 1, Math.round(chin + 0.55 * faceH));
  const rows: { y: number; l: number; r: number }[] = [];
  let center = cx;
  let total = 0;
  for (let y = y0; y <= y1; y += step) {
    total++;
    // tìm điểm da gần tâm hàng trước nhất, rồi mở rộng ra hai bên
    let x = Math.round(center);
    if (!solid(x, y)) {
      let found = -1;
      for (let d = 1; d <= 0.15 * faceW && found < 0; d++) {
        if (solid(x - d, y)) found = x - d;
        else if (solid(x + d, y)) found = x + d;
      }
      if (found < 0) continue;
      x = found;
    }
    let l = x;
    let r = x;
    while (solid(l - 1, y)) l--;
    while (solid(r + 1, y)) r++;
    const width = r - l + 1;
    if (width < 0.25 * faceW || width > 1.2 * faceW) continue;
    rows.push({ y, l, r });
    center = (l + r) / 2;
  }
  if (rows.length < 6) return null;

  const near = rows.filter((p) => p.y <= chin + 0.3 * faceH);
  const use = near.length >= 4 ? near : rows;
  const widths = use.map((p) => p.r - p.l + 1).sort((a, b) => a - b);
  const width = widths[Math.floor(widths.length / 2)];

  // trục cổ: hồi quy tuyến tính tâm hàng theo y trên đoạn gần cằm
  const fit = rows.filter((p) => p.y <= chin + 0.35 * faceH);
  const pts = fit.length >= 4 ? fit : rows;
  const my = pts.reduce((a, p) => a + p.y, 0) / pts.length;
  const mc = pts.reduce((a, p) => a + (p.l + p.r) / 2, 0) / pts.length;
  let sxy = 0;
  let syy = 0;
  for (const p of pts) {
    sxy += (p.y - my) * ((p.l + p.r) / 2 - mc);
    syy += (p.y - my) ** 2;
  }
  const slope = syy > 0 ? sxy / syy : 0;
  const tilt = Math.max(-MAX_TILT, Math.min(MAX_TILT, Math.atan(slope)));
  const cxAt = mc + slope * (chin + 0.1 * faceH - my);

  // chiều cao cổ: đến hàng đầu tiên cổ loe ra (vai, ngực) hoặc mặt nạ đứt
  let bottom = rows[rows.length - 1].y;
  for (const p of rows) {
    if (p.y > chin + 0.1 * faceH && p.r - p.l + 1 > 1.35 * width) {
      bottom = p.y;
      break;
    }
  }
  const height = Math.max(0.1 * faceH, Math.min(0.55 * faceH, bottom - chin));

  // độ tin cậy: nhiều hàng đo được, bề rộng ổn định (không phải mảng da lẫn tay, tóc)
  const spread = (widths[widths.length - 1] - widths[0]) / Math.max(1, width);
  const quality = Math.max(0, Math.min(1, (rows.length / total) * (1 - Math.min(0.6, spread))));
  return { width, height, cx: cxAt, tilt, rows, quality };
}

// ───────────────────────── Cổ dựng từ điểm mốc khuôn mặt, vai và mặt nạ da ─────────────────────────

export interface Pt {
  x: number;
  y: number;
}

/** Điểm mốc (điểm ảnh) lấy từ mô hình khuôn mặt (hàm, cằm) và tư thế (tai, vai, nếu có). */
export interface NeckLandmarks {
  /** đường hàm từ tai trái ảnh qua cằm sang tai phải ảnh */
  jaw: Pt[];
  chin: Pt;
  /** góc hàm hai bên (trái, phải ảnh): cổ luôn hẹp hơn khoảng giữa hai điểm này */
  gonionL: Pt;
  gonionR: Pt;
  /** đỉnh trán, dùng đo độ nghiêng của đầu */
  forehead: Pt;
  earL?: Pt;
  earR?: Pt;
  shoulderL?: Pt;
  shoulderR?: Pt;
}

export interface Line {
  /** x = a + b * y */
  a: number;
  b: number;
}

export interface NeckModel {
  /** bề rộng cổ ngay dưới hàm (điểm ảnh) */
  width: number;
  /** chiều cao cổ lộ ra, từ cằm đến chân cổ */
  height: number;
  /** tâm cổ ở độ cao đo bề rộng */
  cx: number;
  /** độ nghiêng trục cổ (radian, dx/dy), đo thật, không bị ép về trần */
  tilt: number;
  /** độ nghiêng đầu theo trục trán–cằm, để đối chiếu */
  headRoll: number;
  left: Line;
  right: Line;
  /** vùng cổ: bốn góc (trái trên, phải trên, phải dưới, trái dưới) */
  quad: Pt[];
  yRef: number;
  yBase: number;
  /** vì sao dừng ở chân cổ */
  baseReason: 'flare' | 'shoulder' | 'mask-end' | 'clipped';
  jawWidth: number;
  rowsUsed: number;
  rowsTotal: number;
  /** mép cổ bên trái, phải (ảnh) bị tóc che: bề rộng đo được chỉ là cận dưới */
  occludedL: boolean;
  occludedR: boolean;
  /** 0..1: mặt nạ da quanh cổ có sạch không (hàng hợp lệ, đường biên thẳng) */
  segConfidence: number;
  /** 0..1: số đo có đáng tin để dựng cổ áo không */
  confidence: number;
  /** lý do giảm độ tin cậy hoặc phải dùng phương án dự phòng */
  reasons: string[];
  fallback: boolean;
}

function fitLine(pts: { y: number; x: number }[]): { line: Line; rmse: number } | null {
  let use = pts;
  for (let pass = 0; pass < 2; pass++) {
    if (use.length < 4) return null;
    const my = use.reduce((s, p) => s + p.y, 0) / use.length;
    const mx = use.reduce((s, p) => s + p.x, 0) / use.length;
    let sxy = 0;
    let syy = 0;
    for (const p of use) {
      sxy += (p.y - my) * (p.x - mx);
      syy += (p.y - my) ** 2;
    }
    const b = syy > 0 ? sxy / syy : 0;
    const a = mx - b * my;
    const res = use.map((p) => Math.abs(p.x - (a + b * p.y)));
    const sorted = [...res].sort((p, q) => p - q);
    const mad = sorted[Math.floor(sorted.length / 2)];
    const limit = Math.max(3, 3 * mad);
    if (pass === 0) {
      const kept = use.filter((_, i) => res[i] <= limit);
      if (kept.length >= 4 && kept.length < use.length) {
        use = kept;
        continue;
      }
    }
    const rmse = Math.sqrt(res.reduce((s, r) => s + r * r, 0) / res.length);
    return { line: { a, b }, rmse };
  }
  return null;
}

/**
 * Dựng vùng cổ của một người: bề rộng, trục, độ nghiêng, hai bờ trái phải và chân cổ.
 * `skin(x, y)` cho biết điểm ảnh có phải da không (mặt nạ phân vùng da mặt và da thân). Hàng da bị khống chế bởi hai góc hàm
 * (đang tràn ra vai, ngực) bị loại; số đo không được ép về một giá trị trần nào, thiếu tin cậy thì báo lý do và dùng phương án dự phòng.
 */
export function fitNeck(skin: (x: number, y: number) => boolean, lm: NeckLandmarks, faceW: number, faceH: number, hair: (x: number, y: number) => boolean = () => false): NeckModel {
  const reasons: string[] = [];
  const jawWidth = Math.abs(lm.gonionR.x - lm.gonionL.x);
  const xmin = Math.min(lm.gonionL.x, lm.gonionR.x) - 0.12 * faceW;
  const xmax = Math.max(lm.gonionL.x, lm.gonionR.x) + 0.12 * faceW;
  const chinY = lm.chin.y;
  const step = Math.max(2, Math.round(faceH / 110));
  const shoulderY = lm.shoulderL && lm.shoulderR ? (lm.shoulderL.y + lm.shoulderR.y) / 2 : null;
  const yEnd = chinY + 0.65 * faceH;

  const rows: { y: number; l: number; r: number; clipped: boolean }[] = [];
  let total = 0;
  let center = lm.chin.x;
  for (let y = Math.round(chinY + 0.05 * faceH); y <= yEnd; y += step) {
    total++;
    let x = Math.round(center);
    if (!skin(x, y)) {
      let found = Number.NaN;
      for (let d = 1; d <= 0.2 * faceW && Number.isNaN(found); d++) {
        if (skin(x - d, y)) found = x - d;
        else if (skin(x + d, y)) found = x + d;
      }
      if (Number.isNaN(found)) continue;
      x = found;
    }
    let l = x;
    let r = x;
    while (l - 1 >= xmin && skin(l - 1, y)) l--;
    while (r + 1 <= xmax && skin(r + 1, y)) r++;
    const clipped = l - 1 < xmin && skin(l - 1, y) ? true : r + 1 > xmax && skin(r + 1, y);
    rows.push({ y, l, r, clipped });
    if (!clipped) center = (l + r) / 2;
  }

  const roll = Math.atan2(lm.chin.x - lm.forehead.x, lm.chin.y - lm.forehead.y);
  const bad = (why: string): NeckModel => ({
    width: 0,
    height: 0,
    cx: lm.chin.x,
    tilt: 0,
    headRoll: roll,
    left: { a: lm.chin.x, b: 0 },
    right: { a: lm.chin.x, b: 0 },
    quad: [],
    yRef: chinY,
    yBase: chinY,
    baseReason: 'mask-end',
    jawWidth,
    rowsUsed: 0,
    rowsTotal: total,
    occludedL: false,
    occludedR: false,
    segConfidence: 0,
    confidence: 0,
    reasons: [why],
    fallback: true,
  });
  if (!rows.length) return bad('no-skin');

  // chân cổ: hàng đầu tiên mà da tràn ra khỏi hai góc hàm, hoặc cổ loe rộng hơn 1.25 lần bề rộng gần cằm
  const clean = rows.filter((p) => !p.clipped && p.r - p.l + 1 >= 0.15 * faceW);
  if (clean.length < 6) return bad(rows.some((p) => p.clipped) ? 'skin-mask-overflows-jaw' : 'few-valid-rows');
  const nearWidths = clean.filter((p) => p.y <= chinY + 0.25 * faceH).map((p) => p.r - p.l + 1).sort((p, q) => p - q);
  const w0 = nearWidths.length ? nearWidths[Math.floor(nearWidths.length / 2)] : clean[0].r - clean[0].l + 1;
  let yBase = clean[clean.length - 1].y;
  let baseReason: NeckModel['baseReason'] = 'mask-end';
  for (const p of rows) {
    if (p.y < chinY + 0.12 * faceH) continue;
    if (p.clipped) {
      yBase = p.y;
      baseReason = 'clipped';
      break;
    }
    if (p.r - p.l + 1 > 1.25 * w0) {
      yBase = p.y;
      baseReason = 'flare';
      break;
    }
  }
  if (shoulderY !== null && shoulderY - 0.1 * faceH < yBase && shoulderY > chinY) {
    yBase = Math.max(chinY + 0.1 * faceH, shoulderY - 0.1 * faceH);
    baseReason = 'shoulder';
  }
  const used = clean.filter((p) => p.y <= yBase);
  if (used.length < 6) return bad('neck-too-short-to-measure');

  const fl = fitLine(used.map((p) => ({ y: p.y, x: p.l })));
  const fr = fitLine(used.map((p) => ({ y: p.y, x: p.r })));
  if (!fl || !fr) return bad('line-fit-failed');
  const yRef = chinY + 0.12 * faceH;
  const xl = fl.line.a + fl.line.b * yRef;
  const xr = fr.line.a + fr.line.b * yRef;
  const width = xr - xl;
  const tilt = Math.atan((fl.line.b + fr.line.b) / 2);
  // mép cổ nằm sát tóc và cổ đo ra hẹp so với mặt thì mép thật nhiều khả năng bị tóc che: bề rộng chỉ là cận dưới
  const gap = Math.max(3, Math.round(0.012 * faceW));
  const hl = used.filter((p) => hair(p.l - gap, p.y) || hair(p.l - 2 * gap, p.y)).length / used.length;
  const hr = used.filter((p) => hair(p.r + gap, p.y) || hair(p.r + 2 * gap, p.y)).length / used.length;
  const narrow = width < 0.55 * faceW;
  const occludedL = narrow && hl > 0.4;
  const occludedR = narrow && hr > 0.4;
  if (occludedL) reasons.push('left-neck-edge-hidden-by-hair');
  if (occludedR) reasons.push('right-neck-edge-hidden-by-hair');

  const cx = (xl + xr) / 2;

  const rmse = (fl.rmse + fr.rmse) / 2;
  const validShare = used.length / Math.max(1, rows.filter((p) => p.y <= yBase).length);
  const segConfidence = Math.max(0, Math.min(1, validShare * Math.exp(-rmse / (0.04 * faceW))));

  let confidence = segConfidence;
  if (used.length < 8) {
    confidence *= 0.7;
    reasons.push('few-rows');
  }
  const ratio = jawWidth > 0 ? width / jawWidth : 0;
  if (ratio < 0.35 || ratio > 0.95) {
    confidence *= 0.4;
    reasons.push(`neck/jaw-width-ratio-${ratio.toFixed(2)}`);
  }
  if (Math.abs(tilt - roll) > 0.17) {
    confidence *= 0.5;
    reasons.push('neck-axis-disagrees-with-head-roll');
  }
  if (Math.abs(tilt) > 0.25) {
    confidence *= 0.4;
    reasons.push('extreme-tilt');
  }
  if (baseReason === 'clipped') {
    confidence *= 0.7;
    reasons.push('skin-overflows-at-base');
  }
  const height = Math.max(0, yBase - chinY);
  if (height < 0.12 * faceH) {
    confidence *= 0.6;
    reasons.push('very-short-visible-neck');
  }
  const yTop = chinY - 0.05 * faceH;
  const at = (ln: Line, y: number) => ln.a + ln.b * y;
  const quad: Pt[] = [
    { x: at(fl.line, yTop), y: yTop },
    { x: at(fr.line, yTop), y: yTop },
    { x: at(fr.line, yBase), y: yBase },
    { x: at(fl.line, yBase), y: yBase },
  ];
  const fallback = confidence < 0.5;
  if (fallback) reasons.push('low-confidence');
  return { width, height, cx, tilt, headRoll: roll, left: fl.line, right: fr.line, quad, yRef, yBase, baseReason, jawWidth, rowsUsed: used.length, rowsTotal: total, occludedL, occludedR, segConfidence, confidence, reasons, fallback };
}
