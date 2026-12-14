import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Check, ChevronDown, Globe, Sparkles, Menu, ShoppingCart, X, User } from 'lucide-react';
import { DiamondIcon } from './DiamondIcon';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang, type Lang } from '../../lib/i18n';
import { signOut, useAccount } from '../../lib/backend';
import { UpgradeModal } from './UpgradeModal';

/** Nút đổi ngôn ngữ: biểu tượng quả cầu, mã ngôn ngữ hiện tại và danh sách Tiếng Việt / English. */
function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (l: Lang) => {
    setLang(l);
    setOpen(false);
  };
  const options: { id: Lang; label: string }[] = [
    { id: 'vi', label: t('lang.vi') },
    { id: 'en', label: t('lang.en') },
  ];

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={t('lang.label')}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-11 items-center gap-1.5 rounded-[12px] px-2.5 text-[14px] font-semibold text-slate-950 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
      >
        <Globe className="h-5 w-5" strokeWidth={1.8} aria-hidden />
        {lang.toUpperCase()}
        <ChevronDown className={`h-3.5 w-3.5 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <ul role="listbox" aria-label={t('lang.label')} className="absolute right-0 top-full z-50 mt-2 w-[168px] rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_12px_32px_rgba(15,23,42,0.14)]">
          {options.map((o) => (
            <li key={o.id} role="option" aria-selected={lang === o.id}>
              <button
                type="button"
                onClick={() => pick(o.id)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[14.5px] transition-colors hover:bg-slate-100 ${lang === o.id ? 'bg-slate-50 font-semibold text-slate-950' : 'text-slate-700'}`}
              >
                {o.label}
                {lang === o.id && <Check className="h-4 w-4 text-[#1646E8]" strokeWidth={2.4} aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [upgradeExport, setUpgradeExport] = useState(false);
  const [upgradeFree, setUpgradeFree] = useState(false);
  useEffect(() => {
    const open = (e: Event) => {
      const d = (e as CustomEvent<{ export?: boolean; free?: boolean } | undefined>).detail;
      setUpgradeExport(!!d?.export);
      setUpgradeFree(!!d?.export || !!d?.free);
      setUpgradeOpen(true);
    };
    window.addEventListener('pixaid:open-upgrade', open);
    return () => window.removeEventListener('pixaid:open-upgrade', open);
  }, []);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  
  const location = useLocation();
  // trang tạo ảnh: chỉ giữ logo, ngôn ngữ và tài khoản cho khách tập trung
  const isUpload = location.pathname === '/upload';
  const { t } = useLang();
  const { user } = useAccount();
  const role = user?.role;
  // đã đăng nhập thì thay nút đăng nhập: admin, nhân viên vào trang làm việc; khách hàng thấy nút đăng xuất
  const account =
    role === 'admin' || role === 'super_admin' || role === 'support'
      ? { to: '/admin', label: 'Quản trị' }
      : role === 'staff'
        ? { to: '/nhan-vien', label: 'Nhân viên' }
        : user
          ? { to: '/', label: t('nav.logout'), title: user.email, onClick: () => void signOut() }
          : { to: '/login', label: t('nav.login') };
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
      <div className={`mx-auto flex h-[72px] items-center justify-between px-4 sm:px-6 lg:px-8 relative ${isUpload ? 'max-w-none' : 'max-w-7xl'}`}>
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
          <nav className={`${isUpload ? 'hidden' : 'hidden lg:flex'} items-center gap-6 text-[15px] font-medium text-[#111827] h-full`}>
            <Link
              to="/san-pham"
              className={`transition-colors py-2 flex items-center ${location.pathname === '/san-pham' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              {t('nav.products')}
            </Link>
            
            <Link 
              to="/loai-anh" 
              className={`transition-colors py-2 flex items-center ${location.pathname === '/loai-anh' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              {t('nav.types')}
            </Link>

            <Link 
              to="/cach-tao-anh" 
              className={`transition-colors py-2 flex items-center ${location.pathname === '/cach-tao-anh' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              {t('nav.how')}
            </Link>
            <Link 
              to="/huong-dan-chup-anh" 
              className={`transition-colors py-2 flex items-center ${location.pathname === '/huong-dan-chup-anh' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              {t('nav.guide')}
            </Link>
            <Link 
              to="/pricing" 
              className={`transition-colors py-2 flex items-center ${location.pathname === '/pricing' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              {t('nav.pricing')}
            </Link>
            <Link
              to="/upload"
              className={`transition-colors py-2 flex items-center ${location.pathname === '/upload' ? 'text-[#2563EB] font-bold' : 'hover:text-[#2563EB]'}`}
            >
              {t('nav.create')}
            </Link>
          </nav>
        </div>

        {/* Right: CTAs + Mobile Burger */}
        <div className={`z-10 flex items-center ${isUpload ? "gap-3" : "gap-2"}`}>
          {isUpload && (
            <>
              <button
                type="button"
                onClick={() => {
                  setUpgradeExport(false);
                  setUpgradeFree(false);
                  setUpgradeOpen(true);
                }}
                className="upgrade-btn group relative hidden h-11 items-center gap-2 overflow-hidden whitespace-nowrap rounded-[12px] border border-[#b6caf8] bg-[linear-gradient(135deg,#f4f8ff_0%,#e4edff_55%,#d6e3ff_100%)] px-4 text-[15px] font-semibold text-[#1646E8] shadow-[0_4px_12px_-6px_rgba(22,70,232,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] sm:inline-flex transition-[border-color,box-shadow,transform] duration-150 hover:-translate-y-px hover:border-[#8fb0f5] hover:shadow-[0_8px_18px_-6px_rgba(22,70,232,0.6),inset_0_1px_0_rgba(255,255,255,0.9)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1646E8]"
              >
                <span aria-hidden className="upgrade-sheen pointer-events-none absolute inset-y-0 left-0 w-8" />
                <DiamondIcon plain className="relative h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                <span className="relative">Nâng cấp</span>
              </button>
              <Link
                to="/tracking"
                aria-label="Đơn hàng của tôi"
                title="Đơn hàng của tôi"
                className="hidden h-11 w-11 items-center justify-center rounded-[12px] sm:inline-flex border border-slate-200 bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
              >
                <ShoppingCart className="h-5 w-5" aria-hidden />
              </Link>
            </>
          )}
          {!isUpload && <LanguageSwitcher />}
          <Link
            to={account.to}
            onClick={account.onClick}
            title={account.title}
            className={`${isUpload ? 'flex' : 'hidden md:flex'} items-center gap-2 whitespace-nowrap rounded-[12px] border h-11 border-slate-200 px-4 text-[16px] font-medium text-slate-950 shadow-[0_1px_2px_rgba(15,23,42,0.06)] bg-white transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950`}
          >
            <User className="h-5 w-5" strokeWidth={1.9} aria-hidden />
            {account.label}
          </Link>
          {!isUpload && (
          <Link
            to="/upload"
            className="flex h-11 items-center justify-center rounded-[12px] bg-[#1646E8] px-5 text-[16px] font-semibold text-white transition-colors hover:bg-[#1139C2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1646E8] lg:hidden"
          >
            {t('nav.create')}
          </Link>
          )}

          {/* Mobile Menu Toggle Button */}
          {!isUpload && (
          <button 
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label={t('nav.menu')}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          )}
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
                    {t('nav.productsServices')}
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileProductsOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
                </button>

                {mobileProductsOpen && (
                  <div className="mt-2 pl-3 space-y-3 border-l-2 border-blue-200">
                    <Link to="/upload" className="block py-1 text-[14px] font-semibold text-slate-800 hover:text-blue-600">
                      {t('nav.p1')}
                    </Link>
                    <Link to="/loai-anh" className="block py-1 text-[14px] font-semibold text-slate-800 hover:text-blue-600">
                      {t('nav.p2')}
                    </Link>
                    <Link to="/business" className="block py-1 text-[14px] font-semibold text-slate-800 hover:text-blue-600">
                      {t('nav.p3')}
                    </Link>
                    <Link to="/loai-anh" className="block py-1 text-[13px] text-blue-600 font-medium">
                      {t('nav.p4')}
                    </Link>
                  </div>
                )}
              </div>

              <Link to="/loai-anh" className="text-[15px] font-semibold text-slate-800 hover:text-blue-600 py-1.5">
                {t('nav.types')}
              </Link>
              <Link to="/cach-tao-anh" className="text-[15px] font-semibold text-slate-800 hover:text-blue-600 py-1.5">
                {t('nav.how')}
              </Link>
              <Link to="/huong-dan-chup-anh" className="text-[15px] font-semibold text-slate-800 hover:text-blue-600 py-1.5">
                {t('nav.guide')}
              </Link>
              <Link 
                to="/pricing" 
                className={`text-[15px] font-semibold py-1.5 ${location.pathname === '/pricing' ? 'text-[#2563EB]' : 'text-slate-800 hover:text-blue-600'}`}
              >
                {t('nav.pricing')}
              </Link>
              <Link to={account.to} onClick={account.onClick} className="text-[15px] font-semibold text-slate-800 hover:text-blue-600 py-1.5">
                {account.label}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <UpgradeModal open={upgradeOpen} exporting={upgradeExport} showFree={upgradeFree} onClose={() => setUpgradeOpen(false)} />
    </header>
  );
}
