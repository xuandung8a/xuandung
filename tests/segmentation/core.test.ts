import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blendCrop, bodyEdges, capByModel, cleanEdges, composite, decontaminate, defringeEars,guidedAlpha, labelBox, keepMainBody, mainPerson, personProbability, resizePlane, shiftLeft, skinEdges, type Plane } from '../../src/features/segmentation/core.ts';

test('bù lệch: nội dung dịch sang trái một phần điểm bằng nội suy, theo từng hàng, mép phải giữ giá trị cuối', () => {
  const out = shiftLeft({ w: 4, h: 2, data: Float32Array.from([0, 0, 1, 1, 1, 1, 0, 0]) }, 0.25);
  assert.deepEqual([...out.data], [0, 0.25, 1, 1, 1, 0.75, 0, 0]);
  assert.deepEqual([out.w, out.h], [4, 2]);
});

// viền tai: người thật từ cột 40 đến 160, mặt nạ rộng hơn 3 điểm mỗi bên
const EAR = { W: 200, H: 220, face: { x: 50, y: 40, w: 100, h: 130 }, skin: [190, 140, 120], wall: [235, 235, 232] };
const earPhoto = (wall: number[]) => Uint8ClampedArray.from({ length: EAR.W * EAR.H * 4 }, (_, i) => {
  const x = (i >> 2) % EAR.W;
  return i % 4 === 3 ? 255 : (x >= 40 && x < 160 ? EAR.skin : wall)[i % 4];
});
const earAlpha = Uint8ClampedArray.from({ length: EAR.W * EAR.H }, (_, i) => (i % EAR.W >= 37 && i % EAR.W < 163 ? 255 : 0));
const allSkin = { data: new Float32Array(EAR.W * EAR.H).fill(1), w: EAR.W, h: EAR.H };
const noSkin = { data: new Float32Array(EAR.W * EAR.H), w: EAR.W, h: EAR.H };
const pixel = (a: Uint8ClampedArray, x: number, y: number) => [...a.subarray((y * EAR.W + x) * 4, (y * EAR.W + x) * 4 + 3)];
const defringe = (photo: Uint8ClampedArray, skin: Plane) => defringeEars(photo, photo, earAlpha, skin, EAR.W, EAR.H, EAR.face);

test('viền tai: viền sáng của tường còn dính trên da được tô thành màu da, phía trong giữ nguyên', () => {
  const out = defringe(earPhoto(EAR.wall), allSkin);
  assert.deepEqual(pixel(out, 161, 100), EAR.skin);
  assert.deepEqual(pixel(out, 38, 100), EAR.skin);
  assert.deepEqual(pixel(out, 100, 100), EAR.skin);
});

test('viền tai: chỗ mô hình không coi là da, nền tối hơn da, hay nền gần màu da thì giữ nguyên', () => {
  for (const [wall, skin] of [[EAR.wall, noSkin], [[60, 40, 30], allSkin], [[180, 135, 118], allSkin]] as const) {
    const photo = earPhoto([...wall]);
    assert.deepEqual(defringe(photo, skin), photo);
  }
});

test('viền tai: ngoài dải tai không đổi, mép dải đổi dần, ảnh đầu vào không bị sửa', () => {
  const photo = earPhoto(EAR.wall);
  const before = photo.slice();
  const out = defringe(photo, allSkin);
  assert.deepEqual(pixel(out, 161, 20), EAR.wall);
  const half = pixel(out, 161, 66)[0];
  assert.ok(half > EAR.skin[0] && half < EAR.wall[0], String(half));
  assert.deepEqual(photo, before);
});

test('bù lệch: không sửa lớp đầu vào', () => {
  const p = { w: 2, h: 1, data: Float32Array.from([0, 1]) };
  shiftLeft(p, 0.5);
  assert.deepEqual([...p.data], [0, 1]);
});

const plane = (w: number, h: number, f: (x: number, y: number) => number): Plane => {
  const data = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data[y * w + x] = f(x, y);
  return { data, w, h };
};
const rgbaOf = (w: number, h: number, f: (x: number, y: number) => [number, number, number]) => {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data.set([...f(x, y), 255], (y * w + x) * 4);
  return data;
};

