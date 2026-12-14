import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cutGuides, planSheet, type Rect, type SheetPlan } from '../../src/features/print/layout.ts';
import { PHOTO_SIZES } from '../../src/features/print/sizes.ts';

const overlap = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const rects = (p: SheetPlan): Rect[] => p.slots.map((s) => ({ ...s, w: p.photo.w, h: p.photo.h }));

test('số ảnh tối đa trên giấy 10×15 cm (lề 3 mm, cách 2 mm)', () => {
  const count = (s: (typeof PHOTO_SIZES)[keyof typeof PHOTO_SIZES]) => planSheet({ photo: s }).slots.length;
  assert.equal(count(PHOTO_SIZES.s2x3), 18);
  assert.equal(count(PHOTO_SIZES.s3x4), 9);
  assert.equal(count(PHOTO_SIZES.s4x6), 4);
});

test('tự chọn giấy dọc hay ngang để xếp được nhiều ảnh nhất', () => {
  const small = planSheet({ photo: PHOTO_SIZES.s2x3 });
  assert.equal(small.orientation, 'landscape');
  assert.deepEqual([small.widthPx, small.heightPx], [1772, 1181]);
  const mid = planSheet({ photo: PHOTO_SIZES.s3x4 });
  assert.equal(mid.orientation, 'portrait');
  assert.deepEqual([mid.widthPx, mid.heightPx], [1181, 1772]);
});

test('mỗi ảnh giữ đúng kích thước vật lý, nằm trong lề và không đè nhau', () => {
  for (const photo of Object.values(PHOTO_SIZES)) {
    const p = planSheet({ photo, gapMm: 2, marginMm: 3 });
    assert.ok(p.slots.length > 0, photo.label);
    assert.deepEqual(p.photo, { w: Math.round((photo.wMm / 25.4) * 300), h: Math.round((photo.hMm / 25.4) * 300) });
    const list = rects(p);
    for (const [i, a] of list.entries()) {
      assert.ok(a.x >= p.marginPx && a.y >= p.marginPx && a.x + a.w <= p.widthPx - p.marginPx && a.y + a.h <= p.heightPx - p.marginPx, `${photo.label}: tràn lề`);
      assert.ok(Number.isInteger(a.x) && Number.isInteger(a.y));
      for (const b of list.slice(i + 1)) assert.ok(!overlap(a, b), `${photo.label}: đè ảnh`);
    }
  }
});

test('khoảng cách giữa hai ảnh đúng bằng số mm đã chọn', () => {
  const p = planSheet({ photo: PHOTO_SIZES.s3x4, gapMm: 5 });
  assert.equal(p.slots[1].x - p.slots[0].x - p.photo.w, 59); // 5 mm ở 300 DPI
  assert.equal(p.slots[p.cols].y - p.slots[0].y - p.photo.h, 59);
});

test('lưới ảnh được căn giữa trang', () => {
  const p = planSheet({ photo: PHOTO_SIZES.s4x6 });
  const last = p.slots[p.slots.length - 1];
  assert.ok(Math.abs(p.slots[0].x - (p.widthPx - last.x - p.photo.w)) <= 1);
  assert.ok(Math.abs(p.slots[0].y - (p.heightPx - last.y - p.photo.h)) <= 1);
});

test('ảnh to hơn giấy thì trả về 0 ảnh', () => {
  assert.equal(planSheet({ photo: { label: 'to', wMm: 160, hMm: 160 } }).slots.length, 0);
});

test('lề hoặc khoảng cách âm thì báo lỗi', () => {
  assert.throws(() => planSheet({ photo: PHOTO_SIZES.s3x4, gapMm: -1 }), RangeError);
  assert.throws(() => planSheet({ photo: PHOTO_SIZES.s3x4, marginMm: -1 }), RangeError);
});

test('vạch cắt không bao giờ đè lên ảnh và nằm trong trang', () => {
  for (const photo of Object.values(PHOTO_SIZES)) {
    for (const [gapMm, marginMm] of [[2, 3], [0, 3], [2, 0], [0, 0], [5, 8]]) {
      const p = planSheet({ photo, gapMm, marginMm });
      for (const g of cutGuides(p)) {
        assert.ok(g.x >= 0 && g.y >= 0 && g.w > 0 && g.h > 0 && g.x + g.w <= p.widthPx && g.y + g.h <= p.heightPx, `${photo.label} ${gapMm}/${marginMm}: ra ngoài trang`);
        for (const r of rects(p)) assert.ok(!overlap(g, r), `${photo.label} ${gapMm}/${marginMm}: vạch đè ảnh`);
      }
    }
  }
});

test('có khe hở thì mỗi ảnh có viền mảnh để cắt trên nền trắng', () => {
  const p = planSheet({ photo: PHOTO_SIZES.s3x4 });
  const s = p.slots[0];
  assert.ok(cutGuides(p).some((g) => g.x === s.x - 1 && g.y === s.y - 1 && g.w === p.photo.w + 2 && g.h === 1));
});
