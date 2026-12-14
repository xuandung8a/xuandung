import { PHOTO_SIZES, type PrintSize } from '../print/sizes.ts';

/** mã màu nền (có sẵn hoặc do admin thêm), hoặc 'original' để giữ nền gốc */
export type BgChoice = string;

export type SizeOption = PrintSize;

export interface DocType {
  id: string;
  name: string;
  sizes: SizeOption[];
  desc: string;
  /** ảnh minh họa có sẵn trong thư mục public */
  sample: string;
  /** ảnh nhỏ riêng cho khung chọn bên trái (nếu có), mặc định dùng sample */
  thumb?: string;
  /** ảnh nhỏ gần vuông/ngang: cho hiển thị to hơn để lấp khoảng trống */
  thumbBig?: boolean;
  /** ảnh chân dung mẫu dùng trong khung ảnh (nếu có), mặc định dùng ảnh chung */
  frame?: string;
  /** nền mặc định theo loại giấy tờ */
  bg: Exclude<BgChoice, 'original'>;
  /** tên gọi khác, dùng khi trang khác gửi sang bằng ?type=... */
  aliases: string[];
}

export const BG_OPTIONS: Record<string, { label: string; color: string; hidden?: boolean }> = {
  white: { label: 'Trắng', color: '#FFFFFF' },
  // trắng ngà dịu như ảnh chụp ở tiệm
  studio: { label: 'Trắng studio', color: '#F5F5F5' },
  blue: { label: 'Xanh', color: '#3F82C6' },
  gray: { label: 'Xám nhạt', color: '#E4E7EB' },
  red: { label: 'Đỏ', color: '#BE1E2D' },
  sky: { label: 'Xanh nhạt', color: '#7CBDF0' },
  cream: { label: 'Kem nhạt', color: '#F5EFE0' },
  // màu người dùng tự chọn, không hiện trong danh sách thẻ
  custom: { label: 'Màu tùy chọn', color: '#EEEEEE' },
};

/** trang phục admin đang ẩn */
export const HIDDEN_OUTFITS = new Set<string>();

