import { useEffect, useRef, useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShieldCheck, ScanFace, Sparkles, Move3d, Scissors, Lightbulb, UserCheck } from 'lucide-react';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';

export function HeroSection() {
  // Calculate dynamic user count increasing by 100-200 per day
  const userCount = useMemo(() => {
    const baseDate = new Date('2026-07-28').getTime();
    const today = new Date().getTime();
    const daysPassed = Math.max(0, Math.floor((today - baseDate) / (1000 * 60 * 60 * 24)));
    
    let count = 18000;
    for (let i = 1; i <= daysPassed; i++) {
      const pseudoRandom = (Math.sin(i * 12.345) + 1) / 2;
      count += Math.floor(100 + pseudoRandom * 100);
    }
    return count;
  }, []);

  // điện thoại: cuộn qua nút chính thì hiện thanh "Tạo ảnh miễn phí" cố định ở đáy màn hình
  const ctaRef = useRef<HTMLDivElement>(null);
  const [pastCta, setPastCta] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  // Thanh cố định chỉ hiện khi đã cuộn qua nút chính, và ẩn khi chân trang xuất hiện để không che chữ
  const showBar = pastCta && !footerInView;
  // báo cho nút "Liên hệ" nổi biết thanh cố định đang hiện để nó nâng lên, tránh che thanh
  useEffect(() => {
    const root = document.documentElement;
    if (showBar) root.setAttribute('data-sticky-cta', '');
    else root.removeAttribute('data-sticky-cta');
    return () => root.removeAttribute('data-sticky-cta');
  }, [showBar]);
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPastCta(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    const footer = document.querySelector('footer');
    let fio: IntersectionObserver | undefined;
    if (footer) {
      fio = new IntersectionObserver(([e]) => setFooterInView(e.isIntersecting), { threshold: 0 });
      fio.observe(footer);
    }
    return () => {
      io.disconnect();
      fio?.disconnect();
    };
  }, []);

  const formattedCountText = userCount.toLocaleString('vi-VN') + '+';
  const shortCountText = Math.floor(userCount / 1000) + 'k+';

  return (
    <section className="relative pt-24 lg:pt-24 pb-16 overflow-hidden bg-transparent">
      {/* Professional SaaS Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Only a subtle blue glow at the bottom right corner, exactly like Ladipage */}
        <div className="absolute -bottom-[10%] -right-[5%] w-[45%] h-[55%] bg-[#3B82F6]/15 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[5%] -right-[5%] w-[30%] h-[40%] bg-[#1D4ED8]/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Nền studio ở nửa phải của hero. Mép trái và chân ảnh mờ dần từng bước vào nền trắng, không có đường cắt. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[56%] overflow-hidden lg:block"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,.08) 10%, rgba(0,0,0,.25) 22%, rgba(0,0,0,.55) 36%, rgba(0,0,0,.85) 50%, #000 64%), linear-gradient(to bottom, #000 0%, #000 62%, rgba(0,0,0,.6) 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,.08) 10%, rgba(0,0,0,.25) 22%, rgba(0,0,0,.55) 36%, rgba(0,0,0,.85) 50%, #000 64%), linear-gradient(to bottom, #000 0%, #000 62%, rgba(0,0,0,.6) 80%, transparent 100%)',
          maskComposite: 'intersect',
          WebkitMaskComposite: 'source-in',
        }}
      >
        <img
          src="/hero-studio.webp"
          alt=""
          width={889}
          height={588}
          fetchPriority="high"
          className="h-full w-full object-cover object-right"
        />
        {/* làm dịu độ tương phản để ảnh cùng tông với nền trắng */}
        <div className="absolute inset-0 bg-white/25" />
      </div>

      <div className="max-w-[1600px] w-full mx-auto px-4 lg:px-8 z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col items-center text-center relative z-20 lg:mt-4 lg:items-start lg:text-left xl:mt-6">
          <div className="max-sm:flex max-sm:w-full max-sm:flex-col max-sm:items-center sm:contents">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="mx-auto max-w-[650px] text-[40px] max-sm:text-[clamp(32px,9.2vw,38px)] max-sm:font-medium max-sm:leading-[1.14] font-normal leading-[1.18] text-slate-900 [text-wrap:balance] sm:text-[44px] md:text-5xl lg:mx-0 lg:text-[64px] lg:leading-[1.15]">
              Công cụ tạo ảnh thẻ chuẩn quốc tế
            </h1>
            <div className="mx-auto mb-5 mt-4 max-sm:mb-[18px] max-sm:mt-5 max-sm:h-[2px] max-sm:w-[60px] h-[2px] w-14 bg-amber-400 max-sm:bg-[#1646E8] lg:mx-0 lg:mb-8 lg:mt-6 lg:w-16"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 max-sm:mb-5 w-full max-w-[360px] max-sm:max-w-none text-[15px] max-sm:px-1.5 max-sm:text-[15.5px] max-sm:leading-[1.75] max-sm:[text-wrap:balance] sm:text-[16px] font-normal leading-[1.7] text-slate-800 [text-wrap:balance] max-sm:[text-wrap:balance] md:max-w-[700px] md:text-[22px] md:leading-[1.6] md:[text-wrap:wrap] lg:mb-10 lg:pr-0 lg:font-light xl:max-w-[800px]"
          >
            <span className="sm:hidden">Chỉ cần một tấm selfie. PixaID giúp bạn tạo ảnh thẻ chuyên nghiệp trong 30 giây, với quy trình kiểm duyệt trước khi bàn giao.</span>
            <span className="max-sm:hidden">Chỉ cần một tấm selfie. PixaID tạo ảnh thẻ<br /> chuẩn quốc tế trong 30 giây và nhân viên<br className="md:hidden" /> kiểm duyệt trước khi gửi đến bạn.</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 max-sm:mb-0 grid w-full grid-cols-1 gap-3 max-sm:gap-0.5 sm:flex sm:w-auto sm:flex-row sm:gap-4"
          >
            <div ref={ctaRef} className="relative group min-w-0 flex-1 max-sm:w-full max-sm:flex-none sm:w-auto sm:flex-none">
              <Button size="lg" className="relative h-[56px] sm:h-[64px] max-sm:active:scale-[0.98] max-sm:active:bg-slate-800 w-full rounded-full px-3 max-sm:pl-6 max-sm:pr-6 sm:px-8 text-left sm:h-[64px] sm:w-auto sm:px-8 bg-slate-900 text-white shadow-xl shadow-slate-900/20 hover:bg-indigo-600 hover:shadow-indigo-500/30 hover:scale-[1.02] transition-all duration-300" asChild>
                <Link to="/upload" className="flex items-center justify-center gap-4 max-sm:w-full max-sm:justify-between sm:justify-between sm:gap-6">
                  <div className="flex flex-col items-center py-1 max-sm:flex-1 sm:items-start">
                    <span className="whitespace-nowrap text-[15px] font-bold leading-tight sm:text-[17px]">Tạo ảnh miễn phí</span>
                    <span className="hidden sm:block text-[13px] font-medium text-slate-400 group-hover:text-indigo-200 transition-colors">Không cần đăng ký</span>
                  </div>
                  <div className="flex max-sm:hidden h-[34px] w-[34px] sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white sm:bg-white/10 transition-colors sm:group-hover:bg-white/20">
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform text-slate-900 sm:text-white" />
                  </div>
                </Link>
              </Button>
            </div>

            <Button size="lg" variant="outline" className="h-[44px] min-w-0 whitespace-nowrap rounded-full px-3 text-[15px] max-sm:text-[13px] font-bold max-sm:border-0 max-sm:bg-transparent max-sm:shadow-none max-sm:underline max-sm:underline-offset-4 sm:flex-none sm:px-8 sm:h-[64px] sm:w-auto sm:text-[17px] bg-white border-2 border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 shadow-sm transition-all duration-300 hover:scale-[1.03] hover:shadow-md flex items-center justify-center" asChild>
              <a
                href="#demo-video"
                onClick={(e) => {
                  // Điện thoại: cuộn để thấy trọn khung video (bỏ qua phần tiêu đề phía trên)
                  const frame = document.getElementById('demo-video-frame');
                  if (frame && window.matchMedia('(max-width: 767px)').matches) {
                    e.preventDefault();
                    const top = frame.getBoundingClientRect().top + window.scrollY - 76;
                    window.scrollTo({ top, behavior: 'smooth' });
                  }
                }}
              >Cách Hoạt Động</a>
            </Button>
          </motion.div>

          </div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-2 max-sm:mt-[clamp(24px,8vw,32px)] flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
          >
            {/* Avatar Group */}
            <div className="flex -space-x-3">
              {[
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64",
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64",
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64",
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&h=64",
              ].map((src, i) => (
                <div key={i} className="w-12 h-12 sm:w-10 sm:h-10 rounded-full border-2 border-white overflow-hidden bg-slate-100 shadow-sm">
                  <img src={src} alt="User" className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="w-12 h-12 sm:w-10 sm:h-10 rounded-full border-2 border-white bg-slate-50 flex items-center justify-center text-[11px] font-bold text-slate-600 shadow-sm z-10">
                {shortCountText}
              </div>
            </div>
            
            {/* Text & Rating */}
            <div className="flex flex-col items-center sm:items-start">
              <div className="flex items-center gap-1 text-amber-400 max-sm:text-[#1646E8] text-[14px]">
                <svg className="h-[18px] w-[18px] fill-current sm:h-4 sm:w-4" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-[18px] w-[18px] fill-current sm:h-4 sm:w-4" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-[18px] w-[18px] fill-current sm:h-4 sm:w-4" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-[18px] w-[18px] fill-current sm:h-4 sm:w-4" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-[18px] w-[18px] fill-current sm:h-4 sm:w-4" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <span className="text-slate-800 font-bold ml-1 max-sm:text-[18px]">4.9/5</span>
              </div>
              <p className="mt-0.5 max-sm:mt-1.5 text-[15px] max-sm:text-[13px] font-medium text-slate-600 sm:text-[14px]">Được tin dùng bởi <span className="font-bold text-slate-900">{formattedCountText}</span> khách hàng</p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Visualizer */}
        <div className="lg:col-span-5 relative z-20 flex items-start justify-center self-center pt-2 lg:pt-8 xl:pt-10 lg:ml-2 xl:-ml-4 perspective-[1200px]">
          
          {/* BACKGROUND DECORATIONS (HUD & GRID) */}
          <div className="absolute inset-0 pointer-events-none z-0">
            {/* Soft Grid Background */}
            <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px', maskImage: 'radial-gradient(circle at center, black 30%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 70%)' }}></div>
            
            {/* Faint rotating tech ring behind everything */}
            <motion.div 
              className="absolute top-[15%] left-[5%] right-[5%] aspect-square rounded-full border border-blue-400/10 border-dashed max-h-[600px] mx-auto hidden xl:block"
              animate={{ rotate: -360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <div className="w-[330px] h-[330px] sm:w-[350px] sm:h-[350px] xl:w-[450px] xl:h-[450px] flex items-center justify-center relative z-10">
            <div className="scale-[0.46] sm:scale-[0.6] lg:scale-[0.6] xl:scale-[0.7] flex items-center justify-center transform origin-center">
              <RightSideVisuals />
            </div>
          </div>
        </div>
      </div>
      {createPortal(
        <div
          aria-hidden={!showBar}
          className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.18)] backdrop-blur transition-transform duration-300 md:hidden ${showBar ? 'translate-y-0' : 'pointer-events-none translate-y-full'}`}
        >
          <Link to="/upload" tabIndex={showBar ? 0 : -1} className="flex h-[58px] w-full items-center justify-center rounded-full bg-slate-900 text-[16px] font-bold text-white shadow-md shadow-slate-900/20 transition-colors active:bg-indigo-600">
            Tạo ảnh miễn phí
          </Link>
        </div>,
        document.body,
      )}
    </section>
  );
}

// ==========================================
// LIVE AI DEMO: 8-STEP PIPELINE
// ==========================================

function RightSideVisuals() {
  const [step, setStep] = useState(0);

  // Dynamic timing for steps
  useEffect(() => {
    let delay = 2500;
    if (step === 0) delay = 1000; // Faster transition from original photo
    if (step >= 8) delay = 3500;  // Stay longer on the final success state

    const timeout = setTimeout(() => {
      setStep(s => (s >= 9 ? 0 : s + 1));
    }, delay);

    return () => clearTimeout(timeout);
  }, [step]);

  const checks = [
    { s: 1, label: "Dò Khuôn Mặt", r: 340, angle: 334, icon: <ScanFace className="w-5 h-5 text-white" strokeWidth={2.5} />, gradient: "from-blue-500 to-cyan-400" },
    { s: 2, label: "Căn Tọa Độ", r: 340, angle: 26, icon: <Sparkles className="w-5 h-5 text-white" strokeWidth={2.5} />, gradient: "from-purple-500 to-fuchsia-400" },
    { s: 3, label: "Định Hình Góc", r: 340, angle: 77, icon: <Move3d className="w-5 h-5 text-white" strokeWidth={2.5} />, gradient: "from-indigo-500 to-blue-500" },
    { s: 4, label: "Xóa Phông", r: 340, angle: 129, icon: <Scissors className="w-5 h-5 text-white" strokeWidth={2.5} />, gradient: "from-pink-500 to-rose-400" },
    { s: 5, label: "Chỉnh Sáng", r: 340, angle: 180, icon: <Lightbulb className="w-5 h-5 text-white" strokeWidth={2.5} />, gradient: "from-amber-400 to-orange-500" },
    { s: 6, label: "Kiểm Tra Ảnh", r: 340, angle: 231, icon: <ShieldCheck className="w-5 h-5 text-white" strokeWidth={2.5} />, gradient: "from-emerald-400 to-teal-400" },
    { s: 7, label: "Chuyên Gia Duyệt", r: 340, angle: 283, icon: <UserCheck className="w-5 h-5 text-white" strokeWidth={2.5} />, gradient: "from-slate-600 to-slate-800" }
  ];

  const getPosition = (r: number, angle: number) => {
    const rad = (angle - 90) * (Math.PI / 180);
    const x = Math.cos(rad) * r;
    const y = Math.sin(rad) * r;
    return { x, y };
  };

  return (
    <div className="relative w-[680px] h-[680px] flex items-center justify-center">
      {/* NOISE TEXTURE REMOVED FOR PERFORMANCE */}

      {/* ROTATING SOLAR SYSTEM */}
      <motion.div 
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >

      {/* CONNECTING LINES TO PLANETS */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <svg className="absolute w-[680px] h-[680px] overflow-visible">
          {checks.map((c, i) => {
            const isCurrent = step === c.s;
            const pos = getPosition(c.r, c.angle);
            return (
              <motion.line
                key={`conn-${i}`}
                x1="340" y1="340"
                x2={340 + pos.x} y2={340 + pos.y}
                stroke={isCurrent ? "rgba(59,130,246, 0.6)" : "rgba(148,163,184, 0.2)"}
                strokeWidth={isCurrent ? "2" : "1"}
                strokeDasharray={isCurrent ? "none" : "4 4"}
                initial={{ opacity: 0 }}
                animate={{ opacity: step >= c.s ? 1 : 0 }}
                transition={{ duration: 0.5 }}
              />
            )
          })}
        </svg>
      </div>

      {/* ORBIT RINGS */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        {/* BACKGROUND GLOW & GRADIENT */}
        <div className="absolute inset-[-20%] bg-gradient-to-br from-white/40 via-blue-50/20 to-blue-400/20 rounded-full blur-[100px] pointer-events-none mix-blend-overlay"></div>
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-sky-400/20 via-blue-500/10 to-transparent rounded-full blur-[80px]"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* AI PARTICLES */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1.5 h-1.5 bg-blue-400 rounded-full blur-[1px]"
            initial={{ 
              x: Math.random() * 680 - 340, 
              y: Math.random() * 680 - 340,
              opacity: Math.random() * 0.5 + 0.1,
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              y: [null, Math.random() * -100 - 50],
              opacity: [null, 0],
            }}
            transition={{ 
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}

        {/* SONAR PINGS */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={`ping-${i}`}
            className="absolute top-1/2 left-1/2 w-[160px] h-[160px] -ml-[80px] -mt-[80px] rounded-full border border-sky-400/50 mix-blend-screen"
            animate={{
              scale: [1, 4.5],
              opacity: [0.6, 0]
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "easeOut"
            }}
          />
        ))}

        {/* CONCENTRIC RINGS */}
        {[
          { r: 200, arcStart: 210, arcLen: 0.11, dot: null },
          { r: 270, arcStart: 140, arcLen: 0.22, dot: 0 },
          { r: 340, arcStart: 30, arcLen: 0.14, dot: 30 }
        ].map(({ r, arcStart, arcLen, dot }, i) => {
          const circumference = 2 * Math.PI * r;
          const strokeDashoffset = circumference * (1 - arcLen);

          return (
            <motion.div
              key={r}
              className="absolute rounded-full border-[1.5px] border-sky-400/40 bg-sky-400/5 shadow-[inset_0_0_30px_rgba(56,189,248,0.1)]"
              style={{ width: r * 2, height: r * 2 }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 20 + i * 10, repeat: Infinity, ease: "linear" }}
            >
              {/* Gradient Arc */}
              <svg
                className="absolute inset-0 w-full h-full overflow-visible"
                style={{ transform: `rotate(${arcStart}deg)` }}
              >
                <defs>
                  <linearGradient id={`grad-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    {i === 0 ? (
                      <>
                        <stop offset="0%" stopColor="#f43f5e" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </>
                    ) : i === 1 ? (
                      <>
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </>
                    ) : (
                      <>
                        <stop offset="0%" stopColor="#eab308" />
                        <stop offset="100%" stopColor="#f97316" />
                      </>
                    )}
                  </linearGradient>
                </defs>
                <circle
                  cx={r}
                  cy={r}
                  r={r}
                  fill="none"
                  stroke={`url(#grad-${i})`}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>

              {/* Static Dot */}
              {dot !== null && (
                <div
                  className="absolute top-1/2 left-1/2 w-2.5 h-2.5 -ml-[5px] -mt-[5px] bg-[#06b6d4] rounded-full shadow-[0_0_10px_#06b6d4]"
                  style={{
                    transform: `translate(${Math.cos(dot * Math.PI / 180) * r}px, ${Math.sin(dot * Math.PI / 180) * r}px)`
                  }}
                />
              )}
            </motion.div>
          );
        })}

        {/* RADAR SWEEP */}
        <motion.div
          className="absolute w-[680px] h-[680px] rounded-full pointer-events-none"
          style={{ background: 'conic-gradient(from 0deg, transparent 0deg, transparent 250deg, rgba(56,189,248,0.1) 330deg, rgba(56,189,248,0.5) 355deg, rgba(255,255,255,0.8) 360deg)' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* LASER BEAM */}
      <div className="absolute top-1/2 left-1/2 w-0 h-0 z-10 pointer-events-none">
        <AnimatePresence>
          {(step >= 1 && step <= 7) && (
            <motion.div
              key={step}
              initial={{ scaleX: 0, opacity: 0, rotate: checks[step - 1].angle - 90 }}
              animate={{ scaleX: 1, opacity: 1, rotate: checks[step - 1].angle - 90 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute top-0 left-0 h-[2px] origin-left bg-gradient-to-r from-transparent via-blue-500 to-blue-400"
              style={{
                width: '340px',
                boxShadow: '0 0 15px rgba(59,130,246,0.8)'
              }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-[0_0_20px_rgba(59,130,246,1)] border-2 border-blue-400" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* PLANETS (Cards) */}
      {checks.map((c, i) => {
        const isCurrent = step === c.s;
        const pos = getPosition(c.r, c.angle);

        return (
          <div
            key={i}
            className="absolute top-1/2 left-1/2"
            style={{
              transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
              zIndex: isCurrent ? 50 : 20
            }}
          >
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: step < c.s ? 0 : (isCurrent ? 1.15 : 1),
                opacity: step < c.s ? 0 : (isCurrent ? 1 : 0.85),
                y: step < c.s ? 0 : [0, -6, 0]
              }}
              transition={{
                scale: { duration: 0.5, type: "spring", bounce: 0.5 },
                opacity: { duration: 0.3 },
                y: { duration: 4, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }
              }}
              className={`flex flex-col items-center justify-center w-[90px] h-[94px] rounded-2xl bg-white/95 backdrop-blur-md border ${isCurrent ? 'border-blue-300 shadow-[0_12px_40px_rgba(59,130,246,0.25)]' : 'border-slate-100 shadow-[0_8px_20px_rgba(0,0,0,0.06)]'}`}
            >
              <div className={`w-11 h-11 rounded-[14px] bg-gradient-to-br ${c.gradient} flex items-center justify-center shadow-inner relative overflow-hidden`}>
                {isCurrent && (
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    animate={{ opacity: [0, 0.5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
                <div className="relative z-10">
                  {c.icon}
                </div>
              </div>
              <span className={`mt-2.5 text-[11.5px] font-extrabold tracking-tight leading-tight text-center ${isCurrent ? 'text-slate-800' : 'text-slate-500'}`}>
                {c.label}
              </span>
            </motion.div>
            </motion.div>
          </div>
        );
      })}

      </motion.div>

      {/* CENTER IMAGE (Core) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[400px] z-30 [perspective:1000px]">        <motion.div
        className="w-full h-full"
        animate={{ 
          y: [0, -12, 0],
          rotateX: [2, -2, 2],
          rotateY: [-3, 3, -3]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.div
          className="w-full h-full rounded-[32px] p-3.5 relative bg-white/10 backdrop-blur-3xl border border-white/40 shadow-[0_30px_60px_rgba(0,0,0,0.15)]"
          animate={{ boxShadow: step > 0 && step < 9 ? '0 0 50px rgba(59,130,246,0.5)' : '0 30px 60px rgba(0,0,0,0.15)' }}
        >
          {/* Glass Glare */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/60 via-white/5 to-transparent pointer-events-none rounded-[32px] z-50"></div>
          
          {/* Viewfinder Corners */}
          <div className="absolute top-0 left-0 w-10 h-10 border-t-[3px] border-l-[3px] border-blue-400/80 rounded-tl-[32px]"></div>
          <div className="absolute top-0 right-0 w-10 h-10 border-t-[3px] border-r-[3px] border-blue-400/80 rounded-tr-[32px]"></div>
          <div className="absolute bottom-0 left-0 w-10 h-10 border-b-[3px] border-l-[3px] border-blue-400/80 rounded-bl-[32px]"></div>
          <div className="absolute bottom-0 right-0 w-10 h-10 border-b-[3px] border-r-[3px] border-blue-400/80 rounded-br-[32px]"></div>

          {/* Photo Container */}
          <div className="w-full h-full relative overflow-hidden rounded-[20px] bg-slate-50 shadow-[inset_0_2px_10px_rgba(0,0,0,0.05)]">

          {/* STAFF REVIEW OVERLAY */}
          <AnimatePresence>
            {step === 7 && (
              <motion.div
                className="absolute inset-0 z-40 bg-slate-900/60 backdrop-blur-md flex flex-col items-center justify-center text-white"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="relative w-16 h-16 mb-4">
                  <div className="absolute inset-0 border-4 border-blue-400/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-blue-400 rounded-full border-t-transparent animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <UserCheck className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
                <span className="font-semibold text-lg drop-shadow-md">Nhân viên đang kiểm tra...</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* FINAL SUCCESS BADGE */}
          <AnimatePresence>
            {step >= 8 && (
              <motion.div
                className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", bounce: 0.5 }}
              >
                <div className="bg-emerald-500/90 text-white px-6 py-3 rounded-2xl backdrop-blur-md shadow-[0_10px_30px_rgba(16,185,129,0.3)] flex items-center gap-3">
                  <ShieldCheck className="w-8 h-8" />
                  <span className="font-black text-xl tracking-tight">HỢP LỆ</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ICAO Crop Animation (Step 6) */}
          <AnimatePresence>
            {step === 6 && (
              <motion.div
                className="absolute inset-0 z-[16] pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="absolute inset-0 shadow-[0_0_0_9999px_rgba(0,0,0,0.85)]"
                  initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  animate={{ clipPath: 'inset(18% 18% 18% 18%)' }}
                  transition={{ duration: 1.0, delay: 0.2, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute border-2 border-blue-500 border-dashed"
                  initial={{ top: '0%', bottom: '0%', left: '0%', right: '0%', opacity: 0 }}
                  animate={{ top: '18%', bottom: '18%', left: '18%', right: '18%', opacity: 1 }}
                  transition={{ duration: 1.0, delay: 0.2, ease: "easeInOut" }}
                >
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-blue-500 -mt-1 -ml-1"></div>
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-blue-500 -mt-1 -mr-1"></div>
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-blue-500 -mb-1 -ml-1"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-blue-500 -mb-1 -mr-1"></div>
                  <motion.div
                    className="absolute -top-7 w-full text-center text-blue-500 font-black text-sm drop-shadow-md"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
                  >
                    35 mm
                  </motion.div>
                  <motion.div
                    className="absolute -right-16 top-1/2 -translate-y-1/2 rotate-90 text-blue-500 font-black text-sm drop-shadow-md"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
                  >
                    45 mm
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Lighting Effect (Step 5) */}
          <AnimatePresence>
            {step === 5 && (
              <motion.div
                className="absolute inset-0 z-[15] pointer-events-none mix-blend-overlay bg-gradient-to-tr from-amber-500/0 via-amber-200/80 to-amber-500/0"
                initial={{ opacity: 0, left: '-100%', top: '-100%' }}
                animate={{ opacity: [0, 1, 0], left: '100%', top: '100%' }}
                transition={{ duration: 2.0, delay: 0.5, ease: "easeInOut" }}
              />
            )}
          </AnimatePresence>

          {/* BREATHING IMAGE CONTAINER */}
          <motion.div
            className="absolute inset-0"
            animate={{ scale: [1.0, 1.04, 1.0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* FINAL Image: Passport Photo with Solid White Background (Revealed at Step 6 for ICAO check) */}
            <motion.div
              className="absolute inset-0 bg-cover bg-center z-[2]"
              style={{ backgroundImage: 'url(/demo-passport.png)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: step >= 6 ? 1 : 0 }}
              transition={{ duration: 0.8 }}
            />

            {/* SUIT NO-BG Image: Transparent Passport Photo (Revealed at Step 5, hidden at 6) */}
            <motion.div
              className="absolute inset-0 bg-cover bg-center z-[12]"
              style={{ backgroundImage: 'url(/demo-passport-nobg.png)' }}
              initial={{ opacity: 0, clipPath: 'inset(0px 0px 110% 0px)' }}
              animate={{
                opacity: step >= 5 && step <= 6 ? 1 : 0,
                clipPath: step >= 5 ? 'inset(0px 0px -10% 0px)' : 'inset(0px 0px 110% 0px)'
              }}
              transition={{
                opacity: { duration: step === 5 ? 0 : 0.8 },
                clipPath: { duration: step === 5 ? 2.0 : 0, ease: "linear" }
              }}
            />

            {/* SHIRT NO-BG Image: Transparent Selfie (Revealed at Step 4, stays until Step 5 finishes) */}
            <motion.div
              className="absolute inset-0 bg-cover bg-center z-[10]"
              style={{ backgroundImage: 'url(/demo-person-nobg.png)' }}
              initial={{ opacity: 0, clipPath: 'inset(-10% 0px 0px 0px)' }}
              animate={{
                opacity: step === 4 || step === 5 ? 1 : 0,
                clipPath: step >= 5 ? 'inset(110% 0px 0px 0px)' : 'inset(-10% 0px 0px 0px)'
              }}
              transition={{
                opacity: { duration: step > 5 ? 0.8 : 0 },
                clipPath: { duration: step === 5 ? 2.0 : 0, ease: "linear" }
              }}
            />

            {/* ORIGINAL Image: Selfie with Solid Background (Visible until Step 4) */}
            <motion.div
              className="absolute inset-0 bg-cover bg-center z-[11]"
              style={{ backgroundImage: 'url(/demo-person.png)' }}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{
                opacity: step <= 4 ? 1 : 0,
                scale: step === 0 ? 1.02 : 1,
                clipPath: step >= 4 ? 'inset(110% 0px 0px 0px)' : 'inset(-10% 0px 0px 0px)'
              }}
              transition={{
                opacity: { duration: step > 4 ? 0.8 : 0 },
                scale: { duration: 0.8, ease: "easeOut" },
                clipPath: { duration: step === 4 ? 2.0 : 0, ease: "linear" }
              }}
            />

            {/* Face Meshes */}
            <AnimatePresence>
              {step === 1 && (
                <motion.div
                  className="absolute inset-0 z-20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                >
                  <FaceMesh />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {step === 2 && (
                <motion.div
                  className="absolute inset-0 z-20 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                >
                  <DenseMesh step={step} />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {step === 3 && (
                <motion.div
                  className="absolute inset-0 z-20 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                >
                  <PoseMesh />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Laser Scanning Line */}
          <AnimatePresence>
            {(step >= 1 && step <= 7) && (
              <motion.div
                className="absolute left-0 right-0 z-30 pointer-events-none"
                initial={{ top: '-10%', opacity: 0 }} 
                animate={{ top: ['-10%', '110%'], opacity: 1 }} 
                exit={{ opacity: 0 }}
                transition={{ 
                  top: { duration: 2.5, repeat: Infinity, ease: "linear" },
                  opacity: { duration: 0.3 }
                }}
              >
                <div className="w-full h-0.5 bg-blue-400 shadow-[0_0_20px_rgba(96,165,250,1)] relative">
                  <div className="absolute inset-0 bg-blue-300 blur-sm"></div>
                </div>
                <div className="w-full h-16 bg-gradient-to-b from-blue-400/20 to-transparent"></div>
              </motion.div>
            )}
          </AnimatePresence>

          </div>
        </motion.div>
      </motion.div>
      </div>

    </div>
  );
}

function FaceMesh() {
  // Coordinates mapped to a 100x100 viewBox, perfectly matching the larger face in demo-person.png
  const rawPts = [
    // 0-4: Forehead
    [50, 20], [37, 23], [63, 23], [29, 31], [71, 31],
    // 5-8: Left Eye
    [30, 41.5], [36, 40], [43, 41.5], [36, 43],
    // 9-12: Right Eye
    [70, 41.5], [64, 40], [57, 41.5], [64, 43],
    // 13-16: Nose
    [50, 40], [43, 54], [57, 54], [50, 56],
    // 17-20: Mouth
    [37, 67], [50, 65], [63, 67], [50, 69],
    // 21-22: Cheeks
    [24.5, 54], [75.5, 54],
    // 23-25: Jaw & Chin
    [30, 74], [70, 74], [50, 82]
  ];

  // Scale down by 10% and shift Right (+2) and Down (+2.5) around center (50, 55)
  const pts = rawPts.map(p => [p[0] * 0.90 + 7.0, p[1] * 0.90 + 8.0]);

  const faces = [
    [0, 1, 6], [0, 6, 10], [0, 10, 2], [1, 3, 6], [2, 10, 4], // Forehead
    [3, 5, 6], [5, 8, 6], [6, 8, 7], [7, 8, 13], [10, 11, 12], [10, 12, 9], [9, 4, 10], [11, 13, 12], // Eyes
    [7, 13, 14], [11, 15, 13], [13, 14, 16], [13, 16, 15], [14, 17, 16], [15, 16, 19], // Nose
    [3, 21, 5], [5, 21, 8], [8, 21, 14], [21, 23, 14], [14, 23, 17], // Left Cheek
    [4, 9, 22], [9, 12, 22], [12, 15, 22], [22, 15, 24], [15, 19, 24], // Right Cheek
    [17, 18, 20], [18, 19, 20], [16, 17, 18], [16, 18, 19], // Mouth
    [17, 23, 25], [17, 25, 20], [19, 20, 25], [19, 25, 24] // Chin & Jaw
  ];

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 125">
      {/* Render Triangles */}
      {faces.map((f, i) => {
        const p1 = pts[f[0]], p2 = pts[f[1]], p3 = pts[f[2]];
        const d = `M ${p1[0]},${p1[1]} L ${p2[0]},${p2[1]} L ${p3[0]},${p3[1]} Z`;
        const midY = (p1[1] + p2[1] + p3[1]) / 3;
        const delay = (midY * 0.8 + 10) / 60;
        return (
          <motion.path
            key={`face-${i}`}
            d={d}
            fill="rgba(59, 130, 246, 0.08)"
            stroke="rgba(96, 165, 250, 0.5)"
            strokeWidth="0.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay }}
          />
        );
      })}
      {/* Render Nodes */}
      {pts.map((p, i) => {
        const delay = (p[1] * 0.8 + 10) / 60;
        return (
          <motion.circle
            key={`node-${i}`}
            cx={p[0]} cy={p[1]}
            r="0.8"
            fill="#ffffff"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 1] }}
            transition={{ duration: 0.4, delay }}
          />
        );
      })}
    </svg>
  );
}

// ==========================================
// 468 LANDMARKS (Dense Green Mesh)
// ==========================================
function DenseMesh({ step }: { step: number }) {
  const { allPaths } = useMemo(() => {
    const rings = 12; // Reduced slightly for performance
    let pathsStr = "";

    const getPoint = (ringRatio: number, angle: number) => {
      const baseRx = 25 * ringRatio;
      const baseRy = 30 * ringRatio;

      let currentRx = baseRx;
      let currentRy = baseRy;

      if (Math.sin(angle) > 0) {
        currentRx = baseRx - (3.5 * ringRatio) * Math.sin(angle);
        currentRy = baseRy + (2 * ringRatio) * Math.sin(angle);
      } else {
        currentRy = baseRy - (1 * ringRatio) * Math.abs(Math.sin(angle));
      }

      const oldX = 50 + currentRx * Math.cos(angle);
      const oldY = 50 + currentRy * Math.sin(angle);

      // Scale down by 10% and shift Right (+2) and Down (+2.5) around center (50, 55)
      return {
        x: oldX * 0.90 + 7.0,
        y: oldY * 0.90 + 8.0
      };
    };

    for (let i = 1; i <= rings; i++) {
      const ratio = i / rings;
      const numPoints = i * 8;

      let ringPath = "";
      for (let j = 0; j < numPoints; j++) {
        const angle = (j / numPoints) * 2 * Math.PI;
        const { x, y } = getPoint(ratio, angle);

        if (j === 0) ringPath += `M ${x},${y} `;
        else ringPath += `L ${x},${y} `;

        if (i > 1) {
          const prevRatio = (i - 1) / rings;
          const prevAngle = (j / numPoints) * 2 * Math.PI;
          const prevP = getPoint(prevRatio, prevAngle);
          pathsStr += `M ${x},${y} L ${prevP.x},${prevP.y} `;
        }
      }
      ringPath += "Z ";
      pathsStr += ringPath;
    }

    return { allPaths: pathsStr };
  }, []);

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 125">
      <motion.g
        animate={step === 3 ? { rotateY: [-10, 10, 0], rotateX: [5, -5, 0] } : {}}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        style={{ transformOrigin: '50% 50%' }}
      >
        <motion.path 
          d={allPaths} fill="none" strokeWidth="0.15" opacity="0.6" 
          animate={{ stroke: ["#22c55e", "#06b6d4", "#a855f7", "#ec4899", "#eab308", "#22c55e"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
        {/* Removed the 600+ individual animated dots here to fix massive performance lag */}
      </motion.g>
    </svg>
  );
}

// ==========================================
// POSE ESTIMATION (Skeleton Mesh)
// ==========================================
function PoseMesh() {
  const rawPts = [
    [50, 56], // 0: Nose
    [36, 41.5], // 1: L Eye
    [64, 41.5], // 2: R Eye
    [24.5, 50], // 3: L Ear
    [75.5, 50], // 4: R Ear
    [16, 105], // 5: L Shoulder
    [84, 105], // 6: R Shoulder
    [50, 88],  // 7: Neck/Chin base
  ];

  // Scale down by 10% and shift Right (+2) and Down (+2.5) around center (50, 55)
  const pts = rawPts.map(p => [p[0] * 0.90 + 7.0, p[1] * 0.90 + 8.0]);
  const lines = [
    [0, 1], [0, 2], // Nose to Eyes
    [1, 3], [2, 4], // Eyes to Ears
    [5, 7], [6, 7], // Shoulders to Neck
    [7, 0], // Neck to Nose
  ];

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 125">

      {/* Glow Lines */}
      {lines.map((l, i) => {
        const midY = (pts[l[0]][1] + pts[l[1]][1]) / 2;
        const delay = (midY * 0.8 + 10) / 60;
        return (
          <motion.line
            key={`pl-${i}`}
            x1={pts[l[0]][0]} y1={pts[l[0]][1]}
            x2={pts[l[1]][0]} y2={pts[l[1]][1]}
            stroke="#4ade80"
            strokeWidth="1.2"
            opacity="0.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay }}
          />
        );
      })}

      {/* Outer Glow Dots */}
      {pts.map((p, i) => {
        const delay = (p[1] * 0.8 + 10) / 60;
        return (
          <motion.circle
            key={`pd-${i}`}
            cx={p[0]} cy={p[1]}
            r="2.5"
            fill="#22c55e"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ duration: 0.4, delay }}
          />
        );
      })}

      {/* Inner White Dots */}
      {pts.map((p, i) => {
        const delay = (p[1] * 0.8 + 10) / 60;
        return (
          <motion.circle
            key={`pd-inner-${i}`}
            cx={p[0]} cy={p[1]}
            r="1"
            fill="#ffffff"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay }}
          />
        );
      })}
    </svg>
  );
}
