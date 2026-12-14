import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { assertImage, readImageInfo, setDpi } from '../../src/features/print/metadata.ts';

// sharp (libvips) đóng vai bộ mã hóa và bộ đọc metadata độc lập với mã của dự án
const sharp = createRequire(import.meta.url)('sharp');

const blank = (w: number, h: number) => sharp({ create: { width: w, height: h, channels: 3, background: '#ffffff' } });
const jpeg = async (w = 354, h = 472): Promise<Uint8Array> => new Uint8Array(await blank(w, h).jpeg().toBuffer());
const png = async (w = 354, h = 472): Promise<Uint8Array> => new Uint8Array(await blank(w, h).png().toBuffer());

/** Bỏ khối APP0 để giả lập trình duyệt xuất JPEG không có phần đầu JFIF. */
function withoutApp0(bytes: Uint8Array) {
  if (bytes[2] !== 0xff || bytes[3] !== 0xe0) return bytes;
  const len = (bytes[4] << 8) | bytes[5];
  return new Uint8Array([...bytes.subarray(0, 2), ...bytes.subarray(4 + len)]);
}

for (const [name, make] of [['jpg', jpeg], ['png', png]] as const) {
  test(`${name}: ghi 300 DPI, bộ đọc độc lập thấy đúng DPI và kích thước`, async () => {
    const out = setDpi(await make(), 300);
    const meta = await sharp(Buffer.from(out)).metadata();
    assert.equal(meta.density, 300);
    assert.equal(meta.width, 354);
    assert.equal(meta.height, 472);
  });

  test(`${name}: ghi đè DPI cũ chứ không chồng thêm`, async () => {
    const twice = setDpi(setDpi(await make(), 72), 300);
    assert.equal((await sharp(Buffer.from(twice)).metadata()).density, 300);
    assert.equal(twice.length, setDpi(await make(), 300).length);
  });

  test(`${name}: ảnh sau khi ghi vẫn giải mã được, điểm ảnh không đổi`, async () => {
    const before = await make(40, 50);
    const raw = (b: Uint8Array) => sharp(Buffer.from(b)).raw().toBuffer();
    assert.deepEqual(await raw(setDpi(before, 300)), await raw(before));
  });

  test(`${name}: đọc lại được kích thước và DPI`, async () => {
    assert.deepEqual(readImageInfo(setDpi(await make(472, 709), 300)), { format: name, width: 472, height: 709, dpiX: 300, dpiY: 300 });
  });
}

test('jpg không có phần đầu JFIF vẫn được ghi DPI', async () => {
  const out = setDpi(withoutApp0(await jpeg()), 300);
  assert.equal((await sharp(Buffer.from(out)).metadata()).density, 300);
});

test('jpg có sẵn Exif ghi DPI khác thì bộ đọc vẫn thấy DPI mới', async () => {
  const exif: Uint8Array = new Uint8Array(await blank(40, 50).jpeg().withMetadata({ density: 72 }).toBuffer());
  assert.equal((await sharp(Buffer.from(setDpi(exif, 300))).metadata()).density, 300);
});

test('tệp không phải JPG hay PNG thì báo lỗi, không im lặng bỏ qua', () => {
  assert.throws(() => setDpi(new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]), 300), /JPG|PNG/);
  assert.throws(() => readImageInfo(new Uint8Array(16)), /JPG|PNG/);
});

test('kiểm tra đầu ra: sai kích thước hoặc sai DPI thì báo lỗi', async () => {
  const good = setDpi(await jpeg(354, 472), 300);
  assert.doesNotThrow(() => assertImage(good, { width: 354, height: 472, dpi: 300 }));
  assert.throws(() => assertImage(good, { width: 354, height: 473, dpi: 300 }), /354×472/);
  assert.throws(() => assertImage(setDpi(good, 72), { width: 354, height: 472, dpi: 300 }), /DPI/);
});
