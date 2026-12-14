// Giữ nguyên hành vi cắt khung đang có: đúng tỉ lệ của khổ in (không kéo giãn) và không cắt mất đầu, vai.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { autoCrop, cropRect, headRatio } from '../../src/features/upload/imageTools.ts';
import { PHOTO_SIZES, sizeToPx } from '../../src/features/print/sizes.ts';

const SOURCE = { w: 1200, h: 1600 };
const FACE = { x: 460, y: 450, w: 280, h: 360 };

for (const size of Object.values(PHOTO_SIZES)) {
  for (const strict of [false, true]) {
    test(`${size.label}${strict ? ' (hộ chiếu, visa)' : ''}: đúng tỉ lệ, đủ đầu và vai`, () => {
      const out = sizeToPx(size);
      const aspect = out.w / out.h;
      const r = cropRect(autoCrop(SOURCE.w, SOURCE.h, aspect, FACE, headRatio(strict)), aspect, { zoom: 1, ox: 0, oy: 0 }, SOURCE.w, SOURCE.h);
      // cùng một hệ số thu phóng cho hai chiều nên khuôn mặt không méo
      assert.ok(Math.abs(out.w / r.w - out.h / r.h) < 1e-9);
      const hairTop = FACE.y - FACE.h * 0.45;
      const chin = FACE.y + FACE.h;
      assert.ok(r.y < hairTop, 'cắt mất đỉnh đầu');
      assert.ok(r.y + r.h > chin + FACE.h * 0.25, 'cắt mất cổ và vai');
      assert.ok(r.x < FACE.x - FACE.w * 0.1 && r.x + r.w > FACE.x + FACE.w * 1.1, 'cắt vào hai bên đầu');
    });
  }
}
