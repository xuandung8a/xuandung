import { useState } from 'react';
import { Sparkles, Crown, CircleCheck, Check, Settings, Globe, Image as ImageLucide, FileText, Cpu, Maximize, ShieldCheck, Zap, Smile, Percent, Clock, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  GlyphPortrait as IconPhotoCount,
  GlyphPixels as IconResolution,
  GlyphBackdrop as IconBackground,
  GlyphJacket as IconOutfit,
  IconCheckCircle,
} from './PlanIcons';
import { Link } from 'react-router-dom';

export function PricingCards() {
  const [activeTab, setActiveTab] = useState<number>(1);

  // 3 tabs tailored specifically for PixaID software solutions (Shortened & Concise)
  const tabs = [
    {
      id: 0,
      name: "Cá nhân & Sinh viên",
      title: "Giá tạo ảnh thẻ AI cho cá nhân & sinh viên",
      desc: "Tự chụp tại nhà, AI tự động tách nền và căn chỉnh chuẩn hồ sơ xin việc, thẻ sinh viên."
    },
    {
      id: 1,
      name: "Hộ chiếu & Dịch vụ Visa",
      title: "Giá tạo ảnh thẻ, hộ chiếu & visa chuẩn quốc tế",
      desc: "Tự động kiểm định sinh trắc học, đạt chuẩn nộp hồ sơ trực tuyến."
    },
    {
      id: 2,
      name: "Doanh nghiệp & Studio",
      title: "Giá giải pháp cho Studio & Doanh nghiệp",
      desc: "Dàn trang in ấn Lab tự động và hỗ trợ tích hợp cổng API trực tiếp."
    }
  ];

  // 3 gói giá: Miễn phí, Start up, Pro
  const plans = [
    {
      id: 'free',
      name: "Miễn phí",
      popular: false,
      oldPrice: null as string | null,
      price: "0",
      unit: "/lượt",
      note: "Trải nghiệm ngay, không cần thẻ",
      desc: "Phù hợp để thử nhanh công nghệ tách nền và nhận diện khuôn mặt AI.",
      cta: "Dùng thử",
      ctaLink: "/upload",
      specs: [
        { icon: IconPhotoCount, bold: "1 ảnh", rest: "thẻ tiêu chuẩn cơ bản" },
        { icon: IconResolution, bold: "Chuẩn Web", rest: "(72 DPI)" },
        { icon: IconBackground, bold: "Nền Xanh, Trắng", rest: "tự động đổi phông" },
      ],
      includes: "Đầy đủ tính năng cơ bản:",
      features: [
        "Tự động nhận diện khuôn mặt AI",
        "Tách nền và đổi phông Xanh / Trắng",
        "Xem trước kết quả sắc nét tức thì",
        "Tải file ảnh JPG chất lượng chuẩn Web",
        "Kiểm tra căn bản vị trí khuôn mặt"
      ]
    },
    {
      id: 'startup',
      name: "Start up",
      popular: false,
      oldPrice: "49.000" as string | null,
      price: "29.000",
      unit: "/ảnh",
      note: "Giá khi mua từ 2 năm",
      desc: "Phù hợp làm ảnh thẻ chuẩn ICAO nộp hồ sơ xin việc, bằng lái, CCCD.",
      cta: "Dùng thử",
      ctaLink: "/upload",
      specs: [
        { icon: IconPhotoCount, bold: "1 ảnh", rest: "chuẩn quốc tế ICAO Doc 9303" },
        { icon: IconResolution, bold: "300 DPI", rest: "sắc nét, sẵn sàng in" },
        { icon: IconBackground, bold: "Nền đa sắc", rest: "theo chuẩn từng giấy tờ" },
      ],
      includes: "Gồm gói Miễn phí, cộng thêm:",
      features: [
        "Đạt chuẩn 100% nộp Hộ chiếu, Visa, CCCD",
        "Tự động căn chỉnh tỷ lệ cằm - đỉnh đầu (70% - 80%)",
        "Xuất file dàn trang khổ 4x6 cm in tại tiệm",
        "Lưu trữ đám mây vĩnh viễn",
        "Hotline và chat hỗ trợ 8h-18h"
      ]
    },
    {
      id: 'pro',
      name: "Pro",
      popular: true,
      oldPrice: "99.000" as string | null,
      price: "59.000",
      unit: "/combo",
      note: "Giá khi mua từ 2 năm",
      desc: "Phù hợp hồ sơ Visa Mỹ, Schengen, du học, cần thay trang phục và làm đẹp bằng AI.",
      cta: "Đăng ký ngay",
      ctaLink: "/upload",
      specs: [
        { icon: IconPhotoCount, bold: "5 ảnh", rest: "đủ kích thước (2x3, 3x4, 4x6, 3.5x4.5, 5x5)" },
        { icon: IconResolution, bold: "600 DPI", rest: "Ultra-HD" },
        { icon: IconOutfit, bold: "AI thay trang phục", rest: "vest, sơ mi trắng" },
      ],
      includes: "Gồm gói Start up, cộng thêm:",
      features: [
        "Tự động làm mịn da, xóa mụn, dọn tóc con",
        "File dàn trang in ấn chuẩn Lab 10x15cm (8-16 ảnh)",
        "Tải file PNG tách nền trong suốt chất lượng gốc"
      ],
      perks: [
        "Chứng nhận đạt chuẩn ICAO",
        "Hỗ trợ ưu tiên 24/7, hoàn tiền và hỗ trợ nộp lại"
      ] as string[] | undefined
    }
  ] as Array<{
    id: string; name: string; popular: boolean; oldPrice: string | null; price: string; unit: string;
    note: string; desc: string; cta: string; ctaLink: string;
    specs: { icon: typeof IconPhotoCount; bold: string; rest: string }[];
    includes: string; features: string[]; perks?: string[];
  }>;

  // Comparison Matrix Data
  const comparisonFeatures = [
    { cat: "Xử lý & Định dạng ảnh", name: "Số lượng ảnh xuất ra", free: "1 ảnh cơ bản", startup: "1 ảnh chuẩn ICAO", pro: "5 ảnh đủ kích thước" },
    { cat: "Xử lý & Định dạng ảnh", name: "Độ phân giải xuất file", free: "Chuẩn Web (72 DPI)", startup: "Sắc nét 300 DPI", pro: "Siêu nét 600 DPI Ultra-HD" },
    { cat: "Xử lý & Định dạng ảnh", name: "Tách & đổi phông nền AI", free: "Nền Xanh, Trắng", startup: "Nền đa sắc chuẩn", pro: "Mọi màu nền + PNG trong suốt" },
    { cat: "Xử lý & Định dạng ảnh", name: "File dàn trang in ấn", free: "Không hỗ trợ", startup: "Khổ 4x6 cm (4 ảnh)", pro: "Khổ Lab 10x15 cm (8-16 ảnh)" },
    { cat: "Chuẩn Quốc Tế & AI", name: "Kiểm định ICAO Doc 9303", free: "Kiểm tra sơ bộ", startup: "Đạt chuẩn 100%", pro: "Đạt chuẩn 100% + Chứng nhận" },
    { cat: "Chuẩn Quốc Tế & AI", name: "AI thay trang phục công sở", free: "Không hỗ trợ", startup: "Không hỗ trợ", pro: "Vest & Sơ mi AI cao cấp" },
    { cat: "Chuẩn Quốc Tế & AI", name: "Làm mịn da & dọn tóc con", free: "Cơ bản", startup: "Tự động", pro: "AI Retouching chuyên nghiệp" },
    { cat: "Chính Sách & Hỗ Trợ", name: "Cam kết hoàn tiền 100%", free: "Không", startup: "Có (bảo hành đạt chuẩn)", pro: "Có (hoàn tiền + hỗ trợ nộp lại)" },
    { cat: "Chính Sách & Hỗ Trợ", name: "Thời gian lưu trữ đám mây", free: "24 giờ", startup: "Vĩnh viễn", pro: "Vĩnh viễn + Sao lưu đám mây" },
    { cat: "Chính Sách & Hỗ Trợ", name: "Hỗ trợ khách hàng", free: "Email giờ hành chính", startup: "Hotline & Chat 8h-18h", pro: "Ưu tiên 24/7 chuyên viên riêng" }
  ];

  const catIcons: Record<string, typeof Settings> = {
    'Xử lý & Định dạng ảnh': ImageLucide,
    'Chuẩn Quốc Tế & AI': Globe,
    'Chính Sách & Hỗ Trợ': Settings,
  };
  const rowIcons: Record<string, typeof Settings> = {
    'Số lượng ảnh xuất ra': ImageLucide,
    'Độ phân giải xuất file': FileText,
    'Tách & đổi phông nền AI': Cpu,
    'File dàn trang in ấn': Maximize,
    'Kiểm định ICAO Doc 9303': ShieldCheck,
    'AI thay trang phục công sở': Zap,
    'Làm mịn da & dọn tóc con': Smile,
    'Cam kết hoàn tiền 100%': Percent,
    'Thời gian lưu trữ đám mây': Clock,
    'Hỗ trợ khách hàng': Headphones,
  };

  const currentTab = tabs[activeTab];

  return (
    <div className="w-full bg-white font-sans text-slate-800 selection:bg-blue-600/20 selection:text-blue-700">

      {/* =========================================================================
          1. DARK BANNER HEADER - EXACT SAPO REPLICA (Ảnh 2)
          ========================================================================= */}
      {/* =========================================================================
          1. DARK BANNER HEADER - EXACT SAPO REPLICA (Ảnh 1 & 2)
          ========================================================================= */}
      <section
        className="relative w-full pt-[72px] overflow-hidden"
        style={{
          background: 'linear-gradient(90deg, #051423 0%, #081F33 50%, #062529 100%)'
        }}
      >
        {/* Subtle radial ambient lighting centered behind the text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[220px] bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none" />

        {/* CENTERED TEXT CONTAINER: Exactly centered vertically & horizontally in the dark background */}
        <div className="py-11 sm:py-13 md:py-15 px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center justify-center">

          {/* Main Title: Crisp, slightly smaller and perfectly proportioned */}
          <motion.h1
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="text-[25px] sm:text-[29px] md:text-[33px] font-bold text-white tracking-tight leading-[1.25] mb-2.5 max-w-3xl mx-auto"
          >
            Bảng giá dịch vụ phần mềm PixaID
          </motion.h1>

          {/* Subtitle: Soft ice-blue color, slightly smaller and elegant */}
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="text-[#D4E4F2] text-[14px] sm:text-[15px] md:text-[15.5px] font-normal max-w-2xl mx-auto leading-relaxed"
          >
            Lựa chọn giải pháp phù hợp với nhu cầu của bạn và dùng thử miễn phí ngay
          </motion.p>
        </div>

        {/* TAB BAR CONTAINER: Pinned directly to the bottom edge of dark banner, more compact & refined */}
        <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="w-full max-w-[760px] mx-auto rounded-t-xl overflow-hidden bg-[#EBF2F8] border-t border-l border-r border-[#C8DCED] shadow-[0_-4px_16px_rgba(0,0,0,0.1)]"
          >
            <div className="grid grid-cols-3 divide-x divide-[#C8DCED] h-12 md:h-[52px]">

              {/* TAB 1: Cá nhân & Sinh viên */}
              <button
                type="button"
                onClick={() => setActiveTab(0)}
                className={`flex items-center justify-center gap-2 sm:gap-2.5 px-2.5 sm:px-4 h-full transition-all duration-200 cursor-pointer select-none ${activeTab === 0
                    ? "bg-white text-[#1E293B] shadow-sm relative z-10"
                    : "bg-[#EBF2F8] text-[#475569] hover:text-[#0F172A] hover:bg-white/60"
                  }`}
              >
                {/* Professional Smart ID Badge Icon */}
                <div className={`w-5 h-5 shrink-0 flex items-center justify-center transition-opacity ${activeTab === 0 ? "opacity-100" : "opacity-85"}`}>
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                    <rect x="4" y="3" width="16" height="18" rx="3" stroke="#0084FF" strokeWidth="2" strokeLinecap="round" />
                    <path d="M9.5 3v1.5a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V3" stroke="#0084FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.8" stroke="#0084FF" strokeWidth="1.8" fill="#EBF4FE" />
                    <path d="M7.8 17c0-2 1.9-3.4 4.2-3.4s4.2 1.4 4.2 3.4" stroke="#0084FF" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </div>
                <span className={`truncate tracking-tight text-[13.5px] sm:text-[14.5px] ${activeTab === 0 ? "font-bold text-[#1E293B]" : "font-medium text-[#475569]"}`}>
                  {tabs[0].name}
                </span>
              </button>

              {/* TAB 2: Hộ chiếu & Dịch vụ Visa (ACTIVE TAB) */}
              <button
                type="button"
                onClick={() => setActiveTab(1)}
                className={`flex items-center justify-center gap-2 sm:gap-2.5 px-2.5 sm:px-4 h-full transition-all duration-200 cursor-pointer select-none ${activeTab === 1
                    ? "bg-white text-[#1E293B] shadow-sm relative z-10"
                    : "bg-[#EBF2F8] text-[#475569] hover:text-[#0F172A] hover:bg-white/60"
                  }`}
              >
                {/* Biometric Passport with ICAO Chip + Emerald Verified Visa Seal (Cyan #00B4D8 + Green #00C274) */}
                <div className={`w-5 h-5 shrink-0 flex items-center justify-center transition-opacity ${activeTab === 1 ? "opacity-100" : "opacity-85"}`}>
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                    <rect x="2.5" y="2.5" width="13" height="19" rx="2.5" stroke="#00B4D8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="5.5" y1="2.5" x2="5.5" y2="21.5" stroke="#00B4D8" strokeWidth="1.4" opacity="0.6" strokeLinecap="round" />
                    <circle cx="10.5" cy="9.5" r="2.4" stroke="#00B4D8" strokeWidth="1.7" fill="#E6F8FB" />
                    <line x1="6.8" y1="9.5" x2="8.1" y2="9.5" stroke="#00B4D8" strokeWidth="1.6" strokeLinecap="round" />
                    <line x1="12.9" y1="9.5" x2="14.2" y2="9.5" stroke="#00B4D8" strokeWidth="1.6" strokeLinecap="round" />
                    <circle cx="17.5" cy="16.5" r="4.8" fill="#FFFFFF" stroke="#00C274" strokeWidth="2" />
                    <path d="M15.3 16.5l1.6 1.6 3.1-3.3" stroke="#00C274" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className={`truncate tracking-tight text-[13.5px] sm:text-[14.5px] ${activeTab === 1 ? "font-bold text-[#1E293B]" : "font-medium text-[#475569]"}`}>
                  {tabs[1].name}
                </span>
              </button>

              {/* TAB 3: Doanh nghiệp & Studio */}
              <button
                type="button"
                onClick={() => setActiveTab(2)}
                className={`flex items-center justify-center gap-2 sm:gap-2.5 px-2.5 sm:px-4 h-full transition-all duration-200 cursor-pointer select-none ${activeTab === 2
                    ? "bg-white text-[#1E293B] shadow-sm relative z-10"
                    : "bg-[#EBF2F8] text-[#475569] hover:text-[#0F172A] hover:bg-white/60"
                  }`}
              >
                {/* Professional Studio DSLR Camera with Optical Lens */}
                <div className={`w-5 h-5 shrink-0 flex items-center justify-center transition-opacity ${activeTab === 2 ? "opacity-100" : "opacity-85"}`}>
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                    <path d="M4 8.5h2.6l1.5-2.2a1.2 1.2 0 0 1 1-.5h5.8a1.2 1.2 0 0 1 1 .5l1.5 2.2H20a2.5 2.5 0 0 1 2.5 2.5v7.5a2.5 2.5 0 0 1-2.5 2.5H4a2.5 2.5 0 0 1-2.5-2.5V11A2.5 2.5 0 0 1 4 8.5z" stroke="#0084FF" strokeWidth="1.9" strokeLinejoin="round" />
                    <circle cx="12" cy="14.2" r="4" stroke="#0084FF" strokeWidth="1.8" />
                    <circle cx="12" cy="14.2" r="2" fill="#00B4D8" fillOpacity="0.25" stroke="#00B4D8" strokeWidth="1.5" />
                    <circle cx="18.5" cy="11.5" r="1" fill="#0084FF" />
                  </svg>
                </div>
                <span className={`truncate tracking-tight text-[13.5px] sm:text-[14.5px] ${activeTab === 2 ? "font-bold text-[#1E293B]" : "font-medium text-[#475569]"}`}>
                  {tabs[2].name}
                </span>
              </button>

            </div>
          </motion.div>
        </div>
      </section>


      {/* =========================================================================
          2. WHITE SECTION: SUBHEADER & PRICING CARDS (Ảnh 2)
          ========================================================================= */}
      <section className="relative w-full pt-8 md:pt-12 pb-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

          {/* Subheader below tabs - Lightened font color & softer weight */}
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-11">
            <h2 className="text-[19px] sm:text-[22px] md:text-[24px] font-bold text-[#1E293B] tracking-tight leading-snug mb-1.5">
              {currentTab.title}
            </h2>
            <p className="text-[#64748B] text-[13.5px] sm:text-[14.5px] font-normal leading-relaxed">
              {currentTab.desc}
            </p>
          </div>


          {/* 3 thẻ giá */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch max-w-6xl mx-auto">
            {plans.map((plan) => {
              const isPro = plan.popular;
              const perks = isPro ? plan.features.slice(-2) : [];
              const list = isPro ? plan.features.slice(0, -2) : plan.features;
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col rounded-xl border p-6 ${isPro
                      ? 'border-[#1890FF] bg-gradient-to-b from-[#EAF3FF] via-[#F3F8FF] to-white'
                      : 'border-[#DCE6F2] bg-white'
                    }`}
                >
                  {isPro && (
                    <div className="pointer-events-none absolute right-0 top-0 z-10 h-24 w-24 overflow-hidden rounded-tr-xl">
                      <div className="absolute right-[-34px] top-[18px] w-[120px] rotate-45 bg-[#0084FF] py-1 text-center text-[11px] font-bold leading-tight text-white">
                        Gói<br />phổ biến
                      </div>
                    </div>
                  )}

                  <h3 className="text-[22px] font-extrabold uppercase text-slate-900">{plan.name}</h3>
                  <p className="mt-2 min-h-[44px] text-[14px] leading-snug text-slate-700">{plan.desc}</p>

                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-[38px] font-extrabold leading-none tracking-tight text-[#0084FF]">
                      {plan.price}
                      <span className="align-super text-[20px]">đ</span>
                    </span>
                    <span className="text-[15px] text-slate-600">{plan.unit}</span>
                    {plan.oldPrice && (
                      <span className="ml-2 text-[14px] text-slate-500 line-through">{plan.oldPrice}đ</span>
                    )}
                  </div>

                  <Link
                    to={plan.ctaLink}
                    className={`mt-5 flex h-11 items-center justify-center rounded-full text-[15px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${isPro
                        ? 'bg-gradient-to-r from-[#2DD479] to-[#0FC7B0] text-white hover:brightness-95'
                        : 'bg-[#E1F7EE] text-[#0E9F6E] hover:bg-[#CFF1E3]'
                      }`}
                  >
                    {plan.cta}
                  </Link>

                  <ul className="mt-6 space-y-4">
                    {plan.specs.map((s) => (
                      <li key={s.bold} className="flex items-start gap-3 text-[14px] leading-snug text-slate-800">
                        <s.icon className="h-6 w-6 shrink-0" />
                        <span>
                          <strong className="font-bold text-slate-900">{s.bold}</strong> {s.rest}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="my-6 border-t border-[#DCE6F2]" />

                  <p className="text-[15px] font-bold leading-snug text-slate-900">{plan.includes}</p>
                  <ul className="mt-4 space-y-3">
                    {list.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[14px] leading-snug text-slate-800">
                        <IconCheckCircle className="mt-0.5 h-5 w-5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {perks.length > 0 && (
                    <div className="relative mt-8 rounded-lg border border-[#6EE7B7] bg-[#ECFDF5] p-4 pt-5">
                      <span className="absolute -top-3 right-4 rounded-full border border-[#BFD3EA] bg-white px-3 py-0.5 text-[12px] font-bold text-slate-700">
                        ĐẶC QUYỀN
                      </span>
                      <ul className="space-y-3">
                        {perks.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-[14px] leading-snug text-slate-800">
                            <IconCheckCircle tone="green" className="mt-0.5 h-5 w-5 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* =========================================================================
          3. DETAILED FEATURE COMPARISON TABLE
          ========================================================================= */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
            So sánh chi tiết các gói
          </h2>
          <p className="mt-2 max-w-2xl text-base text-slate-700">
            Quyền lợi và thông số kỹ thuật của gói Miễn phí, Start up 29.000đ và Pro 59.000đ.
          </p>

          {/* Bảng đầy đủ */}
          <div className="mx-auto mt-12 max-w-[960px] overflow-x-auto pb-2 pt-6">
            <div className="min-w-[760px] rounded-2xl border border-[#DCE6F5] bg-white p-3 shadow-[0_10px_40px_-18px_rgba(30,90,200,0.35)]">
              <table className="w-full table-fixed border-separate border-spacing-0 text-left">
                <caption className="sr-only">Bảng so sánh tính năng các gói PixaID</caption>
                <colgroup>
                  <col className="w-[31%]" />
                  <col className="w-[20%]" />
                  <col className="w-[20%]" />
                  <col className="w-[29%]" />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col" className="px-4 py-5 align-middle">
                      <span className="flex items-center gap-2 text-[19px] font-extrabold text-slate-950">
                        <Sparkles className="h-5 w-5 text-[#0A84FF]" aria-hidden />
                        Tính năng
                      </span>
                      <span className="mt-1 block text-[12px] font-normal text-slate-600">
                        So sánh các gói dịch vụ của chúng tôi
                      </span>
                    </th>
                    <th scope="col" className="px-2 py-5 text-center align-middle">
                      <span className="block text-[17px] font-bold text-slate-950">Miễn phí</span>
                      <span className="mt-0.5 block text-[22px] font-extrabold text-[#0A5BD8]">0đ</span>
                    </th>
                    <th scope="col" className="px-2 py-5 text-center align-middle">
                      <span className="block text-[17px] font-bold text-slate-950">Start up</span>
                      <span className="mt-0.5 block text-[22px] font-extrabold text-[#0A5BD8]">29.000đ</span>
                    </th>
                    <th
                      scope="col"
                      className="relative rounded-t-xl border-x-2 border-t-2 border-[#2F6BFF] bg-gradient-to-b from-[#1F6BFF] to-[#0B4FD8] px-2 py-5 text-center align-middle text-white"
                    >
                      <span className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-md">
                        <Crown className="h-4 w-4 text-[#0A5BD8]" aria-hidden />
                      </span>
                      <span className="mt-1 block text-[16px] font-bold">Pro, nên chọn</span>
                      <span className="mt-0.5 block text-[22px] font-extrabold">59.000đ</span>
                    </th>
                  </tr>
                </thead>
                {Array.from(new Set(comparisonFeatures.map((f) => f.cat))).map((cat, ci, cats) => {
                  const rows = comparisonFeatures.filter((f) => f.cat === cat);
                  const CatIcon = catIcons[cat] ?? Settings;
                  return (
                    <tbody key={cat}>
                      <tr>
                        <th scope="colgroup" colSpan={3} className="bg-[#EEF4FD] px-4 py-2.5 text-[14px] font-bold text-slate-950">
                          <span className="flex items-center gap-2.5">
                            <CatIcon className="h-[18px] w-[18px] text-[#0A5BD8]" aria-hidden />
                            {cat}
                          </span>
                        </th>
                        <td className="border-x-2 border-[#2F6BFF] bg-[#EAF2FF]" />
                      </tr>
                      {rows.map((item, ri) => {
                        const RowIcon = rowIcons[item.name] ?? Check;
                        const isLast = ci === cats.length - 1 && ri === rows.length - 1;
                        const cell = (v: string) =>
                          v === 'Không' || v === 'Không hỗ trợ' ? <span className="text-slate-500">Không có</span> : v;
                        return (
                          <tr key={item.name}>
                            <th scope="row" className="border-b border-[#E6EDF7] px-4 py-3 text-[13.5px] font-medium text-slate-900">
                              <span className="flex items-center gap-3">
                                <RowIcon className="h-[18px] w-[18px] shrink-0 text-slate-600" aria-hidden />
                                {item.name}
                              </span>
                            </th>
                            <td className="border-b border-[#E6EDF7] px-2 py-3 text-center text-[13px] leading-snug text-slate-800">{cell(item.free)}</td>
                            <td className="border-b border-[#E6EDF7] px-2 py-3 text-center text-[13px] leading-snug text-slate-800">{cell(item.startup)}</td>
                            <td
                              className={`border-x-2 border-[#2F6BFF] bg-[#EAF2FF] px-3 py-3 text-[13px] font-semibold leading-snug text-slate-950 ${
                                isLast ? 'rounded-b-xl border-b-2' : 'border-b border-b-[#D3E2FA]'
                              }`}
                            >
                              <span className="flex items-center gap-2.5">
                                <CircleCheck className="h-[18px] w-[18px] shrink-0 text-[#16A34A]" aria-hidden />
                                {cell(item.pro)}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  );
                })}
              </table>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}
