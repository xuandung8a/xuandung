import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Box, Plane } from '../../src/features/segmentation/core.ts';
import { isUsable, matte, type SegmentSquare } from '../../src/features/segmentation/matting.ts';

const W = 240;
const H = 320;
const FACE = { x: 90, y: 70, w: 60, h: 70 };
const BODY = { x: 40, y: 140, w: 160, h: 180 };
const inside = (x: number, y: number, r: Box) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;

/** Ảnh giả: nền xanh, người sẫm màu. */
const image = (() => {
  const data = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) data.set(inside(x, y, FACE) || inside(x, y, BODY) ? [60, 40, 30, 255] : [20, 90, 230, 255], (y * W + x) * 4);
  }
  return data;
})();

/** Bộ phân vùng giả: trả đúng lớp theo toạ độ ảnh, như mô hình hoàn hảo ở độ phân giải thấp. */
function fakeSegmenter(withFace: boolean, empty = false) {
  const calls: [number, number, number][] = [];
  const segment: SegmentSquare = async (left, top, side) => {
    calls.push([left, top, side]);
    const n = 128;
    const planes: Plane[] = Array.from({ length: 6 }, () => ({ data: new Float32Array(n * n), w: n, h: n }));
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const x = left + ((i + 0.5) * side) / n;
        const y = top + ((j + 0.5) * side) / n;
        const label = empty ? 0 : inside(x, y, FACE) ? (withFace ? 3 : 2) : inside(x, y, BODY) ? 4 : 0;
        planes[label].data[j * n + i] = 1;
      }
    }
    return planes;
  };
  return { segment, calls };
}

test('mặt nạ ra đúng độ phân giải ảnh gốc, người đặc, nền trong suốt', async () => {
  const { segment } = fakeSegmenter(true);
  const out = await matte(image, W, H, segment);
  assert.equal(out.alpha.length, W * H);
  assert.equal(out.rgba.length, W * H * 4);
  assert.equal(out.alpha[250 * W + 120], 255);
  assert.equal(out.alpha[105 * W + 120], 255);
  assert.equal(out.alpha[5 * W + 5], 0);
  assert.equal(out.alpha[100 * W + 20], 0);
});

test('thấy mặt thì chạy thêm lượt cắt cận đầu, đặt quanh mặt', async () => {
  const { segment, calls } = fakeSegmenter(true);
  const out = await matte(image, W, H, segment);
  assert.equal(calls.length, 2);
  assert.ok(out.face && Math.abs(out.face.x - FACE.x) < 4 && Math.abs(out.face.w - FACE.w) < 6);
  const [left, top, side] = calls[1];
  assert.ok(Math.abs(left + side / 2 - (FACE.x + FACE.w / 2)) < 4);
  assert.ok(top < FACE.y && top + side > FACE.y + FACE.h);
});

test('không thấy mặt thì chỉ chạy một lượt', async () => {
  const { segment, calls } = fakeSegmenter(false);
  const out = await matte(image, W, H, segment);
  assert.equal(calls.length, 1);
  assert.equal(out.face, null);
});

test('điểm đặc (mặt, áo) giữ nguyên màu từng byte', async () => {
  const out = await matte(image, W, H, fakeSegmenter(true).segment);
  for (let i = 0; i < W * H; i++) if (out.alpha[i] === 255) assert.deepEqual([...out.rgba.subarray(i * 4, i * 4 + 3)], [...image.subarray(i * 4, i * 4 + 3)]);
});

test('lượt cắt cận được trộn đều với lượt toàn ảnh chứ không thay hẳn', async () => {
  const whole = fakeSegmenter(true).segment;
  const nothing = fakeSegmenter(true, true).segment;
  let call = 0;
  // lượt cắt cận bỏ sót hoàn toàn: chỗ đó phải còn một nửa, không mất trắng
  const out = await matte(image, W, H, (...square) => (call++ ? nothing(...square) : whole(...square)));
  const centre = out.alpha[105 * W + 120];
  assert.ok(centre > 80 && centre < 180, `giữa mặt còn ${centre}`);
});

test('mảng nền bị nhận nhầm nằm rời khỏi người thì bị bỏ', async () => {
  const base = fakeSegmenter(true).segment;
  const stray = { x: 4, y: 270, w: 24, h: 30 };
  const out = await matte(image, W, H, async (left, top, side) => {
    const planes = await base(left, top, side);
    const n = planes[0].w;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        if (!inside(left + ((i + 0.5) * side) / n, top + ((j + 0.5) * side) / n, stray)) continue;
        planes[0].data[j * n + i] = 0;
        planes[4].data[j * n + i] = 1;
      }
    }
    return planes;
  });
  assert.equal(out.alpha[285 * W + 16], 0);
  assert.equal(out.alpha[250 * W + 120], 255);
});

test('chỉ dùng kết quả khi thật sự tách được người khỏi nền', async () => {
  assert.equal(isUsable((await matte(image, W, H, fakeSegmenter(true).segment)).alpha), true);
  assert.equal(isUsable((await matte(image, W, H, fakeSegmenter(true, true).segment)).alpha), false);
  assert.equal(isUsable(new Uint8ClampedArray(100).fill(255)), false);
});

