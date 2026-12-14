import { loadFaceModels } from './faceQuality';
import type { Box } from './imageTools';

const canvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
};

/** Phân vùng một ô vuông quanh đầu và vai một lần, rồi lấy mặt nạ (cỡ nhỏ) cho bất kỳ nhóm nhãn nào. */
export async function segment(original: HTMLCanvasElement, face: Box) {
  const { segmenter } = await loadFaceModels();
  const side = face.w * 4.4;
  const left = face.x + face.w / 2 - side / 2;
  const top = face.y + face.h * 0.9 - side / 2;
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
  const draw = (target: CanvasRenderingContext2D, keep: (label: number) => boolean) => {
    const m = canvas(mw, mh);
    const mctx = m.getContext('2d');
    if (!mctx) return;
    const id = mctx.createImageData(mw, mh);
    for (let i = 0; i < data.length; i++) id.data[i * 4 + 3] = keep(data[i]) ? 255 : 0;
    mctx.putImageData(id, 0, 0);
    target.drawImage(m, left, top, side, side);
  };
  return { draw, left, top, side };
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
}
export interface PersonMasks {
  /** giữ cả tóc dài buông qua vai */
  female: ShirtMasks;
  /** tóc ngắn: dưới cằm không giữ tóc, tránh dính ghế, tường tối bị nhận nhầm là tóc */
  male: ShirtMasks;
}

/** Lỗi thì trả về null, áo được ghép kiểu đơn giản. */
export async function personMasks(original: HTMLCanvasElement, face: Box): Promise<PersonMasks | null> {
  try {
    const seg = await segment(original, face);
    const { width: w, height: h } = original;
    const cx = face.x + face.w / 2;
    const chin = face.y + face.h;
    const soft = `blur(${Math.max(1, seg.side * 0.004)}px)`;
    const layer = () => {
      const c = canvas(w, h);
      const ctx = c.getContext('2d');
      if (!ctx) throw new Error('canvas');
      return [c, ctx] as const;
    };
    /** chỉ lấy nhãn trong một vùng quanh đầu: đồ vật ở xa đầu không bao giờ lọt vào */
    const within = (ctx: CanvasRenderingContext2D, keep: (l: number) => boolean, halfWidth: number, bottom: number) => {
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

    const build = (long: boolean): ShirtMasks => {
      const hairWidth = long ? 1.4 : 1.1;
      const hairBottom = long ? h : chin - face.h * 0.12;

      const [head, hd] = layer();
      within(hd, (l) => l === 2 || l === 3, 0.78, chin + face.h * 0.02);
      within(hd, (l) => l === 1, hairWidth, long ? chin + face.h * 0.02 : hairBottom);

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
      within(f, (l) => l === 1, hairWidth, hairBottom);

      return { head, front, skin };
    };

    return { female: build(true), male: build(false) };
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
