import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

/**
 * Chuyển ngôn ngữ Tiếng Việt / English.
 * Hiện đã dịch: thanh menu đầu trang và trang Đăng nhập (kể cả khung đăng nhập dùng chung).
 * Các trang còn lại vẫn là Tiếng Việt; thêm khoá vào bảng dưới đây và gọi t('khoá') để dịch tiếp.
 */
export type Lang = 'vi' | 'en';

const vi = {
  'lang.label': 'Đổi ngôn ngữ',
  'lang.vi': 'Tiếng Việt',
  'lang.en': 'English',

  'nav.products': 'Sản phẩm',
  'nav.types': 'Loại ảnh',
  'nav.how': 'Cách hoạt động',
  'nav.guide': 'Hướng dẫn chụp ảnh',
  'nav.pricing': 'Bảng giá',
  'nav.create': 'Tạo ảnh',
  'nav.login': 'Đăng nhập',
  'nav.logout': 'Đăng xuất',
  'nav.menu': 'Mở menu',
  'nav.productsServices': 'Sản phẩm & Dịch vụ',
  'nav.p1': '✨ 01. Tạo ảnh thẻ AI (CCCD, Hộ chiếu, Visa)',
  'nav.p2': '📦 02. Ảnh in & Giao tận nhà (Bản in studio)',
  'nav.p3': '🏢 03. Giải pháp Doanh nghiệp & Trường học',
  'nav.p4': '📑 Danh mục loại ảnh (200+ chuẩn)',
  'auth.brandAria': 'PixaID, về trang chủ',

  'login.title': 'Đăng nhập vào tài khoản',
  'login.email': 'Địa chỉ email',
  'login.password': 'Mật khẩu',
  'login.remember': 'Ghi nhớ đăng nhập',
  'login.forgot': 'Quên mật khẩu?',
  'login.submit': 'Đăng nhập',
  'login.social': 'Hoặc đăng nhập với',
  'login.noAccount': 'Chưa có tài khoản?',
  'login.signup': 'Đăng ký ngay',
  'login.errEmail': 'Vui lòng nhập địa chỉ email hợp lệ.',
  'login.errPassword': 'Mật khẩu cần có ít nhất 6 ký tự.',
  'login.errServer': 'Chức năng đăng nhập chưa được kết nối với máy chủ.',
} as const;

export type Key = keyof typeof vi;

const en: Record<Key, string> = {
  'lang.label': 'Change language',
  'lang.vi': 'Tiếng Việt',
  'lang.en': 'English',

  'nav.products': 'Products',
  'nav.types': 'Photo types',
  'nav.how': 'How it works',
  'nav.guide': 'Photo guide',
  'nav.pricing': 'Pricing',
  'nav.create': 'Create photo',
  'nav.login': 'Log in',
  'nav.logout': 'Log out',
  'nav.menu': 'Toggle menu',
  'nav.productsServices': 'Products & Services',
  'nav.p1': '✨ 01. AI ID photos (ID card, Passport, Visa)',
  'nav.p2': '📦 02. Prints & home delivery (studio prints)',
  'nav.p3': '🏢 03. Solutions for businesses & schools',
  'nav.p4': '📑 Photo type catalogue (200+ standards)',
  'auth.brandAria': 'PixaID, back to home',

  'login.title': 'Log in to your account',
  'login.email': 'Email address',
  'login.password': 'Password',
  'login.remember': 'Remember me',
  'login.forgot': 'Forgot password?',
  'login.submit': 'Log in',
  'login.social': 'Or log in with',
  'login.noAccount': "Don't have an account?",
  'login.signup': 'Sign up now',
  'login.errEmail': 'Please enter a valid email address.',
  'login.errPassword': 'Your password must be at least 6 characters.',
  'login.errServer': 'Login is not connected to the server yet.',
};

const DICT: Record<Lang, Record<Key, string>> = { vi, en };
const STORAGE_KEY = 'pixaid-lang';

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'vi' || saved === 'en') return saved;
  } catch {
    /* trình duyệt chặn lưu trữ */
  }
  return 'vi';
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string };
const LangContext = createContext<Ctx>({ lang: 'vi', setLang: () => {}, t: (k) => vi[k] });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* bỏ qua */
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const value = useMemo<Ctx>(() => ({ lang, setLang, t: (k) => DICT[lang][k] }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLang = () => useContext(LangContext);
