import { loadFaceModels } from './faceQuality';
import { fitNeck, type NeckLandmarks, type NeckModel } from './neckFit';
import type { Box } from './imageTools';

const canvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
};

/** Phân vùng một ô vuông quanh đầu và vai một lần, rồi lấy mặt nạ (cỡ nhỏ) cho bất kỳ nhóm nhãn nào. */
export async function segment(original: HTMLCanvasElement, face: Box, area: { scale: number; cy: number } = { scale: 4.4, cy: 0.9 }) {
  const { segmenter } = await loadFaceModels();
  const side = face.w * area.scale;
  const left = face.x + face.w / 2 - side / 2;
  const top = face.y + face.h * area.cy - side / 2;
  const size = 512;
  const crop = canvas(size, size);
  crop.getContext('2d')?.drawImage(original, left, top, side, side, 0, 0, size, size);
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
  const draw = (target: CanvasRenderingContext2D, keep: (label: number, index: number) => boolean) => {
    const m = canvas(mw, mh);
    const mctx = m.getContext('2d');
    if (!mctx) return;
    const id = mctx.createImageData(mw, mh);
    for (let i = 0; i < data.length; i++) id.data[i * 4 + 3] = keep(data[i], i) ? 255 : 0;
    mctx.putImageData(id, 0, 0);
    target.drawImage(m, left, top, side, side);
  };
  return { draw, left, top, side, data, mw, mh };
}

/**
 * Đường bao thân người dựng từ khuôn mặt: quanh đầu và cổ chỉ rộng hơn cổ một chút,
 * từ dưới cằm xòe dần ra thành vai. Quần áo chỉ được giữ bên trong đường này,
 * nên đồ vật dính cạnh cổ, trên vai (gối, ghế, kệ tủ) bị cắt bỏ.
 */
function bodyOutline(ctx: CanvasRenderingContext2D, face: Box, w: number, h: number) {
  const cx = face.x + face.w / 2;
  const chin = face.y + face.h;
  const neck = 0.68 * face.w;
  const shoulder = 2.3 * face.w;
  ctx.beginPath();
  ctx.moveTo(cx - neck, 0);
  ctx.lineTo(cx + neck, 0);
  ctx.lineTo(cx + neck, chin - 0.04 * face.h);
  // bờ vai cong thoai thoải từ cổ ra cánh tay
  ctx.quadraticCurveTo(cx + neck * 1.25, chin + 0.22 * face.h, cx + 1.35 * face.w, chin + 0.32 * face.h);
  ctx.quadraticCurveTo(cx + 2 * face.w, chin + 0.44 * face.h, cx + shoulder, chin + 0.7 * face.h);
  ctx.lineTo(Math.max(w, cx + shoulder), h);
  ctx.lineTo(Math.min(0, cx - shoulder), h);
  ctx.lineTo(cx - shoulder, chin + 0.7 * face.h);
  ctx.quadraticCurveTo(cx - 2 * face.w, chin + 0.44 * face.h, cx - 1.35 * face.w, chin + 0.32 * face.h);
  ctx.quadraticCurveTo(cx - neck * 1.25, chin + 0.22 * face.h, cx - neck, chin - 0.04 * face.h);
  ctx.closePath();
}

/**
 * "Tô" đầy đủ phần người rồi cắt theo đó: da mặt, da cổ, tóc quanh đầu và quần áo nằm trong đường bao vai.
 * Nền và đồ vật khác bị xóa, kể cả khi mô hình tách nền giữ lại.
 */
