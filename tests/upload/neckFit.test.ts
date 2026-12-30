import assert from 'node:assert/strict';
import { test } from 'node:test';
import { measureNeck } from '../../src/features/upload/neckFit.ts';

/** Dựng mặt nạ cổ giả: cổ rộng `nw`, đáy lệch `slope` (điểm ảnh mỗi hàng), loe ra thành vai từ hàng `flareAt`. */
function neckMask(w: number, h: number, cx: number, chin: number, nw: number, slope: number, flareAt = Infinity) {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = chin; y < h; y++) {
    const c = cx + slope * (y - chin);
    const half = y < flareAt ? nw / 2 : nw / 2 + (y - flareAt) * 1.5;
    for (let x = Math.round(c - half); x <= Math.round(c + half); x++) if (x >= 0 && x < w) data[(y * w + x) * 4 + 3] = 255;
  }
  return data;
}
const face = { cx: 400, chin: 300, faceW: 300, faceH: 380 };

test('đo đúng bề rộng cổ của từng người: cổ hẹp và cổ rộng cho số khác nhau', () => {
  const narrow = measureNeck({ data: neckMask(800, 700, 400, 300, 120, 0), w: 800, h: 700, ...face });
  const wide = measureNeck({ data: neckMask(800, 700, 400, 300, 200, 0), w: 800, h: 700, ...face });
  assert.ok(narrow && wide);
  assert.ok(Math.abs(narrow.width - 121) <= 3, `hẹp ${narrow.width}`);
  assert.ok(Math.abs(wide.width - 201) <= 3, `rộng ${wide.width}`);
  assert.ok(wide.width > narrow.width * 1.5);
});

test('đo độ nghiêng và tâm cổ khi đầu nghiêng', () => {
  const g = measureNeck({ data: neckMask(800, 700, 400, 300, 150, 0.1), w: 800, h: 700, ...face });
  assert.ok(g);
  assert.ok(Math.abs(g.tilt - Math.atan(0.1)) < 0.02, `tilt ${g.tilt}`);
  assert.ok(Math.abs(g.cx - (400 + 0.1 * 0.1 * 380)) < 4, `cx ${g.cx}`);
  const straight = measureNeck({ data: neckMask(800, 700, 400, 300, 150, 0), w: 800, h: 700, ...face });
  assert.ok(straight && Math.abs(straight.tilt) < 0.01);
});

test('chiều cao cổ lộ ra theo chỗ cổ loe thành vai: cổ ngắn khác cổ dài', () => {
  const short = measureNeck({ data: neckMask(800, 700, 400, 300, 150, 0, 300 + 0.15 * 380), w: 800, h: 700, ...face });
  const long = measureNeck({ data: neckMask(800, 700, 400, 300, 150, 0, 300 + 0.4 * 380), w: 800, h: 700, ...face });
  assert.ok(short && long);
  assert.ok(long.height > short.height + 0.1 * 380, `ngắn ${short.height} dài ${long.height}`);
});

test('mặt nạ trống thì không đoán bừa', () => {
  assert.equal(measureNeck({ data: new Uint8ClampedArray(800 * 700 * 4), w: 800, h: 700, ...face }), null);
});

import { fitNeck, type NeckLandmarks } from '../../src/features/upload/neckFit.ts';

/** Dựng người giả: cổ rộng `nw` nghiêng `slope`, hàm rộng `jaw`, đến `shoulderAt` thì da loe thành vai rộng khắp khung. */
function person(nw: number, slope: number, shoulderAt: number, jaw = 340) {
  const chin = { x: 400, y: 300 };
  const skin = (x: number, y: number) => {
    if (y < chin.y) return Math.abs(x - 400) < jaw / 2;
    const c = 400 + slope * (y - chin.y);
    if (y < shoulderAt) return Math.abs(x - c) <= nw / 2;
    return Math.abs(x - c) <= nw / 2 + (y - shoulderAt) * 3;
  };
  const lm: NeckLandmarks = {
    jaw: [],
    chin,
    gonionL: { x: 400 - jaw / 2, y: 260 },
    gonionR: { x: 400 + jaw / 2, y: 260 },
    forehead: { x: 400, y: -60 },
  };
  return { skin, lm };
}

test('fitNeck: cổ hẹp và cổ rộng cho bề rộng khác nhau, không bị ép về trần', () => {
  const a = person(150, 0, 600);
  const b = person(250, 0, 600);
  const na = fitNeck(a.skin, a.lm, 360, 420);
  const nb = fitNeck(b.skin, b.lm, 360, 420);
  assert.ok(!na.fallback && !nb.fallback, `${na.reasons} ${nb.reasons}`);
  assert.ok(Math.abs(na.width - 150) <= 4 && Math.abs(nb.width - 250) <= 4, `${na.width} ${nb.width}`);
});

