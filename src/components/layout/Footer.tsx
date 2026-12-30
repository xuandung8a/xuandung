import { Link, useLocation } from 'react-router-dom';
import { Layers, MapPin, Mail, Phone, Building } from 'lucide-react';

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
  );
}

function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
    </svg>
  );
}

function TiktokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
    </svg>
  );
}

function ZaloIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
      <text x="12" y="14" textAnchor="middle" fontSize="6" fontWeight="bold">Z</text>
    </svg>
  );
}

function AppleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 384 512" fill="currentColor" {...props}>
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
    </svg>
  );
}

function PlayStoreIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" {...props}>
      <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 448 512" fill="currentColor" {...props}>
      <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/>
    </svg>
  );
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" {...props}>
      <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.6 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"/>
    </svg>
  );
}

function TelegramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 496 512" fill="currentColor" {...props}>
      <path d="M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm114.9 173.3L327 348.6c-2.8 12.3-9.8 15.2-20.2 9.4l-55.8-41.2-26.9 25.9c-3 3-5.5 5.5-11.3 5.5l4-57.1 104.1-94c4.5-4 1-6.2-3.7-3l-128.7 81-55.4-17.3c-12-3.8-12.3-12 2.5-17.8l216.5-83.4c10-3.8 18.7 2.4 15.4 17z"/>
    </svg>
  );
}