test('phóng mặt nạ giữ nguyên vùng phẳng và đúng kích thước mới', () => {
  const out = resizePlane(plane(4, 4, () => 0.5), 13, 9);
  assert.deepEqual([out.w, out.h, out.data.length], [13, 9, 117]);
  assert.ok(out.data.every((v) => Math.abs(v - 0.5) < 1e-6));
});

// 6 lớp của mô hình: 0 nền, 1 tóc, 2 da thân, 3 da mặt, 4 quần áo, 5 vật khác
const classes = (w: number, h: number, pick: (x: number, y: number) => number) => Array.from({ length: 6 }, (_, c) => plane(w, h, (x, y) => (pick(x, y) === c ? 1 : 0)));

test('người = tóc, da, quần áo; nền bị loại', () => {
  const conf = classes(10, 1, (x) => x % 5);
  const p = personProbability(conf, null);
  assert.deepEqual([...p.data], [0, 1, 1, 1, 1, 0, 1, 1, 1, 1]);
});

test('"vật khác" (kính, khuyên tai) chỉ được giữ quanh khuôn mặt', () => {
  const conf = classes(20, 20, (x, y) => ((x === 10 && y === 8) || (x === 1 && y === 18) ? 5 : 0));
  const p = personProbability(conf, { x: 7, y: 5, w: 6, h: 8 });
  assert.equal(p.data[8 * 20 + 10], 1);
  assert.equal(p.data[18 * 20 + 1], 0);
});

const within = (x: number, y: number, x0: number, y0: number, x1: number, y1: number) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
const FACE = { x: 14, y: 18, w: 12, h: 12 };
// mũ phía trên tóc, tóc phía trên mặt
const withHat = classes(40, 40, (x, y) => (within(x, y, 14, 6, 25, 14) ? 5 : within(x, y, 14, 15, 25, 17) ? 1 : within(x, y, 14, 18, 25, 29) ? 3 : 0));

test('mũ chạm tóc được giữ cả phần cao hơn khung quanh mặt', () => {
  const p = personProbability(withHat, FACE);
  assert.equal(p.data[7 * 40 + 20], 1);
});

test('"vật khác" phía trên đầu nhưng không chạm tóc, mặt thì vẫn bị bỏ', () => {
  const conf = classes(40, 40, (x, y) => (within(x, y, 16, 4, 23, 8) ? 5 : within(x, y, 14, 18, 25, 29) ? 3 : 0));
  assert.equal(personProbability(conf, FACE).data[6 * 40 + 20], 0);
});

test('đồ đeo trước người (quai túi) nằm giữa quần áo không bị khoét thành lỗ', () => {
  const conf = classes(40, 40, (x, y) => (within(x, y, 5, 30, 6, 36) ? 5 : y >= 26 ? 4 : 0));
  assert.equal(personProbability(conf, null).data[33 * 40 + 5], 1);
});

test('đồ vật cạnh người, phần lớn giáp nền, vẫn bị bỏ', () => {
  const conf = classes(40, 40, (x, y) => (within(x, y, 20, 28, 27, 35) ? 5 : within(x, y, 0, 26, 19, 39) ? 4 : 0));
  assert.equal(personProbability(conf, null).data[31 * 40 + 24], 0);
});

test('bỏ mảng rời không dính tới khuôn mặt', () => {
  const mask = plane(40, 40, (x, y) => (within(x, y, 12, 10, 27, 39) || within(x, y, 1, 30, 5, 36) ? 1 : 0));
  const out = mainPerson(mask, { x: 14, y: 12, w: 12, h: 12 });
  assert.equal(out.data[33 * 40 + 3], 0);
  assert.equal(out.data[16 * 40 + 20], 1);
  assert.equal(out.data[38 * 40 + 13], 1);
  assert.equal(mask.data[33 * 40 + 3], 1, 'không sửa mặt nạ đầu vào');
});