test('fitNeck: đo độ nghiêng thật, kể cả lớn hơn 8 độ', () => {
  const p = person(160, 0.2, 650); // khoảng 11 độ
  p.lm.forehead = { x: 400 - 0.2 * 360, y: -60 };
  const n = fitNeck(p.skin, p.lm, 360, 420);
  assert.ok(Math.abs(n.tilt - Math.atan(0.2)) < 0.02, `tilt ${n.tilt}`);
});

test('fitNeck: chân cổ theo chỗ da loe thành vai (cổ ngắn khác cổ dài)', () => {
  const s = person(160, 0, 300 + 0.25 * 420);
  const l = person(160, 0, 300 + 0.5 * 420);
  const ns = fitNeck(s.skin, s.lm, 360, 420);
  const nl = fitNeck(l.skin, l.lm, 360, 420);
  assert.ok(nl.height > ns.height + 0.1 * 420, `${ns.height} ${nl.height}`);
});

test('fitNeck: da tràn ra vai ngay dưới hàm thì dự phòng và nêu lý do, không đoán bừa', () => {
  const p = person(160, 0, 305, 300); // loe quá sớm, mặt nạ da phủ cả vai
  const n = fitNeck(p.skin, p.lm, 360, 420);
  assert.ok(n.fallback);
  assert.ok(n.reasons.length > 0);
});

test('fitNeck: cổ đo ra rộng quá so với hàm thì giảm tin cậy và ghi lý do', () => {
  const p = person(330, 0, 700, 340);
  const n = fitNeck(p.skin, p.lm, 360, 420);
  assert.ok(n.reasons.some((r) => r.startsWith('neck/jaw-width-ratio')), n.reasons.join());
  assert.ok(n.confidence < 0.5);
});

// ── hồi quy giai đoạn 3 ──

test('hồi quy 040: cổ hẹp mà hai mép sát tóc thì đánh dấu bị tóc che (bề rộng chỉ là cận dưới)', () => {
  const p = person(150, 0, 600);
  const hair = (x: number, y: number) => y > 300 && (x < 400 - 75 || x > 400 + 75) && Math.abs(x - 400) < 200;
  const n = fitNeck(p.skin, p.lm, 360, 420, hair);
  assert.ok(n.occludedL && n.occludedR, `${n.occludedL} ${n.occludedR}`);
  assert.ok(n.reasons.includes('left-neck-edge-hidden-by-hair'));
});

test('hồi quy 035: cổ đủ rộng sát tóc thì không coi là bị che (giữ cải thiện cũ)', () => {
  const p = person(250, 0, 600); // 250 > 0.55 * 360
  const hair = (x: number, y: number) => y > 300 && Math.abs(x - 400) >= 125 && Math.abs(x - 400) < 200;
  const n = fitNeck(p.skin, p.lm, 360, 420, hair);
  assert.ok(!n.occludedL && !n.occludedR);
});

test('hồi quy 099/102: người cởi trần (da tràn khỏi hai góc hàm ngay dưới cằm) phải dự phòng, ghi lý do, không đoán bề rộng', () => {
  const chin = { x: 400, y: 300 };
  const skin = (x: number, y: number) => (y < 300 ? Math.abs(x - 400) < 170 : Math.abs(x - 400) < 450);
  const lm: NeckLandmarks = { jaw: [], chin, gonionL: { x: 230, y: 260 }, gonionR: { x: 570, y: 260 }, forehead: { x: 400, y: -60 } };
  const n = fitNeck(skin, lm, 360, 420);
  assert.ok(n.fallback);
  assert.equal(n.width, 0);
  assert.equal(n.tilt, 0, 'dự phòng không xoay');
  assert.deepEqual(n.reasons, ['skin-mask-overflows-jaw']);
});

test('hồi quy 029/031: không có da dưới cằm (tóc, áo tối che) thì dự phòng với lý do rõ ràng', () => {
  const none = fitNeck(() => false, person(150, 0, 600).lm, 360, 420);
  assert.ok(none.fallback);
  assert.deepEqual(none.reasons, ['no-skin']);
});

test('hồi quy 028: vệt da rất hẹp so với hàm (tai nghe, dây che cổ) bị loại, không ép thành cổ', () => {
  const p = person(60, 0.35, 600);
  const n = fitNeck(p.skin, p.lm, 360, 420);
  assert.ok(n.fallback);
  assert.ok(n.reasons.some((r) => r.startsWith('neck/jaw-width-ratio')) || n.reasons.includes('extreme-tilt'));
});

test('mức tin cậy: số đo sạch cho tin cậy cao; ảnh quá hẹp so với hàm bị đánh dấu để không co mạnh', () => {
  const clean = person(220, 0, 650);
  const n = fitNeck(clean.skin, clean.lm, 360, 420);
  assert.ok(!n.fallback && n.confidence >= 0.8 && n.segConfidence >= 0.8, `${n.confidence} ${n.segConfidence}`);
  const thin = fitNeck(person(100, 0, 650).skin, person(100, 0, 650).lm, 360, 420);
  assert.ok(thin.reasons.some((r) => r.startsWith('neck/jaw-width-ratio')), thin.reasons.join());
});
