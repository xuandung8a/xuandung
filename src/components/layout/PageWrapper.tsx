import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { TrustBar } from './TrustBar';
import { FloatingContactButton } from './FloatingContactButton';
import { track } from '../../lib/backend';

// Màn đăng nhập/đăng ký và trang làm việc có khung riêng: không hiện header và footer
const BARE_PATHS = ['/login', '/dang-ky', '/quen-mat-khau', '/auth/callback', '/admin', '/nhan-vien'];

export function PageWrapper() {
  const { pathname } = useLocation();
  const bare = BARE_PATHS.includes(pathname);
  // trang tạo ảnh: giữ header gọn, bỏ footer cho khách tập trung
  const noFooter = bare || pathname === '/upload';

  useEffect(() => track('visit', true), []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-primary/20 selection:text-primary">
      {!bare && <Header />}
      {pathname === '/' && <TrustBar />}
      <main className={`flex-1 ${pathname === '/' ? 'pt-9' : ''}`}>
        <Outlet />
      </main>
      {!noFooter && <Footer />}
      {!noFooter && <FloatingContactButton />}
    </div>
  );
}