async function dropBackground(out: HTMLCanvasElement, original: HTMLCanvasElement, face: Box) {
  const { draw, left, top, side } = await segment(original, face);
  const m = canvas(original.width, original.height);
  const mc = m.getContext('2d');
  if (!mc) return;
  const clipped = (path: () => void, keep: (label: number) => boolean) => {
    mc.save();
    path();
    mc.clip();
    draw(mc, keep);
    mc.restore();
  };
  // nhãn: 1 tóc, 2 da thân, 3 da mặt, 4 quần áo, 5 vật khác (không giữ)
  draw(mc, (l) => l === 3);
  clipped(() => bodyOutline(mc, face, out.width, out.height), (l) => l === 2 || l === 4);
  // tóc chỉ giữ quanh đầu: mảng tối ở xa (ghế, tủ, góc tường) hay bị nhận nhầm là tóc
  clipped(
    () => {
      mc.beginPath();
      mc.rect(face.x + face.w / 2 - 1.5 * face.w, 0, 3 * face.w, out.height);
    },
    (l) => l === 1,
  );
  // nới mặt nạ ra một chút và làm mềm, để không gặm vào viền tóc và vai
  const soft = canvas(out.width, out.height);
  const sctx = soft.getContext('2d');
  if (!sctx) return;
  sctx.fillStyle = '#000';
  // ngoài vùng phân vùng chỉ giữ phần thân phía dưới, nằm trong đường bao vai
  sctx.save();
  bodyOutline(sctx, face, out.width, out.height);
  sctx.clip();
  sctx.fillRect(0, face.y + face.h * 1.7, soft.width, soft.height);
  sctx.restore();
  sctx.clearRect(left, top, side, side);
  sctx.filter = `blur(${Math.max(1.5, side * 0.006)}px)`;
  const grow = side * 0.006;
  for (const [dx, dy] of [[0, 0], [grow, 0], [-grow, 0], [0, grow], [0, -grow]]) sctx.drawImage(m, dx, dy);
  sctx.filter = 'none';

  const o = out.getContext('2d');
  if (!o) return;
  o.globalCompositeOperation = 'destination-in';
  o.drawImage(soft, 0, 0);
  o.globalCompositeOperation = 'source-over';
}

export interface ShirtMasks {
  /** phần đầu thật được giữ lại (mặt, tai, tóc), không lẫn quần áo hay đồ vật phía sau */
  head: HTMLCanvasElement;
  /** phải nằm đè lên áo mẫu: tóc và mặt từ cằm trở lên */
  front: HTMLCanvasElement;
  /** da thật (mặt, cổ, ngực), dùng cho phần cổ lộ trong cổ áo */
  skin: HTMLCanvasElement;
  /** cổ dựng từ điểm mốc hàm, vai và phân vùng da độ phân giải cao quanh cổ; null nếu không dựng được */
  neck?: { model: NeckModel; lm: NeckLandmarks } | null;
}
export interface PersonMasks {
  /** giữ cả tóc dài buông qua vai */
  female: ShirtMasks;
  /** tóc ngắn: dưới cằm không giữ tóc, tránh dính ghế, tường tối bị nhận nhầm là tóc */
  male: ShirtMasks;
}

const JAW = [234, 93, 132, 58, 172, 136, 150, 149, 176, 148, 152, 377, 400, 378, 379, 365, 397, 288, 361, 323, 454];

/**
 * Dựng vùng cổ: điểm mốc khuôn mặt (hàm, cằm, góc hàm, trán), tư thế (tai, vai) và phân vùng da riêng ở độ phân giải cao
 * (ô cắt hẹp quanh hàm, cổ, ngực thay vì ô rộng quanh cả người). Không dựng được thì trả null.
 */
