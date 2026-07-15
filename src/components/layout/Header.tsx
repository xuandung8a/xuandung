import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { useState, useEffect } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog';
import { PricingCards } from '../ui-sections/PricingCards';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = isScrolled || isHovered || activeMenu !== null;

  return (
    <header 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${isActive ? 'glass-nav shadow-[0_4px_30px_rgba(0,0,0,0.02)] py-0' : 'bg-transparent border-b border-transparent py-2'}`}
    >
      <div className="mx-auto max-w-7xl flex h-[72px] items-center justify-between px-6 lg:px-8 relative">
        <div className="flex items-center gap-12 h-full">
          {/* Left: Logo */}
          <Link to="/" className="flex items-center gap-2.5 z-10 py-1 group">
            <img 
              src="/logo.png" 
              alt="PixaID Logo" 
              className="w-10 h-10 object-contain rounded-full shadow-md shadow-blue-500/20 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500 ease-out" 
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

        {/* Center: Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-[#111827] h-full">
          <div 
            className="relative h-full flex items-center"
            onMouseEnter={() => setActiveMenu('products')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button className={`flex items-center gap-1.5 transition-colors py-2 ${activeMenu === 'products' ? 'text-[#2563EB]' : 'hover:text-[#2563EB]'}`}>
              Sản phẩm
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeMenu === 'products' ? 'rotate-180 text-[#2563EB]' : 'text-gray-400'}`} />
            </button>
          </div>
          
          <Link to="/#how-it-works" className="transition-colors py-2 hover:text-[#2563EB] flex items-center">Cách hoạt động</Link>
          
          <div 
            className="relative h-full flex items-center"
            onMouseEnter={() => setActiveMenu('photo-types')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button className={`flex items-center gap-1.5 transition-colors py-2 ${activeMenu === 'photo-types' ? 'text-[#2563EB]' : 'hover:text-[#2563EB]'}`}>
              Loại ảnh
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeMenu === 'photo-types' ? 'rotate-180 text-[#2563EB]' : 'text-gray-400'}`} />
            </button>
          </div>

          <Link to="/pricing" className="transition-colors py-2 hover:text-[#2563EB] flex items-center">
            Bảng giá
          </Link>
          <Link to="/enterprise" className="transition-colors py-2 hover:text-[#2563EB] flex items-center">Doanh nghiệp</Link>
        </nav>
        </div>

        {/* Right: CTAs */}
        <div className="flex items-center gap-3 z-10">
          <Link to="/login" className="hidden md:flex items-center justify-center px-5 h-[40px] rounded-md text-[14px] font-semibold bg-[#EEF2FF] text-[#4338CA] hover:bg-[#E0E7FF] transition-colors">
            Đăng nhập
          </Link>
          <Button asChild className="rounded-md px-5 h-[40px] text-[14px] font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors shadow-none border-0">
            <Link to="/upload">Tạo ảnh</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

