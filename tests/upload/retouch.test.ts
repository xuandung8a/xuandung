import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_CHROMA, MAX_LUMA, retouchPixels, type Level, type Zones } from '../../src/features/upload/retouch.ts';

const W = 160;
const H = 160;
const FACE = 220;
const SKIN = [190, 145, 125];
const LEVELS: Level[] = ['light', 'natural', 'strong'];

let seed = 7;
const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
/** da có hạt nhẹ, một đốm mụn, một nốt ruồi đậm; góc trái trên là "mắt" được che, nửa phải dưới ngoài vùng da */
function scene() {
  seed = 7;
  const data = new Uint8ClampedArray(W * H * 4);
  const zones: Zones = { skin: new Float32Array(W * H), keep: new Float32Array(W * H), under: new Float32Array(W * H), detail: new Float32Array(W * H) };
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      let d = (next() - 0.5) * 4 + 7 * Math.sin(x * 0.45) * Math.sin(y * 0.45); // hạt li ti và da sần cỡ vừa
      if (Math.hypot(x - 80, y - 60) < 4) d -= 18; // mụn
      if (Math.hypot(x - 80, y - 110) < 4) d -= 90; // nốt ruồi
      data.set([SKIN[0] + d, SKIN[1] + d, SKIN[2] + d, 255], i * 4);
      zones.skin[i] = x >= 120 && y >= 120 ? 0 : 1;
      zones.keep[i] = x < 40 && y < 40 ? 1 : 0;
    }
  }
  return { data, zones };
}
const luma = (d: Uint8ClampedArray, x: number, y: number) => {
  const i = (y * W + x) * 4;
  return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
};
const spread = (d: Uint8ClampedArray) => {
  const v: number[] = [];
  for (let y = 45; y < 100; y++) for (let x = 100; x < 140; x++) v.push(luma(d, x, y));
  const m = v.reduce((a, b) => a + b) / v.length;
  return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length);
};
const run = (level: Level) => {
  const { data, zones } = scene();
  const before = data.slice();
  retouchPixels(data, W, H, zones, FACE, level);
  return { before, after: data };
};

test('ngoài da giữ nguyên từng điểm ảnh, mắt môi không đổi màu', () => {
  for (const level of LEVELS) {
    const { before, after } = run(level);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (!((x < 40 && y < 40) || (x >= 120 && y >= 120))) continue;
        const i = (y * W + x) * 4;
        // ngoài da giữ y nguyên; mắt, môi chỉ được đổi độ sáng rất nhẹ cho khớp da quanh đó
        const room = x >= 120 ? 0 : 2;
        for (let c = 0; c < 4; c++) assert.ok(Math.abs(after[i + c] - before[i + c]) <= room, `${level} ${x},${y}`);
      }
    }
  }
});

test('da mịn hơn theo mức nhưng vẫn còn kết cấu', () => {
  const { before } = run('light');
  const [light, natural, strong] = LEVELS.map((l) => spread(run(l).after));
  assert.ok(light <= spread(before) && natural < light && strong < natural, `${spread(before)} ${light} ${natural} ${strong}`);
  assert.ok(strong > spread(before) * 0.3, `còn lại ${strong / spread(before)}`);
});

test('mụn mờ đi, nốt ruồi đậm còn lại', () => {
  const { before, after } = run('natural');
  assert.ok(luma(after, 80, 60) - luma(before, 80, 60) > 6);
  assert.ok(luma(after, 80, 110) < luma(after, 110, 110) - 50);
});

test('không điểm nào đổi quá trần, độ trong suốt không đổi', () => {
  const { before, after } = run('strong');
  for (let i = 0; i < before.length; i += 4) {
    const y = (d: Uint8ClampedArray) => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    assert.ok(Math.abs(y(after) - y(before)) <= MAX_LUMA + 1);
    assert.ok(Math.abs(after[i] - y(after) - (before[i] - y(before))) <= MAX_CHROMA + 2);
    assert.equal(after[i + 3], before[i + 3]);
  }
});

test('làm nét không sinh điểm sáng hay tối hơn vùng quanh nó', () => {
  const { data, zones } = scene();
  zones.skin.fill(0);
  zones.detail.fill(1);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) data.set(x < 80 ? [60, 60, 60, 255] : [200, 200, 200, 255], (y * W + x) * 4);
  retouchPixels(data, W, H, zones, FACE, 'strong');
  for (let i = 0; i < data.length; i += 4) assert.ok(data[i] >= 57 && data[i] <= 203);
});

test('mặt chỗ tối chỗ sáng, ám vàng một bên được làm đều trên cả khuôn mặt', () => {
  const { data, zones } = scene();
  zones.keep.fill(0);
  zones.skin.fill(1);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const side = x / W - 0.5;
      const v = 150 + side * 60 + (y / H - 0.5) * 30;
      data.set([v + 10 + side * 16, v, v - 10 - side * 16, 255], (y * W + x) * 4);
    }
  }
  const points = [[30, 30], [130, 30], [30, 130], [130, 130], [80, 80]];
  const range = (f: (x: number, y: number) => number) => {
    const v = points.map(([x, y]) => f(x, y));
    return Math.max(...v) - Math.min(...v);
  };
  const bright = () => range((x, y) => luma(data, x, y));
  const cast = () => range((x, y) => data[(y * W + x) * 4] - data[(y * W + x) * 4 + 2]);
  const before = [bright(), cast()];
  // khuôn mặt nhỏ hơn khung thử để bán kính lọc không trùm cả ảnh
  retouchPixels(data, W, H, zones, 160, 'natural');
  const after = [bright(), cast()];
  after.forEach((v, i) => assert.ok(v < before[i] * 0.55, `${before} -> ${after}`));
});