export async function neckModelOf(original: HTMLCanvasElement, face: Box): Promise<{ model: NeckModel; lm: NeckLandmarks } | null> {
  try {
    const { landmarker, pose } = await loadFaceModels();
    const { width: w, height: h } = original;
    const fl = landmarker.detect(original).faceLandmarks[0];
    if (!fl) return null;
    const px = (p: { x: number; y: number }) => ({ x: p.x * w, y: p.y * h });
    // chọn khuôn mặt gần khung mặt đã dùng nhất
    const lm: NeckLandmarks = {
      jaw: JAW.map((i) => px(fl[i])),
      chin: px(fl[152]),
      gonionL: px(fl[58]),
      gonionR: px(fl[288]),
      forehead: px(fl[10]),
    };
    if (lm.gonionL.x > lm.gonionR.x) [lm.gonionL, lm.gonionR] = [lm.gonionR, lm.gonionL];
    const pl = pose?.detect(original).landmarks[0];
    if (pl) {
      const ok = (i: number) => (pl[i].visibility ?? 1) > 0.5;
      const pts = [7, 8, 11, 12].map((i) => (ok(i) ? px(pl[i]) : undefined));
      const [e1, e2, s1, s2] = pts;
      if (e1 && e2) [lm.earL, lm.earR] = e1.x < e2.x ? [e1, e2] : [e2, e1];
      if (s1 && s2) [lm.shoulderL, lm.shoulderR] = s1.x < s2.x ? [s1, s2] : [s2, s1];
    }
    // phân vùng da ở độ phân giải cao quanh cổ
    const seg = await segment(original, face, { scale: 2.6, cy: 1.15 });
    const label = (x: number, y: number) => {
      const gx = Math.floor(((x - seg.left) / seg.side) * seg.mw);
      const gy = Math.floor(((y - seg.top) / seg.side) * seg.mh);
      if (gx < 0 || gy < 0 || gx >= seg.mw || gy >= seg.mh) return 0;
      return seg.data[gy * seg.mw + gx];
    };
    // phân vùng thô hay gán nhầm tai nghe, dây đeo, vải tối là da: đối chiếu màu từng điểm với màu da mặt của chính người này
    const rx0 = Math.max(0, Math.floor(face.x - face.w));
    const ry0 = Math.max(0, Math.floor(face.y));
    const rx1 = Math.min(w, Math.ceil(face.x + 2 * face.w));
    const ry1 = Math.min(h, Math.ceil(face.y + face.h + 0.9 * face.h));
    const pix = original.getContext('2d', { willReadFrequently: true })?.getImageData(rx0, ry0, Math.max(1, rx1 - rx0), Math.max(1, ry1 - ry0));
    const chroma = (x: number, y: number): [number, number, number] | null => {
      if (!pix || x < rx0 || y < ry0 || x >= rx1 || y >= ry1) return null;
      const i = ((y - ry0) * pix.width + (x - rx0)) * 4;
      const r = pix.data[i];
      const g = pix.data[i + 1];
      const b = pix.data[i + 2];
      return [0.299 * r + 0.587 * g + 0.114 * b, -0.169 * r - 0.331 * g + 0.5 * b, 0.5 * r - 0.419 * g - 0.081 * b];
    };
    const ref: number[][] = [[], [], []];
    for (let fy = face.y + 0.5 * face.h; fy < face.y + 0.9 * face.h; fy += Math.max(2, face.h / 60)) {
      for (let fx = face.x + 0.25 * face.w; fx < face.x + 0.75 * face.w; fx += Math.max(2, face.w / 60)) {
        const xx = Math.round(fx);
        const yy = Math.round(fy);
        if (label(xx, yy) !== 3) continue;
        const c = chroma(xx, yy);
        if (c) for (let i = 0; i < 3; i++) ref[i].push(c[i]);
      }
    }
    const med = (a: number[]) => (a.length ? [...a].sort((m, n) => m - n)[Math.floor(a.length / 2)] : null);
    const y0 = med(ref[0]);
    const cb0 = med(ref[1]);
    const cr0 = med(ref[2]);
    const skin = (x: number, y: number) => {
      const l = label(x, y);
      if (l !== 2 && l !== 3) return false;
      if (y0 === null || cb0 === null || cr0 === null) return true;
      const c = chroma(x, y);
      if (!c) return true;
      return c[0] > 0.3 * y0 && Math.hypot(c[1] - cb0, c[2] - cr0) < 26;
    };
    return { model: fitNeck(skin, lm, face.w, face.h, (x, y) => label(x, y) === 1), lm };
  } catch {
    return null;
  }
}

