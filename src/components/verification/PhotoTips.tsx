import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';

const STEP_MS = 4500;
const YELLOW = 'var(--tip-accent)';
const INK = '#1E2540';
const TITLE = '#46515F';
const BODY = '#5B6672';

const steps = [
  {
    title: 'Chỉnh ánh sáng',
    text: 'Giữ điện thoại ngang tầm mắt, hướng mặt về phía nguồn sáng để ánh sáng đều, không đổ bóng lên khuôn mặt.',
  },
  {
    title: 'Vào đúng khung',
    text: 'Đưa khuôn mặt vào khung oval trên màn hình, nhìn thẳng vào camera và mở to mắt, không nghiêng đầu.',
  },
  {
    title: 'Tư thế tự nhiên',
    text: 'Giữ đầu thẳng, vẻ mặt trung lập. Không đội mũ, đeo kính râm hay khẩu trang che khuôn mặt.',
  },
  {
    title: 'Chụp ảnh của bạn!',
    text: 'Giữ chắc tay, chỉ một khuôn mặt trong khung. PixaID tự kiểm tra ảnh và báo lỗi nếu chưa đạt.',
  },
];

/** Mục "Cách chụp ảnh": 4 bước dạng lưới 2x2, thanh tiến trình chạy qua từng bước, bên phải là ảnh trước và sau khi xử lý. */
export function PhotoTips() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setTimeout(() => setActive((v) => (v + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, reduced]);

  return (
    <section aria-labelledby="cach-chup-anh" className="tips-font [--tip-accent:#F7B500] max-md:[--tip-accent:#1646E8]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');
        .tips-font { font-family: 'Montserrat', Inter, ui-sans-serif, system-ui, sans-serif; }
        @keyframes tipfill { from { width: 0%; } to { width: 100%; } }
        .tip-fill { animation: tipfill ${STEP_MS}ms linear forwards; }
        @media (prefers-reduced-motion: reduce) { .tip-fill { animation: none; width: 100%; } }
      `}</style>

      <h2 id="cach-chup-anh" className="text-[32px] font-semibold leading-tight tracking-[-0.01em] md:text-[42px]" style={{ color: INK }}>
        Cách chụp ảnh
      </h2>

      <div className="mt-9 grid items-start gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        {/* Bốn bước */}
        <ol
          className="grid auto-rows-fr gap-x-10 gap-y-9 sm:grid-cols-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {steps.map((s, i) => {
            const isActive = i === active;
            return (
              <li key={s.title} className="flex">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={isActive ? 'step' : undefined}
                  className="group flex w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
                >
                  <span
                    className={`flex h-[30px] w-[30px] items-center justify-center rounded-full text-[14px] font-bold text-white transition-colors ${
                      isActive ? '' : 'bg-[#475667]'
                    }`}
                    style={{
                      backgroundColor: isActive ? YELLOW : undefined,
                      boxShadow: isActive ? '0 0 0 7px color-mix(in srgb, var(--tip-accent) 28%, transparent)' : '0 0 0 7px rgba(71,86,103,0.10)',
                    }}
                  >
                    {i + 1}
                  </span>
                  <span className="mt-6 block text-[18px] font-semibold leading-snug transition-colors" style={{ color: isActive ? INK : TITLE }}>{s.title}</span>
                  <span className="mt-2 mb-6 block min-h-[5.1em] text-[14.5px] font-normal leading-[1.7] transition-colors" style={{ color: isActive ? '#27303B' : BODY }}>{s.text}</span>
                  <span className="mt-auto block h-[3px] w-full overflow-hidden rounded-full bg-[#D6D6D6]">
                    {isActive ? (
                      <span key={`${active}-${paused}`} className={`block h-full ${paused ? 'w-full' : 'tip-fill'}`} style={{ backgroundColor: YELLOW }} />
                    ) : i < active ? (
                      <span className="block h-full w-full bg-[#9AA3AC]" />
                    ) : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Trước và sau */}
        <div>
          <div className="relative mx-auto flex max-w-[460px] items-center gap-2 rounded-2xl bg-[#EFE6D8] px-7 py-9">
            <figure className="relative w-[46%] shrink-0">
              <img
                src="/demo-person.png"
                alt="Ảnh selfie gốc, nền phòng, ánh sáng không đều"
                width={600}
                height={800}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-xl object-cover object-top"
              />
              <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#EF4B5B] text-white shadow-md" aria-label="Chưa đạt">
                <X className="h-4 w-4" strokeWidth={3} />
              </span>
            </figure>

            <svg viewBox="0 0 80 60" className="h-14 w-16 shrink-0 text-slate-800" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M6 34C20 50 50 50 70 22" />
              <path d="M58 20l13 2-3 13" />
            </svg>

            <figure className="relative w-[46%] shrink-0">
              <img
                src="/demo-passport.png"
                alt="Ảnh thẻ sau khi xử lý, nền trắng"
                width={600}
                height={800}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-xl bg-slate-100 object-cover object-top"
              />
              <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#2FB574] text-white shadow-md" aria-label="Đạt chuẩn">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              {/* tấm ảnh dàn trang nhỏ */}
              <span className="absolute -bottom-4 -right-3 grid w-[46%] grid-cols-2 gap-1 rounded-md bg-white p-1.5 shadow-lg" aria-hidden>
                {[0, 1, 2, 3].map((n) => (
                  <img key={n} src="/demo-passport.png" alt="" loading="lazy" className="aspect-[3/4] w-full rounded-[3px] object-cover object-top" />
                ))}
              </span>
            </figure>
          </div>

          <Link
            to="/upload"
            className="mt-10 flex h-[52px] w-full items-center justify-center rounded-full text-[16px] font-bold text-black max-md:text-white transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
            style={{ backgroundColor: YELLOW }}
          >
            Bắt đầu chụp ảnh
          </Link>
        </div>
      </div>
    </section>
  );
}
