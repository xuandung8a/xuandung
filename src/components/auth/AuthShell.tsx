import { Link } from 'react-router-dom';
import { useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Lock, Mail, User, type LucideIcon } from 'lucide-react';
import { startSocialLogin, type Provider } from '../../lib/socialAuth';

export const GREEN = '#2EA66B';

/**
 * Nền studio chụp ảnh: nếu có file /login-studio.webp trong thư mục public thì dùng ảnh thật,
 * nếu chưa có thì dùng bản vẽ vector bên dưới (phông trắng, hai đèn softbox, màn hình, cây xanh).
 */
function Plant({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 0C-10-40-34-62-44-88 -18-76 -2-48 0 0Z" fill="#4C9A5B" />
      <path d="M0 0C6-46 24-74 30-104 44-70 22-30 0 0Z" fill="#5FB36C" />
      <path d="M0 0C-26-24-52-26-70-20 -48-6-22-2 0 0Z" fill="#3F8650" />
      <path d="M0 0C20-20 44-22 62-12 44 2 20 4 0 0Z" fill="#6BC079" />
    </g>
  );
}

function StudioScene() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 1200 675" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C9CCD3" />
            <stop offset="1" stopColor="#E7E9EE" />
          </linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E9EBEF" />
            <stop offset="1" stopColor="#F7F8FA" />
          </linearGradient>
          <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <filter id="blur8"><feGaussianBlur stdDeviation="8" /></filter>
        </defs>

        {/* tường và sàn */}
        <rect width="1200" height="675" fill="url(#wall)" />
        <rect y="420" width="1200" height="255" fill="url(#floor)" />
        {/* phông nền trắng cong xuống sàn */}
        <rect x="205" y="120" width="790" height="330" fill="#EEF0F4" />
        <path d="M205 450C205 470 215 480 235 482H965C985 480 995 470 995 450Z" fill="#F4F5F8" />
        <ellipse cx="600" cy="470" rx="360" ry="22" fill="#FFFFFF" opacity=".7" />

        {/* trần và đèn */}
        <rect width="1200" height="92" fill="#3B3E46" />
        <path d="M0 40H1200M0 70H1200M200 0V92M520 0V92M860 0V92" stroke="#4A4E58" strokeWidth="3" />
        {[[300, 22, 120], [640, 22, 120], [880, 20, 70], [180, 26, 60]].map(([x, y, w], i) => (
          <rect key={i} x={x} y={y} width={w} height="16" rx="2" fill="#FFFFFF" />
        ))}
        {[[470, 84], [610, 84]].map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 12} y="60" width="24" height="26" fill="#2B2D33" />
            <ellipse cx={x} cy={y + 4} rx="22" ry="12" fill="url(#glow)" />
          </g>
        ))}

        {/* rèm bên trái */}
        <rect x="0" y="90" width="130" height="410" fill="#BFC2CA" />
        {[14, 34, 56, 78, 100].map((x) => (
          <path key={x} d={`M${x} 90V500`} stroke="#A7ABB4" strokeWidth="10" opacity=".7" />
        ))}

        {/* đèn softbox bên trái */}
        <g>
          <path d="M165 240V560M165 330 100 560M165 330 235 560" stroke="#23252B" strokeWidth="5" fill="none" />
          <path d="M170 150 360 112 330 250Z" fill="#F6F7F9" stroke="#2B2D33" strokeWidth="6" />
          <path d="M170 150 345 181M170 150 335 215M170 150 355 140" stroke="#444850" strokeWidth="2" />
          <rect x="140" y="104" width="52" height="34" rx="6" fill="#2B2D33" transform="rotate(-14 166 121)" />
          <path d="M166 150 170 240" stroke="#23252B" strokeWidth="8" />
        </g>

        {/* đèn bát giác bên phải */}
        <g>
          <path d="M905 280V560M905 400 850 560M905 400 962 560" stroke="#23252B" strokeWidth="5" fill="none" />
          <path d="M850 160 892 124H962L1004 160V232L962 268H892L850 232Z" fill="#F8F9FB" stroke="#2B2D33" strokeWidth="6" transform="translate(-30 -6)" />
          <rect x="982" y="150" width="58" height="26" rx="6" fill="#2B2D33" transform="rotate(-18 1010 163)" />
          <path d="M1010 176V300" stroke="#23252B" strokeWidth="6" />
        </g>

        {/* bàn và màn hình bên phải */}
        <g>
          <rect x="1010" y="274" width="170" height="108" rx="6" fill="#2B2D33" />
          <rect x="1018" y="282" width="154" height="92" rx="3" fill="#F2F4F8" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}${c}`} x={1030 + c * 46} y={290 + r * 28} width="34" height="22" rx="2" fill="#8FB7D8" />
            )),
          )}
          <rect x="1086" y="382" width="22" height="22" fill="#B9BCC4" />
          <rect x="1040" y="402" width="116" height="9" rx="4" fill="#B9BCC4" />
          <rect x="1010" y="420" width="200" height="12" fill="#2B2D33" />
          <path d="M1030 432V610M1190 432V610" stroke="#2B2D33" strokeWidth="6" />
          <ellipse cx="1100" cy="520" rx="38" ry="10" fill="#2B2D33" />
          <path d="M1070 520V600M1130 520V600" stroke="#2B2D33" strokeWidth="5" />
        </g>

        {/* bàn máy ảnh bên trái */}
        <g>
          <rect x="0" y="474" width="170" height="10" fill="#D2D5DB" />
          <path d="M12 484V610M158 484V610" stroke="#8D919A" strokeWidth="4" />
          <rect x="0" y="540" width="170" height="8" fill="#D2D5DB" />
          <rect x="28" y="436" width="72" height="42" rx="6" fill="#2B2D33" />
          <rect x="44" y="424" width="36" height="14" rx="4" fill="#3B3E46" />
          <circle cx="116" cy="458" r="16" fill="#23252B" />
          <rect x="40" y="500" width="70" height="40" rx="4" fill="#4E7C8C" />
          <circle cx="30" cy="620" r="9" fill="#2B2D33" />
          <circle cx="150" cy="620" r="9" fill="#2B2D33" />
        </g>

        <Plant x={30} y={560} s={1.05} />
        <Plant x={1190} y={540} s={1.2} flip />

        {/* ánh sáng xanh ở chân phông */}
        <g filter="url(#blur8)">
          <ellipse cx="226" cy="480" rx="26" ry="8" fill="#3D8BFF" opacity=".75" />
          <ellipse cx="974" cy="480" rx="26" ry="8" fill="#3D8BFF" opacity=".75" />
        </g>
      </svg>

      {/* ảnh studio thật nếu có (đặt file vào public/login-studio.webp) */}
      <img
        src="/login-studio.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    </div>
  );
}

const ICONS: Record<'user' | 'mail' | 'lock', LucideIcon> = { user: User, mail: Mail, lock: Lock };

/** Ô nhập có icon bên trái, bo tròn, nền xanh rất nhạt như mẫu. */
export function Field({ icon, label, ...props }: { icon: 'user' | 'mail' | 'lock'; label: string } & InputHTMLAttributes<HTMLInputElement>) {
  const Icon = ICONS[icon];
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <Icon className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-600" strokeWidth={1.8} aria-hidden />
      <input
        {...props}
        placeholder={props.placeholder ?? label}
        className="h-12 w-full rounded-full border border-white/70 bg-[#E6EEFC]/80 pl-11 pr-4 text-[15px] text-slate-900 outline-none placeholder:text-slate-600 focus-visible:ring-2 focus-visible:ring-[#1456F0]"
      />
    </label>
  );
}

export const submitStyle = { backgroundColor: '#45464F' } as const;
export const submitClass =
  'h-12 w-full rounded-full text-[16px] font-semibold text-white transition-colors hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1456F0]';

const socialBtn =
  'flex h-11 w-11 items-center justify-center rounded-full bg-white/70 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#1456F0]';

export function SocialRow({ label }: { label: string }) {
  const [note, setNote] = useState<string | null>(null);
  const go = (p: Provider) => setNote(startSocialLogin(p));
  return (
    <>
      <p className="mt-7 text-center text-[14px] text-slate-700">{label}</p>
      <div className="mt-3 flex items-center justify-center gap-3">
        <button type="button" onClick={() => go('facebook')} aria-label="Đăng nhập với Facebook" className={socialBtn}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="#1877F2" aria-hidden>
            <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
          </svg>
        </button>
        <button type="button" onClick={() => go('twitter')} aria-label="Đăng nhập với Twitter" className={socialBtn}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="#1DA1F2" aria-hidden>
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
          </svg>
        </button>
        <button type="button" onClick={() => go('google')} aria-label="Đăng nhập với Google" className={socialBtn}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
            <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.57-5.17 3.57-8.81z" />
            <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.88-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z" />
            <path fill="#FBBC05" d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.1z" />
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.45-3.45C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.27 6.62l4 3.1C6.22 6.86 8.87 4.75 12 4.75z" />
          </svg>
        </button>
      </div>
      {note && (
        <p role="alert" className="mt-3 text-center text-[13px] leading-snug text-[#B42318]">
          {note}
        </p>
      )}
    </>
  );
}

export function AuthShell({ title, titleId, children, footer }: { title: string; titleId: string; children: ReactNode; footer: ReactNode }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#E7E9EE] px-4 py-10">
      <StudioScene />
      <section
        className="relative z-10 w-full max-w-[400px] rounded-[36px] border border-white/70 bg-white/40 px-9 pb-9 pt-8 shadow-[0_24px_60px_-20px_rgba(40,60,120,0.35),0_0_0_1px_rgba(255,255,255,0.4)_inset] backdrop-blur-xl"
        aria-labelledby={titleId}
      >
        <Link to="/" className="mx-auto flex w-fit items-center gap-2.5" aria-label="PixaID, về trang chủ">
          <img src="/logo.png" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-contain" />
          <span className="flex items-center text-[28px] font-extrabold tracking-[-0.02em]">
            <span className="text-slate-800">Pixa</span>
            <span className="bg-gradient-to-br from-blue-600 to-indigo-600 bg-clip-text text-transparent">ID</span>
          </span>
        </Link>
        <h1 id={titleId} className="mt-6 text-center text-[22px] font-bold text-slate-950">
          {title}
        </h1>
        {children}
        <p className="mt-7 text-center text-[15px] font-semibold text-slate-950">{footer}</p>
      </section>
    </div>
  );
}
