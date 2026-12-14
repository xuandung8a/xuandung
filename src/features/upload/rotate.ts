/**
 * Xoay ảnh quanh một điểm bằng nội suy bicubic (Catmull-Rom), thuần tính toán trên mảng RGBA.
 * Nội suy hai tuyến tính của canvas làm mặt mất gần nửa độ nét khi xoay chỉ vài độ (đo ngày 02/12/2026), bicubic giữ
 * được nhiều chi tiết nhỏ hơn.
 */

/**
 * Có tự xoay ảnh cho đầu thẳng sau bước kiểm tra không. TẮT từ 02/12/2026: xoay vài độ làm mặt mất 20–48% độ nét và
 * đổi tư thế đầu. Đầu nghiêng quá ngưỡng (roll trong faceQuality.ts) thì báo chụp lại. Mã xoay vẫn giữ để kiểm thử và
 * bật lại khi có quyết định mới.
 */
export const AUTO_STRAIGHTEN = false;

const A = -0.5;
const weight = (x: number) => {
  const d = Math.abs(x);
  return d <= 1 ? (A + 2) * d ** 3 - (A + 3) * d ** 2 + 1 : d < 2 ? A * d ** 3 - 5 * A * d ** 2 + 8 * A * d - 4 * A : 0;
};

/**
 * Giống `ctx.translate(cx, cy); ctx.rotate(-angle); ctx.drawImage(src, -cx, -cy)` của canvas: điểm của ảnh gốc quay
 * ngược chiều `angle` (radian) quanh (cx, cy). Chỗ nằm ngoài ảnh gốc sau khi xoay giữ điểm ảnh cũ (không để trống).
 * Trả mảng mới, kênh độ đục luôn 255.
 */
export function rotateRgba(src: Uint8ClampedArray, W: number, H: number, angle: number, cx: number, cy: number): Uint8ClampedArray {
  const out = src.slice();
  if (angle === 0) return out;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const wx = new Float64Array(4);
  const wy = new Float64Array(4);
  const px = new Int32Array(4);
  const py = new Int32Array(4);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const sx = cx + cos * (x - cx) - sin * (y - cy);
      const sy = cy + sin * (x - cx) + cos * (y - cy);
      const o = (y * W + x) * 4;
      out[o + 3] = 255;
      if (sx < 0 || sy < 0 || sx > W - 1 || sy > H - 1) continue;
      const x0 = Math.floor(sx);
      const y0 = Math.floor(sy);
      for (let k = 0; k < 4; k++) {
        wx[k] = weight(sx - (x0 - 1 + k));
        wy[k] = weight(sy - (y0 - 1 + k));
        px[k] = Math.min(W - 1, Math.max(0, x0 - 1 + k));
        py[k] = Math.min(H - 1, Math.max(0, y0 - 1 + k));
      }
      for (let c = 0; c < 3; c++) {
        let v = 0;
        for (let j = 0; j < 4; j++) {
          let row = 0;
          for (let k = 0; k < 4; k++) row += wx[k] * src[(py[j] * W + px[k]) * 4 + c];
          v += wy[j] * row;
        }
        out[o + c] = v;
      }
    }
  }
  return out;
}
