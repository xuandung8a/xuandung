import { test } from 'node:test';
import assert from 'node:assert/strict';
import { coverBox, deblur, needsRestore, restore, whiteBalance } from '../../src/features/segmentation/restore.ts';

const W = 80;
const H = 60;
const all = { x: 0, y: 0, w: W, h: H };
const image = (f: (x: number, y: number) => [number, number, number]) => {
  const data = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) data.set([...f(x, y), 255], (y * W + x) * 4);
  return data;
};
const at = (data: Uint8ClampedArray, x: number, y: number) => [...data.subarray((y * W + x) * 4, (y * W + x) * 4 + 4)];
/** mép sáng tối nhoè đi vài điểm */
const soft = image((x) => {
  const v = 60 + 120 / (1 + Math.exp(-(x - 40) / 1.5));
  return [v, v, v];
});

test('khử mờ: mép gắt hơn mà không vượt khoảng sáng tối quanh đó, màu không đổi', () => {
  const out = deblur(soft, W, H, all, 1, 5);
  const step = (d: Uint8ClampedArray) => Math.max(...Array.from({ length: W - 1 }, (_, x) => at(d, x + 1, 30)[0] - at(d, x, 30)[0]));
  assert.ok(step(out) > step(soft) * 1.1, `${step(soft)} → ${step(out)}`);
  for (let x = 0; x < W; x++) assert.ok(at(out, x, 30)[0] >= 60 && at(out, x, 30)[0] <= 180);
  const tinted = image(() => [150, 90, 60]);
  assert.deepEqual(deblur(tinted, W, H, all, 1, 5), tinted);
});

test('cân bằng trắng: mảng sáng gần trung tính bị ám được kéo về, mỗi kênh không quá 5%', () => {
  const wall = image((x) => (x < 40 ? [215, 190, 170] : [60, 50, 40]));
  const out = whiteBalance(wall);
  const [r, g, b] = at(out, 10, 10);
  assert.ok(Math.max(r, g, b) - Math.min(r, g, b) < 45);
  [r / 215, g / 190, b / 170].forEach((k) => assert.ok(Math.abs(k - 1) <= 0.056, String(k)));
});

test('cân bằng trắng: không có mảng trung tính thì giữ nguyên', () => {
  const red = image(() => [200, 60, 40]);
  assert.deepEqual(whiteBalance(red), red);
});

test('khung phủ người: bao mọi điểm có độ đục, nới thêm lề, không ra ngoài ảnh', () => {
  const alpha = new Uint8ClampedArray(W * H);
  assert.equal(coverBox(alpha, W, H), null);
  for (let y = 20; y < 40; y++) for (let x = 2; x < 30; x++) alpha[y * W + x] = 128;
  assert.deepEqual(coverBox(alpha, W, H), { x: 0, y: 12, w: 38, h: 36 });
});

test('chỉ phục hồi ảnh nhỏ và mờ: mặt to hoặc ảnh đã nét thì thôi', () => {
  const sharp = image((x, y) => ((x + y) % 2 ? [200, 200, 200] : [40, 40, 40]));
  const face = { x: 10, y: 10, w: 40, h: 40 };
  assert.equal(needsRestore(soft, W, H, face), true);
  assert.equal(needsRestore(sharp, W, H, face), false);
  assert.equal(needsRestore(soft, W, H, { ...face, w: 450 }), false);
});

test('phục hồi: giữ cỡ ảnh và kênh độ đục, ngoài khung chỉ đổi cân bằng màu, trong khung mép được làm gắt', () => {
  const edgy = soft.slice();
  edgy[3] = 7;
  const box = { x: 25, y: 10, w: 30, h: 40 };
  const out = restore(edgy, W, H, box);
  assert.equal(out.length, edgy.length);
  assert.equal(out[3], 7);
  assert.deepEqual(at(out, 5, 5), at(whiteBalance(edgy), 5, 5));
  const step = (d: Uint8ClampedArray) => at(d, 41, 30)[0] - at(d, 39, 30)[0];
  assert.ok(step(out) > step(edgy), `${step(edgy)} → ${step(out)}`);
});