/** Lỗi thì trả về null, áo được ghép kiểu đơn giản. */
export async function personMasks(original: HTMLCanvasElement, face: Box): Promise<PersonMasks | null> {
  try {
    const seg = await segment(original, face);
    const { width: w, height: h } = original;
    const cx = face.x + face.w / 2;
    const chin = face.y + face.h;
    const soft = `blur(${Math.max(1, seg.side * 0.004)}pix)`;
    const layer = () => {
      const c = canvas(w, h);
      const ctx = c.getContext('2d');
      if (!ctx) throw new Error('canvas');
      return [c, ctx] as const;
    };
    /** chỉ lấy nhãn trong một vùng quanh đầu: đồ vật ở xa đầu không bao giờ lọt vào */
    const within = (ctx: CanvasRenderingContext2D, keep: (l: number, i: number) => boolean, halfWidth: number, bottom: number, feather = 0) => {
      if (feather > 0) {
        // mép ngang mềm dần thay vì cắt thẳng: vùng da bị gán nhầm ở xa không để lại cạnh dọc
        const [tmp, tc] = layer();
        within(tc, keep, halfWidth, bottom);
        tc.globalCompositeOperation = 'destination-in';
        const x0 = cx - halfWidth * face.w;
        const x1 = cx + halfWidth * face.w;
        const f = feather * face.w;
        const g = tc.createLinearGradient(x0, 0, x1, 0);
        const r = f / (x1 - x0);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(r, '#000');
        g.addColorStop(1 - r, '#000');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        tc.fillStyle = g;
        tc.fillRect(0, 0, w, h);
        ctx.drawImage(tmp, 0, 0);
        return;
      }
      ctx.save();
      ctx.beginPath();
      ctx.rect(cx - halfWidth * face.w, 0, 2 * halfWidth * face.w, bottom);
      ctx.clip();
      ctx.filter = soft;
      seg.draw(ctx, keep);
      ctx.restore();
    };

    const [skin, s] = layer();
    s.filter = soft;
    seg.draw(s, (l) => l === 2 || l === 3);

    // tóc: chỉ giữ mảng tóc liền một khối với tóc trên đầu. Tóc buông xuống vai (dài, bob, xoăn) được giữ trọn
    // thay vì bị cắt ngang một đường; mảng tối rời xa đầu (ghế, tường) không liền với tóc nên vẫn bị loại.
    const { data, mw, mh } = seg;
    const cellX = (i: number) => seg.left + (((i % mw) + 0.5) / mw) * seg.side;
    const cellY = (i: number) => seg.top + ((Math.floor(i / mw) + 0.5) / mh) * seg.side;
    const hairOf = (halfWidth: number) => {
      const conn = new Uint8Array(data.length);
      const stack: number[] = [];
      for (let i = 0; i < data.length; i++)
        if (data[i] === 1 && cellY(i) < chin - face.h * 0.12 && Math.abs(cellX(i) - cx) < halfWidth * face.w) {
          conn[i] = 1;
          stack.push(i);
        }
      while (stack.length) {
        const i = stack.pop()!;
        const x = i % mw;
        for (const n of [x > 0 ? i - 1 : -1, x < mw - 1 ? i + 1 : -1, i - mw, i + mw])
          if (n >= 0 && n < data.length && !conn[n] && data[n] === 1 && Math.abs(cellX(n) - cx) < halfWidth * face.w) {
            conn[n] = 1;
            stack.push(n);
          }
      }
      return conn;
    };

    const build = (long: boolean): ShirtMasks => {
      const hairWidth = long ? 1.4 : 1.1;
      const hairBottom = h;
      const conn = hairOf(hairWidth);

      const [head, hd] = layer();
      // da mặt (kể cả tai) giữ rộng; da thân chỉ giữ trong bề ngang cổ, để tay, vai không thành mảng vuông cạnh hàm
      within(hd, (l) => l === 3, 0.78, chin + face.h * 0.02, 0.2);
      within(hd, (l) => l === 2, 0.5, chin + face.h * 0.02, 0.15);
      within(hd, (l, i) => l === 1 && conn[i] === 1, hairWidth, chin + face.h * 0.02);

      // mặt chỉ đè áo đến cằm, rồi mờ dần để không lộ đường cắt ngang cổ
      const [front, f] = layer();
      within(f, (l) => l === 3, 0.7, h);
      f.globalCompositeOperation = 'destination-in';
      const fade = f.createLinearGradient(0, chin - face.h * 0.02, 0, chin + face.h * 0.08);
      fade.addColorStop(0, '#000');
      fade.addColorStop(1, 'rgba(0,0,0,0)');
      f.fillStyle = fade;
      f.fillRect(0, 0, w, h);
      f.globalCompositeOperation = 'source-over';
      within(f, (l, i) => l === 1 && conn[i] === 1, hairWidth, hairBottom);

      return { head, front, skin };
    };

    const neck = await neckModelOf(original, face);
    const female = build(true);
    const male = build(false);
    female.neck = neck;
    male.neck = neck;
    return { female, male };
  } catch {
    return null;
  }
}