export function Footer() {
  const location = useLocation();

  return (
    <footer className="bg-gray-50 font-sans text-[#111827] relative overflow-hidden">


      <div className="relative z-10 max-w-[1300px] mx-auto px-6 lg:px-8 pt-10 max-md:pt-3 pb-6">
        
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_1.1fr] gap-x-6 max-md:gap-x-5 max-md:gap-y-8 gap-y-10 lg:gap-x-6 xl:gap-x-8">
          {/* Column 1 - Liên hệ */}
          <div className="flex flex-col pr-0 lg:pr-4 max-md:col-span-2 max-md:order-last">
            <Link to="/" className="flex items-center gap-[10px] mb-5 hover:opacity-80 transition-opacity duration-200 w-fit max-md:self-center">
              <img src="/logo.png" alt="PixaID Logo" className="w-[36px] h-[36px] object-contain rounded-full shadow-sm" />
              <div className="text-[26px] font-extrabold tracking-tight flex items-center leading-none -mt-[2px]">
                <span className="text-[#111827]">Pixa</span>
                <span className="text-[#1877F2]">ID</span>
              </div>
            </Link>
            
            <div className="flex flex-col gap-2.5 text-[14px] text-[#111827] max-md:items-center max-md:text-center">
              <h3 className="font-bold text-[16px] text-[#1f2937] mb-1">Công Ty Cổ Phần Công Nghệ PixaID</h3>
              
              <div className="flex items-start gap-2.5 leading-[1.6] max-md:justify-center">
                <MapPin className="w-[18px] h-[18px] text-[#0a0a0a] shrink-0 mt-[3px] max-md:hidden" strokeWidth={1.75} />
                <div className="flex flex-col max-md:items-center">
                  <span className="font-bold text-[#0a0a0a]" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><MapPin className="md:hidden w-[18px] h-[18px] shrink-0" strokeWidth={1.75} aria-hidden />Trụ sở chính:</span>
                  <span className="text-[#0a0a0a] mt-0.5">Tầng 3-6, số 1A Yết Kiêu, phường Cửa Nam, thành phố Hà Nội, Việt Nam</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2.5 leading-[1.6] max-md:justify-center">
                <Phone className="w-[18px] h-[18px] text-[#0a0a0a] shrink-0" strokeWidth={1.75} />
                <div>
                  <span className="font-bold text-[#0a0a0a]">Hotline:</span> <span className="text-[#0a0a0a]">0353 102 003</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2.5 leading-[1.6] max-md:justify-center">
                <Mail className="w-[18px] h-[18px] text-[#0a0a0a] shrink-0" strokeWidth={1.75} />
                <div>
                  <span className="font-bold text-[#0a0a0a]">Email:</span> <span className="text-[#0a0a0a]">contact@pixaid.vn</span>
                </div>
              </div>
            </div>
            
            <div className="w-full h-[1px] bg-gray-200 mt-6 mb-5"></div>
            
            <div className="flex flex-col items-center w-full">
              <h4 className="font-bold text-[15px] text-[#0a0a0a] mb-3">Theo dõi chúng tôi tại</h4>
              <div className="flex items-center justify-center gap-5">
                <a href="https://www.facebook.com/pixaid" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:opacity-80 transition-opacity">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#1877F2"/>
                    <path d="M19.4 16h-2.5v11.5h-4.8V16h-2.3v-4.1h2.3v-2.6c0-1.9 1.1-4.9 4.9-4.9h3.6v4h-2.6c-.4 0-1 .2-1 1.1v2.3h3.8l-.5 4.1z" fill="#FFFFFF"/>
                  </svg>
                </a>
                <a href="#" aria-label="TikTok" className="hover:opacity-80 transition-opacity">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#000000"/>
                    <svg x="6.5" y="6.5" width="19" height="19" viewBox="-1 -1 26 26">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.78-1.15 5.54-3.33 7.37-1.58 1.33-3.65 2.1-5.69 1.98-2.05-.12-4.05-1.04-5.46-2.5-2.27-2.36-2.82-5.91-1.39-8.83 1.09-2.22 3.16-3.8 5.55-4.25.32-.06.65-.1.98-.12v4.02c-1.38.16-2.73.94-3.48 2.11-.79 1.23-.9 2.87-.27 4.17.65 1.33 2.12 2.2 3.61 2.23 1.5.03 2.99-.74 3.75-2.04.53-.9.77-1.95.77-3.01.03-6.9.01-13.8.02-20.7z" fill="#25F4EE" transform="translate(-0.8, -0.8)"/>
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.78-1.15 5.54-3.33 7.37-1.58 1.33-3.65 2.1-5.69 1.98-2.05-.12-4.05-1.04-5.46-2.5-2.27-2.36-2.82-5.91-1.39-8.83 1.09-2.22 3.16-3.8 5.55-4.25.32-.06.65-.1.98-.12v4.02c-1.38.16-2.73.94-3.48 2.11-.79 1.23-.9 2.87-.27 4.17.65 1.33 2.12 2.2 3.61 2.23 1.5.03 2.99-.74 3.75-2.04.53-.9.77-1.95.77-3.01.03-6.9.01-13.8.02-20.7z" fill="#FE2C55" transform="translate(0.8, 0.8)"/>
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.78-1.15 5.54-3.33 7.37-1.58 1.33-3.65 2.1-5.69 1.98-2.05-.12-4.05-1.04-5.46-2.5-2.27-2.36-2.82-5.91-1.39-8.83 1.09-2.22 3.16-3.8 5.55-4.25.32-.06.65-.1.98-.12v4.02c-1.38.16-2.73.94-3.48 2.11-.79 1.23-.9 2.87-.27 4.17.65 1.33 2.12 2.2 3.61 2.23 1.5.03 2.99-.74 3.75-2.04.53-.9.77-1.95.77-3.01.03-6.9.01-13.8.02-20.7z" fill="#FFFFFF"/>
                    </svg>
                  </svg>
                </a>
                <a href="#" aria-label="Zalo" className="hover:opacity-80 transition-opacity">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="32" height="32" rx="10" fill="#0068FF"/>
                    <path d="M16 8C10.5 8 6 12 6 17c0 2.8 1.4 5.3 3.5 6.9-.2 1.3-1 3.5-1.1 3.7-.1.2 0 .4.2.4.2 0 3.7-1.8 5.2-2.5 1 .2 2.1.4 3.2.4 5.5 0 10-4 10-9s-4.5-9-10-9z" fill="#FFFFFF"/>
                    <text x="16" y="17" fontFamily="Arial, sans-serif" fontSize="7.5" fontWeight="bold" fill="#0068FF" textAnchor="middle" dominantBaseline="middle">Zalo</text>
                  </svg>
                </a>
                <a href="#" aria-label="Telegram" className="hover:opacity-80 transition-opacity">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="16" fill="#2AABEE"/>
                    <path d="M22.9 8.8L8.4 14.4c-1.3.5-1.3 1.3-.2 1.6l3.7 1.2 8.6-5.4c.4-.2.8-.1.5.1l-7 6.3-.3 4.2c.4 0 .6-.2.8-.4l1.9-1.9 4 2.9c.7.4 1.2.2 1.4-.6l2.5-11.8c.3-1.2-.4-1.7-1.4-1.8z" fill="#FFFFFF"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 - Về chúng tôi */}
          <div className="lg:pl-10">
            <h3 className="font-bold text-[15px] text-[#0a0a0a] pt-1 mb-4">Về chúng tôi</h3>
            <ul className="flex flex-col gap-3.5 max-md:gap-3 text-[14px] max-md:text-[13.5px] text-[#0a0a0a]">
              <li><Link to="/gioi-thieu" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Giới thiệu PixaID</Link></li>
              <li><Link to="/cong-nghe" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Công nghệ</Link></li>
              <li><Link to="/tieu-chuan-anh" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Tiêu chuẩn ảnh</Link></li>
              <li><Link to="/doi-ngu" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Đội ngũ</Link></li>
              <li><Link to="/tin-tuc" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Tin tức</Link></li>
              <li><Link to="/lien-he" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Liên hệ</Link></li>
            </ul>
          </div>

          {/* Column 3 - Trợ giúp & Hướng dẫn */}
          <div>
            <h3 className="font-bold text-[15px] text-[#0a0a0a] pt-1 mb-4">Hỗ trợ khách hàng</h3>
            <ul className="flex flex-col gap-3.5 max-md:gap-3 text-[14px] max-md:text-[13.5px] text-[#0a0a0a]">
              <li><Link to="/huong-dan-chup-anh" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Hướng dẫn chụp ảnh</Link></li>
              <li><Link to="/cach-tao-anh" className={`hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap ${location.pathname === '/cach-tao-anh' ? 'text-[#1877F2] font-semibold' : ''}`}>Cách tạo ảnh thẻ online</Link></li>
              <li><Link to="/faq" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Câu hỏi thường gặp</Link></li>
              <li><Link to="/huong-dan-su-dung" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Hướng dẫn sử dụng</Link></li>
              <li><Link to="/ho-tro-thanh-toan" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Hỗ trợ thanh toán</Link></li>
              <li><Link to="/bao-loi" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Báo lỗi & Góp ý</Link></li>
            </ul>
          </div>

          {/* Column 4 - Chính sách & Quy định */}
          <div className="max-md:col-span-2">
            <h3 className="font-bold text-[15px] text-[#0a0a0a] pt-1 mb-4">Chính sách & Quy định</h3>
            <ul className="flex flex-col gap-3.5 max-md:gap-3 text-[14px] max-md:text-[13.5px] text-[#0a0a0a]">
              <li><Link to="/dieu-khoan-su-dung" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Điều khoản sử dụng</Link></li>
              <li><Link to="/chinh-sach-bao-mat" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Chính sách bảo mật</Link></li>
              <li><Link to="/chinh-sach-du-lieu-ca-nhan" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Chính sách dữ liệu cá nhân</Link></li>
              <li><Link to="/chinh-sach-xu-ly-du-lieu" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Chính sách xử lý dữ liệu khuôn mặt</Link></li>
              <li><Link to="/chinh-sach-luu-tru" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Chính sách lưu trữ & xóa dữ liệu</Link></li>
              <li><Link to="/chinh-sach-hoan-tien" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Chính sách hoàn tiền</Link></li>
              <li><Link to="/chinh-sach-thanh-toan" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Chính sách thanh toán</Link></li>
              <li><Link to="/chinh-sach-giao-nhan" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Chính sách giao nhận</Link></li>
              <li><Link to="/chinh-sach-khieu-nai" className="hover:text-[#1877F2] hover:underline transition-all duration-200 leading-[1.6] lg:whitespace-nowrap">Chính sách khiếu nại</Link></li>
            </ul>
          </div>

        </div>
      </div>


      {/* Bottom Copyright Bar */}
      <div className="bg-white py-3 max-md:py-5 border-t border-gray-200 mt-0 relative z-10">
          <div className="max-w-[1300px] mx-auto px-6 lg:px-8 flex flex-col max-md:flex-col-reverse md:flex-row items-center max-md:items-stretch justify-between gap-4 text-gray-600 text-[14px]">
            <div className="flex items-center gap-3 max-md:justify-between max-md:gap-4 max-md:py-1">
              <p className="max-md:text-[14px] max-md:leading-snug">©2026 All rights reserved PixaID Vietnam</p>
              <a href="http://online.gov.vn/" target="_blank" rel="noopener noreferrer" className="hover:opacity-90 transition-opacity">
                <img 
                  src="/88.png" 
                  alt="Đã thông báo Bộ Công Thương" 
                  className="h-[42px] object-contain ml-3 mt-1 max-md:ml-0 max-md:mt-0 shrink-0" 
                />
              </a>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 justify-center text-[13px] text-gray-500 max-md:hidden max-md:grid max-md:grid-cols-2 max-md:justify-items-start max-md:gap-x-5 max-md:gap-y-3 max-md:text-[13.5px] max-md:text-gray-600">
              <Link to="/dieu-khoan-su-dung" className="hover:text-[#111827] hover:underline transition-all duration-200">Điều khoản sử dụng</Link>
              <span className="max-md:hidden">&middot;</span>
              <Link to="/chinh-sach-bao-mat" className="hover:text-[#111827] hover:underline transition-all duration-200">Chính sách bảo mật</Link>
              <span className="max-md:hidden">&middot;</span>
              <Link to="/chinh-sach-thanh-toan" className="hover:text-[#111827] hover:underline transition-all duration-200">Chính sách thanh toán</Link>
              <span className="max-md:hidden">&middot;</span>
              <Link to="/bao-cao" className="hover:text-[#111827] hover:underline transition-all duration-200">Báo cáo vi phạm</Link>
            </div>
          </div>
        </div>
    </footer>
  );
}