test('không thấy mặt thì không bỏ mảng nào (tránh xoá nhầm cánh tay)', () => {
  const mask = plane(40, 40, (x, y) => (within(x, y, 12, 10, 27, 39) || within(x, y, 1, 30, 5, 36) ? 1 : 0));
  assert.deepEqual([...mainPerson(mask, null).data], [...mask.data]);
});

test('tìm khung bao của một nhãn', () => {
  const conf = classes(10, 10, (x, y) => (x >= 3 && x <= 6 && y >= 2 && y <= 7 ? 3 : 0));
  assert.deepEqual(labelBox(conf, 3), { x: 3, y: 2, w: 4, h: 6 });
  assert.equal(labelBox(conf, 1), null);
});

test('ghép lượt cắt cận: giữa lấy lượt cận, ngoài giữ lượt toàn ảnh, mép chuyển dần', () => {
  const base = plane(100, 100, () => 0);
  const out = blendCrop(base, plane(10, 10, () => 1), { x: 20, y: 20, w: 60, h: 60 }, 10);
  const at = (x: number, y: number) => out.data[y * 100 + x];
  assert.equal(at(50, 50), 1);
  assert.equal(at(10, 50), 0);
  assert.ok(at(24, 50) > 0 && at(24, 50) < 1);
});

test('mép ô cắt trùng mép ảnh thì không bị làm mờ', () => {
  const out = blendCrop(plane(50, 50, () => 0), plane(5, 5, () => 1), { x: 0, y: 0, w: 30, h: 30 }, 10);
  assert.equal(out.data[0], 1);
});

test('lọc dẫn hướng kéo viền mặt nạ thô về đúng mép màu của ảnh', () => {
  const W = 160;
  const H = 80;
  const image = rgbaOf(W, H, (x) => (x < 80 ? [200, 40, 40] : [30, 160, 60]));
  // mặt nạ thô: viền nhòe và lệch sang trái 8 điểm ảnh
  const coarse = plane(40, 20, (x) => Math.min(1, Math.max(0, (x * 4 - 60) / 24)));
  const alpha = guidedAlpha(image, W, H, coarse, { radius: 12, eps: 1e-4 });
  const at = (x: number) => alpha[40 * W + x] / 255;
  assert.ok(at(74) < 0.3, `bên nền còn ${at(74)}`);
  assert.ok(at(86) > 0.7, `bên người chỉ ${at(86)}`);
  assert.equal(at(5), 0);
  assert.equal(at(155), 1);
});

test('khử ám màu nền ở viền bán trong suốt, điểm đặc giữ nguyên từng byte', () => {
  const W = 30;
  const H = 5;
  // trái: nền xanh; cột 15: viền pha nửa nền nửa tóc đen; phải: tóc đen
  const image = rgbaOf(W, H, (x) => (x < 15 ? [0, 0, 240] : x === 15 ? [10, 10, 125] : [20, 20, 10]));
  const alpha = new Uint8ClampedArray(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) alpha[y * W + x] = x < 15 ? 0 : x === 15 ? 128 : 255;
  const out = decontaminate(image, alpha, W, H, 4);
  const edge = (2 * W + 15) * 4;
  assert.ok(out[edge + 2] < 60, `viền vẫn ám xanh ${out[edge + 2]}`);
  for (let i = 0; i < W * H; i++) if (alpha[i] === 255) assert.deepEqual([...out.subarray(i * 4, i * 4 + 4)], [...image.subarray(i * 4, i * 4 + 4)]);
});

test('thay nền: trong suốt ra màu nền, đặc giữ ảnh gốc, kích thước không đổi', () => {
  const image = rgbaOf(2, 1, () => [10, 20, 30]);
  const out = composite(image, Uint8ClampedArray.from([0, 255]), [255, 255, 255]);
  assert.equal(out.length, image.length);
  assert.deepEqual([...out], [255, 255, 255, 255, 10, 20, 30, 255]);
});

// ảnh 100×100, mặt ở giữa phía trên, cằm ở hàng 40, đoạn chuyển dần dài 4 hàng
const CHIN = { x: 40, y: 20, w: 20, h: 20 };
const noHair = plane(100, 100, () => 0);
const grey = () => new Uint8ClampedArray(100 * 100).fill(128);

