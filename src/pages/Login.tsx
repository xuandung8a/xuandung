import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { backendReady, signIn } from '../lib/backend';
import { AuthShell, Field, GREEN, SocialRow, submitClass, submitStyle } from '../components/auth/AuthShell';
import { useLang } from '../lib/i18n';

export function Login() {
  const { t } = useLang();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setMessage(t('login.errEmail'));
      return;
    }
    if (password.length < 6) {
      setMessage(t('login.errPassword'));
      return;
    }
    if (!backendReady) return setMessage(t('login.errServer'));
    setMessage(null);
    try {
      const { role } = await signIn(email, password);
      navigate(role === 'admin' || role === 'super_admin' || role === 'support' ? '/admin' : role === 'staff' ? '/nhan-vien' : '/', { replace: true });
    } catch (error) {
      setMessage((error as Error).message);
    }
  };

  return (
    <AuthShell
      title={t('login.title')}
      titleId="login-title"
      footer={
        <>
          {t('login.noAccount')}{' '}
          <Link to="/dang-ky" className="hover:underline" style={{ color: GREEN }}>
            {t('login.signup')}
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="mt-5 space-y-3">
        <Field icon="user" label={t('login.email')} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field icon="lock" label={t('login.password')} type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <div className="flex items-center justify-between pt-1 text-[13px]">
          <label className="flex cursor-pointer items-center gap-2 text-slate-700">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-3.5 w-3.5 rounded-sm border-slate-300 accent-[#2563EB]" />
            {t('login.remember')}
          </label>
          <Link to="/quen-mat-khau" className="font-semibold hover:underline" style={{ color: GREEN }}>
            {t('login.forgot')}
          </Link>
        </div>

        {message && (
          <p role="alert" className="text-[13.5px] text-[#B42318]">
            {message}
          </p>
        )}

        <button type="submit" className={submitClass} style={submitStyle}>
          {t('login.submit')}
        </button>
      </form>

      <SocialRow label={t('login.social')} />
    </AuthShell>
  );
}