test('vai áo cùng màu nền thì viền dưới cằm vẫn gọn theo mô hình', async () => {
  // dải nền sát vai trái cùng màu với áo: bộ lọc theo màu không thấy mép
  const flat = image.slice();
  for (let y = BODY.y; y < H; y++) for (let x = 0; x < BODY.x; x++) flat.set([60, 40, 30, 255], (y * W + x) * 4);
  const out = await matte(flat, W, H, fakeSegmenter(true).segment);
  let soft = 0;
  for (let x = BODY.x - 20; x < BODY.x + 20; x++) {
    const a = out.alpha[250 * W + x];
    if (a > 20 && a < 235) soft++;
  }
  assert.ok(soft <= 2, `viền nhoè rộng ${soft} điểm`);
  assert.equal(out.alpha[250 * W + BODY.x - 6], 0);
  assert.equal(out.alpha[250 * W + BODY.x + 6], 255);
});

test('vệt da trùng màu nền mà mô hình chắc là người thì không bị mờ', async () => {
  // sọc màu nền trên má, sát viền: bộ lọc theo màu làm các sọc bán trong suốt
  const striped = image.slice();
  for (let y = FACE.y + 36; y < FACE.y + 64; y++) for (let x = FACE.x; x < FACE.x + 14; x++) if ((x - FACE.x) % 4 >= 2) striped.set([20, 90, 230, 255], (y * W + x) * 4);
  const out = await matte(striped, W, H, fakeSegmenter(true).segment);
  const row = (FACE.y + 48) * W;
  assert.deepEqual([out.alpha[row + FACE.x + 2], out.alpha[row + FACE.x + 3]], [255, 255]);
  assert.equal(out.alpha[row + FACE.x - 3], 0);
});

test('màu lấy từ ảnh đã phục hồi nhưng mặt nạ vẫn tính từ ảnh gốc', async () => {
  const plain = await matte(image, W, H, fakeSegmenter(true).segment);
  let seenAlpha: Uint8ClampedArray | null = null;
  const brighter = (alpha: Uint8ClampedArray) => {
    seenAlpha = alpha;
    return Uint8ClampedArray.from(image, (v, i) => (i % 4 === 3 ? v : v + 10));
  };
  const out = await matte(image, W, H, fakeSegmenter(true).segment, brighter);
  // so từng phần tử: deepEqual trên mảng lớn mà lệch thì in chênh lệch tới hết bộ nhớ
  const same = (a: Uint8ClampedArray | null, b: Uint8ClampedArray) => !!a && a.length === b.length && a.every((v, i) => v === b[i]);
  assert.ok(same(out.alpha, plain.alpha), 'mặt nạ đổi');
  assert.ok(same(seenAlpha, plain.alpha), 'bước phục hồi nhận mặt nạ khác');
  assert.deepEqual([...out.rgba.subarray((250 * W + 120) * 4, (250 * W + 120) * 4 + 3)], [70, 50, 40]);
  // không thấy mặt thì không có bước phục hồi
  assert.equal((await matte(image, W, H, fakeSegmenter(false).segment, () => { throw new Error('không được gọi'); })).face, null);
});

test('người đứng sau chỉ dính qua vệt mờ thì bị bỏ, người chính còn nguyên', async () => {
  const base = fakeSegmenter(true).segment;
  const bridge = { x: 22, y: 262, w: 18, h: 20 };
  const other = { x: 2, y: 250, w: 20, h: 50 };
  const out = await matte(image, W, H, async (left, top, side) => {
    const planes = await base(left, top, side);
    const n = planes[0].w;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const x = left + ((i + 0.5) * side) / n;
        const y = top + ((j + 0.5) * side) / n;
        const share = inside(x, y, other) ? 1 : inside(x, y, bridge) ? 0.45 : 0;
        if (!share) continue;
        planes[0].data[j * n + i] = 1 - share;
        planes[4].data[j * n + i] = share;
      }
    }
    return planes;
  });
  assert.equal(out.alpha[275 * W + 10], 0);
  assert.equal(out.alpha[250 * W + 120], 255);
  assert.equal(out.alpha[250 * W + BODY.x + 6], 255);
});


test('viền sáng quanh tai được tô lại thành màu da mà độ đục giữ nguyên', async () => {
  const SKIN = [190, 140, 120];
  const wall = Uint8ClampedArray.from({ length: W * H * 4 }, (_, i) => {
    const p = i >> 2;
    const person = inside(p % W, Math.floor(p / W), FACE) || inside(p % W, Math.floor(p / W), BODY);
    return i % 4 === 3 ? 255 : (person ? SKIN : [235, 235, 232])[i % 4];
  });
  // mô hình cho khuôn mặt rộng hơn thật 4 điểm mỗi bên
  const wide = { x: FACE.x - 4, y: FACE.y, w: FACE.w + 8, h: FACE.h };
  const base = fakeSegmenter(true).segment;
  const out = await matte(wall, W, H, async (left, top, side) => {
    const planes = await base(left, top, side);
    const n = planes[0].w;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        if (!inside(left + ((i + 0.5) * side) / n, top + ((j + 0.5) * side) / n, wide)) continue;
        planes[0].data[j * n + i] = 0;
        planes[3].data[j * n + i] = 1;
      }
    }
    return planes;
  });
  // điểm đặc ngoài cùng, sát nền: trước đây giữ nguyên màu tường (235)
  const rim = (105 * W + FACE.x + FACE.w + 3) * 4;
  assert.ok(out.alpha[rim / 4] > 200, `đục ${out.alpha[rim / 4]}`);
  assert.ok(out.rgba[rim] < 210, `đỏ ${out.rgba[rim]}`);
  assert.deepEqual([...out.rgba.subarray((105 * W + 120) * 4, (105 * W + 120) * 4 + 3)], SKIN);
});