test('dưới cằm, viền lấy theo mặt nạ mô hình và làm gọn', () => {
  const model = plane(100, 100, (x) => (x < 30 ? 0.2 : x < 60 ? 0.5 : 0.8));
  const out = bodyEdges(grey(), 100, 100, model, noHair, CHIN);
  assert.equal(out[70 * 100 + 10], 0);
  assert.equal(out[70 * 100 + 45], 128);
  assert.equal(out[70 * 100 + 80], 255);
});

test('từ cằm trở lên giữ nguyên viền đã lọc', () => {
  const out = bodyEdges(grey(), 100, 100, plane(100, 100, () => 1), noHair, CHIN);
  for (const y of [0, 20, 39, 40]) assert.equal(out[y * 100 + 10], 128, `hàng ${y}`);
});

test('ngay dưới cằm chuyển dần chứ không gãy', () => {
  const out = bodyEdges(grey(), 100, 100, plane(100, 100, () => 1), noHair, CHIN);
  // hàng 42 ở giữa đoạn chuyển: nửa cũ, nửa mới
  assert.equal(out[42 * 100 + 10], 192);
  assert.equal(out[44 * 100 + 10], 255);
});

test('quanh tóc vẫn giữ viền đã lọc, kể cả tóc dài xuống dưới cằm', () => {
  const hair = plane(100, 100, (x) => (x <= 30 ? 1 : 0));
  const out = bodyEdges(grey(), 100, 100, plane(100, 100, () => 1), hair, CHIN);
  assert.equal(out[70 * 100 + 10], 128);
  assert.equal(out[70 * 100 + 31], 128, 'sát tóc cũng giữ');
  assert.equal(out[70 * 100 + 40], 255);
});

test('mặt nạ thấp phân giải vẫn đặt đúng chỗ và không sửa mảng đầu vào', () => {
  const model = plane(50, 50, (x) => (x < 25 ? 0 : 1));
  const alpha = grey();
  const out = bodyEdges(alpha, 100, 100, model, noHair, CHIN);
  assert.equal(out[70 * 100 + 10], 0);
  assert.equal(out[70 * 100 + 90], 255);
  assert.ok(alpha.every((v) => v === 128));
});

test('chặn theo mô hình: nơi gần chắc là nền thì hạ, nơi chắc là người giữ nguyên, không bao giờ tăng', () => {
  const alpha = Uint8ClampedArray.from([200, 200, 200, 40, 0]);
  const model: Plane = { w: 5, h: 1, data: Float32Array.from([0.05, 0.3, 0.9, 0.9, 0.9]) };
  assert.deepEqual([...capByModel(alpha, model, 5, 1, 0.1, 0.5)], [0, 100, 200, 40, 0]);
  assert.equal(alpha[0], 200);
});

test('chặn theo mô hình chỉ ở vùng được phép', () => {
  const model: Plane = { w: 2, h: 1, data: Float32Array.from([0.05, 0.05]) };
  assert.deepEqual([...capByModel(Uint8ClampedArray.from([200, 200]), model, 2, 1, 0.1, 0.5, Float32Array.from([1, 0]))], [0, 200]);
});

// một hàng: người chính 0..19 (mặt ở 5..9), cầu mờ 20..24, vật phía sau 25..34
const row = (f: (x: number) => number): Plane => ({ w: 40, h: 1, data: Float32Array.from({ length: 40 }, (_, x) => f(x)) });
const rowFace = { x: 5, y: 0, w: 5, h: 1 };
const bridged = row((x) => (x < 20 ? 1 : x < 25 ? 0.4 : x < 35 ? 0.9 : 0));

test('mảng chỉ dính người chính qua chỗ mô hình phân vân thì bị bỏ, viền sát người vẫn giữ', () => {
  const alpha = new Uint8ClampedArray(40).fill(200);
  const out = keepMainBody(alpha, bridged, rowFace, 40, 1, 0.7, 3);
  assert.ok(out.slice(0, 23).every((v) => v === 200), [...out.slice(0, 23)].join());
  assert.ok(out.slice(26, 35).every((v) => v === 0), [...out.slice(26, 35)].join());
  assert.ok(alpha.every((v) => v === 200));
});

