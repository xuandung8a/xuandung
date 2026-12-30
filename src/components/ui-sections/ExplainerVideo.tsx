import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useAnimationFrame, useMotionValueEvent } from 'framer-motion';
import { 
  Camera, Image as ImageIcon, UploadCloud, CheckCircle2, 
  ScanFace, Shirt, Crop, MonitorCheck, FileBadge, 
  Stamp, ShieldCheck, RefreshCcw, ArrowRight, Check, Play, Pause, Lock
} from 'lucide-react';

const IMG_BEFORE = "/36.png";
const IMG_AFTER = "/37.png"; 
// Note: In a real app we'd use a background-removed version. We'll simulate with CSS.

const timeline = [
  { id: 1, duration: 9000 }, // Scene 1: Upload (Detailed Preview)
  { id: 2, duration: 8000 }, // Scene 2: Face Quality
  { id: 3, duration: 6000 }, // Scene 3: Background Removal
  { id: 4, duration: 6000 }, // Scene 4: Clothing
  { id: 5, duration: 6000 }, // Scene 5: Auto Crop
  { id: 6, duration: 6000 }, // Scene 6: Human Review
  { id: 7, duration: 7000 }, // Scene 7: Final Delivery
];

export function ExplainerVideo() {
  const [scene, setScene] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalDuration = timeline.reduce((a, b) => a + b.duration, 0);
  const elapsedTime = useMotionValue(0);

  useAnimationFrame((time, delta) => {
    if (isPlaying && !isPaused && !isFinished && scene > 0) {
      const nextTime = elapsedTime.get() + delta;
      if (nextTime >= totalDuration) {
         elapsedTime.set(totalDuration);
         setIsFinished(true);
         setIsPlaying(false);
      } else {
         elapsedTime.set(nextTime);
      }
    }
  });

  useMotionValueEvent(elapsedTime, "change", (latest) => {
     if (latest === 0) return;
     let acc = 0;
     let targetScene = timeline[timeline.length - 1].id;
     for (let i = 0; i < timeline.length; i++) {
        if (latest < acc + timeline[i].duration) {
           targetScene = timeline[i].id;
           break;
        }
        acc += timeline[i].duration;
     }
     if (targetScene !== scene && !isFinished) {
        setScene(targetScene);
     }
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && elapsedTime.get() === 0 && !isFinished) {
          setScene(1);
          setIsPlaying(true);
        }
      },
      { threshold: 0.5 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [isFinished]);

  // Dynamic Scale Logic to fit laptop screens without breaking layout
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const calculateScale = () => {
      if (window.innerWidth >= 768) {
        // We want the 700px tall video to take up max 85% of the screen height
        const targetHeight = window.innerHeight * 0.85;
        let newScale = targetHeight / 700;
        // Cap the scale between 0.5 and 1
        if (newScale > 1) newScale = 1;
        if (newScale < 0.5) newScale = 0.5;
        setScale(newScale);
      } else {
        setScale(1); // Mobile doesn't use scale, it relies on responsive CSS
      }
    };
    
    calculateScale();
    window.addEventListener('resize', calculateScale);
    return () => window.removeEventListener('resize', calculateScale);
  }, []);

  const handleReplay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setIsFinished(false);
    elapsedTime.set(0);
    setScene(1);
    setIsPlaying(true);
    setIsPaused(false);
  };

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isFinished) {
      timeout = setTimeout(() => {
        handleReplay();
      }, 3000); // Wait 3 seconds then loop
    }
    return () => clearTimeout(timeout);
  }, [isFinished]);

  const togglePause = () => {
    if (isFinished || scene === 0) return;
    setIsPaused(!isPaused);
  };

  return (
    <div className="w-full bg-transparent font-sans overflow-hidden flex flex-col items-center">
      <div 
        className="w-full max-w-[1200px] origin-top transition-transform duration-300"
        style={{ 
          transform: `scale(${scale})`,
          marginBottom: scale < 1 ? `-${700 * (1 - scale)}px` : '0px'
        }}
      >
        
        {/* Main Video Container */}
        <div 
          id="demo-video-frame"
          ref={containerRef}
          onClick={togglePause}
          className={`relative w-full h-[640px] md:h-[700px] bg-white rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(37,99,235,0.12)] border-2 border-slate-300 cursor-pointer group/video`}
        >
          {/* Professional App Header */}
          <div className="absolute top-0 left-0 right-0 h-12 md:h-14 bg-white/95 backdrop-blur-xl border-b-2 border-slate-300 flex items-center px-4 md:px-5 z-[60] shadow-[0_4px_20px_rgba(0,0,0,0.03)] justify-between">
            
            {/* Left: macOS Controls & PixaID Logo */}
            <div className="flex items-center gap-4 md:gap-5 w-[240px] md:w-[280px]">
              {/* macOS Window Controls */}
              <div className="flex gap-1.5 md:gap-2 shrink-0">
                <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#FF5F56] border border-[#E0443E] shadow-sm"></div>
                <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123] shadow-sm"></div>
                <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#27C93F] border border-[#1AAB29] shadow-sm"></div>
              </div>
              
              <div className="w-[1px] h-4 bg-slate-200 hidden md:block"></div>
              
              {/* PixaID Logo */}
              <div className="flex items-center gap-1.5 md:gap-2">
                <img src="/logo.png" alt="PixaID" className="h-5 md:h-6 object-contain" />
                <span className="font-medium text-slate-400 text-[12px] md:text-[13px] tracking-tight hidden sm:block mt-0.5">
                  Studio
                </span>
              </div>
            </div>

            {/* Center: Sleek Address Bar */}
            <div className="flex-1 max-w-[320px] md:max-w-[420px] mx-auto hidden sm:flex">
              <div className="w-full max-w-[360px] mx-auto h-7 md:h-8 bg-slate-200 hover:bg-slate-300 border border-slate-300 rounded-full flex items-center justify-center gap-2 transition-all">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <div className="text-[11px] md:text-xs font-medium tracking-tight flex items-baseline">
                  <span className="text-slate-900">pixaid.vn</span>
                  <span className="text-slate-500">/studio</span>
                </div>
              </div>
            </div>

            {/* Right: User / System Status */}
            <div className="flex items-center justify-end gap-3 md:gap-4 w-[240px] md:w-[280px]">
              {/* Status Indicator */}
              <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm">
                 <span className="relative flex h-2 w-2">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                 </span>
                 <span className="text-[11px] font-medium text-slate-600 tracking-tight">API Online</span>
              </div>
              
              <div className="w-[1px] h-4 bg-slate-200 hidden md:block"></div>

              {/* User Avatar */}
              <button className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white shadow-md hover:shadow-lg transition-all border-2 border-white ring-1 ring-slate-100/50 cursor-default shrink-0">
                 <span className="text-[10px] md:text-[11px] font-bold tracking-wider">AD</span>
              </button>
            </div>

          </div>

          {/* Default State */}
          {scene === 0 && !isFinished && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-50 pt-10">
              <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
          )}

          {/* Scene Rendering */}
          <AnimatePresence mode="wait">
            {scene === 1 && <Scene1 key="s1" />}
            {scene === 2 && <Scene2 key="s2" />}
            {scene === 3 && <Scene3 key="s3" />}
            {scene === 4 && <Scene4 key="s4" />}
            {scene === 5 && <Scene5 key="s5" />}
            {scene === 6 && <Scene6 key="s6" />}
            {scene === 7 && <Scene7 key="s7" />}
          </AnimatePresence>

          {/* Pause Overlay */}
          <AnimatePresence>
            {isPaused && !isFinished && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 z-[70] bg-slate-900/20 backdrop-blur-sm flex items-center justify-center pointer-events-none"
              >
                 <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-md">
                   <Play className="w-10 h-10 text-slate-800 ml-1" fill="currentColor" />
                 </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Controls Gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/40 to-transparent z-40 opacity-0 group-hover/video:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Bottom Left Play/Pause Button */}
          <div className="absolute bottom-3 left-4 z-50 opacity-0 group-hover/video:opacity-100 transition-opacity duration-300">
             <button 
               onClick={(e) => { e.stopPropagation(); togglePause(); }}
               className="text-white hover:scale-110 transition-transform drop-shadow-lg flex items-center justify-center"
               title={isPaused ? "Phát" : "Tạm dừng"}
             >
               {isPaused ? <Play className="w-6 h-6" fill="currentColor" /> : <Pause className="w-6 h-6" fill="currentColor" />}
             </button>
          </div>

          {/* YouTube-style Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-slate-200 z-50 hover:h-[6px] transition-all duration-200">
            {(() => {
               const progressWidth = useTransform(elapsedTime, [0, totalDuration], ["0%", "100%"]);
               return (
                 <motion.div 
                   className="relative h-full bg-[#FF0000]"
                   style={{ width: progressWidth }}
                 >
                   {/* YouTube Playhead (Knob) */}
                   <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3.5 h-3.5 bg-[#FF0000] rounded-full shadow-sm scale-100 opacity-0 group-hover/video:opacity-100 transition-opacity duration-200" />
                 </motion.div>
               );
            })()}
          </div>

          {/* Loop/Restart Overlay (Replaces Replay Button) */}
          <AnimatePresence>
            {isFinished && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 bg-slate-900/50 backdrop-blur-[4px] flex flex-col items-center justify-center"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="flex flex-col items-center justify-center"
                >
                  <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full -rotate-90 drop-shadow-[0_0_10px_rgba(52,211,153,0.3)]">
                      <circle cx="48" cy="48" r="44" className="stroke-white/20" strokeWidth="4" fill="none" />
                      <motion.circle 
                        cx="48" cy="48" r="44" 
                        className="stroke-emerald-400" 
                        strokeWidth="4" 
                        fill="none" 
                        strokeDasharray="276"
                        initial={{ strokeDashoffset: 276 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 3, ease: "linear" }}
                      />
                    </svg>
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 drop-shadow-md" />
                  </div>
                  <h3 className="text-white text-[22px] font-bold mb-1.5 tracking-tight">Quy trình hoàn tất</h3>
                  <p className="text-white/70 text-[14px]">Tự động phát lại...</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ====================================================================================
   SCENE 1: UPLOAD (Smartphone UI)
   ==================================================================================== */
import { 
  Search, Bell, Globe, Grip, FileText, GraduationCap, Grid,
  Home, Clock, ClipboardList, User, ChevronRight, Camera as CameraIcon
} from 'lucide-react';

function Scene1() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.6 }}
      className="absolute inset-0 bg-[#F4F7FB] flex flex-col items-center justify-center overflow-hidden pt-4"
    >
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.1] mix-blend-overlay"></div>
      
      {/* Title */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-[3.75rem] md:top-14 w-full flex flex-col items-center text-center z-30 px-4"
      >
        <h2 className="text-[#111827] text-[28px] md:text-[32px] font-medium leading-[1.25] mb-2">Chụp hoặc tải ảnh lên</h2>
        <div className="w-10 h-[2px] bg-[#fbbf24] mb-3"></div>
        <p className="text-[#64748b] text-[13.5px] md:text-[14px] font-normal max-w-full">Chỉ cần một bức ảnh selfie.</p>
      </motion.div>

      {/* Smartphone Mockup */}
      <motion.div 
        initial={{ y: 100, opacity: 0, scale: 0.9 }}
        animate={{ y: 20, opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.8, type: "spring", stiffness: 80 }}
        className="relative w-[220px] h-[460px] md:w-[260px] md:h-[540px] bg-black rounded-[35px] md:rounded-[45px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border-[5px] md:border-[6px] border-slate-900 p-1.5 z-20 mt-12 md:mt-16"
      >
        <div className="w-full h-full bg-white rounded-[28px] md:rounded-[36px] overflow-hidden relative flex flex-col pt-1.5 font-sans">
          
          {/* Status Bar */}
          <div className="flex justify-between items-center px-4 pt-1 pb-1 relative z-[60]">
            <span className="text-[9px] font-semibold text-slate-900">9:41</span>
            {/* Dynamic Island */}
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full"></div>
            <div className="flex gap-1 items-center">
              <div className="w-2.5 h-2.5 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-slate-900"><path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div className="w-3 h-2.5 bg-slate-900 rounded-[2px] ml-0.5"></div>
            </div>
          </div>

          {/* App Header */}
          <div className="px-3 py-2 flex justify-between items-center bg-white/80 backdrop-blur-sm relative z-[60] border-b border-slate-50">
            <h3 className="font-black text-[17px] bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500 tracking-tighter">PixaID</h3>
            <div className="flex items-center gap-2 text-slate-500">
              <div className="flex items-center gap-1 text-[9px] font-semibold bg-slate-100 px-1.5 py-0.5 rounded-full">
                <Globe className="w-2.5 h-2.5" /> VI
              </div>
              <Bell className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Scrollable Content (Fades out when uploading) */}
          <motion.div 
            initial={{ opacity: 1 }}
            animate={{ opacity: [1, 1, 0], scale: [1, 1, 0.95] }}
            transition={{ duration: 4.5, times: [0, 0.88, 1] }}
            className="flex-1 bg-[#F8FAFC] overflow-y-auto pb-16 scrollbar-hide relative z-[40]"
          >
            {/* Search Bar */}
            <div className="px-3 mb-4 mt-2">
              <div className="w-full h-8 bg-white border border-slate-200/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] rounded-full flex items-center px-3 gap-2 text-slate-400 transition-all focus-within:shadow-md focus-within:border-blue-300">
                <Search className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[9px] font-medium text-slate-400">Tìm loại ảnh bạn cần...</span>
              </div>
            </div>

            {/* Hero Banner */}
            <div className="px-3 mb-5">
              <div className="w-full bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#3B82F6] rounded-[14px] p-3.5 flex gap-2 relative overflow-hidden shadow-[0_8px_20px_rgba(37,99,235,0.2)] border border-white/10">
                <div className="flex-1 z-10 text-white flex flex-col justify-center">
                  <h4 className="font-extrabold text-[11px] leading-tight mb-2 tracking-tight">Ảnh thẻ chuẩn<br/>Chỉ <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-200">15 giây</span></h4>
                  <div className="space-y-1">
                    {["Đúng khổ ảnh", "Nền trắng tự động"].map((txt, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-white/10 flex items-center justify-center">
                          <Check className="w-1.5 h-1.5 text-cyan-300" strokeWidth={3} />
                        </div>
                        <span className="text-[7.5px] font-medium text-blue-50/90">{txt}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="w-[60px] h-[68px] rounded-[10px] overflow-hidden border-2 border-white/20 relative z-10 shrink-0 shadow-lg">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Preview" />
                  <div className="absolute -bottom-1.5 -right-1.5 w-5 h-5 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full border-2 border-[#1E3A8A] flex items-center justify-center shadow-sm">
                    <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                  </div>
                </div>
                {/* Decorative background curves */}
                <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-blue-500/40 to-transparent blur-2xl"></div>
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
              </div>
            </div>

            {/* Categories */}
            <div className="px-3 mb-5">
              <div className="flex justify-between items-center gap-1.5">
                {[
                  { icon: <Grip className="w-3.5 h-3.5" />, label: "Tất cả", active: true },
                  { icon: <ThumbsUpIcon className="w-3.5 h-3.5" />, label: "Phổ biến" },
                  { icon: <FileBadge className="w-3.5 h-3.5" />, label: "Visa" },
                  { icon: <FileText className="w-3.5 h-3.5" />, label: "Giấy tờ" },
                  { icon: <GraduationCap className="w-3.5 h-3.5" />, label: "Học tập" },
                ].map((cat, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${cat.active ? 'bg-gradient-to-b from-blue-500 to-blue-600 text-white shadow-[0_4px_10px_rgba(59,130,246,0.3)] border border-blue-400/20' : 'bg-white text-slate-500 border border-slate-200/80 shadow-[0_2px_4px_rgba(0,0,0,0.02)]'}`}>
                      {cat.icon}
                    </div>
                    <span className={`text-[7px] font-bold ${cat.active ? 'text-blue-700' : 'text-slate-500'}`}>{cat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Photos */}
            <div className="px-3">
              <div className="flex justify-between items-center mb-2.5">
                <h3 className="font-extrabold text-slate-800 text-[10px]">Ảnh phổ biến</h3>
                <span className="text-[7.5px] font-bold text-blue-600">Xem tất cả</span>
              </div>
              <div className="flex gap-2.5">
                {/* Card 1 */}
                <div className="flex-1 relative h-20 rounded-[12px] overflow-hidden shadow-sm border border-slate-200/50 group">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="CCCD" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-1.5 left-2 right-1.5 flex justify-between items-end">
                    <div>
                      <div className="font-bold text-[9px] text-white">Ảnh CCCD</div>
                      <div className="text-[7px] text-white/80 font-medium">3x4 cm</div>
                    </div>
                    <div className="w-3.5 h-3.5 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ChevronRight className="w-2.5 h-2.5 text-white" />
                    </div>
                  </div>
                </div>
                {/* Card 2 */}
                <div className="flex-1 relative h-20 rounded-[12px] overflow-hidden shadow-sm border border-slate-200/50 group">
                  <img src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=400" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Visa" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-1.5 left-2 right-1.5 flex justify-between items-end">
                    <div>
                      <div className="font-bold text-[9px] text-white">Ảnh Visa</div>
                      <div className="text-[7px] text-white/80 font-medium">4x6 cm</div>
                    </div>
                    <div className="w-3.5 h-3.5 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ChevronRight className="w-2.5 h-2.5 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Navigation */}
          <motion.div 
            initial={{ opacity: 1 }}
            animate={{ opacity: [1, 1, 0] }}
            transition={{ duration: 4.5, times: [0, 0.88, 1] }}
            className="absolute bottom-0 left-0 right-0 h-[52px] bg-white/95 backdrop-blur-md border-t border-slate-100 shadow-[0_-5px_20px_rgba(0,0,0,0.03)] flex justify-around items-center px-1 pb-1 z-[45]"
          >
            <div className="flex flex-col items-center gap-1 text-blue-600">
              <Home className="w-4 h-4" strokeWidth={2.5} />
              <span className="text-[7px] font-extrabold">Trang chủ</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-slate-400">
              <Clock className="w-4 h-4" strokeWidth={2} />
              <span className="text-[7px] font-semibold">Lịch sử</span>
            </div>
            
            {/* Big floating camera button */}
            <div className="relative -top-4 w-11 h-11 bg-gradient-to-b from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-[0_8px_16px_rgba(37,99,235,0.4)] border-[3.5px] border-white z-[50]">
              <CameraIcon className="w-4 h-4 text-white" strokeWidth={2.5} />
              
              {/* Fake click ripple on camera button */}
              <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 2] }}
                transition={{ delay: 2.2, duration: 0.4 }}
                className="absolute inset-0 bg-white/60 rounded-full z-[10]"
              />
            </div>

            <div className="flex flex-col items-center gap-1 text-slate-400">
              <ClipboardList className="w-4 h-4" strokeWidth={2} />
              <span className="text-[7px] font-semibold">Đơn hàng</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-slate-400">
              <User className="w-4 h-4" strokeWidth={2} />
              <span className="text-[7px] font-semibold">Tài khoản</span>
            </div>
          </motion.div>

          {/* Action Bottom Sheet Overlay */}
          <motion.div 
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: ["100%", "0%", "0%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.0, times: [0, 0.25, 0.75, 1], ease: "easeInOut", delay: 2.2 }}
            className="absolute inset-0 z-[70] flex flex-col justify-end pointer-events-none"
          >
            {/* Dim background */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.0, times: [0, 0.25, 0.75, 1], delay: 2.2 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" 
            />
            
            {/* Sheet Content */}
            <div className="relative bg-white rounded-t-[24px] pt-2 pb-6 px-4 shadow-[0_-10px_40px_rgba(0,0,0,0.15)] flex flex-col gap-2.5 pointer-events-auto">
              <div className="w-8 h-1 bg-slate-200 rounded-full mx-auto mb-1.5"></div>
              
              <div className="w-full bg-gradient-to-r from-blue-50 to-blue-50/50 border border-blue-100 rounded-[14px] p-3 flex flex-col items-center justify-center gap-1.5 shadow-[0_2px_8px_rgba(59,130,246,0.05)]">
                <CameraIcon className="w-4 h-4 text-blue-600" strokeWidth={2.5} />
                <span className="font-bold text-blue-700 text-[11px]">Chụp ảnh mới</span>
              </div>
              
              <div className="w-full bg-white border border-slate-200 rounded-[14px] p-3 flex flex-col items-center justify-center gap-1.5 relative overflow-hidden shadow-sm">
                <UploadCloud className="w-4 h-4 text-slate-600" strokeWidth={2.5} />
                <span className="font-bold text-slate-700 text-[11px]">Tải ảnh có sẵn</span>
                
                {/* Fake click ripple simulation */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0, 1, 0], scale: [0, 5, 10] }}
                  transition={{ delay: 3.7, duration: 0.5 }}
                  className="absolute w-6 h-6 bg-slate-200 rounded-full z-10"
                />
              </div>
            </div>
          </motion.div>

          {/* Mouse Cursor Animation */}
          <motion.div 
            initial={{ x: 200, y: 450, opacity: 0 }}
            animate={{ 
              x: [200, 110, 110, 110, 110, 110, 110], 
              y: [450, 480, 480, 480, 390, 390, 390], 
              scale: [1, 1, 0.8, 1, 1, 0.8, 0.8],
              opacity: [0, 1, 1, 1, 1, 1, 0] 
            }}
            transition={{ duration: 3, times: [0, 0.33, 0.4, 0.46, 0.83, 0.9, 1], delay: 1 }}
            className="absolute z-[80]"
          >
            <div className="w-5 h-5 border-[2px] border-white rounded-full bg-slate-900/50 shadow-[0_5px_15px_rgba(0,0,0,0.3)] backdrop-blur-sm" />
          </motion.div>

          {/* Upload Preview UI (Appears at 4.2s) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: [0, 0, 1], scale: [0.95, 0.95, 1] }}
            transition={{ duration: 4.6, times: [0, 0.91, 1] }}
            className="absolute top-[48px] bottom-[20px] left-3 right-3 z-[65] flex flex-col pt-4 pb-2"
          >
            <div className="w-full h-full bg-white border border-slate-200 shadow-sm rounded-[20px] flex flex-col p-2.5 overflow-hidden relative">
              <div className="flex items-center gap-2 mb-2 px-1">
                <UploadCloud className="w-4 h-4 text-blue-600" />
                <span className="text-[10px] font-bold text-slate-800">Tải ảnh lên...</span>
              </div>
              
              {/* Image Preview Container */}
              <div className="w-full flex-1 bg-slate-100 rounded-xl overflow-hidden relative border-2 border-dashed border-slate-200">
                <motion.img 
                  src={IMG_BEFORE} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: [0, 0, 1], scale: [0.9, 0.9, 1] }}
                  transition={{ duration: 4.8, times: [0, 0.91, 1] }}
                  className="w-full h-full object-cover" 
                  alt="Selfie" 
                />
                
                {/* Upload scanning effect */}
                <motion.div
                   initial={{ top: "100%", opacity: 0 }}
                   animate={{ top: ["100%", "100%", "0%"], opacity: [0, 1, 1] }}
                   transition={{ duration: 8.8, times: [0, 0.5, 1], ease: "linear" }}
                   className="absolute left-0 right-0 h-16 bg-gradient-to-t from-blue-500/30 to-transparent z-10 border-b-2 border-blue-500"
                />
              </div>

              {/* Progress Bar */}
              <div className="mt-3 px-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[8px] text-slate-500 font-medium">Đang xử lý ảnh</span>
                  <span className="text-[8px] text-blue-600 font-bold">100%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: ["0%", "0%", "100%"] }}
                    transition={{ duration: 8.8, times: [0, 0.5, 1], ease: "linear" }}
                    className="h-full bg-blue-600 rounded-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </motion.div>
  );
}

// Missing ThumbsUpIcon helper for the UI
function ThumbsUpIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className || "w-4 h-4"}>
      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
    </svg>
  );
}

/* ====================================================================================
   SCENE 2: AI FACE QUALITY ANALYSIS
   ==================================================================================== */
const criteria = [
  "Khuôn mặt hợp lệ", "Khuôn mặt ở giữa", "Mắt mở", "Nhìn thẳng", 
  "Biểu cảm tự nhiên", "Miệng ngậm", "Không cười", "Đầu không nghiêng", 
  "Kích thước chuẩn", "Vị trí mắt đúng", "Không kính đen", "Tóc gọn gàng", 
  "Ánh sáng tốt", "Không đổ bóng", "Phân giải cao", "Lấy nét chuẩn", 
  "Màu da thực", "Nền tách được"
];

function Scene2() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 bg-[#F4F7FB] flex flex-col items-center justify-center overflow-hidden pt-10"
    >
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/50 via-[#F4F7FB] to-[#F4F7FB]"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
      
      {/* Light flares */}
      <motion.div 
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.1, 1] }} 
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-[100px]"
      />
      <motion.div 
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }} 
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-400/20 rounded-full blur-[100px]"
      />

      {/* Title */}
      <motion.div 
        initial={{ y: -30, opacity: 0, filter: "blur(10px)" }}
        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="absolute top-12 md:top-16 text-center z-50 w-full px-4 flex flex-col items-center"
      >
        <h2 className="text-[#111827] text-[24px] md:text-[32px] font-medium leading-[1.25] mb-2 max-md:[text-wrap:balance]">
          Phân tích <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">sinh trắc học</span>
        </h2>
        <div className="w-10 h-[2px] bg-[#fbbf24] mb-3"></div>
        <p className="text-[#64748b] text-[13.5px] md:text-[14px] font-normal max-w-full">
          Đánh giá tự động theo hơn 20 tiêu chí.
        </p>
      </motion.div>

      <div className="flex w-full max-w-5xl h-full items-center justify-between px-4 md:px-10 mt-16 md:mt-10 relative z-30">
        
        {/* Left HUD: Minimalist Technical Readout */}
        <div className="hidden md:flex flex-col gap-4 w-[240px]">
          {criteria.slice(0, 9).map((text, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + (i * 0.1), ease: "easeOut" }}
              className="flex items-center gap-3"
            >
              <div className="relative flex items-center justify-center w-5 h-5 shrink-0">
                {/* Background ring (unscanned state) */}
                <div className="absolute inset-0 rounded-full border border-slate-300/70" />
                
                {/* Active checkmark */}
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2 + (i * 0.1), type: "spring", bounce: 0.5 }}
                  className="absolute inset-0 rounded-full bg-blue-600 flex items-center justify-center shadow-[0_0_12px_rgba(37,99,235,0.3)]"
                >
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </motion.div>
              </div>
              <motion.span 
                initial={{ color: "#94a3b8" }}
                animate={{ color: "#1e293b" }}
                transition={{ delay: 1.2 + (i * 0.1) }}
                className="text-[13px] font-medium tracking-tight truncate"
              >
                {text}
              </motion.span>
            </motion.div>
          ))}
        </div>

        {/* Center Tech Frame */}
        <div className="relative mx-auto flex items-center justify-center mt-8 md:mt-0">
          {/* Decorative outer rings */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-12 md:-inset-16 border border-blue-200/50 rounded-full border-dashed pointer-events-none"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-20 md:-inset-24 border border-indigo-200/40 rounded-full pointer-events-none"
          />

          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8, type: "spring", bounce: 0.4 }}
            className="relative w-[220px] h-[300px] md:w-[280px] md:h-[380px] p-[6px] bg-white rounded-[36px] shadow-[0_20px_60px_-15px_rgba(37,99,235,0.2)] border border-slate-100 z-20"
          >
            <div className="w-full h-full rounded-[30px] overflow-hidden relative bg-slate-100">
              {/* Full color image, vibrant */}
              <img src={IMG_AFTER} className="w-full h-full object-cover" alt="Scanning" />
              
              {/* Grid overlay over image */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/blueprint-grid.png')] opacity-10 mix-blend-overlay"></div>

              {/* Biometric SVG Overlay */}
              <svg className="absolute inset-0 w-full h-full z-20 pointer-events-none" viewBox="0 0 280 380" preserveAspectRatio="xMidYMid slice" fill="none">
                {/* Face Oval Guide */}
                <motion.ellipse 
                  cx="140" cy="190" rx="85" ry="115" 
                  stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="6 6" 
                  opacity="0.3"
                  animate={{ opacity: [0.1, 0.5, 0.1], scale: [0.98, 1.02, 0.98] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                
                {/* Center Symmetry Line */}
                <line x1="140" y1="40" x2="140" y2="340" stroke="#3B82F6" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
                
                {/* Eye Level Alignment */}
                <line x1="50" y1="175" x2="230" y2="175" stroke="#3B82F6" strokeWidth="1" opacity="0.5" />
                
                {/* Eye Tracking Boxes */}
                <motion.g animate={{ opacity: [0.3, 0.9, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}>
                  <rect x="85" y="160" width="35" height="30" stroke="#10B981" strokeWidth="1.5" rx="4" opacity="0.8" />
                  <circle cx="102" cy="175" r="2" fill="#10B981" />
                </motion.g>
                <motion.g animate={{ opacity: [0.3, 0.9, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}>
                  <rect x="160" y="160" width="35" height="30" stroke="#10B981" strokeWidth="1.5" rx="4" opacity="0.8" />
                  <circle cx="177" cy="175" r="2" fill="#10B981" />
                </motion.g>

                {/* Tracking brackets */}
                <path d="M 60 130 L 80 130 L 80 150" stroke="#3B82F6" strokeWidth="2" opacity="0.6" fill="none" />
                <path d="M 220 130 L 200 130 L 200 150" stroke="#3B82F6" strokeWidth="2" opacity="0.6" fill="none" />
                <path d="M 60 250 L 80 250 L 80 230" stroke="#3B82F6" strokeWidth="2" opacity="0.6" fill="none" />
                <path d="M 220 250 L 200 250 L 200 230" stroke="#3B82F6" strokeWidth="2" opacity="0.6" fill="none" />

                {/* Animated horizontal scanner line */}
                <motion.line 
                  x1="30" x2="250"
                  animate={{ y1: [50, 330, 50], y2: [50, 330, 50] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  stroke="#3B82F6" strokeWidth="2" opacity="0.6"
                />
              </svg>

              {/* Scanning Laser Trail (Gradient) */}
              <motion.div 
                animate={{ top: ["-15%", "115%", "-15%"] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-0 right-0 h-40 bg-gradient-to-t from-blue-500/20 to-transparent z-30 border-b-[3px] border-blue-500 drop-shadow-[0_0_12px_rgba(59,130,246,0.6)] flex justify-center items-end pb-1"
              >
                {/* Center laser reticle */}
                <div className="w-16 h-1 bg-white rounded-full drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>
              </motion.div>
              
              {/* HUD Elements on Image */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-40">
                <div className="h-1 w-8 bg-blue-500/80 rounded-full"></div>
                <div className="h-1 w-4 bg-blue-500/80 rounded-full"></div>
              </div>
              <div className="absolute bottom-4 right-4 flex flex-col items-end gap-1 z-40">
                <div className="text-[9px] font-mono text-blue-700 font-bold bg-white/80 backdrop-blur-sm px-1.5 py-0.5 rounded shadow-sm">SYS.OK</div>
                <div className="text-[9px] font-mono text-blue-700 font-bold bg-white/80 backdrop-blur-sm px-1.5 py-0.5 rounded shadow-sm">ID.MATCH</div>
              </div>
              <div className="absolute top-4 right-4 z-40">
                <motion.div 
                  animate={{ opacity: [1, 0, 1] }} 
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.8)]"
                />
              </div>

              {/* Premium Progress Overlay (Appears near the end of scene) */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4.5, duration: 0.6 }}
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm flex flex-col items-center justify-center z-50 p-6"
              >
                <motion.div
                  initial={{ scale: 0.8, y: 20, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  transition={{ delay: 4.7, type: "spring", bounce: 0.4 }}
                  className="bg-white/10 border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.2)] backdrop-blur-xl rounded-3xl p-6 w-full flex flex-col items-center relative overflow-hidden"
                >
                  {/* Subtle shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 5.0, type: "spring", bounce: 0.5 }}
                    className="w-14 h-14 rounded-full bg-gradient-to-b from-emerald-400 to-emerald-500 flex items-center justify-center shadow-[0_0_24px_rgba(16,185,129,0.5)] mb-3"
                  >
                    <Check className="w-7 h-7 text-white" strokeWidth={3} />
                  </motion.div>
                  
                  <motion.span 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 5.2 }}
                    className="text-white font-bold text-3xl tracking-tight drop-shadow-md"
                  >
                    100%
                  </motion.span>
                  
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 5.4 }}
                    className="text-emerald-100/90 text-[10px] font-bold tracking-[0.2em] mt-1 uppercase drop-shadow-sm text-center"
                  >
                    Đã kiểm tra
                  </motion.span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Right HUD: Minimalist Technical Readout */}
        <div className="hidden md:flex flex-col gap-4 w-[240px]">
          {criteria.slice(9, 18).map((text, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.8 + (i * 0.1), ease: "easeOut" }}
              className="flex items-center justify-end gap-3"
            >
              <motion.span 
                initial={{ color: "#94a3b8" }}
                animate={{ color: "#1e293b" }}
                transition={{ delay: 2.2 + (i * 0.1) }}
                className="text-[13px] font-medium tracking-tight truncate text-right"
              >
                {text}
              </motion.span>
              <div className="relative flex items-center justify-center w-5 h-5 shrink-0">
                {/* Background ring (unscanned state) */}
                <div className="absolute inset-0 rounded-full border border-slate-300/70" />
                
                {/* Active checkmark */}
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 2.2 + (i * 0.1), type: "spring", bounce: 0.5 }}
                  className="absolute inset-0 rounded-full bg-blue-600 flex items-center justify-center shadow-[0_0_12px_rgba(37,99,235,0.3)]"
                >
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}

/* ====================================================================================
   SCENE 3: AI BACKGROUND REMOVAL
   ==================================================================================== */
function Scene3() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-[#F4F7FB] flex flex-col items-center justify-center pt-10"
    >
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-16 md:top-20 text-center z-50 w-full px-4 flex flex-col items-center"
      >
        <h2 className="text-[#111827] text-[24px] md:text-[32px] font-medium leading-[1.25] mb-2 max-md:[text-wrap:balance]">
          Xóa nền <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">trong vài giây</span>
        </h2>
        <div className="w-10 h-[2px] bg-[#fbbf24] mb-3"></div>
        <p className="text-[#64748b] text-[13.5px] md:text-[14px] font-normal max-w-full">
          Tự nhiên như chụp tại studio.
        </p>
      </motion.div>

      <div className="relative w-[240px] h-[320px] md:w-[320px] md:h-[420px] rounded-3xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] mt-16 md:mt-12 bg-white">
        
        {/* Base Layer - Original Image (Before) */}
        <div className="absolute inset-0 z-10">
          <img src={IMG_BEFORE} className="w-full h-full object-cover" alt="Before" />
        </div>
        
        {/* Wipe Layer - Processed Image (After) */}
        <motion.div 
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ delay: 0.8, duration: 4, ease: "easeInOut" }}
          className="absolute top-0 left-0 bottom-0 z-20 overflow-hidden bg-white"
        >
           <img src={IMG_AFTER} className="absolute top-0 left-0 w-[240px] md:w-[320px] h-[320px] md:h-[420px] object-cover max-w-none" alt="After" />
        </motion.div>

        {/* Scanning Beam for Wipe */}
        <motion.div 
          initial={{ left: "0%" }}
          animate={{ left: "100%" }}
          transition={{ delay: 0.8, duration: 4, ease: "easeInOut" }}
          className="absolute top-0 bottom-0 w-1.5 md:w-2 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-400 shadow-[0_0_20px_10px_rgba(59,130,246,0.6)] z-30 -translate-x-1/2"
        />
      </div>
    </motion.div>
  );
}

/* ====================================================================================
   SCENE 4: SMART CLOTHING REPLACEMENT
   ==================================================================================== */
const clothes = [
  { name: "Sơ mi trắng", image: "/40.png", icon: <Shirt className="w-5 h-5 md:w-6 md:h-6" /> },
  { name: "Áo Vest (sắp có)", image: "/41.png", icon: <FileBadge className="w-5 h-5 md:w-6 md:h-6" /> },
  { name: "Đồng phục (sắp có)", image: "/42.png", icon: <Shirt className="w-5 h-5 md:w-6 md:h-6" /> }
];

function Scene4() {
  const [activeCloth, setActiveCloth] = useState(0);

  useEffect(() => {
    const int = setInterval(() => {
      setActiveCloth(p => (p + 1) % clothes.length);
    }, 1000);
    return () => clearInterval(int);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-white flex items-center justify-center pt-10"
    >
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')] opacity-30"></div>

      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-16 md:top-20 text-center z-50 w-full px-4 flex flex-col items-center"
      >
        <h2 className="text-[#111827] text-[24px] md:text-[32px] font-medium leading-[1.25] mb-2 max-md:[text-wrap:balance]">Tự động thay trang phục</h2>
        <div className="w-10 h-[2px] bg-[#fbbf24] mb-3"></div>
        <p className="text-[#64748b] text-[13.5px] md:text-[14px] font-normal max-w-full">Phù hợp từng loại giấy tờ.</p>
      </motion.div>

      <div className="flex flex-col md:flex-row items-center gap-5 md:gap-8 mt-14 md:mt-6 z-20 px-4">
        
        {/* Portrait */}
        <div className="relative w-[200px] h-[260px] md:w-[260px] md:h-[340px] rounded-3xl overflow-hidden shadow-2xl bg-white border border-slate-100">
          <motion.img 
            key={activeCloth}
            initial={{ opacity: 0.5, filter: "blur(4px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.4 }}
            src={clothes[activeCloth].image} 
            className="w-full h-full object-cover" 
            alt="Subject" 
          />
        </div>

        {/* Clothing Options UI */}
        <div className="grid grid-cols-2 md:grid-cols-1 gap-2.5 md:gap-3 w-full md:w-auto">
          {clothes.map((cloth, idx) => (
            <motion.div 
              key={idx}
              animate={{ 
                scale: activeCloth === idx ? 1.05 : 1, 
                backgroundColor: activeCloth === idx ? '#2563EB' : '#F8FAFC',
                color: activeCloth === idx ? '#FFFFFF' : '#475569',
                borderColor: activeCloth === idx ? '#2563EB' : '#E2E8F0'
              }}
              className="flex items-center gap-3 p-3 md:p-4 rounded-xl border shadow-sm transition-colors duration-300 w-full md:w-[200px]"
            >
              <div className={`p-1.5 md:p-2 rounded-lg ${activeCloth === idx ? 'bg-white/20' : 'bg-slate-100'}`}>
                {cloth.icon}
              </div>
              <span className="font-semibold text-xs md:text-sm">{cloth.name}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}

/* ====================================================================================
   SCENE 5: AUTO CROPPING & STANDARD ADJUSTMENT
   ==================================================================================== */
function Scene5() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-gradient-to-b from-[#F4F7FB] to-white flex items-center justify-center pt-10"
    >
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-16 md:top-20 text-center z-50 w-full px-4 flex flex-col items-center"
      >
        <h2 className="text-[#111827] text-[24px] md:text-[32px] font-medium leading-[1.25] mb-2 max-md:[text-wrap:balance]">Căn Chỉnh Theo Tiêu Chuẩn Quốc Tế</h2>
        <div className="w-10 h-[2px] bg-[#fbbf24] mb-3"></div>
        <p className="text-[#64748b] text-[13.5px] md:text-[14px] font-normal max-w-2xl mx-auto leading-relaxed">Tự động căn chỉnh tỷ lệ khuôn mặt và bố cục ảnh theo tiêu chuẩn quốc tế.</p>
      </motion.div>

      <div className="relative w-full max-w-4xl h-[420px] flex items-center justify-center mt-12 md:mt-8">
        
        {/* Center Frame */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", damping: 20 }}
          className="relative z-20 w-[200px] h-[260px] md:w-[260px] md:h-[340px] flex items-center justify-center"
        >
          {/* Background Card that physically shrinks to simulate crop */}
          <motion.div 
            className="absolute bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] overflow-hidden ring-1 ring-slate-200/50"
            initial={{ top: 0, left: 0, right: 0, bottom: 0 }}
            animate={{ top: [0, 0, 18], left: [0, 0, 18], right: [0, 0, 18], bottom: [0, 0, 18] }}
            transition={{ duration: 5, times: [0, 0.6, 0.65], ease: "backOut" }}
          >
            {/* The actual image counter-animating to stay locked in place */}
            <motion.div
               className="absolute"
               initial={{ top: 0, left: 0, right: 0, bottom: 0 }}
               animate={{ top: [0, 0, -18], left: [0, 0, -18], right: [0, 0, -18], bottom: [0, 0, -18] }}
               transition={{ duration: 5, times: [0, 0.6, 0.65], ease: "backOut" }}
            >
               <img src={IMG_AFTER} className="w-full h-full object-cover" alt="Portrait" />
            </motion.div>

            {/* Camera Flash effect when cropping */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 1, 0] }}
              transition={{ duration: 5, times: [0, 0.58, 0.6, 0.65] }}
              className="absolute inset-0 bg-white z-50 pointer-events-none"
            />
          </motion.div>
            
          {/* High-Tech Crop UI (Static relative to outer container) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 5, times: [0, 0.2, 0.6, 0.65] }}
            className="absolute inset-[18px] z-20 pointer-events-none"
          >
            {/* Corner Brackets */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-[3px] border-l-[3px] border-blue-600 rounded-tl-[4px]"></div>
            <div className="absolute top-0 right-0 w-6 h-6 border-t-[3px] border-r-[3px] border-blue-600 rounded-tr-[4px]"></div>
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-[3px] border-l-[3px] border-blue-600 rounded-bl-[4px]"></div>
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-[3px] border-r-[3px] border-blue-600 rounded-br-[4px]"></div>

            {/* Rule of thirds grid */}
            <div className="absolute top-1/3 left-0 right-0 border-t border-white/60 border-dashed"></div>
            <div className="absolute top-2/3 left-0 right-0 border-t border-white/60 border-dashed"></div>
            <div className="absolute left-1/3 top-0 bottom-0 border-l border-white/60 border-dashed"></div>
            <div className="absolute left-2/3 top-0 bottom-0 border-l border-white/60 border-dashed"></div>

            {/* Face Box (simulating AI detection) */}
            <motion.div 
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: [0, 1, 1, 0] }}
              transition={{ delay: 1.5, duration: 1.5, times: [0, 0.2, 0.8, 1] }}
              className="absolute top-[8%] left-[20%] right-[20%] bottom-[44%] border-2 border-emerald-400 bg-emerald-400/10 rounded-lg flex items-center justify-center"
            >
               {/* Crosshair in the middle of the face */}
               <div className="w-4 h-4 border-2 border-emerald-400 rounded-full relative">
                 <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-emerald-500 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
               </div>
            </motion.div>

            {/* Scanning Laser */}
            <motion.div
              initial={{ top: "0%", opacity: 0 }}
              animate={{ top: "100%", opacity: [0, 1, 1, 0] }}
              transition={{ delay: 1, duration: 2, ease: "linear" }}
              className="absolute left-0 right-0 h-[2px] bg-blue-500 shadow-[0_0_15px_3px_rgba(59,130,246,0.5)] z-10"
            />
          </motion.div>
        </motion.div>

        {/* Floating Size Labels */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ delay: 1.2 }} 
          className="absolute left-[2%] md:left-[15%] top-[20%] md:top-[25%] z-30 flex items-center gap-2"
        >
          <div className="bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-slate-100/80 flex flex-col">
            <span className="text-blue-600 font-extrabold text-[15px] tracking-tight">4x6 cm</span>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest mt-0.5">Việt Nam</span>
          </div>
          {/* Connector line */}
          <div className="hidden md:block w-10 h-[1px] bg-gradient-to-r from-blue-300 to-transparent"></div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ delay: 1.6 }} 
          className="absolute right-[2%] md:right-[15%] bottom-[30%] md:bottom-[35%] z-30 flex items-center gap-2 flex-row-reverse"
        >
          <div className="bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-slate-100/80 flex flex-col items-end">
            <span className="text-blue-600 font-extrabold text-[15px] tracking-tight">2x2 inch</span>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest mt-0.5">Visa Mỹ</span>
          </div>
          {/* Connector line */}
          <div className="hidden md:block w-10 h-[1px] bg-gradient-to-l from-blue-300 to-transparent"></div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 2.0 }} 
          className="absolute left-1/2 -translate-x-1/2 bottom-0 md:bottom-[2%] z-30 w-[90%] md:w-auto"
        >
          <div className="bg-slate-900 text-white px-5 py-3 rounded-2xl md:rounded-full shadow-2xl font-medium text-[13px] md:text-[14px] flex items-center justify-center gap-3 border border-slate-700/50">
            <ScanFace className="w-5 h-5 text-blue-400" />
            <span>Tự động nhận diện & cắt ảnh chuẩn Hộ chiếu Quốc tế</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ====================================================================================
   SCENE 6: HUMAN QUALITY REVIEW
   ==================================================================================== */
function Scene6() {
  const [currentStep, setCurrentStep] = useState(-1);
  const steps = ["Đúng khổ ảnh", "Chất lượng phông nền", "Trang phục hợp lệ", "Tỷ lệ khuôn mặt", "Ánh sáng hoàn hảo", "Độ sắc nét cao", "Đúng loại giấy tờ"];

  useEffect(() => {
    const timeout = setTimeout(() => {
      let step = 0;
      setCurrentStep(0);
      const interval = setInterval(() => {
        step++;
        setCurrentStep(step);
        if (step >= steps.length) {
          clearInterval(interval);
        }
      }, 400);
      return () => clearInterval(interval);
    }, 1000);
    return () => clearTimeout(timeout);
  }, [steps.length]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-gradient-to-b from-[#F4F7FB] to-white flex flex-col items-center justify-center pt-10"
    >
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-16 md:top-20 text-center z-50 w-full px-4 flex flex-col items-center"
      >
        <h2 className="text-[#111827] text-[24px] md:text-[32px] font-medium leading-[1.25] mb-2 max-md:[text-wrap:balance]">Kiểm Duyệt Bởi Chuyên Gia</h2>
        <div className="w-10 h-[2px] bg-[#fbbf24] mb-3"></div>
        <p className="text-[#64748b] text-[13.5px] md:text-[14px] font-normal max-w-2xl mx-auto leading-relaxed">Chuyên gia PixaID xác minh thủ công từng bức ảnh trước khi bàn giao</p>
      </motion.div>

      {/* Sleek SaaS UI Window */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ delay: 0.4, type: "spring", damping: 20 }}
        className="relative w-[95%] max-w-[800px] h-[360px] md:h-[420px] bg-white rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] ring-1 ring-slate-200/50 overflow-hidden flex flex-col z-20 mt-16 md:mt-12"
      >
        {/* Web Browser Header */}
        <div className="h-10 md:h-12 bg-slate-100/90 backdrop-blur border-b border-slate-200 flex items-center px-4 shrink-0 justify-between">
          <div className="flex gap-1.5 md:gap-2 shrink-0">
            <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/30"></div>
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/30"></div>
            <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/30"></div>
          </div>
          
          <div className="flex-1 flex justify-center px-4">
             <div className="flex items-center gap-1.5 md:gap-2 bg-white px-8 py-1 md:py-1.5 rounded-md shadow-sm border border-slate-200/80 w-full max-w-[280px] justify-center overflow-hidden">
               <Lock className="w-3 h-3 text-emerald-600 shrink-0" />
               <span className="text-[10px] md:text-[11px] font-medium text-slate-500 tracking-wide truncate">admin.pixaid.com/review</span>
             </div>
          </div>
          
          <div className="w-[52px] shrink-0"></div> {/* Spacer to maintain perfect center alignment */}
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-[170px] md:w-[260px] bg-slate-50/50 border-r border-slate-100 p-4 md:p-6 flex flex-col justify-center">
             <div className="space-y-4 md:space-y-5">
               {steps.map((item, i) => {
                  const isPending = currentStep < i;
                  const isChecking = currentStep === i;
                  const isDone = currentStep > i;

                  return (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + (i * 0.1) }}
                      className="flex items-center gap-3"
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isDone ? 'bg-emerald-100' : isChecking ? 'bg-blue-100 scale-110 shadow-sm' : 'bg-slate-100'}`}>
                        {isDone && <Check className="text-emerald-600 w-3 h-3 stroke-[3]" />}
                        {isChecking && <div className="w-2.5 h-2.5 border-[2px] border-blue-600 border-t-transparent rounded-full animate-spin" />}
                        {isPending && <div className="w-1.5 h-1.5 bg-slate-300 rounded-full" />}
                      </div>
                      <span className={`text-[11px] md:text-[13px] font-semibold leading-tight transition-colors duration-300 ${isDone ? 'text-slate-700' : isChecking ? 'text-blue-600' : 'text-slate-400'}`}>
                        {item}
                      </span>
                    </motion.div>
                  );
               })}
             </div>
          </div>

          {/* Main View */}
          <div className="flex-1 bg-white p-4 md:p-8 flex items-center justify-center relative overflow-hidden">
            {/* Subtle Grid Background */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-[0.03]"></div>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="w-[160px] h-[220px] md:w-[220px] md:h-[300px] bg-white rounded-xl shadow-lg p-1.5 md:p-2 relative border border-slate-100 z-10 overflow-hidden"
            >
              <img src={IMG_AFTER} className="w-full h-full object-cover rounded-lg transition-all duration-1000" style={{ filter: currentStep >= steps.length ? 'contrast(1.05)' : 'contrast(1)' }} alt="Review" />
              
              {/* Scanning line during checking */}
              <AnimatePresence>
                {currentStep >= 0 && currentStep < steps.length && (
                   <motion.div 
                     initial={{ top: "0%" }}
                     animate={{ top: "100%" }}
                     exit={{ opacity: 0 }}
                     transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                     className="absolute left-0 right-0 h-[2px] bg-blue-400/50 shadow-[0_0_10px_2px_rgba(96,165,250,0.3)] z-20"
                   />
                )}
              </AnimatePresence>
            </motion.div>

            {/* Premium Stamp Animation */}
            <AnimatePresence>
              {currentStep >= steps.length && (
                <motion.div 
                  initial={{ scale: 2.5, opacity: 0, rotate: -35 }}
                  animate={{ scale: 1, opacity: 1, rotate: -15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="absolute z-30 pointer-events-none"
                >
                  <div className="border-[5px] border-emerald-600 rounded-lg px-6 py-2 md:px-8 md:py-3 bg-white/60 backdrop-blur-md shadow-[0_10px_40px_rgba(5,150,105,0.2)] flex items-center gap-3 relative overflow-hidden">
                    <div className="absolute inset-0 border-2 border-emerald-600/30 m-1 rounded-sm border-dashed"></div>
                    <Stamp className="w-8 h-8 md:w-10 md:h-10 text-emerald-600" />
                    <div className="flex flex-col">
                      <span className="text-emerald-600 font-black text-xl md:text-3xl tracking-widest uppercase leading-none">VERIFIED</span>
                      <span className="text-emerald-700 font-bold text-[10px] md:text-xs tracking-widest uppercase mt-1">Ready for Print</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ====================================================================================
   SCENE 7: FINAL DELIVERY & GUARANTEE
   ==================================================================================== */
function Scene7() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-gradient-to-br from-[#0B1120] to-[#172554] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-40 mix-blend-screen"></div>

      {/* Glowing Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600/30 blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-600/30 blur-[120px]" />

      <div className="relative z-20 flex flex-col items-center text-center px-4 w-full h-full justify-center pt-8 md:pt-12">
        
        {/* Animated Documents Array */}
        <div className="flex flex-wrap md:flex-nowrap gap-3 md:gap-6 justify-center items-center mb-10 perspective-[1200px] w-full px-4">
           {[
             { name: "Hộ chiếu", image: "/42.png", rotateY: 15, zIndex: 10 },
             { name: "Visa", image: "/41.png", rotateY: 5, zIndex: 20 },
             { name: "CCCD", image: IMG_AFTER, rotateY: -5, zIndex: 30 },
             { name: "Giấy Phép Lái Xe", image: "/43.png", rotateY: -15, zIndex: 20 },
             { name: "Bản In HD", image: "/40.png", rotateY: -25, zIndex: 10 }
           ].map((doc, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 150, rotateY: 90 }}
               animate={{ opacity: 1, y: 0, rotateY: doc.rotateY }}
               transition={{ delay: 0.2 + (idx * 0.15), type: "spring", stiffness: 70 }}
               className="w-[70px] h-[100px] md:w-[110px] md:h-[150px] bg-white rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-200 flex flex-col p-1 md:p-1.5 group hover:-translate-y-4 hover:rotate-y-0 transition-transform duration-300"
               style={{ zIndex: doc.zIndex }}
             >
                <div className="flex-1 bg-slate-100 rounded-lg overflow-hidden relative">
                   <img src={doc.image} className="w-full h-full object-cover opacity-90" alt="doc" />
                </div>
                <div className="h-6 flex items-center justify-center">
                  <span className="text-[8px] md:text-[10px] font-bold text-slate-800 text-center leading-tight">{doc.name}</span>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Top Guarantee */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.5, type: "spring", stiffness: 80 }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 text-white font-semibold text-xs md:text-sm mb-6 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            Kiểm tra theo tiêu chí ảnh thẻ
          </div>
          <h2 className="text-3xl md:text-6xl font-black text-white tracking-tight leading-[1.2] mb-3">
            Ảnh không đạt chuẩn? <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500 drop-shadow-[0_0_30px_rgba(251,191,36,0.3)]">
              Xem trước miễn phí
            </span>
          </h2>
        </motion.div>

        {/* Final Branding */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 1 }}
          className="mt-4 flex flex-col items-center"
        >
          <div className="text-2xl md:text-4xl font-black text-white tracking-wider mb-3 flex items-center gap-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]">
              <Camera className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            PixaID
          </div>
          <p className="text-blue-200/80 text-xs md:text-sm font-medium tracking-wide">
            AI xử lý • Kiểm tra tự động • Xem trước
          </p>
        </motion.div>

      </div>
    </motion.div>
  );
}
