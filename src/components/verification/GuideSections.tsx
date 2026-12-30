import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Download, PackageCheck } from 'lucide-react';

const YELLOW = 'var(--g-accent)';
const INK = '#1E2540';
const TITLE = '#46515F';
const BODY = '#5B6672';
const SLATE = '#4A5866';
const BROWN = '#5B4F45';
const PANEL = '#F2F4F6';
const TAB_MS = 5500;
const FONT = "'Montserrat', Inter, ui-sans-serif, system-ui, sans-serif";

function Styles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');
      @keyframes tabfill { from { width: 0%; } to { width: 100%; } }
      .tab-fill { animation: tabfill ${TAB_MS}ms linear forwards; }
      @media (prefers-reduced-motion: reduce) { .tab-fill { animation: none; width: 100%; } }
    `}</style>
  );
}

function CtaButton({ className = '' }: { className?: string }) {
  return (
    <Link
      to="/upload"
      className={`flex h-[52px] items-center justify-center rounded-full px-10 text-[16px] font-bold text-black max-md:text-white transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 ${className}`}
      style={{ backgroundColor: YELLOW }}
    >
      Bắt đầu chụp ảnh
    </Link>
  );
}

function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t, i) => (
        <li key={i} className="flex items-start gap-3 text-[14.5px] leading-[1.7]" style={{ color: BODY }}>
          <Check className="mt-1 h-4 w-4 shrink-0 text-[#2FB574]" strokeWidth={2.6} aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Thẻ tab có thanh tiến trình: tự chuyển sau vài giây, tạm dừng khi rê chuột, bấm để chọn. */
function Tabs({ tabs }: { tabs: { label: string; body: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setTimeout(() => setActive((v) => (v + 1) % tabs.length), TAB_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, reduced, tabs.length]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div role="tablist" className="grid gap-x-8" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.label}
              role="tab"
              type="button"
              aria-selected={on}
              onClick={() => setActive(i)}
              className="block text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
            >
              <span className="flex min-h-[52px] items-center gap-3 text-[18px] font-semibold leading-snug transition-colors" style={{ color: on ? INK : TITLE }}>
                <span
                  className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white"
                  style={{
                    backgroundColor: on ? YELLOW : '#475667',
                    boxShadow: on ? '0 0 0 6px color-mix(in srgb, var(--g-accent) 28%, transparent)' : '0 0 0 6px rgba(71,86,103,0.10)',
                  }}
                >
                  {i + 1}
                </span>
                {t.label}
              </span>
              <span className="mt-3 block h-[3px] w-full overflow-hidden rounded-full bg-[#D6D6D6]">
                {on && <span key={`${active}-${paused}`} className={`block h-full ${paused ? 'w-full' : 'tab-fill'}`} style={{ backgroundColor: YELLOW }} />}
              </span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="mt-8" aria-live="polite">
        {tabs[active].body}
      </div>
    </div>
  );
}

const h2 = 'text-[32px] font-semibold leading-tight tracking-[-0.01em] md:text-[42px]';

/* ---------- 1. AI kiểm tra ảnh ---------- */

/**
 * Sơ đồ ảnh thẻ 35 x 45 mm. Đặt ảnh người thật (đã được người chụp đồng ý) vào public/sample-id-photo.jpg,
 * ảnh sẽ tự hiện đúng vào khung. Khi chưa có ảnh, sơ đồ dùng hình bóng người để không phải dùng ảnh giả.
 * Chiều cao đầu theo ICAO: 32 đến 36 mm (70 đến 80% chiều cao ảnh).
 */
function MeasuredPhoto() {
  // Khung ảnh trong hệ tọa độ 300 x 300: 35:45 tương ứng 170 x 219
  const F = { x: 66, y: 54, w: 170, h: 219 };
  const crown = F.y + F.h * 0.1;
  const chin = F.y + F.h * 0.1 + F.h * 0.757; // khoảng 34 mm
  const cx = F.x + F.w / 2;
  const eyeY = crown + (chin - crown) * 0.46; // đường mắt, khoảng 55% tính từ cằm
  const arrow = (x1: number, y1: number, x2: number, y2: number) => (
    <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={INK} strokeWidth="1.4" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
  );
  const chip = (x: number, y: number, w: number, label: string, fill: string) => (
    <g>
      <rect x={x - w / 2} y={y - 11} width={w} height="22" rx="5" fill={fill} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff" fontFamily="Montserrat, Inter, sans-serif">
        {label}
      </text>
    </g>
  );

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px]">
      <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full" role="img" aria-label="Sơ đồ ảnh thẻ 35 nhân 45 mm, chiều cao đầu từ 32 đến 36 mm">
        <defs>
          <marker id="dim-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M1 1L9 5L1 9" fill="none" stroke={INK} strokeWidth="1.6" />
          </marker>
        </defs>

        {/* khung ảnh */}
        <rect x={F.x} y={F.y} width={F.w} height={F.h} rx="6" fill="#DDE2E6" stroke="#B7BFC7" strokeWidth="1.2" />

        {/* chân dung phác họa đúng tỉ lệ người thật (dùng khi chưa có ảnh thật) */}
        <g>
          {/* vai và áo */}
          <path
            d={`M${F.x + 2} ${F.y + F.h}C${F.x + 6} ${F.y + F.h - 30} ${cx - 62} ${chin + 34} ${cx - 22} ${chin + 20}L${cx + 22} ${chin + 20}C${cx + 62} ${chin + 34} ${F.x + F.w - 6} ${F.y + F.h - 30} ${F.x + F.w - 2} ${F.y + F.h}Z`}
            fill="#9FAAB6"
          />
          {/* cổ */}
          <path d={`M${cx - 17} ${chin - 10}L${cx - 17} ${chin + 24}C${cx - 8} ${chin + 34} ${cx + 8} ${chin + 34} ${cx + 17} ${chin + 24}L${cx + 17} ${chin - 10}Z`} fill="#C2CAD3" />
          {/* cổ áo hình chữ V */}
          <path d={`M${cx - 22} ${chin + 20}L${cx} ${chin + 52}L${cx + 22} ${chin + 20}L${cx + 10} ${chin + 20}L${cx} ${chin + 36}L${cx - 10} ${chin + 20}Z`} fill="#E3E8ED" />
          {/* tai */}
          <ellipse cx={cx - 53} cy={eyeY + 8} rx="5" ry="11" fill="#C2CAD3" />
          <ellipse cx={cx + 53} cy={eyeY + 8} rx="5" ry="11" fill="#C2CAD3" />
          {/* khuôn mặt: rộng ở gò má, thon dần xuống cằm */}
          <path
            d={`M${cx} ${crown + 4}C${cx + 40} ${crown + 4} ${cx + 54} ${crown + 36} ${cx + 52} ${crown + 70}C${cx + 50} ${crown + 118} ${cx + 30} ${chin - 6} ${cx} ${chin}C${cx - 30} ${chin - 6} ${cx - 50} ${crown + 118} ${cx - 52} ${crown + 70}C${cx - 54} ${crown + 36} ${cx - 40} ${crown + 4} ${cx} ${crown + 4}Z`}
            fill="#D1D8DF"
          />
          {/* tóc */}
          <path
            d={`M${cx - 56} ${crown + 62}C${cx - 62} ${crown + 6} ${cx - 28} ${crown - 6} ${cx} ${crown - 4}C${cx + 28} ${crown - 6} ${cx + 62} ${crown + 6} ${cx + 56} ${crown + 62}C${cx + 46} ${crown + 32} ${cx + 22} ${crown + 20} ${cx} ${crown + 22}C${cx - 22} ${crown + 20} ${cx - 46} ${crown + 32} ${cx - 56} ${crown + 62}Z`}
            fill="#7C8794"
          />
          {/* mắt, mày, mũi, miệng */}
          <g fill="none" stroke="#8D98A4" strokeWidth="2" strokeLinecap="round">
            <path d={`M${cx - 31} ${eyeY - 9}Q${cx - 21} ${eyeY - 14} ${cx - 11} ${eyeY - 9}M${cx + 11} ${eyeY - 9}Q${cx + 21} ${eyeY - 14} ${cx + 31} ${eyeY - 9}`} />
            <path d={`M${cx} ${eyeY + 6}L${cx - 4} ${eyeY + 26}Q${cx} ${eyeY + 29} ${cx + 4} ${eyeY + 26}`} strokeWidth="1.6" />
            <path d={`M${cx - 14} ${eyeY + 46}Q${cx} ${eyeY + 52} ${cx + 14} ${eyeY + 46}`} />
          </g>
          <g fill="#6F7B88">
            <ellipse cx={cx - 21} cy={eyeY} rx="6.5" ry="3" />
            <ellipse cx={cx + 21} cy={eyeY} rx="6.5" ry="3" />
          </g>
        </g>

        {/* đường giữa mặt và đường mắt */}
        <path d={`M${cx} ${F.y + 4}V${F.y + F.h - 4}`} stroke="#3B82F6" strokeWidth="0.9" strokeDasharray="2 4" opacity="0.7" />
        <path d={`M${F.x} ${eyeY}H${F.x + F.w}`} stroke="#3B82F6" strokeWidth="1" strokeDasharray="4 3" />

        {/* đường chuẩn đỉnh đầu và cằm */}
        <g stroke="#2FB574" strokeWidth="1.2" strokeDasharray="4 3">
          <path d={`M${F.x} ${crown}H${F.x + F.w + 18}`} />
          <path d={`M${F.x} ${chin}H${F.x + F.w + 18}`} />
        </g>

        {/* kích thước ngang 35 mm */}
        {arrow(F.x, 28, F.x + F.w, 28)}
        {chip(cx, 28, 56, '35 mm', INK)}

        {/* kích thước dọc 45 mm */}
        {arrow(40, F.y, 40, F.y + F.h)}
        {chip(40, F.y + F.h / 2, 56, '45 mm', INK)}

        {/* chiều cao đầu */}
        <path d={`M${F.x + F.w + 18} ${crown}V${chin}`} stroke="#2FB574" strokeWidth="1.6" markerStart="url(#dim-arrow)" markerEnd="url(#dim-arrow)" />
        {chip(F.x + F.w + 18, (crown + chin) / 2, 72, '32–36 mm', '#1E9E62')}
      </svg>

      {/* ảnh người thật: tự ẩn nếu chưa có file */}
      <img
        src="/sample-id-photo.jpg"
        alt="Ảnh thẻ mẫu căn đúng khung 35 x 45 mm"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        className="absolute rounded-md object-cover object-top"
        style={{ left: `${(F.x / 300) * 100}%`, top: `${(F.y / 300) * 100}%`, width: `${(F.w / 300) * 100}%`, height: `${(F.h / 300) * 100}%` }}
      />
    </div>
  );
}

function ReviewedPhoto() {
  return (
    <div className="relative mx-auto w-[230px] py-4">
      <img src="/id_hero_blue.jpg" alt="Ảnh thẻ nền xanh" width={896} height={1200} loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover object-top" />
      <span className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[12px] font-bold text-[#168A55] shadow-md">
        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
        Chuyên viên duyệt
      </span>
    </div>
  );
}

export function ExpertSection() {
  return (
    <section aria-labelledby="ai-chuyen-gia" className="[--g-accent:#F7B500] max-md:[--g-accent:#1646E8]" style={{ fontFamily: FONT }}>
      <Styles />
      <h2 id="ai-chuyen-gia" className={h2} style={{ color: INK }}>
        AI kiểm tra ảnh
      </h2>
      <div className="mt-8">
        <Tabs
          tabs={[
            {
              label: 'AI kiểm tra bằng thuật toán thông minh',
              body: (
                <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
                  <div className="overflow-hidden rounded-xl" style={{ backgroundColor: PANEL }}>
                    <img
                      src="/ai-selfie-to-id.jpg"
                      alt="Chụp selfie bằng điện thoại, AI chuyển thành ảnh thẻ chuẩn"
                      width={1013}
                      height={581}
                      loading="lazy"
                      className="block h-auto w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="mb-4 text-[14.5px] leading-[1.7]" style={{ color: BODY }}>
                      Thuật toán của PixaID phân tích từng bức ảnh để đảm bảo:
                    </p>
                    <CheckList items={['Nhận dạng khuôn mặt chính xác', 'Căn chỉnh khung hình ảnh', 'Tách và đổi nền sạch, đồng nhất', 'Cắt đúng kích thước từng loại giấy tờ', 'Cân bằng ánh sáng trên khuôn mặt']} />
                    <CtaButton className="mt-8" />
                  </div>
                </div>
              ),
            },
            {
              label: 'Chuyên viên xác minh',
              body: (
                <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
                  <div className="overflow-hidden rounded-xl" style={{ backgroundColor: PANEL }}>
                    <img
                      src="/expert-verify.jpg"
                      alt="Minh họa dịch vụ chuyên viên kiểm tra ảnh"
                      width={1024}
                      height={577}
                      loading="lazy"
                      className="block h-auto w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[14.5px] leading-[1.7]" style={{ color: BODY }}>
                      Chuyên viên PixaID kiểm duyệt ảnh của bạn trước khi bàn giao (khi thêm kiểm duyệt, hoặc gói Trọn gói).
                    </p>
                    <p className="mb-4 mt-4 text-[14.5px] leading-[1.7]" style={{ color: BODY }}>
                      Các chỉnh sửa gồm:
                    </p>
                    <CheckList items={['Làm mịn da, loại bỏ khuyết điểm tạm thời như mụn', 'Dọn những sợi tóc thừa quanh khuôn mặt', 'Cân bằng lại độ sáng và độ tương phản', 'Loại bỏ các vết bẩn nhỏ do ống kính hoặc máy quét']} />
                    <CtaButton className="mt-8" />
                  </div>
                </div>
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}

/* ---------- 2. Bảo đảm ---------- */

function ApprovedStamp() {
  return (
    <svg viewBox="0 0 100 100" className="absolute -bottom-5 -right-5 h-[92px] w-[92px] -rotate-[14deg]" aria-hidden>
      <circle cx="50" cy="50" r="44" fill="rgba(255,255,255,0.7)" stroke="#2FB574" strokeWidth="4" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#2FB574" strokeWidth="1.6" />
      <text x="50" y="47" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2FB574" fontFamily="Montserrat, Inter, sans-serif">XEM</text>
      <text x="50" y="63" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2FB574" fontFamily="Montserrat, Inter, sans-serif">TRƯỚC</text>
    </svg>
  );
}

export function GuaranteeSection() {
  return (
    <section aria-labelledby="bao-dam" className="[--g-accent:#F7B500] max-md:[--g-accent:#1646E8]" style={{ fontFamily: FONT }}>
      <h2 id="bao-dam" className={h2} style={{ color: INK }}>
        Bảo đảm
      </h2>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="overflow-hidden rounded-xl" style={{ backgroundColor: BROWN }}>
          <img
            src="/guarantee-capture.jpg"
            alt="Chụp ảnh thẻ bằng điện thoại với khung căn khuôn mặt"
            width={975}
            height={596}
            loading="lazy"
            className="block h-auto w-full object-cover"
          />
        </div>

        <div className="max-w-[460px]">
          <p className="text-[14.5px] leading-[1.7]" style={{ color: BODY }}>
            Tại PixaID, sự hài lòng và an tâm của bạn là ưu tiên hàng đầu.
          </p>
          <div className="mt-4">
            <CheckList items={['Bạn xem trước ảnh và tạo lại miễn phí với bản hiện tại.']} />
          </div>
          <h3 className="mt-6 text-[15px] font-bold leading-snug" style={{ color: INK }}>
            Nếu ảnh bị trả lại thì sao?
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.7]" style={{ color: BODY }}>
            Hãy chụp và tạo lại theo đúng yêu cầu của nơi nộp. Chính sách cho gói trả phí sẽ được công bố khi mở bán.
          </p>
          <div className="mt-4">
            <CheckList items={['Gửi câu hỏi qua trang liên hệ nếu bạn cần giúp.']} />
          </div>
          <CtaButton className="mt-8 w-fit" />
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Vận chuyển ---------- */

const ink = { stroke: INK, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function SheetIllustration() {
  return (
    <div className="relative mx-auto flex h-[230px] w-full max-w-[300px] items-center justify-center">
      <div className="grid w-[112px] grid-cols-2 gap-1.5 p-2" style={{ backgroundColor: SLATE }}>
        {[0, 1, 2, 3].map((n) => (
          <img key={n} src="/id_photo_4d_white.jpg" alt="" loading="lazy" className="aspect-[3/4] w-full rounded-[2px] object-cover object-top" />
        ))}
      </div>
      <svg viewBox="0 0 120 130" className="ml-3 h-[150px] w-[130px]" aria-hidden>
        <rect x="26" y="8" width="68" height="40" rx="3" fill="#fff" {...ink} />
        <rect x="8" y="46" width="104" height="48" rx="8" fill="#fff" {...ink} />
        <rect x="22" y="86" width="76" height="34" rx="2" style={{ fill: YELLOW }} {...ink} />
        <path d="M30 62h22" fill="none" {...ink} />
        <circle cx="94" cy="62" r="4" style={{ fill: YELLOW }} {...ink} />
      </svg>
    </div>
  );
}

function DigitalIllustration() {
  return (
    <div className="relative mx-auto flex h-[230px] items-center justify-center">
      <div className="relative w-[130px] rounded-xl p-2" style={{ backgroundColor: SLATE }}>
        <img src="/id_hero_blue.jpg" alt="" loading="lazy" className="aspect-[3/4] w-full rounded-lg object-cover object-top" />
        <span className="absolute -bottom-4 -right-4 flex h-12 w-12 items-center justify-center rounded-full shadow-md" style={{ backgroundColor: YELLOW }}>
          <Download className="h-6 w-6 text-black max-md:text-white" strokeWidth={2.4} aria-hidden />
        </span>
      </div>
    </div>
  );
}

function ParcelIllustration() {
  return (
    <div className="relative mx-auto flex h-[230px] items-center justify-center">
      <svg viewBox="0 0 200 170" className="h-[190px] w-[230px]" aria-hidden>
        <path d="M30 60 100 28l70 32v78l-70 30-70-30Z" fill="#fff" {...ink} />
        <path d="M30 60l70 32 70-32M100 92v76" fill="none" {...ink} />
        <path d="M65 44l70 32v24l-18-8V84L47 52Z" style={{ fill: YELLOW }} {...ink} />
      </svg>
      <span className="absolute bottom-3 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md">
        <PackageCheck className="h-6 w-6 text-[#2FB574]" strokeWidth={2.2} aria-hidden />
      </span>
    </div>
  );
}

function ShipBody({ visual, children }: { visual: ReactNode; children: ReactNode }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div className="rounded-xl p-6" style={{ backgroundColor: PANEL }}>
        {visual}
      </div>
      <div className="max-w-[480px]">
        {children}
        <CtaButton className="mt-8 w-fit" />
      </div>
    </div>
  );
}

export function ShippingSection() {
  return (
    <section aria-labelledby="van-chuyen" className="[--g-accent:#F7B500] max-md:[--g-accent:#1646E8]" style={{ fontFamily: FONT }}>
      <Styles />
      <h2 id="van-chuyen" className={h2} style={{ color: INK }}>
        Vận chuyển
      </h2>
      <div className="mt-8">
        <Tabs
          tabs={[
            {
              label: 'Ảnh kỹ thuật số',
              body: (
                <ShipBody visual={<DigitalIllustration />}>
                  <CheckList
                    items={[
                      'Sau khi ảnh được duyệt, bạn tải file ngay trên trang web hoặc trong tài khoản của mình.',
                      'Ảnh tải về là JPG hoặc PNG 300 DPI.',
                    ]}
                  />
                </ShipBody>
              ),
            },
            {
              label: 'Mẫu sẵn sàng in',
              body: (
                <ShipBody visual={<SheetIllustration />}>
                  <CheckList
                    items={[
                      'Mẫu in sẵn được dàn trang theo khổ giấy: khổ 4×6 cm ở đơn có kiểm duyệt, khổ Lab 10×15 cm (8-16 ảnh) ở gói Trọn gói.',
                      'Bạn có thể in ảnh tại các cửa hàng ảnh gần nhất.',
                      'Hoặc in tại nhà bằng giấy ảnh bán ở các cửa hàng nhiếp ảnh hay văn phòng phẩm.',
                    ]}
                  />
                </ShipBody>
              ),
            },
            {
              label: 'Giao hàng bản in',
              body: (
                <ShipBody visual={<ParcelIllustration />}>
                  <CheckList
                    items={[
                      'Dịch vụ in và giao ảnh tận nơi dành cho gói Trọn gói.',
                      'Hiện bạn tải tệp về và in tại tiệm ở chế độ kích thước thật.',
                    ]}
                  />
                </ShipBody>
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}