test('phần nối chắc chắn là người thì giữ nguyên; không thấy người ở khuôn mặt thì không đụng', () => {
  const alpha = new Uint8ClampedArray(40).fill(200);
  assert.deepEqual([...keepMainBody(alpha, row((x) => (x < 35 ? 0.9 : 0)), rowFace, 40, 1, 0.7, 3).slice(0, 35)], [...alpha.slice(0, 35)]);
  assert.deepEqual([...keepMainBody(alpha, row(() => 0.2), rowFace, 40, 1, 0.7, 3)], [...alpha]);
});

test('dọn viền: quanh tóc giữ điểm mô hình còn hơi tin, viền da xa tóc thì hạ', () => {
  // ảnh 100×100: góc trái trên có tóc; hai mép người là dải mô hình cho 0,4, ngoài nữa là nền
  const model = plane(100, 100, (x) => (x >= 20 && x < 80 ? 1 : x >= 16 && x < 84 ? 0.4 : 0));
  const hair = plane(100, 100, (x, y) => (x < 30 && y < 30 ? 1 : 0));
  const alpha = new Uint8ClampedArray(100 * 100).fill(200);
  const out = cleanEdges(alpha, 100, 100, model, hair, { x: 35, y: 20, w: 30, h: 30 });
  assert.equal(out[10 * 100 + 19], 200, 'quanh tóc giữ nguyên');
  assert.ok(out[40 * 100 + 80] < 80, `viền da xa tóc còn ${out[40 * 100 + 80]}`);
  assert.equal(out[40 * 100 + 50], 200, 'giữa người giữ nguyên');
  assert.ok(alpha.every((v) => v === 200));
});

test('dọn viền: chỗ nằm sâu trong người không bị hạ dù mô hình phân vân', () => {
  // một lượt mô hình bỏ sót giữa mặt: xác suất còn 0,5 nhưng xung quanh không có nền
  const model = plane(100, 100, (x, y) => (x >= 45 && x < 55 && y >= 30 && y < 40 ? 0.5 : x >= 10 && x < 90 ? 1 : 0));
  const out = cleanEdges(new Uint8ClampedArray(100 * 100).fill(200), 100, 100, model, plane(100, 100, () => 0), { x: 35, y: 20, w: 30, h: 30 });
  assert.equal(out[35 * 100 + 50], 200);
});

test('phần áo của chính người đó mà mô hình không nối chắc được thì không bị cắt', () => {
  // người 100×100: đầu và vai ở trên, vạt áo ở đáy nằm trong bề ngang người, nối qua dải mô hình phân vân
  const model = plane(100, 100, (x, y) => (x < 20 || x >= 80 ? 0 : y < 60 ? 1 : y < 80 ? 0.5 : x < 60 ? 1 : 0.5));
  const alpha = new Uint8ClampedArray(100 * 100).fill(200);
  const out = keepMainBody(alpha, model, { x: 35, y: 20, w: 30, h: 30 }, 100, 100, 0.7, 2);
  assert.equal(out[90 * 100 + 40], 200, 'vạt áo tách rời');
  assert.equal(out[70 * 100 + 40], 200, 'dải phân vân');
  assert.equal(out[90 * 100 + 70], 200, 'phần phân vân ở đáy');
});

// ảnh 100×100: đầu ở trên giữa, mặt nằm trong đầu
const face = { x: 42, y: 20, w: 16, h: 20 };
const head = (x: number, y: number) => x >= 40 && x < 60 && y >= 10 && y < 45;
const solid = () => new Uint8ClampedArray(100 * 100).fill(200);

