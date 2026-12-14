/**
 * Đọc và ghi mật độ điểm ảnh (DPI) trong tệp JPG và PNG, chỉ sửa phần đầu tệp nên dữ liệu ảnh giữ nguyên.
 * Canvas của trình duyệt không cho đặt DPI, nên phải ghi sau khi mã hóa.
 */

export interface ImageInfo {
  format: 'jpg' | 'png';
  width: number;
  height: number;
  /** null nếu tệp không ghi mật độ điểm ảnh */
  dpiX: number | null;
  dpiY: number | null;
}

type Bytes = Uint8Array<ArrayBuffer>;

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = (b: Uint8Array) => PNG_SIGNATURE.every((v, i) => b[i] === v);
const isJpeg = (b: Uint8Array) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
const unsupported = () => new Error('Chỉ hỗ trợ tệp JPG hoặc PNG.');

const view = (b: Uint8Array) => new DataView(b.buffer, b.byteOffset, b.byteLength);
const ascii = (b: Uint8Array, from: number, length: number) => String.fromCharCode(...b.subarray(from, from + length));
const round2 = (v: number) => Math.round(v * 100) / 100;

function join(parts: Uint8Array[]): Bytes {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

/* ---------- JPEG ---------- */

interface Segment {
  marker: number;
  start: number;
  end: number;
}

/** Các đoạn đầu tệp cho tới khi bắt đầu dữ liệu ảnh (SOS). */
function jpegSegments(b: Uint8Array): { list: Segment[]; rest: number } {
  const list: Segment[] = [];
  let at = 2;
  while (at + 4 <= b.length && b[at] === 0xff && b[at + 1] !== 0xda) {
    const end = at + 2 + view(b).getUint16(at + 2);
    list.push({ marker: b[at + 1], start: at, end });
    at = end;
  }
  return { list, rest: at };
}

const isJfif = (b: Uint8Array, s: Segment) => s.marker === 0xe0 && ascii(b, s.start + 4, 4) === 'JFIF';
const isExif = (b: Uint8Array, s: Segment) => s.marker === 0xe1 && ascii(b, s.start + 4, 4) === 'Exif';

function setJpegDpi(b: Uint8Array, dpi: number): Bytes {
  const app0 = new Uint8Array([0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 1 /* điểm trên inch */, 0, 0, 0, 0, 0, 0]);
  view(app0).setUint16(12, dpi);
  view(app0).setUint16(14, dpi);
  const { list, rest } = jpegSegments(b);
  // bỏ JFIF cũ và Exif: Exif nếu còn sẽ được nhiều phần mềm ưu tiên hơn JFIF
  const keep = list.filter((s) => !isJfif(b, s) && !isExif(b, s)).map((s) => b.subarray(s.start, s.end));
  return join([b.subarray(0, 2), app0, ...keep, b.subarray(rest)]);
}

function readJpeg(b: Uint8Array): ImageInfo {
  const info: ImageInfo = { format: 'jpg', width: 0, height: 0, dpiX: null, dpiY: null };
  const v = view(b);
  for (const s of jpegSegments(b).list) {
    if (isJfif(b, s)) {
      const unit = b[s.start + 11];
      const k = unit === 1 ? 1 : unit === 2 ? 2.54 : 0;
      if (k) {
        info.dpiX = round2(v.getUint16(s.start + 12) * k);
        info.dpiY = round2(v.getUint16(s.start + 14) * k);
      }
    }
    // đoạn SOF chứa kích thước ảnh (trừ DHT, JPG, DAC có mã nằm xen trong dải)
    if (s.marker >= 0xc0 && s.marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(s.marker)) {
      info.height = v.getUint16(s.start + 5);
      info.width = v.getUint16(s.start + 7);
    }
  }
  return info;
}

/* ---------- PNG ---------- */

const crc32 = (bytes: Uint8Array) => {
  let c = 0xffffffff;
  for (const b of bytes) {
    c ^= b;
    for (let i = 0; i < 8; i++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
};

function pngChunks(b: Uint8Array) {
  const list: { type: string; start: number; end: number }[] = [];
  for (let at = 8; at + 12 <= b.length; ) {
    const end = at + 12 + view(b).getUint32(at);
    list.push({ type: ascii(b, at + 4, 4), start: at, end });
    at = end;
  }
  return list;
}

function setPngDpi(b: Uint8Array, dpi: number): Bytes {
  const phys = new Uint8Array(21);
  const v = view(phys);
  const perMetre = Math.round(dpi / 0.0254);
  v.setUint32(0, 9);
  phys.set([0x70, 0x48, 0x59, 0x73], 4); // "pHYs"
  v.setUint32(8, perMetre);
  v.setUint32(12, perMetre);
  phys[16] = 1; // đơn vị: mét
  v.setUint32(17, crc32(phys.subarray(4, 17)));
  const parts: Uint8Array[] = [b.subarray(0, 8)];
  for (const c of pngChunks(b)) {
    if (c.type === 'pHYs' || c.type === 'eXIf') continue;
    parts.push(b.subarray(c.start, c.end));
    if (c.type === 'IHDR') parts.push(phys);
  }
  return join(parts);
}

function readPng(b: Uint8Array): ImageInfo {
  const info: ImageInfo = { format: 'png', width: 0, height: 0, dpiX: null, dpiY: null };
  const v = view(b);
  for (const c of pngChunks(b)) {
    if (c.type === 'IHDR') {
      info.width = v.getUint32(c.start + 8);
      info.height = v.getUint32(c.start + 12);
    }
    if (c.type === 'pHYs' && b[c.start + 16] === 1) {
      // PNG chỉ lưu số nguyên điểm trên mét, nên làm tròn về DPI nguyên khi lệch không đáng kể
      const toDpi = (perMetre: number) => {
        const dpi = perMetre * 0.0254;
        return Math.abs(dpi - Math.round(dpi)) < 0.02 ? Math.round(dpi) : round2(dpi);
      };
      info.dpiX = toDpi(v.getUint32(c.start + 8));
      info.dpiY = toDpi(v.getUint32(c.start + 12));
    }
  }
  return info;
}

/* ---------- Chung ---------- */

export function setDpi(bytes: Uint8Array, dpi: number): Bytes {
  if (isJpeg(bytes)) return setJpegDpi(bytes, dpi);
  if (isPng(bytes)) return setPngDpi(bytes, dpi);
  throw unsupported();
}

export function readImageInfo(bytes: Uint8Array): ImageInfo {
  if (isJpeg(bytes)) return readJpeg(bytes);
  if (isPng(bytes)) return readPng(bytes);
  throw unsupported();
}

/** Đọc lại tệp đã tạo và báo lỗi nếu sai kích thước hoặc sai DPI, để không giao tệp hỏng cho khách. */
export function assertImage(bytes: Uint8Array, expected: { width: number; height: number; dpi: number }) {
  const info = readImageInfo(bytes);
  if (info.width !== expected.width || info.height !== expected.height) {
    throw new Error(`Tệp ra ${info.width}×${info.height} px, cần ${expected.width}×${expected.height} px.`);
  }
  if (info.dpiX !== expected.dpi || info.dpiY !== expected.dpi) {
    throw new Error(`Tệp ghi ${info.dpiX}×${info.dpiY} DPI, cần ${expected.dpi} DPI.`);
  }
  return info;
}
