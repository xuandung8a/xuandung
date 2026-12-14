import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AUTO_STRAIGHTEN, rotateRgba } from '../../src/features/upload/rotate.ts';

const W = 120;
const H = 90;
const image = (f: (x: number, y: number) => number) => {
  const data = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) data.set([f(x, y), f(x, y), f(x, y), 255], (y * W + x) * 4);
  return data;
};
// số giả ngẫu nhiên lặp lại được
let seed = 5;
const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
/** nhiễu làm mờ nhẹ: giống ảnh chụp có hạt và chi tiết nhỏ */
const textured = (() => {
  const raw = Float32Array.from({ length: W * H }, () => next() * 255);
  return image((x, y) => {
    let s = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += raw[Math.min(H - 1, Math.max(0, y + dy)) * W + Math.min(W - 1, Math.max(0, x + dx))];
    return s / 9;
  });
})();
const lapVar = (d: Uint8ClampedArray) => {
  let n = 0;
  let s = 0;
  let s2 = 0;
  const g = (x: number, y: number) => d[(y * W + x) * 4];
  for (let y = 20; y < H - 20; y++) {
    for (let x = 20; x < W - 20; x++) {
      const l = 4 * g(x, y) - g(x - 1, y) - g(x + 1, y) - g(x, y - 1) - g(x, y + 1);
      s += l;
      s2 += l * l;
      n++;
    }
  }
  return s2 / n - (s / n) ** 2;
};
/** cách cũ: nội suy hai tuyến tính, để so */
const bilinear = (src: Uint8ClampedArray, angle: number) => {
  const out = src.slice();
  const [cx, cy] = [W / 2, H / 2];
  const at = (x: number, y: number) => src[(y * W + x) * 4];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const px = cx + Math.cos(angle) * (x - cx) - Math.sin(angle) * (y - cy);
      const py = cy + Math.sin(angle) * (x - cx) + Math.cos(angle) * (y - cy);
      if (px < 0 || py < 0 || px > W - 1 || py > H - 1) continue;
      const x0 = Math.floor(px);
      const y0 = Math.floor(py);
      const x1 = Math.min(W - 1, x0 + 1);
      const y1 = Math.min(H - 1, y0 + 1);
      const [fx, fy] = [px - x0, py - y0];
      const v = (at(x0, y0) * (1 - fx) + at(x1, y0) * fx) * (1 - fy) + (at(x0, y1) * (1 - fx) + at(x1, y1) * fx) * fy;
      out.set([v, v, v, 255], (y * W + x) * 4);
    }
  return out;
};

test('góc 0 thì ảnh giữ nguyên từng điểm', () => {
  assert.deepEqual(rotateRgba(textured, W, H, 0, W / 2, H / 2), textured);
});

test('chiều xoay: điểm bên phải thấp hơn được nâng lên ngang tâm, như ctx.rotate(-góc) của canvas', () => {
  const dot = image((x, y) => (Math.hypot(x - (W / 2 + 40), y - (H / 2 + 4)) < 3 ? 255 : 0));
  const angle = Math.atan2(4, 40);
  const out = rotateRgba(dot, W, H, angle, W / 2, H / 2);
  let sx = 0;
  let sy = 0;
  let sum = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const v = out[(y * W + x) * 4];
      if (v <= 60) continue;
      sx += x * v;
      sy += y * v;
      sum += v;
    }
  }
  assert.ok(Math.abs(sy / sum - H / 2) < 0.8, `y = ${sy / sum}`);
  assert.ok(Math.abs(sx / sum - (W / 2 + 40.2)) < 0.8, `x = ${sx / sum}`);
});

test('xoay giữ được nhiều chi tiết nhỏ hơn nội suy hai tuyến tính', () => {
  const angle = (1.5 * Math.PI) / 180;
  const keptBicubic = lapVar(rotateRgba(textured, W, H, angle, W / 2, H / 2)) / lapVar(textured);
  const keptBilinear = lapVar(bilinear(textured, angle)) / lapVar(textured);
  assert.ok(keptBicubic > keptBilinear + 0.1, `${keptBicubic.toFixed(2)} so với ${keptBilinear.toFixed(2)}`);
  // ảnh thử toàn chi tiết sát mức nhỏ nhất nên mọi phép xoay đều mất nhiều; ảnh thật ít chi tiết cỡ điểm ảnh hơn
  assert.ok(keptBicubic > 0.55, keptBicubic.toFixed(2));
});

test('chỗ nằm ngoài ảnh gốc sau khi xoay thì giữ điểm ảnh cũ, không để trống', () => {
  const out = rotateRgba(image(() => 200), W, H, (5 * Math.PI) / 180, W / 2, H / 2);
  assert.ok(out.every((v, i) => (i % 4 === 3 ? v === 255 : v === 200)));
});

test('không sửa mảng đầu vào và giữ độ đục', () => {
  const copy = textured.slice();
  const out = rotateRgba(textured, W, H, 0.05, W / 2, H / 2);
  assert.deepEqual(textured, copy);
  for (let i = 3; i < out.length; i += 4) assert.equal(out[i], 255);
});

test('tự xoay cho đầu thẳng đang tắt: ảnh giữ nguyên tư thế, đầu nghiêng quá ngưỡng thì báo chụp lại', () => {
  // quyết định ngày 02/12/2026: xoay làm mặt mất 20–48% độ nét và đổi tư thế đầu. Bật lại phải có quyết định mới.
  assert.equal(AUTO_STRAIGHTEN, false);
});
