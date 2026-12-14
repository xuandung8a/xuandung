import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, MailCheck } from 'lucide-react';
import { api } from '../lib/backend';
import { AuthShell, Field, GREEN, submitClass, submitStyle } from '../components/auth/AuthShell';

const RESEND_SECONDS = 60;

function maskEmail(email: string) {
  const [name, domain] = email.split('@');
  if (!domain) return email;
  const visible = name.slice(0, Math.min(2, name.length));
  return `${visible}${'•'.repeat(Math.max(name.length - visible.length, 3))}@${domain}`;
}

export function ForgotPassword() {
  // mở từ liên kết trong email thì có mã, hiện ô đặt mật khẩu mới
  const token = useSearchParams()[0].get('token');
  return token ? <NewPassword token={token} /> : <RequestLink />;
}

function NewPassword({ token }: { token: string }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) return setError('Mật khẩu cần có ít nhất 8 ký tự.');
    setError(null);
    try {
      await api('/auth/reset', 'POST', { token, password });
      setDone(true);
    } catch (err) {
      setError((err as Error).message);
    }
  };
  return (
    <AuthShell
      title={done ? 'Đã đổi mật khẩu' : 'Đặt mật khẩu mới'}
      titleId="forgot-title"
      footer={
        <Link to="/login" className="font-medium hover:underline" style={{ color: GREEN }}>
          Đến trang đăng nhập
        </Link>
      }
    >
      {!done && (
        <form onSubmit={submit} noValidate className="mt-5 space-y-3">
          <Field icon="lock" label="Mật khẩu mới" type="password" autoComplete="new-password" autoFocus value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && (
            <p role="alert" className="text-[13px] text-[#B42318]">
              {error}
            </p>
          )}
          <button type="submit" className={submitClass} style={submitStyle}>
            Lưu mật khẩu
          </button>
        </form>
      )}
    </AuthShell>
  );
}

function RequestLink() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = window.setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [cooldown]);

  const sendResetLink = async (address: string) => {
    try {
      await api('/auth/forgot', 'POST', { email: address });
      setSentTo(address);
      setCooldown(RESEND_SECONDS);
    } catch (err) {
      setError((err as Error).message);
      setSentTo(null);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(value)) {
      setError('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    setError(null);
    void sendResetLink(value);
  };

  const footer = (
    <Link to="/login" className="inline-flex items-center gap-1.5 font-medium hover:underline" style={{ color: GREEN }}>
      <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden />
      Quay lại đăng nhập
    </Link>
  );

  if (sentTo) {
    return (
      <AuthShell title="Kiểm tra email của bạn" titleId="forgot-title" footer={footer}>
        <div className="mx-auto mt-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F0FE]">
          <MailCheck className="h-7 w-7" style={{ color: GREEN }} strokeWidth={1.8} aria-hidden />
        </div>

        <p className="mt-4 text-center text-[14px] leading-relaxed text-slate-600">
          Nếu email này có tài khoản khách, liên kết đặt lại mật khẩu đã được gửi đến
          <br />
          <strong className="font-semibold text-slate-900">{maskEmail(sentTo)}</strong>
        </p>
        <p className="mt-2 text-center text-[13px] leading-relaxed text-slate-500">
          Liên kết có hiệu lực trong 30 phút. Nếu không thấy, hãy kiểm tra thư mục Spam hoặc Quảng cáo.
        </p>

        <p className="mt-4 text-center text-[13px] text-slate-600" aria-live="polite">
          Chưa nhận được email?{' '}
          {cooldown > 0 ? (
            <span className="tabular-nums text-slate-400">Gửi lại sau {cooldown}s</span>
          ) : (
            <button type="button" onClick={() => void sendResetLink(sentTo)} className="font-semibold hover:underline" style={{ color: GREEN }}>
              Gửi lại
            </button>
          )}
        </p>
        <p className="mt-1 text-center text-[13px]">
          <button
            type="button"
            onClick={() => {
              setSentTo(null);
              setCooldown(0);
            }}
            className="text-slate-500 underline-offset-2 hover:text-slate-800 hover:underline"
          >
            Dùng email khác
          </button>
        </p>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Quên mật khẩu?" titleId="forgot-title" footer={footer}>
      <p className="mt-2 text-center text-[14px] leading-relaxed text-slate-600">
        Nhập email bạn đã dùng để đăng ký. Chúng tôi sẽ gửi liên kết để bạn đặt lại mật khẩu.
      </p>

      <form onSubmit={onSubmit} noValidate className="mt-5 space-y-3">
        <Field
          icon="mail"
          label="Địa chỉ email"
          type="email"
          autoComplete="email"
          autoFocus
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error}
        />

        {error && (
          <p role="alert" className="text-[13px] text-[#B42318]">
            {error}
          </p>
        )}

        <button type="submit" className={submitClass} style={submitStyle}>
          Gửi liên kết đặt lại
        </button>
      </form>

      <p className="mt-4 text-center text-[13px] text-slate-600">
        Cần hỗ trợ?{' '}
        <Link to="/lien-he" className="font-semibold hover:underline" style={{ color: GREEN }}>
          Liên hệ PixaID
        </Link>
      </p>
    </AuthShell>
  );
}

