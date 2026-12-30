/**
 * Áo mẫu do admin tải lên: tách nền trắng (nếu có) và tự đo vị trí cổ áo để ghép lên ảnh khách.
 * Ảnh áo cần: nhìn thẳng, đã bỏ đầu (nền trong suốt hoặc nền trắng), thấy rõ hai đầu cổ áo và chữ V ở ngực.
 */

/** Thông số đặt áo mẫu lên người, toạ độ theo điểm ảnh của ảnh áo. */
export interface ShirtTpl {
  url: string;
  /** trục giữa cổ áo */
  cx: number;
  /** vị trí cằm trên ảnh áo */
  chin: number;
  /** bề rộng mặt tương ứng với cỡ áo */
  faceW: number;
  /** phần cổ hở: 6 điểm, điểm thứ 4 là đáy chữ V */
  neck: [number, number][];
  /** đường cong tròn nông ở đáy cổ: điểm cạnh phải, điều khiển phải, đáy, điều khiển trái, điểm cạnh trái */
  u: { ur: [number, number]; c1: [number, number]; bot: [number, number]; c2: [number, number]; ul: [number, number] };
  /** ảnh áo chụp phẳng, giữ nguyên tệp: cổ hở được khoét trong bộ nhớ lúc nạp (openCollarData) */
  autoOpen?: boolean;
  /**
   * áo chụp phẳng, giữ nguyên cổ sau: lúc ghép tách hai lớp. Lớp sau (áo nguyên vẹn, chỉ thấy phần trong cổ lọt qua
   * miệng cổ, nằm sau cổ người) và lớp trước (cổ trước và thân áo, miệng cổ khoét trong bộ nhớ, nằm trước cổ).
   */
  flat?: boolean;
  /** áo `flat`: hàng cao nhất (toạ độ ảnh áo) của lớp cổ sau còn được lộ sau cổ; thấp hơn là nhãn mác bên trong cổ, không để lộ */
  backTo?: number;
  /** vùng cắt làm ảnh đại diện: x, y, rộng, cao */
  thumb: [number, number, number, number];
}

export type ShirtSpec = Omit<ShirtTpl, 'url'> & { w: number; h: number };

const MAX_W = 1200;

/** Nạp ảnh từ tệp, thu về tối đa 1200 điểm ảnh bề ngang, tách nền trắng nếu ảnh chưa trong suốt. */
export async function prepareShirt(file: File): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error('Không đọc được ảnh này.'));
      i.src = url;
    });
    const scale = Math.min(1, MAX_W / img.naturalWidth);
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * scale);
    c.height = Math.round(img.naturalHeight * scale);
    const ctx = c.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Trình duyệt không xử lý được ảnh.');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, c.width, c.height);
    removeWhiteBackground(c);
    return c;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Ảnh đã có phần trong suốt thì giữ nguyên; không thì xoá nền trắng nối với mép trên, chỉ giữ mảng liền với thân áo. */
function removeWhiteBackground(c: HTMLCanvasElement) {
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  const W = c.width;
  const H = c.height;
  const id = ctx.getImageData(0, 0, W, H);
  const d = id.data;
  let clear = 0;
  for (let p = 0; p < W * H; p += 17) if (d[p * 4 + 3] < 10) clear++;
  if (clear > (W * H) / 17 / 20) return; // hơn 5% đã trong suốt
  const isBg = (i: number) => Math.min(d[i], d[i + 1], d[i + 2]) >= 246 && Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) <= 4;
  const seen = new Uint8Array(W * H);
  const stack: number[] = [];
  const push = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const p = y * W + x;
    if (seen[p] || !isBg(p * 4)) return;
    seen[p] = 1;
    stack.push(p);
  };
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
  ctx.putImageData(id, 0, 0);
}

/**
 * Ảnh áo chụp phẳng (cổ khép, thấy lớp lót và nhãn bên trong): tự khoét phần cổ hở để cổ người lọt vào.
 * Đo từ viền ngoài của áo: bề rộng miệng cổ ở sát mép trên, rồi vẽ chữ V bo tròn xuống tới ngực.
 * Trả về false nếu không thấy mép cổ áo ở phía trên ảnh.
 */
export function openCollarData(d: Uint8ClampedArray, W: number, H: number): boolean {
  const solid = (x: number, y: number) => d[(y * W + x) * 4 + 3] > 60;
  const run = (y: number): [number, number] => {
    let a = -1;
    let b = -1;
    for (let x = 0; x < W; x++) if (solid(x, y)) (a < 0 && (a = x), (b = x));
    return [a, b];
  };
  let y0 = 0;
  while (y0 < H) {
    let n = 0;
    for (let x = 0; x < W && n < 6; x++) if (solid(x, y0)) n++;
    if (n >= 6) break;
    y0++;
  }
  if (y0 >= H * 0.4) return false;
  const [a, b] = run(y0 + 14);
  if (a < 0 || b - a < W * 0.12 || b - a > W * 0.6) return false;
  const cx = (a + b) / 2;
  const hw = ((b - a) * 0.93) / 2; // nửa bề rộng miệng cổ
  const yTop = y0 + 14;
  const depth = 0.8 * 2 * hw; // từ yTop xuống đáy chữ V
  const half = (y: number) => {
    const f = (y - yTop) / depth;
    if (f <= 0.28) return hw;
    if (f >= 1) return 0;
    return hw * (1 - ((f - 0.28) / 0.72) ** 1.4);
  };
  const y1 = Math.ceil(yTop + depth);
  const inside = (x: number, y: number) => y < y1 && Math.abs(x - cx) < half(y);
  for (let y = Math.max(0, y0 - 12); y <= Math.min(H - 1, y1); y++) {
    const reach = Math.ceil(hw) + 2;
    for (let x = Math.max(0, Math.floor(cx - reach)); x <= Math.min(W - 1, Math.ceil(cx + reach)); x++) {
      // phủ 2×2 điểm con để viền khoét mịn, không răng cưa
      let cover = 0;
      for (const dy of [0.25, 0.75]) for (const dx of [0.25, 0.75]) if (inside(x + dx, y + dy)) cover++;
      if (cover) d[(y * W + x) * 4 + 3] = Math.round(d[(y * W + x) * 4 + 3] * (1 - cover / 4));
    }
  }
  return true;
}

