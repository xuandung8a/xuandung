import { Link } from 'react-router-dom';
import { useCallback, useEffect, useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { startSocialLogin, type Provider } from '../../lib/socialAuth';
import { useLang } from '../../lib/i18n';

export const GREEN = '#2563EB';

/** Ô nhập phẳng nền xám nhạt, bo nhẹ, theo mẫu Signin. */
export function Field({ icon: _icon, label, ...props }: { icon: 'user' | 'mail' | 'lock'; label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <input
        {...props}
        placeholder={props.placeholder ?? label}
        className="h-10 w-full rounded-[4px] border border-transparent bg-[#EFEFEF] px-4 text-[13px] text-slate-900 outline-none transition-colors placeholder:text-slate-500 focus:border-[#2563EB] focus:bg-white"
      />
    </label>
  );
}

export const submitStyle = { backgroundColor: '#2563EB' } as const;
export const submitClass =
  'h-11 w-full rounded-[4px] text-[14px] font-medium text-white transition-colors hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]';

const socialBtn =
  'flex h-7 w-7 items-center justify-center rounded-full text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]';

const POPPINS = "'Poppins', Inter, sans-serif";

export function SocialRow({ label }: { label: string }) {
  const [note, setNote] = useState<string | null>(null);
  const go = (p: Provider) => setNote(startSocialLogin(p));
  return (
    <>
      <p className="mt-4 text-center text-[14px] text-slate-700" style={{ fontFamily: POPPINS }}>{label}</p>
      <div className="mt-2.5 flex items-center justify-center gap-3">
        <button type="button" onClick={() => go('facebook')} aria-label="Đăng nhập với Facebook" className={socialBtn} style={{ backgroundColor: '#3B5998' }}>
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
            <path d="M14 8.5V6.6c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.1 15.7 2 14.6 2 12.2 2 10.6 3.5 10.6 6.2v2.3H8V12h2.6v10H14V12h2.7l.4-3.5H14Z" />
          </svg>
        </button>
        <button type="button" onClick={() => go('twitter')} aria-label="Đăng nhập với Twitter" className={socialBtn} style={{ backgroundColor: '#1DA1F2' }}>
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
          </svg>
        </button>
        <button type="button" onClick={() => go('google')} aria-label="Đăng nhập với Google" className={socialBtn} style={{ backgroundColor: '#DD4B39' }}>
          <span className="text-[11px] font-bold leading-none" aria-hidden>G+</span>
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

/* ---------- Hiệu ứng chụp ảnh ---------- */
const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Tiếng "tách-tách" của máy ảnh, tạo bằng Web Audio (chỉ phát sau khi người dùng bấm). */
function playShutterSound(ctx: AudioContext) {
  const click = (at: number, freq: number, len: number, gain: number) => {
    const n = Math.floor(ctx.sampleRate * len);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq;
    bp.Q.value = 1.1;
    const g = ctx.createGain();
    g.gain.value = gain;
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start(ctx.currentTime + at);
  };
  click(0, 3200, 0.04, 0.9);
  click(0.085, 1800, 0.06, 0.7);
}

/** Cửa trập khép lại, đèn flash loé lên rồi tắt (khoảng 0,5 giây). */
function ShutterOverlay() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50">
      <span className="shutter-blade shutter-blade-top" />
      <span className="shutter-blade shutter-blade-bottom" />
      <span className="shutter-flash" />
    </div>
  );
}

/** Đèn studio nháy nhẹ: hai quầng sáng ở vị trí hai đèn softbox. */
function StrobeOverlay() {
  return <div aria-hidden className="studio-strobe pointer-events-none fixed inset-0 z-0" />;
}

/** Khung ngắm bốn góc "khoá nét" quanh thẻ đăng nhập. */
function Viewfinder() {
  const arm = 'absolute h-6 w-6 border-white/95';
  return (
    <div aria-hidden className="viewfinder pointer-events-none absolute -inset-3 z-20">
      <span className={`${arm} left-0 top-0 rounded-tl-[3px] border-l-2 border-t-2`} />
      <span className={`${arm} right-0 top-0 rounded-tr-[3px] border-r-2 border-t-2`} />
      <span className={`${arm} bottom-0 left-0 rounded-bl-[3px] border-b-2 border-l-2`} />
      <span className={`${arm} bottom-0 right-0 rounded-br-[3px] border-b-2 border-r-2`} />
    </div>
  );
}

/** Vị trí tâm mặt đèn trong ảnh nền studio (tỉ lệ theo chính tấm ảnh 1673x940): đèn phải ấm, đèn trái lạnh. */
const IMG_W = 1673;
const IMG_H = 940;
const LAMP_R = { x: 0.814, y: 0.318 };
const LAMP_L = { x: 0.237, y: 0.293 };

/** Ô chứa ảnh cắt đầu đèn flash nhỏ (toạ độ trong ảnh nền 1673x940). Trục xoay là khớp nối với chân đế. */
const HEAD = { x: 1472, y: 214, w: 134, h: 96 };

type Beam = { clip: string; at: { x: number; y: number }; dist: number };

/** Tia sáng từ hai đèn chiếu thẳng vào hai mép thẻ; nháy mạnh hơn mỗi khi studio nháy đèn. */
function LightBeams({ pulse, target }: { pulse: number; target: React.RefObject<HTMLElement | null> }) {
  const [geo, setGeo] = useState<{ right: Beam; left: Beam; head: { left: number; top: number; w: number; h: number } } | null>(null);

  useEffect(() => {
    const measure = () => {
      const el = target.current;
      if (!el) return;
      const c = el.getBoundingClientRect();
      const w = window.innerWidth;
      const h = window.innerHeight;
      const k = Math.max(w / IMG_W, h / IMG_H);
      const ox = (w - IMG_W * k) / 2;
      const oy = (h - IMG_H * k) / 2;
      const toScreen = (l: { x: number; y: number }) => ({ x: ox + l.x * IMG_W * k, y: oy + l.y * IMG_H * k });
      const mk = (lamp: { x: number; y: number }, edgeX: number): Beam => {
        const at = toScreen(lamp);
        const top = c.top;
        const bottom = c.bottom;
        return {
          at,
          clip: `polygon(${at.x}px ${at.y}px, ${edgeX}px ${top}px, ${edgeX}px ${bottom}px)`,
          dist: Math.hypot(at.x - edgeX, at.y - (c.top + c.height / 2)),
        };
      };
      setGeo({ right: mk(LAMP_R, c.right - 40), left: mk(LAMP_L, c.left + 40), head: { left: ox + HEAD.x * k, top: oy + HEAD.y * k, w: HEAD.w * k, h: HEAD.h * k } });
    };
    measure();
    window.addEventListener('resize', measure);
    const t = window.setTimeout(measure, 400);
    return () => {
      window.removeEventListener('resize', measure);
      window.clearTimeout(t);
    };
  }, [target]);

  if (!geo) return null;
  const grad = (b: Beam, rgb: string, a: number) => `radial-gradient(circle at ${b.at.x}px ${b.at.y}px, rgba(${rgb},0) 0, rgba(${rgb},${a * 0.35}) ${b.dist * 0.16}px, rgba(${rgb},${a}) ${b.dist * 0.5}px, rgba(${rgb},${a * 0.45}) ${b.dist * 0.82}px, rgba(${rgb},0) ${b.dist * 1.08}px)`;
  return (
    <>
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] hidden overflow-hidden sm:block">
      <div className="beam" style={{ clipPath: geo.right.clip, background: grad(geo.right, '255,246,222', 0.8) }} />
      <div className="beam" style={{ clipPath: geo.left.clip, background: grad(geo.left, '226,238,255', 0.68), animationDelay: '-3s' }} />
      <span className="lamp-glow" style={{ left: geo.right.at.x, top: geo.right.at.y, background: 'radial-gradient(circle, rgba(255,247,226,.8), rgba(255,247,226,0) 66%)' }} />
      <span className="lamp-glow" style={{ left: geo.left.at.x, top: geo.left.at.y, width: 280, height: 280, background: 'radial-gradient(circle, rgba(228,240,255,.65), rgba(228,240,255,0) 66%)', animationDelay: '-3s' }} />
      {pulse > 0 && (
        <div key={pulse}>
          <div className="beam-flash" style={{ clipPath: geo.right.clip, background: grad(geo.right, '255,250,236', 1) }} />
          <div className="beam-flash" style={{ clipPath: geo.left.clip, background: grad(geo.left, '236,244,255', 0.9), animationDelay: '.09s' }} />
        </div>
      )}
    </div>
    {/* đầu đèn flash nhỏ cạnh màn hình máy tính: xoay quanh khớp nối với chân đế; sáng mặt đèn khi studio nháy */}
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div className="flash-head" style={{ left: geo.head.left, top: geo.head.top, width: geo.head.w, height: geo.head.h }}>
        <img src="/login/flash-head.png" alt="" width={HEAD.w} height={HEAD.h} draggable={false} />
        {pulse > 0 && <span key={pulse} className="head-glow" />}
      </div>
    </div>
    </>
  );
}

