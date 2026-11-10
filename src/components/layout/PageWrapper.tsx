import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

// Trang chỉ có màn đăng nhập/đăng ký: không hiện header và footer
const BARE_PATHS = ['/login', '/dang-ky', '/auth/callback'];

export function PageWrapper() {
  const { pathname } = useLocation();
  const bare = BARE_PATHS.includes(pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-primary/20 selection:text-primary">
      {!bare && <Header />}
      <main className="flex-1">
        <Outlet />
      </main>
      {!bare && <Footer />}
    </div>
  );
}