/** Làm gọn viền (bỏ quầng mờ) và bỏ các mảng rời không dính vào người. */
function tidyAlpha(out: HTMLCanvasElement) {
  const ctx = out.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;
  const { width: w, height: h } = out;
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 3; i < d.length; i += 4) {
    const t = Math.min(1, Math.max(0, (d[i] - 30) / 200));
    d[i] = Math.round(t * t * (3 - 2 * t) * 255);
  }

  // tìm mảng liền lớn nhất trên bản thu nhỏ
  const sw = Math.min(240, w);
  const sh = Math.max(1, Math.round((h * sw) / w));
  const solid = new Int32Array(sw * sh).fill(-1);
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const px = Math.min(w - 1, Math.floor(((x + 0.5) * w) / sw));
      const py = Math.min(h - 1, Math.floor(((y + 0.5) * h) / sh));
      if (d[(py * w + px) * 4 + 3] > 110) solid[y * sw + x] = 0;
    }
  }
  let label = 0;
  let best = 0;
  let bestSize = 0;
  for (let start = 0; start < solid.length; start++) {
    if (solid[start] !== 0) continue;
    label++;
    let size = 0;
    const stack = [start];
    solid[start] = label;
    while (stack.length) {
      const i = stack.pop()!;
      size++;
      const x = i % sw;
      for (const n of [x > 0 ? i - 1 : -1, x < sw - 1 ? i + 1 : -1, i - sw, i + sw]) {
        if (n >= 0 && n < solid.length && solid[n] === 0) {
          solid[n] = label;
          stack.push(n);
        }
      }
    }
    if (size > bestSize) {
      bestSize = size;
      best = label;
    }
  }
  if (best) {
    for (let y = 0; y < h; y++) {
      const sy = Math.min(sh - 1, Math.floor((y * sh) / h));
      for (let x = 0; x < w; x++) {
        const sx = Math.min(sw - 1, Math.floor((x * sw) / w));
        const l = solid[sy * sw + sx];
        if (l > 0 && l !== best) d[(y * w + x) * 4 + 3] = 0;
      }
    }
  }
  // viền bán trong suốt còn mang màu nền cũ (quầng xám, ám màu): lấy màu của phần người ngay bên trong
  const reach = Math.max(2, Math.round(w / 400));
  const around = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]];
  const source = Uint8ClampedArray.from(d);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const a = source[i + 3];
      if (a === 0 || a > 245) continue;
      search: for (let step = 1; step <= 3; step++) {
        for (const [dx, dy] of around) {
          const nx = x + dx * step * reach;
          const ny = y + dy * step * reach;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const j = (ny * w + nx) * 4;
          if (source[j + 3] <= 250) continue;
          const mix = 1 - a / 255;
          for (let c = 0; c < 3; c++) d[i + c] = source[i + c] + (source[j + c] - source[i + c]) * mix;
          break search;
        }
      }
    }
  }
  ctx.putImageData(img, 0, 0);
}

/** Bản tách người đã được dọn: bỏ vật nền còn sót, làm gọn viền. Lỗi thì trả lại bản gốc. */
export async function refineCutout(cut: HTMLCanvasElement, original: HTMLCanvasElement, face: Box | null): Promise<HTMLCanvasElement> {
  const out = canvas(cut.width, cut.height);
  const ctx = out.getContext('2d');
  if (!ctx) return cut;
  ctx.drawImage(cut, 0, 0);
  try {
    if (face) await dropBackground(out, original, face);
    tidyAlpha(out);
    return out;
  } catch {
    return cut;
  }
}
