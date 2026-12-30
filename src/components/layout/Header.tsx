import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Check, ChevronDown, Globe, Menu, ShoppingCart, X, User } from 'lucide-react';
import { createPortal } from 'react-dom';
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
  
  const location = useLocation();
  // trang tạo ảnh: chỉ giữ logo, ngôn ngữ và tài khoản cho khách tập trung
  const isUpload = location.pathname === '/upload';
  const { lang, setLang, t } = useLang();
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

  // mở menu thì nền phía sau không cuộn
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = old;
    };
  }, [mobileMenuOpen]);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = isScrolled || isHovered;

  return (
    <header 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`fixed top-0 z-50 w-full transition-all duration-300 max-md:border-b-0 max-md:shadow-none ${
        isActive 
          ? 'glass-nav shadow-[0_4px_30px_rgba(0,0,0,0.03)] py-0' 
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs py-0'
      }`}
    >
      <div className={`mx-auto flex h-[72px] items-center justify-between px-4 sm:px-6 lg:px-8 relative ${isUpload ? 'max-w-none' : 'max-w-7xl'}`}>
        <div className="flex items-center gap-10 h-full">
          {/* Left: Logo */}
          <Link to="/" className="flex shrink-0 items-center gap-2.5 z-10 py-1 group">
            <img 
              src="/logo.png" 
              alt="PixaID Logo" 
              className={`${isUpload ? 'max-sm:h-9 max-sm:w-9 ' : ''}h-10 w-10 object-contain rounded-full shadow-md shadow-blue-500/20 group-hover:scale-105 group-hover:-rotate-6 transition-all duration-400 ease-out`} 
            />
            <motion.div 
              className={`flex items-center ${isUpload ? 'max-sm:text-[22px] ' : ''}text-[26px] font-extrabold tracking-[-0.02em]`}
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
        <div className={`z-10 flex items-center ${isUpload ? "gap-3 max-sm:gap-2" : "gap-2.5 md:gap-2"}`}>
          {isUpload && (
            <>
              {/* chỗ để trang thanh toán đặt nút tải ảnh lên thanh đầu trang */}
              <div id="header-action-slot" className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
              <button
                type="button"
                onClick={() => {
                  setUpgradeExport(false);
                  setUpgradeFree(false);
                  setUpgradeOpen(true);
                }}
                className="pay-hide upgrade-btn group relative inline-flex h-11 max-sm:h-10 items-center gap-2 max-sm:gap-1.5 overflow-hidden whitespace-nowrap rounded-[12px] border border-[#b6caf8] bg-[linear-gradient(135deg,#f4f8ff_0%,#e4edff_55%,#d6e3ff_100%)] px-4 max-sm:px-2.5 text-[15px] max-sm:text-[14px] font-semibold text-[#1646E8] shadow-[0_4px_12px_-6px_rgba(22,70,232,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] transition-[border-color,box-shadow,transform] duration-150 hover:-translate-y-px hover:border-[#8fb0f5] hover:shadow-[0_8px_18px_-6px_rgba(22,70,232,0.6),inset_0_1px_0_rgba(255,255,255,0.9)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1646E8]"
              >
                <span aria-hidden className="upgrade-sheen pointer-events-none absolute inset-y-0 left-0 w-8" />
                <DiamondIcon plain className="relative h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                <span className="relative">Nâng cấp</span>
              </button>
              <Link
                to="/don-hang"
                aria-label="Đơn hàng của tôi"
                title="Đơn hàng của tôi"
                className="pay-hide inline-flex h-11 w-11 max-sm:h-10 max-sm:w-10 items-center justify-center rounded-[12px] border border-slate-200 bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
              >
                <ShoppingCart className="h-5 w-5" aria-hidden />
              </Link>
            </>
          )}
          {!isUpload && (
            <Link
              to="/don-hang"
              aria-label="Đơn hàng của tôi"
              title="Đơn hàng của tôi"
              className="hidden h-11 w-11 items-center justify-center rounded-[12px] border border-slate-200 bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-colors hover:bg-slate-50 md:inline-flex"
            >
              <ShoppingCart className="h-5 w-5" aria-hidden />
            </Link>
          )}
          {!isUpload && <div className="hidden md:block"><LanguageSwitcher /></div>}
          <Link
            to={account.to}
            onClick={account.onClick}
            title={account.title}
            className={`pay-hide ${isUpload ? 'flex max-sm:hidden' : 'hidden md:flex'} items-center gap-2 whitespace-nowrap rounded-[12px] border h-11 border-slate-200 px-4 text-[16px] font-medium text-slate-950 shadow-[0_1px_2px_rgba(15,23,42,0.06)] bg-white transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950`}
          >
            <User className="h-5 w-5" strokeWidth={1.9} aria-hidden />
            {account.label}
          </Link>
          {!isUpload && (
          <Link
            to="/upload"
            className="relative flex h-10 items-center justify-center overflow-hidden whitespace-nowrap rounded-[10px] bg-[linear-gradient(180deg,#4A78FF_0%,#1646E8_55%,#1038C4_100%)] px-4 text-[15px] font-semibold text-white ring-1 ring-inset ring-[#0F36B8]/60 shadow-[0_1px_0_rgba(255,255,255,0.28)_inset,0_6px_14px_-6px_rgba(22,70,232,0.7)] transition-[transform,box-shadow,filter] duration-150 hover:-translate-y-px hover:brightness-110 hover:shadow-[0_1px_0_rgba(255,255,255,0.28)_inset,0_10px_20px_-8px_rgba(22,70,232,0.75)] active:translate-y-0 active:brightness-95 active:shadow-[0_1px_0_rgba(255,255,255,0.2)_inset,0_2px_6px_-3px_rgba(22,70,232,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1646E8] md:h-11 md:rounded-[12px] md:px-5 md:text-[16px] lg:hidden"
          >
            <span aria-hidden className="upgrade-sheen pointer-events-none absolute inset-y-0 left-0 w-8" />
            <span className="relative">{t('nav.create')}</span>
          </Link>
          )}

          {/* Mobile Menu Toggle Button */}
          <button 
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`${isUpload ? 'md:hidden ' : ''}flex h-10 w-10 items-center justify-center rounded-[10px] border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-50 hover:text-blue-600 md:h-11 md:w-11 md:rounded-[12px] lg:hidden`}
            aria-label={t('nav.menu')}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* MENU ĐIỆN THOẠI: ngăn kéo bên trái, vẽ ra ngoài header để không bị lớp mờ của header làm lệch */}
      {createPortal(
        <AnimatePresence>
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-[60] lg:hidden">
              <motion.button
                type="button"
                aria-label="Đóng menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileMenuOpen(false)}
                className="absolute inset-0 bg-slate-900/40"
              />
              <motion.aside
                role="dialog"
                aria-modal="true"
                aria-label={t('nav.menu')}
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
                className="absolute inset-y-0 left-0 flex w-[78%] max-w-[300px] flex-col bg-white shadow-[8px_0_30px_-12px_rgba(15,23,42,0.25)]"
              >
                <div className="flex h-[68px] shrink-0 items-center justify-between px-5">
                  <Link to="/" className="flex items-center gap-2.5">
                    <img src="/logo.png" alt="PixaID" className="h-9 w-9 rounded-full object-contain" />
                    <span className="text-[24px] font-extrabold tracking-[-0.02em]">
                      <span className="text-slate-800">Pixa</span>
                      <span className="bg-gradient-to-br from-blue-600 to-indigo-600 bg-clip-text text-transparent">ID</span>
                    </span>
                  </Link>
                  <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Đóng menu" className="flex h-8 w-8 items-center justify-center rounded-[10px] text-slate-500 hover:bg-slate-100 hover:text-slate-900">
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="flex-1 overflow-y-auto px-5 pt-3">
                  <Link to="/san-pham" className={`block py-3 text-[15px] font-medium transition-colors ${location.pathname === '/san-pham' ? 'text-[#1646E8]' : 'text-slate-800 hover:text-[#1646E8]'}`}>{t('nav.products')}</Link>
                  <Link to="/loai-anh" className={`block py-3 text-[15px] font-medium transition-colors ${location.pathname === '/loai-anh' ? 'text-[#1646E8]' : 'text-slate-800 hover:text-[#1646E8]'}`}>{t('nav.types')}</Link>
                  <Link to="/cach-tao-anh" className={`block py-3 text-[15px] font-medium transition-colors ${location.pathname === '/cach-tao-anh' ? 'text-[#1646E8]' : 'text-slate-800 hover:text-[#1646E8]'}`}>{t('nav.how')}</Link>
                  <Link to="/huong-dan-chup-anh" className={`block py-3 text-[15px] font-medium transition-colors ${location.pathname === '/huong-dan-chup-anh' ? 'text-[#1646E8]' : 'text-slate-800 hover:text-[#1646E8]'}`}>{t('nav.guide')}</Link>
                  <Link to="/pricing" className={`block py-3 text-[15px] font-medium transition-colors ${location.pathname === '/pricing' ? 'text-[#1646E8]' : 'text-slate-800 hover:text-[#1646E8]'}`}>{t('nav.pricing')}</Link>
                  <Link to="/upload" className={`block py-3 text-[15px] font-medium transition-colors ${location.pathname === '/upload' ? 'text-[#1646E8]' : 'text-slate-800 hover:text-[#1646E8]'}`}>{t('nav.create')}</Link>
                  <Link to="/don-hang" className={`block py-3 text-[15px] font-medium transition-colors ${location.pathname === '/don-hang' ? 'text-[#1646E8]' : 'text-slate-800 hover:text-[#1646E8]'}`}>Đơn hàng của tôi</Link>
                </nav>

                <div className="shrink-0 border-t border-slate-200 px-5 pb-5 pt-4">
                  <Link to={account.to} onClick={account.onClick} className="flex h-11 w-full items-center justify-center gap-2 text-[15px] font-semibold text-slate-600 transition-colors hover:text-slate-900">
                    <User className="h-4 w-4" strokeWidth={1.9} aria-hidden />
                    {account.label}
                  </Link>
                  <Link to="/upload" className="mt-3 flex h-12 w-full items-center justify-center rounded-[12px] bg-[#0A57F5] text-[15px] font-bold text-white transition-colors hover:bg-[#0848D0]">
                    {lang === 'vi' ? 'Dùng ảnh miễn phí' : 'Use for free'}
                  </Link>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[14px] text-slate-800">{lang === 'vi' ? 'Ngôn ngữ' : 'Language'}</span>
                    <button
                      type="button"
                      onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
                      aria-label={lang === 'vi' ? 'Ngôn ngữ: Tiếng Việt. Bấm để chuyển sang English' : 'Language: English. Tap to switch to Tiếng Việt'}
                      title={lang === 'vi' ? 'Tiếng Việt' : 'English'}
                      className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-slate-100 transition-colors hover:bg-slate-200"
                    >
                      {lang === 'vi' ? (
                        <svg viewBox="0 0 30 20" className="h-[14px] w-[21px] rounded-[2px]" aria-hidden><rect width="30" height="20" fill="#DA251D" /><polygon fill="#FFCD00" points="15,4 16.8,9.5 22.5,9.5 17.9,12.9 19.6,18.3 15,15 10.4,18.3 12.1,12.9 7.5,9.5 13.2,9.5" /></svg>
                      ) : (
                        <svg viewBox="0 0 60 40" className="h-[14px] w-[21px] rounded-[2px]" aria-hidden><rect width="60" height="40" fill="#012169" /><path d="M0 0 60 40M60 0 0 40" stroke="#fff" strokeWidth="8" /><path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" strokeWidth="3" /><path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="13" /><path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="7" /></svg>
                      )}
                    </button>
                  </div>
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>,
        document.body,
      )}
      <UpgradeModal open={upgradeOpen} exporting={upgradeExport} showFree={upgradeFree} onClose={() => setUpgradeOpen(false)} />
    </header>
  );
}
