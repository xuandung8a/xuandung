import { useEffect, useState, useMemo } from 'react';
import { motion, useMotionValue, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';

export function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 30; 
      const y = (e.clientY / innerHeight - 0.5) * 30;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#FAFAFA]">
      {/* Premium Minimalist Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#slate-200_1px,transparent_1px),linear-gradient(to_bottom,#slate-200_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.03] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]"></div>
        
        {/* Very subtle ambient glows */}
        <motion.div 
          className="absolute top-[0%] left-[-10%] w-[50%] h-[50%] bg-indigo-200/20 rounded-full blur-[120px]"
          animate={{ x: [0, 20, 0], y: [0, 15, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-[-10%] right-[-5%] w-[60%] h-[60%] bg-blue-200/20 rounded-full blur-[140px]"
          animate={{ x: [0, -20, 0], y: [0, -10, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      <div className="max-w-[1600px] w-full mx-auto px-4 xl:px-8 z-10 grid xl:grid-cols-12 gap-8 xl:gap-12 items-center">
        
        {/* Left Side: Content */}
        <div className="xl:col-span-4 flex flex-col relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm font-semibold mb-8 shadow-sm">
              <Zap className="w-4 h-4 text-slate-400" /> AI Compliance Engine 2.0
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] mb-6 text-slate-900">
              Ảnh thẻ chuẩn mọi hồ sơ. <br className="hidden lg:block" />
              <span className="text-indigo-600">Kiểm định bởi AI.</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-medium"
          >
            Chỉ cần tải lên một bức ảnh. PixaID tự động: Căn khuôn mặt, xóa nền, cân bằng sáng và xuất ảnh chuẩn ICAO.
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-5 mb-14"
          >
            <div className="relative group">
              <Button size="lg" className="relative w-full sm:w-auto rounded-full h-14 px-8 text-lg font-bold bg-slate-900 text-white shadow-md hover:bg-slate-800 hover:scale-[1.02] transition-all duration-300" asChild>
                <Link to="/upload">
                  Tạo ảnh ngay
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
            
            <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg font-bold bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-sm transition-all duration-300 hover:scale-[1.02]" asChild>
              <Link to="/upload">Kiểm tra miễn phí</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-2 gap-6 pt-8 border-t border-slate-200/60 w-full max-w-md"
          >
            <div>
              <div className="text-2xl font-black text-slate-900">80+</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">AI Validation</div>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">100+</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Document Types</div>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">300<span className="text-sm text-slate-500 ml-1">DPI</span></div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Print Export</div>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">&lt; 1<span className="text-sm text-slate-500 ml-1">Min</span></div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Processing</div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: 3-Column Visualizer */}
        <div className="xl:col-span-8 relative z-20 hidden xl:block perspective-[1200px]">
           <RightSideVisuals />
        </div>
      </div>
    </section>
  );
}

// ==========================================
// LIVE AI DEMO: 8-STEP PIPELINE
// ==========================================
import { animate } from 'framer-motion';
import { useRef } from 'react';

function RightSideVisuals() {
  const [step, setStep] = useState(0);

  // Auto loop through steps every 2000ms
  useEffect(() => {
    const interval = setInterval(() => {
      setStep(s => (s >= 8 ? 0 : s + 1));
    }, 2000); 
    return () => clearInterval(interval);
  }, []);

  // When all steps are done and overall hits 100%, emit success glow
  const isAllComplete = step >= 8;

  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-4 2xl:gap-6 items-stretch">
      {/* Left Column: Pipeline List */}
      <div className="xl:col-span-3">
        <AIChecklist step={step} />
      </div>

      {/* Center Column: Main Image */}
      <div className="xl:col-span-5 flex flex-col items-center">
      {/* Main Glassmorphism Card */}
      <motion.div 
        className="relative w-full max-w-[320px] xl:max-w-[340px] aspect-[3/4] rounded-[40px] z-30 transition-shadow duration-1000"
        style={{
          boxShadow: isAllComplete 
            ? "0 0 60px rgba(74, 222, 128, 0.4), 0 30px 60px rgba(0,0,0,0.08)" // Success Glow
            : "0 30px 60px rgba(0,0,0,0.08)",
          backgroundColor: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(24px)",
        }}
        animate={{
          y: [0, -4, 0], // Gentle 4px float
        }}
        transition={{ 
          y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
        }}
      >
        {/* Soft Radial Glow behind passport */}
        <motion.div 
          className="absolute -inset-1 rounded-[44px] bg-gradient-to-b from-indigo-500/20 via-blue-400/20 to-cyan-300/20 opacity-0 blur-xl z-[-1]"
          animate={{ opacity: step >= 7 ? 1 : 0 }}
          transition={{ duration: 1 }}
        />

        <div className="absolute inset-2 overflow-hidden rounded-[32px] bg-white border border-slate-100/50">
          {/* Animating Image Wrapper: Shrinks to fit the blue frame at Step 6 */}
          <motion.div
            className="absolute bg-white overflow-hidden"
            initial={{ top: 0, bottom: 0, left: 0, right: 0, borderRadius: "32px" }}
            animate={{ 
              top: step >= 6 ? 12 : 0, 
              bottom: step >= 6 ? 12 : 0, 
              left: step >= 6 ? 12 : 0, 
              right: step >= 6 ? 12 : 0,
              borderRadius: step >= 6 ? "12px" : "32px"
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {/* Checkerboard Background (Revealed at Step 4, stays until Step 8) */}
            <motion.div 
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: `conic-gradient(#e5e5e5 90deg, #ffffff 90deg 180deg, #e5e5e5 180deg 270deg, #ffffff 270deg)`,
                backgroundSize: `16px 16px`,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: step >= 4 && step < 8 ? 1 : 0 }}
              transition={{ duration: step === 4 ? 0 : 0.8 }}
            />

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
          </motion.div>

          {/* STEP 1: Face Detection (Blue 3D Face Mesh) */}
          <AnimatePresence>
            {step === 1 && (
              <motion.div 
                className="absolute inset-0 z-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8 }}
              >
                {/* Cyber Face Mesh (Blue) */}
                <FaceMesh />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Laser Scanning Line: Sweeps once per step for Steps 1, 2, 3, 4, and 5 */}
          <AnimatePresence mode="wait">
            {(step >= 1 && step <= 5) && (
              <motion.div 
                key={step}
                className="absolute left-0 right-0 z-30 pointer-events-none"
                initial={{ top: '-10%' }}
                animate={{ top: '110%' }}
                transition={{ duration: 2.0, ease: "linear" }}
              >
                <div className={`w-full h-0.5 ${step === 5 ? 'bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,1)]' : step === 4 ? 'bg-purple-400 shadow-[0_0_20px_rgba(168,85,247,1)]' : step === 1 ? 'bg-blue-400 shadow-[0_0_20px_rgba(96,165,250,1)]' : 'bg-green-400 shadow-[0_0_20px_rgba(74,222,128,1)]'}`}></div>
                <div className={`w-full h-32 bg-gradient-to-b ${step === 5 ? 'from-amber-400/20' : step === 4 ? 'from-purple-400/20' : step === 1 ? 'from-blue-400/20' : 'from-green-400/20'} to-transparent`}></div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* STEP 2: 468 Landmarks (Dense Green Mesh) */}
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

          {/* STEP 3: Pose Estimation */}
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

          {/* STEP 6: Crop Frame moves (Visible at step 5 and 6) */}
          <AnimatePresence>
            {(step === 5 || step === 6) && (
              <motion.div 
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute inset-3 border-[1.5px] border-blue-500/50 border-dashed rounded-xl z-20 flex flex-col justify-between p-2"
              >
                <div className="flex justify-between w-full">
                  <div className="w-4 h-4 border-t-2 border-l-2 border-blue-500"></div>
                  <div className="w-4 h-4 border-t-2 border-r-2 border-blue-500"></div>
                </div>
                <div className="flex justify-between w-full">
                  <div className="w-4 h-4 border-b-2 border-l-2 border-blue-500"></div>
                  <div className="w-4 h-4 border-b-2 border-r-2 border-blue-500"></div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

        {/* Status Footer */}
        <div className="w-full max-w-[340px] mt-6 bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100">
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-blue-500" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-bold text-slate-800">
                {isAllComplete ? "Xử lý hoàn tất!" : "AI đang phân tích..."}
              </span>
              <span className="text-xs font-bold text-slate-500">{Math.min(100, Math.round((step / 8) * 100))}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 transition-all duration-500 ease-out"
                style={{ width: `${Math.min(100, (step / 8) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Compliance Panel */}
      <div className="xl:col-span-4">
        <CompliancePanel step={step} />
      </div>
    </div>
  );
}

// ==========================================
// KHỐI 1: PIPELINE DESIGN
// ==========================================
function AIChecklist({ step }: { step: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const checks = [
    { s: 1, label: "Face Detection", desc: "Phát hiện khuôn mặt" },
    { s: 2, label: "468 Landmarks", desc: "Nhận diện 468 điểm mốc" },
    { s: 3, label: "Pose Estimation", desc: "Ước lượng góc khuôn mặt" },
    { s: 4, label: "Background Removal", desc: "Xóa nền tự động" },
    { s: 5, label: "Lighting Processing", desc: "Cân bằng ánh sáng" },
    { s: 6, label: "ICAO Rule Check", desc: "Kiểm tra tiêu chuẩn ICAO" },
    { s: 7, label: "Passport Export", desc: "Xuất ảnh đạt chuẩn" }
  ];

  // Auto scroll effect
  useEffect(() => {
    if (containerRef.current) {
      const activeElement = containerRef.current.children[Math.max(0, step - 1)] as HTMLElement;
      if (activeElement) {
        containerRef.current.scrollTo({
          top: activeElement.offsetTop - 20,
          behavior: 'smooth'
        });
      }
    }
  }, [step]);

  return (
    <div className="w-full h-full min-h-[500px] bg-white rounded-[32px] p-6 lg:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col">
      <div className="flex items-center gap-3 mb-8">
        <Zap className="w-5 h-5 text-blue-600" />
        <h3 className="font-bold text-blue-600 text-lg">AI đang xử lý ảnh của bạn</h3>
      </div>

      <div 
        ref={containerRef}
        className="space-y-6 overflow-y-auto no-scrollbar relative flex-1"
        style={{ scrollBehavior: 'smooth' }}
      >
        {/* Connection Line */}
        <div className="absolute left-[11px] top-2 bottom-6 w-0.5 bg-slate-100 z-0"></div>

        {checks.map((c, i) => {
          const isDone = step > c.s || step >= 8;
          const isCurrent = step === c.s;
          const isFuture = step < c.s;
          
          return (
            <div key={i} className="flex items-start gap-4 relative z-10">
              {/* Radio Button */}
              <div className="relative flex items-center justify-center w-6 h-6 shrink-0 mt-0.5">
                {/* Base circle background to cover the line */}
                <div className="absolute inset-0 bg-white rounded-full"></div>
                
                {isFuture && (
                  <div className="w-5 h-5 rounded-full border-2 border-slate-200 bg-white"></div>
                )}

                {isCurrent && (
                  <>
                    {/* Ripple effect */}
                    <motion.div 
                      className="absolute inset-0 rounded-full bg-blue-500"
                      animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                    />
                    <div className="relative w-5 h-5 rounded-full border-2 border-blue-600 bg-white flex items-center justify-center">
                      <motion.div 
                        className="w-2.5 h-2.5 bg-blue-600 rounded-full"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                      />
                    </div>
                  </>
                )}

                {isDone && (
                  <div className="relative w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                    <motion.div 
                      className="flex items-center justify-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <motion.path 
                          d="M20 6L9 17l-5-5"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        />
                      </svg>
                    </motion.div>
                  </div>
                )}
              </div>

              {/* Text Label */}
              <div className="flex flex-col">
                <span className={`text-[15px] transition-all duration-300
                  ${isFuture ? 'text-slate-400 font-semibold' : 
                    isCurrent ? 'text-slate-800 font-bold' : 
                    'text-slate-800 font-bold opacity-90'}`}
                >
                  {c.label} {isCurrent && "..."}
                </span>
                <span className={`text-xs mt-0.5 transition-all duration-300 ${isFuture ? 'text-slate-400' : 'text-slate-500'}`}>
                  {c.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// KHỐI 2: COMPLIANCE CARD (Synchronized)
// ==========================================
function CompliancePanel({ step }: { step: number }) {
  const [overall, setOverall] = useState(0);
  const [lighting, setLighting] = useState(0);
  const [bg, setBg] = useState(0);
  const [headPos, setHeadPos] = useState(0);
  const [eyesAlign, setEyesAlign] = useState(0);
  const [icao, setIcao] = useState(0);

  // Exact synchronization with step completions
  useEffect(() => {
    // Basic stuff happens early
    if (step >= 1) animate(0, 100, { duration: 0.6, ease: "easeOut", onUpdate: v => setHeadPos(v) });
    if (step >= 2) animate(0, 100, { duration: 0.6, ease: "easeOut", onUpdate: v => setEyesAlign(v) });
    if (step >= 4) animate(0, 100, { duration: 0.6, ease: "easeOut", onUpdate: v => setBg(v) });
    if (step >= 5) animate(0, 100, { duration: 0.6, ease: "easeOut", onUpdate: v => setLighting(v) });
    if (step >= 6) animate(0, 100, { duration: 0.6, ease: "easeOut", onUpdate: v => setIcao(v) });

    if (step >= 6) {
      animate(0, 100, { duration: 0.8, ease: "easeOut", onUpdate: v => setOverall(v) });
    }
    
    // Reset loop
    if (step === 0) {
      setOverall(0);
      setLighting(0);
      setBg(0);
      setHeadPos(0);
      setEyesAlign(0);
      setIcao(0);
    }
  }, [step]);

  return (
    <div className="w-full h-full min-h-[500px] bg-white rounded-[32px] p-6 lg:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col justify-between">
      <div>
        <h3 className="font-bold text-slate-800 text-lg mb-6 border-b border-slate-100 pb-4">Báo cáo chất lượng AI</h3>

        {/* Circular Progress (Overall) */}
        <div className="relative w-36 h-36 mx-auto mb-4 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill="none" stroke="#f1f5f9" strokeWidth="8" />
            <circle 
              cx="50" cy="50" r="46" fill="none" stroke="#3b82f6" strokeWidth="8" 
              strokeLinecap="round"
              strokeDasharray="289"
              strokeDashoffset={289 - (289 * (overall / 100))}
              className="transition-all duration-300 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center mt-1">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-[-2px]">Overall</div>
            <div className="text-4xl font-black tracking-tighter text-slate-900">
              {Math.round(overall)}<span className="text-xl">%</span>
            </div>
          </div>
        </div>

        <div className="text-center font-bold text-[15px] mb-8 h-6">
          {overall === 100 ? (
            <span className="text-green-500">Tuyệt vời! Ảnh đạt chuẩn</span>
          ) : (
            <span className="text-slate-400">Đang phân tích...</span>
          )}
        </div>

        <div className="space-y-4">
          {[
            { label: 'Lighting', val: lighting },
            { label: 'Background', val: bg },
            { label: 'Head Position', val: headPos },
            { label: 'Eyes Alignment', val: eyesAlign },
            { label: 'ICAO Compliance', val: icao }
          ].map((item, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>{item.label}</span>
                <span>{Math.round(item.val)}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 transition-all duration-300 ease-out" 
                  style={{ width: `${item.val}%` }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`mt-8 rounded-2xl p-4 flex items-center gap-3 transition-all duration-500 ${overall === 100 ? 'bg-green-50 border border-green-100' : 'bg-slate-50 border border-slate-100 opacity-50'}`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${overall === 100 ? 'bg-green-500 text-white' : 'bg-slate-300 text-slate-50'}`}>
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div>
          <div className={`text-sm font-bold ${overall === 100 ? 'text-green-700' : 'text-slate-500'}`}>Sẵn sàng xuất ảnh</div>
          <div className={`text-xs ${overall === 100 ? 'text-green-600/80' : 'text-slate-400'}`}>Ảnh của bạn đạt tiêu chuẩn ICAO</div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3D FACE MESH (Triangulated Cyber Effect)
// ==========================================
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
    [0,1,6], [0,6,10], [0,10,2], [1,3,6], [2,10,4], // Forehead
    [3,5,6], [5,8,6], [6,8,7], [7,8,13], [10,11,12], [10,12,9], [9,4,10], [11,13,12], // Eyes
    [7,13,14], [11,15,13], [13,14,16], [13,16,15], [14,17,16], [15,16,19], // Nose
    [3,21,5], [5,21,8], [8,21,14], [21,23,14], [14,23,17], // Left Cheek
    [4,9,22], [9,12,22], [12,15,22], [22,15,24], [15,19,24], // Right Cheek
    [17,18,20], [18,19,20], [16,17,18], [16,18,19], // Mouth
    [17,23,25], [17,25,20], [19,20,25], [19,25,24] // Chin & Jaw
  ];

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 125">
      <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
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
              filter="url(#glow)"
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
  const { allPaths, dots } = useMemo(() => {
    const rings = 12; // Reduced slightly for performance
    let pathsStr = "";
    const dotsArr = [];
    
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
        
        dotsArr.push([x, y]);
        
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
    
    return { allPaths: pathsStr, dots: dotsArr };
  }, []);

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 125">
       <defs>
          <filter id="glowGreen" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
       <motion.g
         animate={step === 3 ? { rotateY: [-10, 10, 0], rotateX: [5, -5, 0] } : {}}
         transition={{ duration: 1.5, ease: "easeInOut" }}
         style={{ transformOrigin: '50% 50%' }}
         filter="url(#glowGreen)"
       >
         <path d={allPaths} fill="none" stroke="#22c55e" strokeWidth="0.15" opacity="0.6"/>
         {dots.map((p, i) => {
           const delay = (p[1] * 0.8 + 10) / 60;
           return (
             <motion.circle 
               key={`d-${i}`} 
               cx={p[0]} cy={p[1]} 
               r="0.5" 
               fill="#4ade80" 
               initial={{ scale: 0 }}
               animate={{ scale: [0, 1.5, 1] }}
               transition={{ duration: 0.4, delay }}
             />
           );
         })}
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
       <defs>
          <filter id="glowPose" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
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
               filter="url(#glowPose)"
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