test('thân nằm dưới mặt được giữ dù mô hình không nối chắc với đầu, kể cả khi rộng hơn đầu nhiều', () => {
  const model = plane(100, 100, (x, y) => (head(x, y) || (x >= 15 && x < 85 && y >= 55) ? 0.95 : x >= 45 && x < 55 && y >= 45 && y < 55 ? 0.4 : 0));
  const out = keepMainBody(solid(), model, face, 100, 100, 0.7, 2);
  for (const [x, y] of [[50, 80], [20, 80], [80, 60]]) assert.equal(out[y * 100 + x], 200, `${x},${y}`);
});

test('tay rời hai bên thân vừa được giữ cũng được giữ', () => {
  const model = plane(100, 100, (x, y) => (head(x, y) || (x >= 20 && x < 80 && y >= 55) || (x >= 22 && x < 26 && y >= 46 && y < 52) ? 0.95 : 0));
  assert.equal(keepMainBody(solid(), model, face, 100, 100, 0.7, 1)[48 * 100 + 23], 200);
});

test('tay người lạ nằm hẳn một bên vẫn bị bỏ dù thân người chính tách rời đầu', () => {
  const model = plane(100, 100, (x, y) => (head(x, y) || (x >= 30 && x < 70 && y >= 55) || (x >= 2 && x < 12 && y >= 20) ? 0.95 : 0));
  const out = keepMainBody(solid(), model, face, 100, 100, 0.7, 2);
  assert.equal(out[60 * 100 + 6], 0);
  assert.equal(out[60 * 100 + 50], 200);
});

// người ở giữa, mô hình chuyển dần quanh x = 20 và x = 80; mặt ở hàng 20..50
const sides = plane(100, 100, (x) => (x < 17 ? 0 : x < 23 ? (x - 17) / 6 : x < 77 ? 1 : x < 83 ? (83 - x) / 6 : 0));
const wideFace = { x: 30, y: 20, w: 40, h: 30 };
const skinOnly = (alpha: Uint8ClampedArray, hair = plane(100, 100, () => 0)) => skinEdges(alpha, 100, 100, sides, hair, wideFace);

test('viền má, cổ: nền mờ ngoài đường viền mô hình bị bỏ, trong người giữ nguyên', () => {
  const out = skinOnly(new Uint8ClampedArray(100 * 100).fill(220));
  assert.equal(out[45 * 100 + 16], 0);
  assert.equal(out[45 * 100 + 25], 255);
});

test('viền má, cổ: chỗ mờ mà mô hình chắc là người được lấp, mép và ngoài nền không bị nâng', () => {
  const out = skinOnly(new Uint8ClampedArray(100 * 100).fill(100));
  assert.equal(out[45 * 100 + 50], 255);
  assert.equal(out[45 * 100 + 16], 0);
  // x = 20: xác suất 0,5, đúng mép
  assert.ok(out[45 * 100 + 20] <= 100, String(out[45 * 100 + 20]));
});

test('viền má, cổ: quanh tóc, trên trán và xa dưới cổ không đụng tới, không sửa mảng đầu vào', () => {
  const alpha = new Uint8ClampedArray(100 * 100).fill(220);
  assert.equal(skinOnly(alpha, plane(100, 100, (x) => (x < 30 ? 1 : 0)))[45 * 100 + 16], 220);
  const out = skinOnly(alpha);
  assert.equal(out[10 * 100 + 16], 220);
  assert.equal(out[90 * 100 + 16], 220);
  assert.ok(alpha.every((v) => v === 220));
});

test('tay người đứng sau bị bỏ dù vai người chính rộng hơn ở phía dưới', () => {
  // người chính hình chữ T ngược: đầu hẹp phía trên, vai rộng suốt bề ngang ở đáy; tay lạ lơ lửng cạnh đầu
  const model = plane(100, 100, (x, y) => ((y < 70 && x >= 40 && x < 60) || y >= 70 ? 1 : y >= 30 && y < 55 && x >= 5 && x < 15 ? 1 : 0));
  const out = keepMainBody(new Uint8ClampedArray(100 * 100).fill(200), model, { x: 42, y: 20, w: 16, h: 20 }, 100, 100, 0.7, 2);
  assert.equal(out[40 * 100 + 10], 0);
  assert.equal(out[40 * 100 + 50], 200);
  assert.equal(out[85 * 100 + 10], 200);
});