/** Nạp ảnh áo; áo chụp phẳng chưa có cổ hở thì tự khoét, rồi đo vị trí cổ. */
export async function fitShirt(file: File): Promise<{ canvas: HTMLCanvasElement; spec: ShirtSpec }> {
  const canvas = await prepareShirt(file);
  try {
    return { canvas, spec: measureShirt(canvas) };
  } catch (error) {
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    const id = ctx.getImageData(0, 0, canvas.width, canvas.height);
    if (!openCollarData(id.data, canvas.width, canvas.height)) throw error;
    ctx.putImageData(id, 0, 0);
    return { canvas, spec: measureShirt(canvas) };
  }
}

/** Đo cổ áo từ ảnh đã tách nền. Ném lỗi (tiếng Việt) nếu ảnh không giống áo nhìn thẳng. */
export function measureShirt(c: HTMLCanvasElement): ShirtSpec {
  const W = c.width;
  const H = c.height;
  const d = c.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, W, H).data;
  const solid = (x: number, y: number) => d[(y * W + x) * 4 + 3] > 60;
  const bad = () => new Error('Không tìm thấy cổ áo. Hãy dùng ảnh áo nhìn thẳng, đã bỏ đầu, thấy rõ hai đầu cổ áo và chữ V ở ngực.');

  // trục giữa: tâm của hàng rộng nhất ở nửa dưới
  let mid = W / 2;
  let widest = 0;
  for (let y = Math.floor(H * 0.6); y < H; y += 8) {
    let a = -1;
    let b = -1;
    for (let x = 0; x < W; x++) if (solid(x, y)) (a < 0 && (a = x), (b = x));
    if (a >= 0 && b - a > widest) {
      widest = b - a;
      mid = (a + b) / 2;
    }
  }
  if (widest < W * 0.4) throw bad();

  // đỉnh chữ V: hàng đầu tiên (từ trên xuống) mà điểm giữa là áo, sau khi đã gặp khoảng hở
  const cx0 = Math.round(mid);
  let gap = false;
  let vTip = -1;
  for (let y = 0; y < H; y++) {
    if (!solid(cx0, y)) gap = true;
    else if (gap) {
      vTip = y;
      break;
    }
  }
  if (vTip < 0) throw bad();

  /** khoảng hở bao quanh trục giữa ở hàng y: [trái, phải] hoặc null nếu hở ra mép ảnh */
  const hole = (y: number, x0: number): [number, number] | null => {
    if (solid(x0, y)) return null;
    let a = x0;
    let b = x0;
    while (a > 0 && !solid(a - 1, y)) a--;
    while (b < W - 1 && !solid(b + 1, y)) b++;
    return a === 0 || b === W - 1 ? null : [a, b];
  };
  // hàng đầu tiên mà hai đầu cổ áo đều đã xuất hiện
  let top = -1;
  for (let y = 0; y < vTip; y++) {
    if (hole(y, cx0)) {
      top = y;
      break;
    }
  }
  const depth = vTip - top;
  if (top < 0 || depth < H * 0.06 || depth > H * 0.5) throw bad();

  const at = (f: number) => {
    const y = Math.round(top + f * depth);
    const h = hole(y, cx0);
    if (!h) throw bad();
    return { y, l: h[0], r: h[1] };
  };
  const t0 = at(0.02);
  const mid51 = at(0.51);
  const u = at(0.667);
  const nearTip = at(0.9);
  const cx = Math.round((nearTip.l + nearTip.r) / 2);
  const round = (n: number) => Math.round(n);
  const yTop = top - 12;
  const neck: [number, number][] = [
    [t0.l - 10, yTop],
    [t0.r + 10, yTop],
    [mid51.r + 45, mid51.y],
    [cx + 2, vTip + 6],
    [cx - 2, vTip + 6],
    [mid51.l - 45, mid51.y],
  ];
  const holeW = u.r - u.l;
  const yc = round(top + 0.865 * depth);
  const thumbH = Math.round((W * 176) / 200);
  const spec: ShirtSpec = {
    w: W,
    h: H,
    cx,
    chin: round(top + 0.41 * depth),
    faceW: round(1.66 * (t0.r - t0.l)),
    neck: neck.map(([x, y]) => [round(x), round(y)]),
    u: {
      ur: [u.r + 9, u.y],
      c1: [round(cx + 0.47 * holeW), yc],
      bot: [cx, round(top + 0.885 * depth)],
      c2: [round(cx - 0.47 * holeW), yc],
      ul: [u.l - 9, u.y],
    },
    thumb: [0, Math.max(0, round(top - 0.1 * thumbH)), W, thumbH],
  };
  return spec;
}
