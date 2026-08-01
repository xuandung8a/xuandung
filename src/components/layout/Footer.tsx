import { Link } from 'react-router-dom';

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  );
}

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
      <path d="M9 18c-4.51 2-5-2-7-2"></path>
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0F172A] pt-20 pb-12 border-t border-slate-800/80 font-sans text-slate-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          
          <div className="col-span-2 lg:col-span-2 pr-8">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center shadow-[0_4px_12px_rgba(37,99,235,0.4)] group-hover:scale-105 transition-transform">
                <span className="text-white font-black text-xl">P</span>
              </div>
              <span className="text-2xl font-black tracking-tight text-white">PixaID</span>
            </Link>
            <p className="text-sm text-slate-400 mb-8 leading-relaxed max-w-xs font-normal">
              Nền tảng ảnh thẻ sinh trắc học AI chuẩn ICAO tiên tiến nhất. Được các doanh nghiệp, trường học và chính phủ trên toàn cầu tin dùng.
            </p>
            <div className="flex items-center gap-3.5">
              <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all">
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all">
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a href="#" aria-label="GitHub" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all">
                <GithubIcon className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all">
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-white mb-6 tracking-tight">Công ty</h3>
            <ul className="space-y-3.5 text-sm font-medium">
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">Về chúng tôi</Link></li>
              <li><Link to="/careers" className="hover:text-blue-400 transition-colors">Tuyển dụng</Link></li>
              <li><Link to="/blog" className="hover:text-blue-400 transition-colors">Blog công nghệ</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Liên hệ tư vấn</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 tracking-tight">Sản phẩm</h3>
            <ul className="space-y-3.5 text-sm font-medium">
              <li><Link to="/upload" className="hover:text-blue-400 transition-colors">Tạo ảnh sinh trắc</Link></li>
              <li><Link to="/enterprise" className="hover:text-blue-400 transition-colors">Giải pháp Doanh nghiệp</Link></li>
              <li><Link to="/pricing" className="hover:text-blue-400 transition-colors">Bảng giá Dịch vụ</Link></li>
              <li><Link to="/changelog" className="hover:text-blue-400 transition-colors flex items-center gap-2">Cập nhật <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[10px] px-2 py-0.5 rounded-full font-bold">Mới</span></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 tracking-tight">Lập trình viên</h3>
            <ul className="space-y-3.5 text-sm font-medium">
              <li><Link to="/api" className="hover:text-blue-400 transition-colors">Tài liệu OpenAPI</Link></li>
              <li><Link to="/sdk" className="hover:text-blue-400 transition-colors">SDK iOS & Android</Link></li>
              <li><Link to="/status" className="hover:text-blue-400 transition-colors">Trạng thái hệ thống</Link></li>
              <li><Link to="/github" className="hover:text-blue-400 transition-colors">GitHub Repository</Link></li>
            </ul>
          </div>

        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-normal text-slate-500">
          <div className="flex flex-wrap items-center gap-6">
            <p>© {new Date().getFullYear()} PixaID Inc. Mọi quyền được bảo lưu.</p>
            <div className="hidden md:flex items-center gap-4">
              <Link to="/privacy" className="hover:text-slate-300 transition-colors">Chính sách bảo mật</Link>
              <Link to="/terms" className="hover:text-slate-300 transition-colors">Điều khoản dịch vụ</Link>
              <Link to="/security" className="hover:text-slate-300 transition-colors">Bảo mật ICAO</Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-slate-300 font-medium bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Hệ thống hoạt động ổn định (99.99%)
            </span>
          </div>
        </div>
        
      </div>
    </footer>
  );
}

