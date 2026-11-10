import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { USER_KEY } from '../lib/socialAuth';
import { AuthShell, GREEN } from '../components/auth/AuthShell';

/** Nhận kết quả đăng nhập từ Google/Facebook (token nằm trong phần # của địa chỉ), lấy tên và email rồi về trang chủ. */
export function AuthCallback() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const token = params.get('access_token');
    const provider = params.get('state');
    if (!token || (provider !== 'google' && provider !== 'facebook')) {
      setError('Đăng nhập không thành công hoặc đã bị hủy.');
      return;
    }

    const url =
      provider === 'google'
        ? 'https://www.googleapis.com/oauth2/v3/userinfo'
        : `https://graph.facebook.com/me?fields=name,email&access_token=${encodeURIComponent(token)}`;

    fetch(url, provider === 'google' ? { headers: { Authorization: `Bearer ${token}` } } : undefined)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('bad response'))))
      .then((u: { name?: string; email?: string }) => {
        try {
          localStorage.setItem(USER_KEY, JSON.stringify({ provider, name: u.name ?? '', email: u.email ?? '' }));
        } catch {
          /* bỏ qua khi trình duyệt chặn lưu trữ */
        }
        navigate('/', { replace: true });
      })
      .catch(() => setError('Không lấy được thông tin tài khoản. Vui lòng thử lại.'));
  }, [navigate]);

  return (
    <AuthShell
      title={error ? 'Đăng nhập chưa thành công' : 'Đang đăng nhập...'}
      titleId="callback-title"
      footer={
        <Link to="/login" className="hover:underline" style={{ color: GREEN }}>
          Quay lại trang đăng nhập
        </Link>
      }
    >
      <p role={error ? 'alert' : 'status'} className="mt-7 text-center text-[14px] text-slate-700">
        {error ?? 'Vui lòng chờ trong giây lát.'}
      </p>
    </AuthShell>
  );
}
