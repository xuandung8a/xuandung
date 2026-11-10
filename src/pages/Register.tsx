import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AuthShell, Field, GREEN, SocialRow, submitClass, submitStyle } from '../components/auth/AuthShell';

export function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agree, setAgree] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setMessage('Vui lòng nhập họ và tên.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setMessage('Vui lòng nhập địa chỉ email hợp lệ.');
    if (password.length < 6) return setMessage('Mật khẩu cần có ít nhất 6 ký tự.');
    if (password !== confirm) return setMessage('Mật khẩu nhập lại chưa khớp.');
    if (!agree) return setMessage('Bạn cần đồng ý với điều khoản sử dụng để tiếp tục.');
    setMessage('Chức năng đăng ký chưa được kết nối với máy chủ.');
  };

  return (
    <AuthShell
      title="Tạo tài khoản mới"
      titleId="register-title"
      footer={
        <>
          Đã có tài khoản?{' '}
          <Link to="/login" className="hover:underline" style={{ color: GREEN }}>
            Đăng nhập
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-3.5">
        <Field icon="user" label="Họ và tên" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        <Field icon="mail" label="Địa chỉ email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field icon="lock" label="Mật khẩu" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Field icon="lock" label="Nhập lại mật khẩu" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />

        <label className="flex cursor-pointer items-start gap-2 text-[13.5px] leading-snug text-slate-700">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#2E9E6B]" />
          <span>
            Tôi đồng ý với{' '}
            <Link to="/dieu-khoan-su-dung" className="font-semibold hover:underline" style={{ color: GREEN }}>
              điều khoản sử dụng
            </Link>{' '}
            và{' '}
            <Link to="/chinh-sach-bao-mat" className="font-semibold hover:underline" style={{ color: GREEN }}>
              chính sách bảo mật
            </Link>
            .
          </span>
        </label>

        {message && (
          <p role="alert" className="text-[13.5px] text-[#B42318]">
            {message}
          </p>
        )}

        <button type="submit" className={submitClass} style={submitStyle}>
          Đăng ký
        </button>
      </form>

      <SocialRow label="Hoặc đăng ký với" />
    </AuthShell>
  );
}
