import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PAPER_SIZES, PHOTO_SIZES, PRINT_DPI, cmToPx, customSize, effectiveDpi, inchToPx, sizeToPx } from '../../src/features/print/sizes.ts';
import { DOC_TYPES } from '../../src/features/upload/docTypes.ts';

test('mặc định 300 DPI', () => {
  assert.equal(PRINT_DPI, 300);
});

test('các khổ mặc định ra đúng số điểm ảnh ở 300 DPI', () => {
  assert.deepEqual(sizeToPx(PHOTO_SIZES.s2x3), { w: 236, h: 354 });
  assert.deepEqual(sizeToPx(PHOTO_SIZES.s3x4), { w: 354, h: 472 });
  assert.deepEqual(sizeToPx(PHOTO_SIZES.s4x6), { w: 472, h: 709 });
  assert.deepEqual(sizeToPx(PHOTO_SIZES.s35x45), { w: 413, h: 531 });
  assert.deepEqual(sizeToPx(PHOTO_SIZES.s5x5), { w: 591, h: 591 });
});

test('công thức pixels = cm / 2.54 * DPI', () => {
  assert.equal(cmToPx(2.54), 300);
  assert.equal(cmToPx(2.54, 600), 600);
  assert.equal(cmToPx(10), 1181);
  assert.equal(cmToPx(15), 1772);
});

test('4×6 cm khác 4×6 inch', () => {
  assert.deepEqual({ w: inchToPx(4), h: inchToPx(6) }, { w: 1200, h: 1800 });
  assert.notDeepEqual(sizeToPx(PHOTO_SIZES.s4x6), { w: inchToPx(4), h: inchToPx(6) });
});

test('giấy in 10×15 cm tính theo cm', () => {
  assert.deepEqual(sizeToPx(PAPER_SIZES.p10x15), { w: 1181, h: 1772 });
});

test('ảnh visa Mỹ 2×2 inch là 600×600 và không được ghi nhãn 5×5 cm', () => {
  assert.deepEqual(sizeToPx(PHOTO_SIZES.us2x2in), { w: 600, h: 600 });
  assert.doesNotMatch(PHOTO_SIZES.us2x2in.label, /5×5 cm/);
});

test('thêm được khổ tùy chỉnh, từ chối số vô lý', () => {
  assert.deepEqual(customSize(33, 48), { label: '33×48 mm', wMm: 33, hMm: 48 });
  for (const [w, h] of [[0, 40], [30, -1], [Number.NaN, 40], [30, 1000]]) assert.throws(() => customSize(w, h), RangeError);
});

test('độ phân giải thật của ảnh gốc so với khổ in', () => {
  assert.equal(Math.round(effectiveDpi(472, 40)), 300);
  assert.equal(Math.round(effectiveDpi(236, 40)), 150);
});

test('mọi loại ảnh lấy khổ từ cấu hình chung, không có khổ trùng trong một danh sách', () => {
  const known = new Set<object>(Object.values(PHOTO_SIZES));
  for (const doc of DOC_TYPES) {
    for (const s of doc.sizes) assert.ok(known.has(s), `${doc.id}: ${s.label} không lấy từ cấu hình`);
    const dims = doc.sizes.map((s) => `${s.wMm}x${s.hMm}`);
    assert.equal(new Set(dims).size, dims.length, `${doc.id} có khổ trùng`);
  }
});
