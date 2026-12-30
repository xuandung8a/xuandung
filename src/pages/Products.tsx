import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { services, tools } from '../components/layout/productsData';

const INK = '#1B1B1F';
const NAVY = '#0A1B2B';
const YELLOW = 'var(--px-accent)';
const BODY = '#3F4650';
const FONT = "'Montserrat', Inter, ui-sans-serif, system-ui, sans-serif";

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

/* ---------- hình vẽ tay nhỏ màu vàng, dùng làm nhãn dán quanh ảnh ---------- */
const o = { stroke: INK, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function DoodleTarget({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="22" cy="27" r="15" style={{ fill: YELLOW }} {...o} />
      <circle cx="22" cy="27" r="9" fill="#fff" {...o} />
      <circle cx="22" cy="27" r="3.5" style={{ fill: YELLOW }} {...o} />
      <path d="M24 25 41 9M35 6l7 1-1 7" fill="none" {...o} />
    </svg>
  );
}

function DoodleBubble({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 52 48" className={className} aria-hidden>
      <path d="M6 8h38a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H28l-9 8v-8H6a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4Z" style={{ fill: YELLOW }} {...o} />
      <path d="M26 30c-8-5-9-9-6-11 2-1 4 0 6 3 2-3 4-4 6-3 3 2 2 6-6 11Z" fill="#fff" {...o} strokeWidth={1.6} />
    </svg>
  );
}

function DoodleFlash({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden>
      <rect x="10" y="16" width="38" height="30" rx="7" style={{ fill: YELLOW }} {...o} />
      <path d="M20 16l4-7h12l4 7" fill="none" {...o} />
      <circle cx="29" cy="31" r="9" fill="#fff" {...o} />
      <circle cx="29" cy="31" r="3.5" fill={INK} />
      <path d="M52 10l-3 5M57 20h-6M54 30l-5-3" fill="none" {...o} />
    </svg>
  );
}

const h2 = 'text-[30px] font-semibold leading-tight tracking-[-0.01em] md:text-[40px]';

/* ---------- Bốn bước: mỗi ảnh đã có sẵn tiêu đề, mô tả và màn hình điện thoại ---------- */
const pipeline = [
  { title: 'Chọn loại giấy tờ', text: 'Chọn giấy tờ hoặc kích thước cần dùng. PixaID tự đặt khung cắt đúng quy định.', img: '/step-1-giay-to.png' },
  { title: 'Chuẩn bị ảnh', text: 'Sau khi chụp bằng điện thoại, hệ thống tách nền và căn khuôn mặt theo từng loại giấy tờ.', img: '/step-2-chuan-bi.png' },
  { title: 'Kiểm tra bằng AI', text: 'Xem kết quả kiểm tra phông nền, ánh sáng, vị trí khuôn mặt theo loại ảnh đã chọn.', img: '/step-3-kiem-tra.png' },
  { title: 'Tải ảnh về', text: 'Tải ảnh để nộp trực tuyến hoặc mang đi in.', img: '/step-4-tai-ve.png' },
];

const stats = [
  { value: '13', note: 'Loại ảnh cho hộ chiếu, visa, căn cước, thẻ sinh viên, hồ sơ việc làm', label: 'Loại giấy tờ' },
  { value: '12', note: 'Tiêu chí về khuôn mặt, ánh sáng, độ nét và vật che', label: 'Tiêu chí kiểm tra' },
  { value: '300 DPI', note: 'Tệp JPG hoặc PNG đúng kích thước in', label: 'Chất lượng file' },
  { value: '5+', note: 'Khổ 2×3, 3×4, 4×6, 3.5×4.5, 5×5 cm và khổ visa', label: 'Kích thước ảnh' },
];


export function Products() {
  useEffect(() => {
    document.title = 'Sản phẩm PixaID: tạo ảnh thẻ online';
    const meta = document.querySelector('meta[name="description"]') ?? document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'description' }));
    meta.setAttribute(
      'content',
      'Tạo ảnh thẻ online đúng khổ cho căn cước, hộ chiếu, visa, thẻ sinh viên và hồ sơ xin việc.',
    );
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-white pt-[72px] [--px-accent:#F7B500] max-md:[--px-accent:#1646E8]" style={{ fontFamily: FONT, color: INK }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');`}</style>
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

        {/* 1. Giới thiệu: tiêu đề giữa trang, ảnh nhỏ bo góc và nhãn dán vẽ tay xung quanh */}
        <section className="relative overflow-hidden" aria-labelledby="gioi-thieu">
          <div className="relative mx-auto max-w-[1200px] px-4 pb-16 pt-14 sm:px-6 lg:min-h-[620px] lg:px-8 lg:pt-24">
            <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
              <DoodleFlash className="h-14 w-16" />
              <motion.h1
                id="gioi-thieu"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 text-[36px] font-semibold leading-[1.15] tracking-[-0.01em] md:text-[52px]"
              >
                Giới thiệu về PixaID
              </motion.h1>
              <p className="mt-6 max-w-[520px] text-[16px] leading-relaxed" style={{ color: BODY }}>
                PixaID là công cụ tạo ảnh thẻ online: tải một tấm selfie, hệ thống tách nền, cắt đúng khổ giấy tờ và kiểm tra trước khi bạn tải về.
              </p>
              <Link
                to="/upload"
                className="mt-8 flex h-[52px] items-center justify-center rounded-full px-10 text-[16px] font-bold text-black max-md:text-white transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
                style={{ backgroundColor: YELLOW }}
              >
                Tạo ảnh thẻ ngay
              </Link>
            </div>

            {/* ảnh quanh tiêu đề (chỉ hiện từ màn hình lớn) */}
            <div className="mt-12 grid grid-cols-3 gap-3 lg:hidden">
              {['/studio-shoot.webp', '/doc-passport.png', '/studio-model.webp'].map((src) => (
                <img key={src} src={src} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
              ))}
            </div>
            <div aria-hidden className="pointer-events-none hidden lg:block">
              <div className="absolute right-[6%] top-[8%] w-[230px]">
                <img src="/studio-shoot.webp" alt="" width={773} height={567} className="aspect-[16/10] w-full rounded-2xl object-cover" />
                <DoodleBubble className="absolute -bottom-6 -right-6 h-12 w-14" />
              </div>
              <div className="absolute left-[5%] top-[30%] w-[150px]">
                <img src="/doc-passport.png" alt="" width={463} height={662} className="aspect-[7/10] w-full rounded-2xl object-cover" />
                <DoodleTarget className="absolute -bottom-6 -right-5 h-12 w-12" />
              </div>
              <div className="absolute bottom-[4%] right-[10%] w-[250px]">
                <img src="/studio-model.webp" alt="" width={1673} height={940} className="aspect-[16/10] w-full rounded-2xl object-cover" />
                <DoodleFlash className="absolute -left-6 -top-8 h-12 w-14" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Con số của sản phẩm */}
        <section className="mx-auto max-w-[1100px] px-4 pb-24 pt-8 sm:px-6 lg:px-8" aria-labelledby="con-so">
          <Reveal className="text-center">
            <h2 id="con-so" className={h2}>
              Ảnh thẻ chuẩn quốc tế
            </h2>
            <span aria-hidden className="mx-auto mt-5 block h-[2px] w-20 bg-slate-300" />
            <p className="mx-auto mt-6 max-w-[760px] text-[16px] leading-[1.8]" style={{ color: BODY }}>
              Mỗi tấm ảnh được xử lý theo khổ của từng loại giấy tờ: tỉ lệ khuôn mặt, nền, ánh sáng và kích thước. Bạn có thể dùng ảnh để nộp hồ sơ trực tuyến hoặc in ngay.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { src: '/pack-envelope.webp', alt: 'Phong bì PixaID đựng ảnh in và thẻ cảm ơn có mã QR tải ảnh HD', w: 700, h: 747 },
              { src: '/pack-folder.png', alt: 'Bìa gấp PixaID chứa tám ảnh thẻ và mã QR tải ảnh gốc', w: 300, h: 215 },
              { src: '/pack-poster.png', alt: 'Tờ rơi PixaID: tạo ảnh thẻ chuẩn mọi nhu cầu', w: 235, h: 460 },
            ].map((im, i) => (
              <Reveal key={im.src} delay={i * 0.08}>
                <div className="flex h-[320px] items-center justify-center overflow-hidden rounded-[28px] bg-[#EEF3FA] p-5">
                  <img src={im.src} alt={im.alt} width={im.w} height={im.h} loading="lazy" className="h-full w-full rounded-xl object-contain" />
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((st, i) => (
              <Reveal key={st.label} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-[28px] bg-[#F7F7F8] p-8">
                  <p className="text-[34px] font-semibold leading-tight">{st.value}</p>
                  <span aria-hidden className="mt-4 block h-px w-14 bg-slate-300" />
                  <p className="mt-4 text-[13px] font-medium uppercase leading-snug tracking-[0.02em]">{st.label}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: BODY }}>
                    {st.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 3. Dịch vụ và công cụ: thẻ có viền */}
        <section className="mx-auto max-w-[1100px] px-4 pb-24 sm:px-6 lg:px-8" aria-labelledby="dich-vu">
          <Reveal>
            <h2 id="dich-vu" className={h2}>
              Dịch vụ của PixaID
            </h2>
            <span aria-hidden className="mt-4 block h-[3px] w-14" style={{ backgroundColor: YELLOW }} />
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <Link
                    to={s.to}
                    className="group flex h-full flex-col rounded-lg border border-slate-300 bg-white p-6 transition-colors hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
                  >
                    <span className="flex gap-1" aria-hidden>
                      {[0, 1, 2].map((n) => (
                        <span key={n} className="h-[18px] w-[18px]" style={{ backgroundColor: i === n ? YELLOW : '#2FB574' }} />
                      ))}
                    </span>
                    <span className="mt-5 text-[18px] font-semibold leading-snug">{s.title}</span>
                    <span className="mt-3 text-[15px] leading-relaxed" style={{ color: BODY }}>
                      {s.text}
                    </span>
                    <span className="mt-auto flex items-center gap-1.5 pt-8 text-[14px] font-semibold group-hover:underline">
                      Xem chi tiết <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[14px]" style={{ color: BODY }}>
            Công cụ hỗ trợ:{' '}
            {tools.map((t, i) => (
              <span key={t.label}>
                <Link to={t.to} className="font-semibold underline-offset-4 hover:underline" style={{ color: INK }}>
                  {t.label}
                </Link>
                {i < tools.length - 1 && <span aria-hidden> · </span>}
              </span>
            ))}
          </p>
        </section>

        {/* 4. Từ ảnh selfie đến ảnh sẵn sàng: nền tối, bốn ảnh minh họa từng bước */}
        <section className="mx-auto max-w-[1200px] px-4 pb-24 sm:px-6 lg:px-8" aria-labelledby="quy-trinh">
          <div className="relative overflow-hidden rounded-[28px]" style={{ backgroundColor: NAVY }}>
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-[360px] w-[460px] rounded-full bg-[#1260c8]/25 blur-[90px]" />
            <div className="relative px-6 pb-10 pt-10 md:px-10 md:pt-12">
              <h2 id="quy-trinh" className="max-w-[620px] text-[28px] font-semibold leading-[1.2] text-white md:text-[38px]">
                Từ tấm selfie đến ảnh sẵn sàng sử dụng.
              </h2>
              <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-slate-300">
                Chọn loại giấy tờ, chụp ảnh bằng PixaID, kiểm tra các lỗi thường gặp và tải kết quả về.
              </p>
            </div>
            <ol className="relative grid gap-4 px-4 pb-4 md:grid-cols-2 lg:grid-cols-4">
              {pipeline.map((st, i) => (
                <li key={st.title}>
                  <Reveal delay={i * 0.07}>
                    {/* tiêu đề và mô tả đã nằm trong ảnh; giữ bản chữ ẩn cho trình đọc màn hình và công cụ tìm kiếm */}
                    <h3 className="sr-only">{st.title}</h3>
                    <p className="sr-only">{st.text}</p>
                    <img
                      src={st.img}
                      alt={`${st.title}: ${st.text}`}
                      loading="lazy"
                      width={523}
                      height={566}
                      className="aspect-[523/566] w-full rounded-2xl object-cover"
                    />
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