const BASE_DOCS: DocType[] = [
  {
    id: 'cccd',
    name: 'Ảnh căn cước công dân',
    sizes: [
      PHOTO_SIZES.s3x4,
      PHOTO_SIZES.s4x6,
    ],
    desc: 'Làm căn cước công dân và thủ tục hành chính.',
    sample: '/doc-cccd-mau.webp',
    thumb: '/cccd-the-doc.webp',
    bg: 'white',
    aliases: ['ảnh cccd / căn cước', 'ảnh cccd', 'cccd', 'căn cước', 'thẻ tạm trú', 'work permit', 'ảnh thi thpt'],
  },
  {
    id: 'passport',
    name: 'Ảnh hộ chiếu',
    sizes: [PHOTO_SIZES.s4x6],
    desc: 'Cấp mới và gia hạn hộ chiếu, nền trắng.',
    sample: '/doc-passport-mau.webp',
    thumb: '/ho-chieu-the-doc.webp',
    frame: '/khung-ho-chieu.png',
    bg: 'white',
    aliases: ['ảnh hộ chiếu', 'hộ chiếu', 'passport'],
  },
  {
    id: 'visa',
    name: 'Ảnh Visa',
    sizes: [
      PHOTO_SIZES.s35x45,
      PHOTO_SIZES.us2x2in,
      PHOTO_SIZES.s33x48,
      PHOTO_SIZES.s5x7,
    ],
    desc: 'Visa Schengen, Nhật, Hàn, Mỹ và nhiều nước khác.',
    sample: '/doc-visa.jpg',
    thumb: '/visa-the-doc.webp',
    frame: '/khung-visa.png',
    bg: 'white',
    aliases: ['ảnh visa', 'visa'],
  },
  {
    id: 'staff',
    name: 'Ảnh nhân viên',
    sizes: [PHOTO_SIZES.s3x4],
    desc: 'Thẻ nhân viên, thẻ ra vào, hồ sơ nhân sự.',
    sample: '/doc-nhan-vien-mau.png',
    frame: '/khung-nhan-vien.png',
    bg: 'white',
    aliases: ['ảnh nhân viên', 'thẻ nhân viên', 'ảnh lao động'],
  },
  {
    id: 'job',
    name: 'Ảnh hồ sơ xin việc',
    sizes: [PHOTO_SIZES.s4x6],
    desc: 'CV, sơ yếu lý lịch, hồ sơ ứng tuyển.',
    sample: '/doc-cv-mau.png',
    thumbBig: true,
    frame: '/khung-ho-so-xin-viec.png',
    bg: 'white',
    aliases: ['ảnh hồ sơ xin việc', 'ảnh xin việc', 'cv', 'sơ yếu lý lịch'],
  },
  {
    id: 'student-hs',
    name: 'Ảnh thẻ học sinh',
    sizes: [PHOTO_SIZES.s3x4],
    desc: 'Thẻ học sinh, hồ sơ nhập học các cấp.',
    sample: '/doc-the-hoc-sinh-mau.webp',
    thumb: '/the-hoc-sinh-the-doc.webp',
    frame: '/khung-the-hoc-sinh.png',
    bg: 'white',
    aliases: ['thẻ học sinh', 'ảnh thẻ học sinh', 'student', 'ảnh học sinh'],
  },
  {
    id: 'student-sv',
    name: 'Ảnh thẻ sinh viên',
    sizes: [PHOTO_SIZES.s3x4],
    desc: 'Thẻ sinh viên, hồ sơ nhập học đại học, du học.',
    sample: '/doc-the-sinh-vien-mau.webp',
    thumb: '/the-sinh-vien-the-doc.webp',
    frame: '/khung-the-sinh-vien.png',
    bg: 'white',
    aliases: ['thẻ sinh viên', 'ảnh thẻ sinh viên', 'ảnh đại học', 'ảnh du học', 'ảnh thẻ học sinh / sinh viên'],
  },
  {
    id: 'driver',
    name: 'Ảnh giấy phép lái xe',
    sizes: [PHOTO_SIZES.s3x4],
    desc: 'Đổi và cấp giấy phép lái xe, nền xanh.',
    sample: '/doc-gplx-mau.webp',
    thumb: '/gplx-the-doc.webp',
    frame: '/khung-gplx.png',
    bg: 'blue',
    aliases: ['giấy phép lái xe', 'gplx', 'bằng lái'],
  },
  {
    id: 'health',
    name: 'Ảnh khám sức khỏe',
    sizes: [PHOTO_SIZES.s4x6],
    desc: 'Giấy khám sức khỏe, hồ sơ xin việc, học tập, lái xe.',
    sample: '/doc-kham-suc-khoe-mau.png',
    frame: '/khung-kham-suc-khoe.png',
    bg: 'white',
    aliases: ['ảnh khám sức khỏe', 'khám sức khỏe', 'giấy khám sức khỏe'],
  },
  {
    id: '3x4',
    name: 'Ảnh 3×4',
    sizes: [PHOTO_SIZES.s3x4],
    desc: 'Kích thước phổ biến cho hồ sơ giấy tờ.',
    sample: '/3x4.png',
    bg: 'white',
    aliases: ['ảnh 3x4', '3x4', '3x4 cm'],
  },
  {
    id: '4x6',
    name: 'Ảnh 4×6',
    sizes: [PHOTO_SIZES.s4x6],
    desc: 'Kích thước lớn hơn cho hồ sơ và thẻ.',
    sample: '/id_4x6_photo.png',
    bg: 'white',
    aliases: ['ảnh 4x6', '4x6', '4x6 cm'],
  },
];

/** Các kích thước phổ biến, thêm vào mọi loại ảnh để người dùng chọn. */
const { s2x3, s3x4, s4x4, s4x6, s5x5, s35x45, s51x51 } = PHOTO_SIZES;
const COMMON_SIZES: SizeOption[] = [s2x3, s3x4, s4x4, s4x6, s5x5, s35x45, s51x51];

/** Mục "Kích thước ảnh": chọn xong sẽ hiện danh sách các kích thước để lấy. */
const SIZE_DOC: DocType = {
  id: 'size',
  name: 'Kích thước ảnh',
  sizes: COMMON_SIZES,
  desc: 'Chọn kích thước ảnh thẻ theo nhu cầu, nền trắng.',
  sample: '/3x4.png',
  bg: 'white',
  aliases: ['kích thước ảnh', 'kich thuoc anh'],
};

/** Các loại ảnh thẻ trong nước đều cho chọn 3×4, 4×6 hoặc 2×3 cm như căn cước công dân. */
const TWO_SIZES: SizeOption[] = [PHOTO_SIZES.s3x4, PHOTO_SIZES.s4x6, PHOTO_SIZES.s2x3];
const FIXED_SIZE_IDS = ['visa', 'passport', '3x4', '4x6'];

export const DOC_TYPES: DocType[] = [...BASE_DOCS, SIZE_DOC].map((doc) => {
  if (doc.id === 'size' || FIXED_SIZE_IDS.includes(doc.id)) return doc;
  const own = doc.sizes[0];
  const rest = TWO_SIZES.filter((s) => s !== own);
  return { ...doc, sizes: [own, ...rest] };
});

export function findDocByName(name: string): DocType | undefined {
  const q = name.trim().toLowerCase();
  if (!q) return undefined;
  return DOC_TYPES.find((d) => d.id === q || d.name.toLowerCase() === q || d.aliases.includes(q));
}