const EFFECT_CSS = `
@keyframes vf-lock { 0% { inset: -30px; opacity: 0; } 55% { opacity: 1; } 100% { inset: -12px; opacity: 1; } }
.viewfinder { animation: vf-lock .7s cubic-bezier(.2,.8,.2,1) both; }

@keyframes blade-top { 0% { transform: translateY(-100%); } 28% { transform: translateY(0); } 62% { transform: translateY(0); } 100% { transform: translateY(-100%); } }
@keyframes blade-bottom { 0% { transform: translateY(100%); } 28% { transform: translateY(0); } 62% { transform: translateY(0); } 100% { transform: translateY(100%); } }
@keyframes shot-flash { 0%, 26% { opacity: 0; } 32% { opacity: .96; } 100% { opacity: 0; } }
.shutter-blade { position: absolute; left: 0; right: 0; height: 51%; background: #14171c; }
.shutter-blade-top { top: 0; animation: blade-top .55s cubic-bezier(.6,0,.3,1) both; }
.shutter-blade-bottom { bottom: 0; animation: blade-bottom .55s cubic-bezier(.6,0,.3,1) both; }
.shutter-flash { position: absolute; inset: 0; background: #fff; animation: shot-flash .55s ease-out both; }

@keyframes strobe { 0% { opacity: 0; } 12% { opacity: 1; } 100% { opacity: 0; } }
.studio-strobe {
  background:
    radial-gradient(34% 40% at 20% 28%, rgba(255,255,255,.85), rgba(255,255,255,0) 70%),
    radial-gradient(30% 38% at 78% 30%, rgba(255,255,255,.8), rgba(255,255,255,0) 70%);
  animation: strobe .6s ease-out both;
}
@media (prefers-reduced-motion: reduce) {
  .viewfinder { animation: none; }
}

/* tia sáng từ đèn flash */
@keyframes beam-breath { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
@keyframes glow-breath { 0%, 100% { opacity: .6; transform: translate(-50%, -50%) scale(.96); } 50% { opacity: 1; transform: translate(-50%, -50%) scale(1.04); } }
@keyframes beam-burst { 0% { opacity: 0; } 10% { opacity: 1; } 100% { opacity: 0; } }
.beam { position: absolute; inset: 0; mix-blend-mode: screen; filter: blur(26px); animation: beam-breath 8s ease-in-out infinite; }
.lamp-glow { position: absolute; width: 240px; height: 240px; border-radius: 9999px; transform: translate(-50%, -50%); animation: glow-breath 8s ease-in-out infinite; }
.beam-flash { position: absolute; inset: 0; mix-blend-mode: screen; filter: blur(12px); animation: beam-burst .8s ease-out both; }

/* ánh sáng phủ lên thẻ và viền sáng quanh thẻ */
.card-wrap { box-shadow: 0 0 90px 4px rgba(255,255,255,.26); }
.card-light {
  position: absolute; inset: 0; pointer-events: none; animation: beam-breath 8s ease-in-out infinite;
  background:
    radial-gradient(85% 55% at 100% 6%, rgba(255,226,168,.42), rgba(255,226,168,0) 66%),
    radial-gradient(70% 45% at 0% 8%, rgba(206,226,255,.36), rgba(206,226,255,0) 62%),
    linear-gradient(100deg, rgba(255,255,255,0) 60%, rgba(255,238,200,.3));
}
@keyframes card-hit { 0% { opacity: 0; } 14% { opacity: 1; } 100% { opacity: 0; } }
.card-hit {
  position: absolute; inset: 0; pointer-events: none; animation: card-hit .8s ease-out both;
  background: radial-gradient(90% 60% at 100% 4%, rgba(255,240,205,.8), rgba(255,240,205,0) 68%), radial-gradient(70% 50% at 0% 6%, rgba(220,236,255,.6), rgba(220,236,255,0) 64%);
}
/* đầu đèn flash nhỏ xoay qua lại như đang chỉnh hướng chiếu */
@keyframes head-swing { from { transform: rotate(-5deg) scaleX(.95); } to { transform: rotate(6deg) scaleX(1); } }
.flash-head { position: absolute; transform-origin: 52% 73%; animation: head-swing 2.6s ease-in-out infinite alternate; will-change: transform; }
.flash-head img { display: block; width: 100%; height: 100%; }
@keyframes head-glow { 0% { opacity: 0; } 12% { opacity: 1; } 100% { opacity: 0; } }
.head-glow { position: absolute; left: 24.5%; top: 58%; width: 56%; height: 78%; border-radius: 9999px; transform: translate(-50%, -50%); background: radial-gradient(circle, rgba(255,252,240,.95), rgba(255,252,240,0) 68%); mix-blend-mode: screen; animation: head-glow .8s ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .flash-head { animation: none; }
  .head-glow { display: none; }
  .beam, .lamp-glow, .card-light { animation: none; }
  .beam-flash, .card-hit { display: none; }
}
`;

