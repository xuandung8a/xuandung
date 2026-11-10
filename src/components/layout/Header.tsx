import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ChevronDown, Sparkles, Menu, X, Moon, Sun, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  
  const location = useLocation();
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('pixaid-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('pixaid-theme', dark ? 'dark' : 'light');
    } catch {
      /* bỏ qua khi trình duyệt chặn lưu trữ */
    }
  }, [dark]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = isScrolled || isHovered;

  return (
    <header 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isActive 
          ? 'glass-nav shadow-[0_4px_30px_rgba(0,0,0,0.03)] py-0' 
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs py-0'
      }`}
    >
      <div className="mx-auto max-w-7xl flex h-[72px] items-center justify-between px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center gap-10 h-full">
          {/* Left: Logo */}
          <Link to="/" className="flex items-center gap-2.5 z-10 py-1 group">
            <img 
              src="/logo.png" 
              alt="PixaID Logo" 
              className="w-10 h-10 object-contain rounded-full shadow-md shadow-blue-500/20 group-hover:scale-105 group-hover:-rotate-6 transition-all duration-400 ease-out" 
            />
            <motion.div 
              className="text-[26px] font-extrabold tracking-[-0.02em] flex items-center"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="text-slate-800">Pixa</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-indigo-600 drop-shadow-sm">ID</span>
            </motion.div>
          </Link>

          {/* Center: Navigation Desktop */}
          <nav className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-[#111827] h-full">
            <Link
              to="/san-pham"
              className={`transition-colors py-2 flex items-center ${location.pathname === '/san-pham' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              Sản phẩm
            </Link>
            
            <Link 
              to="/loai-anh" 
              className={`transition-colors py-2 flex items-center ${location.pathname === '/loai-anh' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              Loại ảnh
            </Link>

            <Link 
              to="/cach-tao-anh" 
              className={`transition-colors py-2 flex items-center ${location.pathname === '/cach-tao-anh' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              Cách hoạt động
            </Link>
            <Link 
              to="/huong-dan-chup-anh" 
              className={`transition-colors py-2 flex items-center ${location.pathname === '/huong-dan-chup-anh' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              Hướng dẫn chụp ảnh
            </Link>
            <Link 
              to="/pricing" 
              className={`transition-colors py-2 flex items-center ${location.pathname === '/pricing' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              Bảng giá
            </Link>
            <Link
              to="/upload"
              className={`transition-colors py-2 flex items-center ${location.pathname === '/upload' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              Tạo ảnh
            </Link>
          </nav>
        </div>

        {/* Right: CTAs + Mobile Burger */}
        <div className="flex items-center gap-2 z-10">
          <button
            type="button"
            onClick={() => setDark((v) => !v)}
            aria-label={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            aria-pressed={dark}
            className="flex h-11 w-11 items-center justify-center rounded-[12px] text-slate-950 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
          >
            {dark ? <Sun className="h-5 w-5" strokeWidth={1.8} /> : <Moon className="h-5 w-5" strokeWidth={1.8} />}
          </button>
          <Link
            to="/login"
            className="hidden md:flex h-11 items-center gap-2 rounded-[12px] border border-slate-200 bg-white px-4 text-[16px] font-medium text-slate-950 shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
          >
            <User className="h-5 w-5" strokeWidth={1.9} aria-hidden />
            Đăng nhập
          </Link>
          <Link
            to="/upload"
            className="flex h-11 items-center justify-center rounded-[12px] bg-[#1646E8] px-5 text-[16px] font-semibold text-white transition-colors hover:bg-[#1139C2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1646E8] lg:hidden"
          >
            Tạo ảnh
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button 
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-6 py-5 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex flex-col space-y-3">
              {/* Accordion Sản phẩm trên Mobile */}
              <div className="border-b border-slate-100 pb-3">
                <button 
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                  className="w-full flex items-center justify-between text-[16px] font-bold text-slate-800 py-2"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    Sản phẩm & Dịch vụ
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileProductsOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
                </button>

                {mobileProductsOpen && (
                  <div className="mt-2 pl-3 space-y-3 border-l-2 border-blue-200">
                    <Link to="/upload" className="block py-1 text-[14px] font-semibold text-slate-800 hover:text-blue-600">
                      ✨ 01. Tạo ảnh thẻ AI (CCCD, Hộ chiếu, Visa)
                    </Link>
                    <Link to="/loai-anh" className="block py-1 text-[14px] font-semibold text-slate-800 hover:text-blue-600">
                      📦 02. Ảnh in & Giao tận nhà (Bản in studio)
                    </Link>
                    <Link to="/business" className="block py-1 text-[14px] font-semibold text-slate-800 hover:text-blue-600">
                      🏢 03. Giải pháp Doanh nghiệp & Trường học
                    </Link>
                    <Link to="/loai-anh" className="block py-1 text-[13px] text-blue-600 font-medium">
                      📑 Danh mục loại ảnh (200+ chuẩn)
                    </Link>
                  </div>
                )}
              </div>

              <Link to="/loai-anh" className="text-[15px] font-semibold text-slate-800 hover:text-blue-600 py-1.5">
                Loại ảnh
              </Link>
              <Link to="/cach-tao-anh" className="text-[15px] font-semibold text-slate-800 hover:text-blue-600 py-1.5">
                Cách hoạt động
              </Link>
              <Link to="/huong-dan-chup-anh" className="text-[15px] font-semibold text-slate-800 hover:text-blue-600 py-1.5">
                Hướng dẫn chụp ảnh
              </Link>
              <Link 
                to="/pricing" 
                className={`text-[15px] font-semibold py-1.5 ${location.pathname === '/pricing' ? 'text-[#2563EB]' : 'text-slate-800 hover:text-blue-600'}`}
              >
                Bảng giá
              </Link>
              <Link to="/login" className="text-[15px] font-semibold text-slate-800 hover:text-blue-600 py-1.5">
                Đăng nhập
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
