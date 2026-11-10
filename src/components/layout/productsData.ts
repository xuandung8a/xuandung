export type MenuLink = { label: string; to: string };

export const services: { title: string; text: string; to: string }[] = [
  { title: 'Tạo ảnh thẻ online', text: 'Tách nền, chuẩn hóa ICAO, tải file ngay', to: '/upload' },
  { title: 'In ảnh và giao tận nơi', text: 'In ảnh thẻ chất lượng cao, giao trong ngày', to: '/loai-anh' },
  { title: 'Giải pháp doanh nghiệp', text: 'API và xử lý ảnh hàng loạt cho trường học, tổ chức', to: '/business' },
];

export const tools: MenuLink[] = [
  { label: 'Chỉnh sửa ảnh: đổi nền, cân chỉnh', to: '/edit' },
  { label: 'Kiểm tra ảnh theo tiêu chuẩn ICAO', to: '/huong-dan-chup-anh' },
  { label: 'Tạo ảnh hàng loạt', to: '/business' },
];

export const groups: { title: string; to: string; img: string; alt: string; links: MenuLink[] }[] = [
  {
    title: 'Giấy tờ tùy thân',
    to: '/loai-anh',
    img: '/cat_cccd.png',
    alt: 'Căn cước công dân gắn ảnh thẻ',
    links: [
      { label: 'Ảnh CCCD', to: '/upload?type=CCCD' },
      { label: 'Ảnh 3x4', to: '/upload?type=%E1%BA%A2nh%203x4' },
      { label: 'Giấy phép lái xe', to: '/upload?type=Gi%E1%BA%A5y%20ph%C3%A9p%20l%C3%A1i%20xe' },
      { label: 'Thẻ tạm trú', to: '/upload?type=Th%E1%BA%BB%20t%E1%BA%A1m%20tr%C3%BA' },
    ],
  },
  {
    title: 'Visa và hộ chiếu',
    to: '/loai-anh',
    img: '/cat_passport.png',
    alt: 'Hộ chiếu và visa',
    links: [
      { label: 'Ảnh hộ chiếu', to: '/upload?type=%E1%BA%A2nh%20h%E1%BB%99%20chi%E1%BA%BFu' },
      { label: 'Ảnh visa Mỹ', to: '/upload?type=%E1%BA%A2nh%20Visa' },
      { label: 'Ảnh visa Nhật Bản', to: '/upload?type=%E1%BA%A2nh%20Visa' },
      { label: 'Ảnh visa Hàn Quốc', to: '/upload?type=%E1%BA%A2nh%20Visa' },
    ],
  },
  {
    title: 'Ảnh học tập',
    to: '/loai-anh',
    img: '/cat_student.png',
    alt: 'Thẻ sinh viên',
    links: [
      { label: 'Thẻ học sinh', to: '/upload?type=Th%E1%BA%BB%20h%E1%BB%8Dc%20sinh' },
      { label: 'Thẻ sinh viên', to: '/upload?type=Th%E1%BA%BB%20sinh%20vi%C3%AAn' },
      { label: 'Ảnh thi THPT', to: '/upload?type=%E1%BA%A2nh%20thi%20THPT' },
      { label: 'Hồ sơ du học', to: '/upload?type=%E1%BA%A2nh%20Visa' },
    ],
  },
  {
    title: 'Hồ sơ xin việc',
    to: '/loai-anh',
    img: '/cat_cv.png',
    alt: 'Hồ sơ xin việc có ảnh thẻ',
    links: [
      { label: 'Ảnh CV xin việc', to: '/upload?type=%E1%BA%A2nh%20xin%20vi%E1%BB%87c' },
      { label: 'Thẻ nhân viên', to: '/upload?type=Th%E1%BA%BB%20nh%C3%A2n%20vi%C3%AAn' },
      { label: 'Ảnh 4x6', to: '/upload?type=%E1%BA%A2nh%204x6' },
      { label: 'Hồ sơ nhân sự', to: '/upload?type=%E1%BA%A2nh%20xin%20vi%E1%BB%87c' },
    ],
  },
];

