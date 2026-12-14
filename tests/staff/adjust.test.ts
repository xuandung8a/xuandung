import assert from 'node:assert/strict';
import { test } from 'node:test';
import { adjustRgba, NO_ADJUST } from '../../src/features/staff/adjust.ts';

/** Ảnh 6×6: nửa trái xám 90, nửa phải xám 160, hàng cuối trong suốt. */
const edge = () => {
  const d = new Uint8ClampedArray(6 * 6 * 4);
  for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) d.set(x < 3 ? [90, 90, 90, y < 5 ? 255 : 0] : [160, 160, 160, y < 5 ? 255 : 0], (y * 6 + x) * 4);
  return d;
};
const at = (d: Uint8ClampedArray, x: number, y: number) => d[(y * 6 + x) * 4];

test('không chỉnh gì thì ảnh giữ nguyên', () => {
  const d = edge();
  adjustRgba(d, 6, 6, NO_ADJUST);
  assert.deepEqual(d, edge());
});

test('làm nét tăng chênh lệch ở đường viền, không đụng mảng phẳng và độ trong suốt', () => {
  const d = edge();
  adjustRgba(d, 6, 6, { ...NO_ADJUST, sharpness: 1 });
  assert.ok(at(d, 2, 2) < 90 && at(d, 3, 2) > 160);
  assert.equal(at(d, 0, 2), 90);
  assert.equal(d[5 * 6 * 4 + 3], 0);
});

test('kéo vùng tối làm sáng chỗ tối nhiều hơn chỗ sáng', () => {
  const d = edge();
  adjustRgba(d, 6, 6, { ...NO_ADJUST, shadows: 1 });
  assert.ok(at(d, 0, 0) - 90 > at(d, 5, 0) - 160);
});
