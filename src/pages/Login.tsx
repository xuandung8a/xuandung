import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AuthShell, Field, GREEN, SocialRow, submitClass, submitStyle } from '../components/auth/AuthShell';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setMessage('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    if (password.length < 6) {
      setMessage('Mật khẩu cần có ít nhất 6 ký tự.');
      return;
    }
    setMessage('Chức năng đăng nhập chưa được kết nối với máy chủ.');
  };

  return (
    <AuthShell
      title="Đăng nhập vào tài khoản"
      titleId="login-title"
      footer={
        <>
          Chưa có tài khoản?{' '}
          <Link to="/dang-ky" className="hover:underline" style={{ color: GREEN }}>
            Đăng ký ngay
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-3.5">
        <Field icon="user" label="Địa chỉ email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field icon="lock" label="Mật khẩu" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <div className="flex items-center justify-between text-[14px]">
          <label className="flex cursor-pointer items-center gap-2 text-slate-800">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 rounded border-slate-300 accent-[#2E9E6B]" />
            Ghi nhớ đăng nhập
          </label>
          <Link to="/lien-he" className="font-semibold hover:underline" style={{ color: GREEN }}>
            Quên mật khẩu?
          </Link>
        </div>

        {message && (
          <p role="alert" className="text-[13.5px] text-[#B42318]">
            {message}
          </p>
        )}

        <button type="submit" className={submitClass} style={submitStyle}>
          Đăng nhập
        </button>
      </form>

      <SocialRow label="Hoặc đăng nhập với" />
    </AuthShell>
  );
}