export function AuthShell({ title, titleId, children, footer }: { title: string; titleId: string; children: ReactNode; footer: ReactNode }) {
  const { t } = useLang();
  const [shots, setShots] = useState(0);
  const [strobes, setStrobes] = useState(0);
  const audio = useRef<AudioContext | null>(null);
  const card = useRef<HTMLDivElement>(null);

  // Đèn studio nháy nhẹ mỗi 7–11 giây khi tab đang hiển thị.
  useEffect(() => {
    if (reducedMotion()) return;
    let timer: number;
    const loop = () => {
      timer = window.setTimeout(() => {
        if (!document.hidden) setStrobes((n) => n + 1);
        loop();
      }, 7000 + Math.random() * 4000);
    };
    timer = window.setTimeout(() => {
      setStrobes((n) => n + 1);
      loop();
    }, 2200);
    return () => window.clearTimeout(timer);
  }, []);

  // Bấm nút gửi: cửa trập đóng, đèn loé, "tách-tách".
  const onClickCapture = useCallback((e: React.MouseEvent) => {
    const btn = (e.target as HTMLElement).closest('button[type="submit"]');
    if (!btn) return;
    if (!reducedMotion()) setShots((n) => n + 1);
    try {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audio.current ??= new Ctx();
      void audio.current.resume();
      playShutterSound(audio.current);
    } catch {
      /* không có âm thanh thì thôi */
    }
  }, []);

  return (
    <div
      onClickCapture={onClickCapture}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#E7E9EE] bg-cover bg-center px-4 py-10"
      style={{ backgroundImage: "url('/login-studio-nohead.webp')" }}
    >
      <style>{EFFECT_CSS}</style>
      {strobes > 0 && <StrobeOverlay key={'s' + strobes} />}
      <LightBeams pulse={strobes} target={card} />
      {shots > 0 && <ShutterOverlay key={'c' + shots} />}
      <div ref={card} className="card-wrap relative z-10 w-full max-w-[460px]">
        <Viewfinder />
        <section
          className="relative overflow-hidden bg-white px-8 pb-7 pt-8 sm:px-10 shadow-[0_24px_60px_-20px_rgba(20,30,60,0.35)]"
          aria-labelledby={titleId}
        >
          {/* dải màu xanh ở mép phải như mẫu */}
          <span aria-hidden className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-[#60A5FA] to-[#1D4ED8]" />
          <span aria-hidden className="card-light" />
          {strobes > 0 && <span aria-hidden key={'h' + strobes} className="card-hit" />}

          <Link to="/" className="mx-auto flex w-fit items-center gap-2.5" aria-label={t('auth.brandAria')}>
            <img src="/logo.png" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-contain" />
            <span className="flex items-center text-[28px] font-extrabold tracking-[-0.02em]">
              <span className="text-slate-800">Pixa</span>
              <span className="bg-gradient-to-br from-blue-600 to-indigo-600 bg-clip-text text-transparent">ID</span>
            </span>
          </Link>
          <h1 id={titleId} className="mt-4 text-center text-[24px] font-semibold leading-tight text-black" style={{ fontFamily: POPPINS }}>
            {title}
          </h1>
          {children}
          <p className="mt-5 text-center text-[13px] text-slate-700" style={{ fontFamily: POPPINS }}>{footer}</p>
        </section>
      </div>
    </div>
  );
}
