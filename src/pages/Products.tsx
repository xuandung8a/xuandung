import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import { services, tools, groups } from '../components/layout/productsData';

/**
 * Hình dạng chủ đạo của trang: khung ảnh thẻ dọc 3:4 với một góc trên bên phải bị cắt chéo,
 * như tấm thẻ thật. Nó lặp lại ở hero, khung ảnh, ô bước, nút bấm, chấm đầu dòng và dải cuối trang.
 */
const chamfer = (pct: number): CSSProperties => ({
  clipPath: `polygon(0 0, ${100 - pct}% 0, 100% ${pct * 0.75}%, 100% 100%, 0 100%)`,
});
const chamferPx = (px: number): CSSProperties => ({
  clipPath: `polygon(0 0, calc(100% - ${px}px) 0, 100% ${px}px, 100% 100%, 0 100%)`,
});

const BLUE = '#0B5FFF';

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Bullet({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-[0.7em] w-[0.7em] shrink-0 bg-current ${className}`}
      style={chamferPx(4)}
    />
  );
}

const picks = [
  { img: '/id_hero_blue.jpg', alt: 'Ảnh thẻ nền xanh dùng cho giấy tờ tùy thân' },
  { img: '/id_photo_4d_white.jpg', alt: 'Ảnh thẻ nền xám nhạt dùng cho hộ chiếu và visa' },
  { img: '/3x4.png', alt: 'Ảnh thẻ 3x4 dùng cho hồ sơ học tập' },
  { img: '/id_photo_4d_blue.jpg', alt: 'Ảnh thẻ nền xanh dùng cho hồ sơ xin việc' },
];

const steps = [
  {
    name: 'Chụp một tấm selfie',
    text: 'Ảnh chụp bằng điện thoại, không cần phông nền hay đèn studio.',
    img: '/id_hero_casual.jpg',
    alt: 'Ảnh selfie gốc trước khi xử lý',
    tile: 'bg-slate-200',
  },
  {
    name: 'Tách nền, dò khuôn mặt',
    text: 'Hệ thống tách nền và căn khuôn mặt theo tỉ lệ ICAO Doc 9303.',
    img: '/id_photo_4d_white.jpg',
    alt: 'Ảnh đã tách nền, đang dò khuôn mặt',
    tile: 'bg-[#CFE0FF]',
  },
  {
    name: 'Tải ảnh thẻ chuẩn',
    text: 'Chọn khổ giấy tờ, kiểm định đạt chuẩn rồi tải file hoặc đặt in.',
    img: '/id_hero_blue.jpg',
    alt: 'Ảnh thẻ hoàn chỉnh nền xanh',
    tile: 'bg-[#0B5FFF]',
  },
];

export function Products() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    document.title = 'Sản phẩm PixaID: tạo ảnh thẻ online chuẩn ICAO, in ảnh, giải pháp doanh nghiệp';
    const meta = document.querySelector('meta[name="description"]') ?? document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'description' }));
    meta.setAttribute(
      'content',
      'Tạo ảnh thẻ online chuẩn ICAO cho CCCD, hộ chiếu, visa, thẻ sinh viên và hồ sơ xin việc. In ảnh giao tận nơi, xử lý hàng loạt cho trường học và doanh nghiệp.',
    );
  }, []);

  const group = groups[active];

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-white pt-[72px] text-slate-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              name: 'Sản phẩm và dịch vụ PixaID',
              itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, description: s.text })),
            }),
          }}
        />

        {/* 1. Hero: khung ảnh thẻ cực lớn, bị cắt bởi mép màn hình */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="absolute -right-[6vw] top-0 hidden h-[min(88svh,860px)] w-[44vw] lg:block"
            style={{ ...chamfer(22), backgroundColor: BLUE }}
          />
          <div className="mx-auto grid min-h-[min(88svh,860px)] max-w-[1320px] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
            <div className="relative z-10">
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-[44px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[64px] lg:text-[76px]"
              >
                Ảnh thẻ chuẩn ICAO online
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 max-w-[34ch] text-[18px] leading-relaxed text-slate-800 sm:text-[22px]"
              >
                Tải một tấm selfie, PixaID tách nền, cắt đúng khổ giấy tờ và kiểm định trước khi bạn tải về hoặc đặt in.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10"
              >
                <Link
                  to="/upload"
                  style={chamferPx(14)}
                  className="inline-flex h-14 items-center bg-[#0B5FFF] px-9 text-[16px] font-bold text-white transition-colors hover:bg-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5FFF]"
                >
                  Tạo ảnh thẻ ngay
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="z-10 w-full max-w-[360px] bg-[#0B5FFF] p-5 sm:ml-auto lg:absolute lg:left-[69vw] lg:top-1/2 lg:ml-0 lg:w-[24vw] lg:max-w-[420px] lg:-translate-y-1/2 lg:bg-transparent lg:p-0"
              style={chamfer(8)}
            >
              <img
                src="/id_hero_blue.jpg"
                alt="Ảnh thẻ chuẩn ICAO nền xanh tạo bằng PixaID"
                width={896}
                height={1200}
                className="aspect-[3/4] w-full object-cover object-top"
                style={chamfer(14)}
              />
            </motion.div>
          </div>
        </section>

        {/* 2. Dịch vụ và công cụ */}
        <section className="py-24 md:py-32" aria-labelledby="dich-vu">
          <div className="mx-auto grid max-w-[1320px] gap-14 px-4 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-8">
            <Reveal className="-ml-4 sm:-ml-6 lg:-ml-[12%]">
              <img
                src="/id_photo_4d_blue.jpg"
                alt="Ảnh thẻ nền xanh sau khi xử lý"
                loading="lazy"
                width={1024}
                height={1024}
                className="h-[420px] w-[calc(100%+1rem)] object-cover object-top sm:h-[560px] sm:w-[calc(100%+1.5rem)] lg:h-[min(78svh,680px)] lg:w-full"
                style={chamfer(18)}
              />
            </Reveal>

            <div>
              <Reveal>
                <h2 id="dich-vu" className="text-[36px] font-extrabold leading-tight tracking-[-0.02em] md:text-[48px]">
                  Dịch vụ và công cụ
                </h2>
              </Reveal>
              <ul className="mt-14 grid gap-x-10 gap-y-11 sm:grid-cols-2 xl:grid-cols-3">
                {[...services.map((s) => ({ title: s.title, text: s.text, to: s.to })), ...tools.map((t) => ({ title: t.label.split(':')[0], text: t.label.includes(':') ? t.label.split(':')[1].trim() : '', to: t.to }))].map(
                  (item, i) => (
                    <li key={item.title}>
                      <Reveal delay={i * 0.06}>
                        <Link to={item.to} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5FFF]">
                          <span className="flex items-center gap-2.5 text-[18px] font-semibold">
                            <Bullet className={i % 3 === 0 ? 'text-[#0B5FFF]' : i % 3 === 1 ? 'text-slate-950' : 'text-[#6EA2FF]'} />
                            <span className="group-hover:text-[#0B5FFF]">{item.title}</span>
                          </span>
                          {item.text && <span className="mt-2 block text-[16px] leading-relaxed text-slate-700">{item.text}</span>}
                        </Link>
                      </Reveal>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. Theo loại giấy tờ: chọn một tên, ảnh và đường dẫn đổi theo */}
        <section className="bg-slate-100 py-24 md:py-32" aria-labelledby="loai-giay-to">
          <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-8">
            <div>
              <h2 id="loai-giay-to" className="text-[28px] font-semibold leading-tight text-slate-600 md:text-[44px]">
                Ảnh thẻ cho giấy tờ nào?
              </h2>
              <ul className="mt-6" role="tablist" aria-label="Nhóm giấy tờ">
                {groups.map((g, i) => (
                  <li key={g.title}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className={`block py-1.5 text-left text-[30px] font-bold leading-[1.15] tracking-[-0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5FFF] md:text-[44px] ${
                        i === active ? 'text-slate-950' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {g.title}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-8 min-h-[120px]" aria-live="polite">
                <ul className="flex flex-wrap gap-x-6 gap-y-3">
                  {group.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="inline-flex items-center gap-2 text-[16px] font-semibold text-slate-950 hover:text-[#0B5FFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5FFF]"
                      >
                        <Bullet className="text-[#0B5FFF]" />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to="/loai-anh" className="mt-6 inline-block text-[16px] font-bold text-[#0B5FFF] underline underline-offset-4 hover:text-slate-950">
                  Xem hơn 120 loại ảnh thẻ
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[440px] pt-10">
              <div className="aspect-[4/5] w-full bg-[#0B5FFF]" style={chamfer(18)} aria-hidden />
              {picks.map((p, i) => (
                <motion.img
                  key={p.img}
                  src={p.img}
                  alt={p.alt}
                  loading="lazy"
                  width={896}
                  height={1200}
                  animate={{ opacity: i === active ? 1 : 0 }}
                  transition={{ duration: 0.28 }}
                  className="absolute left-[10%] top-0 h-[88%] w-[80%] object-cover object-top"
                  style={chamfer(16)}
                  aria-hidden={i !== active}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 4. Ba bước: các ô lớn dần theo thứ tự */}
        <section className="py-24 md:py-32" aria-labelledby="cach-lam">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 id="cach-lam" className="max-w-[22ch] text-[36px] font-extrabold leading-tight tracking-[-0.02em] md:text-[48px]">
                Từ selfie đến ảnh thẻ
              </h2>
            </Reveal>

            <ol className="mt-12 grid items-end gap-x-3 gap-y-12 lg:grid-cols-[3fr_4fr_5fr]">
              {steps.map((s, i) => (
                <li key={s.name}>
                  <Reveal delay={i * 0.1}>
                    <div
                      className={`flex items-center justify-center ${s.tile} ${['h-[34vw] lg:h-[30vh] lg:min-h-[240px]', 'h-[46vw] lg:h-[44vh] lg:min-h-[340px]', 'h-[62vw] lg:h-[60vh] lg:min-h-[440px]'][i]}`}
                      style={chamfer(10)}
                    >
                      <img
                        src={s.img}
                        alt={s.alt}
                        loading="lazy"
                        width={896}
                        height={1200}
                        className="h-[88%] w-auto max-w-[80%] object-cover object-top"
                        style={chamfer(14)}
                      />
                    </div>
                    <h3 className="mt-5 text-[22px] font-bold">{s.name}</h3>
                    <p className="mt-1.5 max-w-[38ch] text-[16px] leading-relaxed text-slate-700">{s.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Dải cuối: cả dải là một liên kết */}
        <Link
          to="/upload"
          aria-label="Bắt đầu tạo ảnh thẻ"
          className="group relative block overflow-hidden bg-[#0B5FFF] text-white transition-colors hover:bg-white hover:text-[#0B5FFF] focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-white"
          style={chamfer(5)}
        >
          <div className="mx-auto flex min-h-[46svh] max-w-[1400px] flex-col justify-between px-4 pb-4 pt-8 sm:px-6 md:min-h-[56svh] lg:px-8">
            <div className="flex items-start justify-between gap-6">
              <p className="max-w-[26ch] text-[18px] leading-snug md:text-[22px]">
                Tải ảnh lên, nhận ảnh thẻ chuẩn ICAO sau 30 giây.
              </p>
              <svg viewBox="0 0 48 48" className="h-8 w-8 shrink-0 md:h-12 md:w-12" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" aria-hidden>
                <path d="M12 36 36 12M16 12h20v20" />
              </svg>
            </div>
            <span className="block text-[clamp(88px,21vw,320px)] font-extrabold leading-[0.82] tracking-[-0.05em]">Bắt đầu</span>
          </div>
        </Link>
      </main>
    </MotionConfig>
  );
}
