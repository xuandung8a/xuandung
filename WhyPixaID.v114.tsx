import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Camera, Clock, DollarSign, RefreshCcw, Hand, ScanLine, Check, CarFront, UserCheck, ShieldCheck, FileCheck2, Sparkles, Smartphone, Upload, Scan, Eraser, CheckCircle2, TrendingUp, Shield, Award, Search, Eye } from 'lucide-react';
import traditionalStudioImg from '@/assets/premium_photo_studio.png';
import pixaidAiImg from '@/assets/premium_ai_portrait.png';

const AnimatedCounter = ({ value, isFloat = false, duration = 2 }: { value: number, isFloat?: boolean, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let startTimestamp: number;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(easeOut * value);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };
    window.requestAnimationFrame(step);
  }, [isInView, value, duration]);

  const displayValue = isFloat 
    ? count.toFixed(1)
    : Math.floor(count).toLocaleString('en-US');

  return <span ref={ref}>{displayValue}</span>;
};

export function WhyPixaID() {
  const workflowSteps = [
    { icon: Upload, title: "Upload", iconClasses: "text-blue-500 bg-blue-50 border-blue-100" },
    { icon: Scan, title: "AI Detect", iconClasses: "text-indigo-500 bg-indigo-50 border-indigo-100" },
    { icon: Eraser, title: "Background", iconClasses: "text-purple-500 bg-purple-50 border-purple-100" },
    { icon: ShieldCheck, title: "ICAO Rules", iconClasses: "text-rose-500 bg-rose-50 border-rose-100" },
    { icon: UserCheck, title: "Human Review", iconClasses: "text-amber-500 bg-amber-50 border-amber-100" },
    { icon: CheckCircle2, title: "Done", iconClasses: "text-emerald-500 bg-emerald-50 border-emerald-100" },
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-[#FAFBFF] z-10 font-sans">
      {/* Background Dot Grid */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIxIiBmaWxsPSJyZ2JhKDAsMCwwLDAuMDUpIi8+Cjwvc3ZnPg==')] opacity-100 mix-blend-multiply pointer-events-none"></div>
      
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-[800px] mx-auto mb-14 flex flex-col items-center">
          <h2 className="text-[32px] md:text-[40px] font-bold text-slate-900 mb-4 tracking-tight">
            Tại sao nên chọn <span className="text-blue-600">PixaID?</span>
          </h2>
          <p className="text-[14px] md:text-[16px] text-slate-500 font-medium leading-[1.6]">
            Nền tảng tạo ảnh thẻ đạt chuẩn Việt Nam, tiên phong tự động hoá và xử lý hình ảnh chuẩn ICAO toàn diện
          </p>
        </div>

        {/* Top Stats Row (Ultra Compact Horizontal) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
          {/* Stat 1 */}
          <motion.div whileHover={{ y: -4 }} className="bg-white rounded-[16px] p-4 relative overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_15px_40px_rgb(0,0,0,0.08)] border border-slate-100 transition-all duration-300 group flex items-center gap-4">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-400/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200/50 flex items-center justify-center text-blue-600 shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-110 relative z-10">
              <Camera className="w-5 h-5" />
            </div>
            
            <div className="flex flex-col relative z-10 flex-1 justify-center">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-slate-900 font-bold text-[20px] md:text-[22px] tracking-tight leading-none">
                  <AnimatedCounter value={1.5} isFloat={true} />M+
                </span>
                <div className="inline-flex items-center px-1 rounded-sm text-emerald-600 bg-emerald-50">
                  <TrendingUp className="w-2.5 h-2.5 mr-0.5" strokeWidth={3} />
                  <span className="text-[9px] font-bold">+24%</span>
                </div>
              </div>
              <span className="text-slate-600 text-[13px] font-semibold">Ảnh đã tạo</span>
            </div>
          </motion.div>

          {/* Stat 2 */}
          <motion.div whileHover={{ y: -4 }} className="bg-white rounded-[16px] p-4 relative overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_15px_40px_rgb(0,0,0,0.08)] border border-slate-100 transition-all duration-300 group flex items-center gap-4">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-400/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200/50 flex items-center justify-center text-blue-600 shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-110 relative z-10">
              <FileCheck2 className="w-5 h-5" />
            </div>
            
            <div className="flex flex-col relative z-10 flex-1 justify-center">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-slate-900 font-bold text-[20px] md:text-[22px] tracking-tight leading-none">
                  <AnimatedCounter value={150} />+
                </span>
                <div className="inline-flex items-center px-1 rounded-sm text-emerald-600 bg-emerald-50">
                  <TrendingUp className="w-2.5 h-2.5 mr-0.5" strokeWidth={3} />
                  <span className="text-[9px] font-bold">+12%</span>
                </div>
              </div>
              <span className="text-slate-600 text-[13px] font-semibold">Loại giấy tờ</span>
            </div>
          </motion.div>

          {/* Stat 3 */}
          <motion.div whileHover={{ y: -4 }} className="bg-white rounded-[16px] p-4 relative overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_15px_40px_rgb(0,0,0,0.08)] border border-slate-100 transition-all duration-300 group flex items-center gap-4">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-400/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200/50 flex items-center justify-center text-blue-600 shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-110 relative z-10">
              <ShieldCheck className="w-5 h-5" />
            </div>
            
            <div className="flex flex-col relative z-10 flex-1 justify-center">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-slate-900 font-bold text-[20px] md:text-[22px] tracking-tight leading-none">
                  <AnimatedCounter value={99.9} isFloat={true} />%
                </span>
                <div className="inline-flex items-center px-1 rounded-sm text-emerald-600 bg-emerald-50">
                  <TrendingUp className="w-2.5 h-2.5 mr-0.5" strokeWidth={3} />
                  <span className="text-[9px] font-bold">+0.1%</span>
                </div>
              </div>
              <span className="text-slate-600 text-[13px] font-semibold">Tỷ lệ đạt chuẩn</span>
            </div>
          </motion.div>

          {/* Stat 4 */}
          <motion.div whileHover={{ y: -4 }} className="bg-white rounded-[16px] p-4 relative overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_15px_40px_rgb(0,0,0,0.08)] border border-slate-100 transition-all duration-300 group flex items-center gap-4">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-400/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200/50 flex items-center justify-center text-blue-600 shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-110 relative z-10">
              <Clock className="w-5 h-5" />
            </div>
            
            <div className="flex flex-col relative z-10 flex-1 justify-center">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-slate-900 font-bold text-[20px] md:text-[22px] tracking-tight leading-none">
                  <AnimatedCounter value={30} />s
                </span>
                <div className="inline-flex items-center px-1 rounded-sm text-emerald-600 bg-emerald-50">
                  <TrendingUp className="w-2.5 h-2.5 mr-0.5" strokeWidth={3} />
                  <span className="text-[9px] font-bold">+50%</span>
                </div>
              </div>
              <span className="text-slate-600 text-[13px] font-semibold">Xử lý trung bình</span>
            </div>
          </motion.div>
        </div>

        {/* Floating Badges */}
        <div className="absolute right-[-40px] top-[250px] z-50 hidden lg:block">
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="w-[60px] h-[60px] bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] flex items-center justify-center border border-slate-100">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" fill="currentColor" />
            </div>
          </motion.div>
        </div>
        <div className="absolute right-[-30px] top-[450px] z-50 hidden lg:block">
          <motion.div animate={{ y: [0, 10, 0], rotate: [0, 5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="w-[80px] h-[80px] bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] flex items-center justify-center border border-slate-100">
            <div className="w-[60px] h-[60px] rounded-full border-2 border-slate-300 border-dashed flex items-center justify-center">
              <span className="text-[8px] font-bold text-slate-400 uppercase text-center rotate-[-15deg]">Certificated</span>
            </div>
          </motion.div>
        </div>
        <div className="absolute left-[30%] top-[400px] z-50 hidden lg:block">
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="w-[60px] h-[60px] bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] flex items-center justify-center border border-slate-100">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
               <ShieldCheck className="w-5 h-5 text-blue-600" />
            </div>
          </motion.div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
          
          {/* Left Column: AI Flow (col-span-1) */}
          {/* Left Column: AI Flow (col-span-1) */}
          <motion.div className="lg:col-span-1 rounded-[32px] bg-[#0B1221] shadow-[0_20px_60px_rgba(0,0,0,0.2)] border border-slate-800 flex flex-col p-8 relative overflow-hidden group">
            {/* Glowing Orbs */}
            <div className="absolute -top-24 -left-24 w-[250px] h-[250px] bg-blue-600/30 rounded-full blur-[80px] group-hover:bg-blue-500/40 transition-colors duration-700 pointer-events-none"></div>
            <div className="absolute -bottom-24 -right-24 w-[250px] h-[250px] bg-purple-600/20 rounded-full blur-[80px] group-hover:bg-purple-500/30 transition-colors duration-700 pointer-events-none"></div>
            
            <div className="w-[44px] h-[44px] rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20 backdrop-blur-sm relative z-10 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
              <Sparkles className="w-5 h-5 text-blue-400" />
            </div>
            
            <h3 className="text-[26px] font-bold text-white mb-6 tracking-tight leading-[1.3] relative z-10">
              Xử lý tự động hóa <br/> chuyên nghiệp
            </h3>
            
            <ul className="flex flex-col gap-4 mb-8 relative z-10">
              <li className="flex items-center gap-3.5 text-[15.5px] text-slate-300 font-medium">
                <div className="w-[22px] h-[22px] rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-blue-400" strokeWidth={3} />
                </div>
                Tự động tách & thay phông chuẩn
              </li>
              <li className="flex items-center gap-3.5 text-[15.5px] text-slate-300 font-medium">
                <div className="w-[22px] h-[22px] rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-blue-400" strokeWidth={3} />
                </div>
                Tự động thay trang phục công sở
              </li>
              <li className="flex items-center gap-3.5 text-[15.5px] text-slate-300 font-medium">
                <div className="w-[22px] h-[22px] rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-blue-400" strokeWidth={3} />
                </div>
                Nâng cao chất lượng nét như Studio
              </li>
            </ul>

            {/* Premium Vertical Flow */}
            <div className="mt-2 flex-1 flex flex-col justify-center bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 relative z-10 shadow-inner">
               <div className="absolute left-[33.5px] top-[30px] bottom-[30px] w-[2px] bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute w-full h-[30px] bg-gradient-to-b from-transparent via-blue-500 to-transparent shadow-[0_0_15px_rgba(59,130,246,0.8)] -translate-y-1/2"
                  />
               </div>
               
               <div className="flex flex-col gap-7 relative z-10 justify-center">
                 {workflowSteps.map((step, idx) => {
                   // Customize step colors for dark mode
                   let iconColor = "text-slate-400";
                   let bgGlow = "bg-slate-800/50";
                   let borderColor = "border-slate-700/50";
                   
                   if(idx === 0) { iconColor = "text-blue-400"; bgGlow = "bg-blue-500/10"; borderColor = "border-blue-500/30"; }
                   else if(idx === 1) { iconColor = "text-indigo-400"; bgGlow = "bg-indigo-500/10"; borderColor = "border-indigo-500/30"; }
                   else if(idx === 2) { iconColor = "text-purple-400"; bgGlow = "bg-purple-500/10"; borderColor = "border-purple-500/30"; }
                   else if(idx === 3) { iconColor = "text-rose-400"; bgGlow = "bg-rose-500/10"; borderColor = "border-rose-500/30"; }
                   else if(idx === 4) { iconColor = "text-amber-400"; bgGlow = "bg-amber-500/10"; borderColor = "border-amber-500/30"; }
                   else if(idx === 5) { iconColor = "text-emerald-400"; bgGlow = "bg-emerald-500/10"; borderColor = "border-emerald-500/30"; }

                   return (
                     <motion.div 
                        key={idx} 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1, duration: 0.5 }}
                        className="flex items-center gap-5 group/step cursor-default"
                     >
                       <div className={`w-[28px] h-[28px] rounded-full flex items-center justify-center border ${borderColor} ${bgGlow} shadow-[0_0_10px_rgba(0,0,0,0.2)] relative z-10 transition-transform duration-300 group-hover/step:scale-110`}>
                         <step.icon className={`w-3.5 h-3.5 ${iconColor}`} />
                       </div>
                       <span className="text-[15.5px] font-semibold text-slate-300 group-hover/step:text-white transition-colors duration-300">
                         {step.title}
                       </span>
                     </motion.div>
                   )
                 })}
               </div>
            </div>
          </motion.div>

          {/* Right Column: ICAO + Bottom 2 Cards (col-span-2) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* ICAO Hero Card */}
            <motion.div 
               className="rounded-[32px] bg-[#0A193F] bg-gradient-to-br from-[#0B2562] to-[#0A193F] shadow-[0_30px_80px_rgba(14,42,92,0.3)] flex flex-col relative overflow-hidden min-h-[480px] flex-1 p-8 md:p-12 border border-blue-400/20 group hover:shadow-[0_40px_100px_rgba(14,42,92,0.4)] transition-all duration-500"
               whileHover={{ y: -6 }}
            >
              <div className="absolute right-0 top-0 bottom-0 w-[55%] pointer-events-none flex items-center justify-center overflow-hidden rounded-r-[32px] z-0">
                {/* Custom Precise SVG for Shield and Network */}
                <svg viewBox="0 0 400 400" className="absolute top-1/2 right-[-20%] -translate-y-1/2 w-[650px] h-[650px] md:w-[850px] md:h-[850px] md:right-[-25%] opacity-80 group-hover:scale-105 transition-transform duration-1000">
                   {/* Shield glowing layer */}
                   <motion.path 
                     animate={{ opacity: [0.1, 0.25, 0.1] }}
                     transition={{ duration: 3, repeat: Infinity }}
                     d="M200 40 L360 90 V180 C360 270 290 340 200 380 C110 340 40 270 40 180 V90 Z" 
                     fill="url(#shieldGlow)" 
                   />
                   <defs>
                     <radialGradient id="shieldGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="1" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                     </radialGradient>
                   </defs>
                   {/* 4 Concentric Shields */}
                   {/* Outer Layer */}
                   <path d="M200 40 L360 90 V180 C360 270 290 340 200 380 C110 340 40 270 40 180 V90 Z" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                   {/* Second Layer */}
                   <path d="M200 65 L335 107 V180 C335 255 275 315 200 350 C125 315 65 255 65 180 V107 Z" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                   {/* Third Layer */}
                   <path d="M200 90 L310 124 V180 C310 240 260 290 200 320 C140 290 90 240 90 180 V124 Z" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)" strokeWidth="6" />
                   {/* Inner Bright Layer */}
                   <path d="M200 115 L285 141 V180 C285 225 245 265 200 290 C155 265 115 225 115 180 V141 Z" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.5)" strokeWidth="5" />
                   
                   {/* Scan Line traversing shield */}
                   <motion.line 
                      animate={{ y1: [40, 380, 40], y2: [40, 380, 40], opacity: [0, 1, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      x1="40" x2="360" stroke="#38bdf8" strokeWidth="2" style={{ filter: 'drop-shadow(0px 0px 8px #38bdf8)' }}
                   />

                   {/* Dotted Network Lines */}
                   <path d="M 285 141 L 245 265 L 200 290 L 155 265 L 200 115 Z" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="6 6" />

                   {/* Network Dots */}
                   <circle cx="285" cy="141" r="5" fill="white" />
                   <circle cx="245" cy="265" r="5" fill="white" />
                   <circle cx="200" cy="290" r="5" fill="white" />
                   <circle cx="155" cy="265" r="5" fill="white" />
                   <circle cx="200" cy="115" r="5" fill="white" />
                   
                   {/* Giant Thick Checkmark */}
                   <motion.path 
                     initial={{ pathLength: 0 }}
                     whileInView={{ pathLength: 1 }}
                     transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                     d="M 145 205 L 185 245 L 265 145" 
                     fill="none" 
                     stroke="white" 
                     strokeWidth="24" 
                     strokeLinecap="round" 
                     strokeLinejoin="round" 
                     style={{ filter: 'drop-shadow(0px 8px 16px rgba(0,0,0,0.25))' }} 
                   />
                </svg>
              </div>

              <div className="flex justify-between items-center mb-10 relative z-20">
                {/* Left Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[20px] bg-white/10 border border-white/10 backdrop-blur-md shadow-lg">
                  <Shield className="w-4 h-4 text-white" strokeWidth={2} />
                  <span className="text-white text-[11px] font-bold tracking-widest uppercase">ICAO CERTIFIED</span>
                </div>
                {/* Right Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[20px] bg-black/20 border border-white/5 backdrop-blur-md shadow-lg">
                  <CheckCircle2 className="w-4 h-4 text-[#38bdf8]" strokeWidth={2} />
                  <span className="text-white text-[11px] font-bold tracking-wide">100% Verified</span>
                </div>
              </div>

              <h3 className="text-[38px] md:text-[46px] font-bold text-white mb-10 tracking-tight leading-[1.15] relative z-20 max-w-[500px]">
                Kiểm duyệt chuẩn <br/> quốc tế ICAO
              </h3>

              <ul className="flex flex-col gap-6 relative z-20 max-w-[450px]">
                <li className="flex items-center gap-4 text-[16px] text-blue-50/90 font-medium">
                  <div className="w-[26px] h-[26px] rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-[#38bdf8]" strokeWidth={3} />
                  </div>
                  AI phát hiện lỗi ICAO
                </li>
                <li className="flex items-center gap-4 text-[16px] text-blue-50/90 font-medium">
                  <div className="w-[26px] h-[26px] rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-[#38bdf8]" strokeWidth={3} />
                  </div>
                  Human Review
                </li>
                <li className="flex items-center gap-4 text-[16px] text-blue-50/90 font-medium">
                  <div className="w-[26px] h-[26px] rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-[#38bdf8]" strokeWidth={3} />
                  </div>
                  Tăng tỷ lệ được chấp nhận
                </li>
                <li className="flex items-center gap-4 text-[16px] text-blue-50/90 font-medium">
                  <div className="w-[26px] h-[26px] rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-[#38bdf8]" strokeWidth={3} />
                  </div>
                  Passport • Visa • CCCD
                </li>
              </ul>
            </motion.div>

            {/* Bottom 2 Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
              
              {/* Selfie Card */}
              <motion.div className="rounded-[32px] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-100 p-8 flex flex-col">
                <div className="w-[40px] h-[40px] rounded-xl bg-blue-50 flex items-center justify-center mb-6 border border-blue-100">
                  <Smartphone className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-[20px] font-bold text-slate-900 mb-6 tracking-tight">Chỉ cần 1 ảnh selfie</h3>
                <ul className="flex flex-col gap-4 mb-8">
                  <li className="flex items-start gap-3 text-[13px] text-slate-600 font-medium leading-relaxed">
                    <div className="mt-0.5 w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                    </div>
                    Thao tác hoàn toàn trên điện thoại di động
                  </li>
                  <li className="flex items-start gap-3 text-[13px] text-slate-600 font-medium leading-relaxed">
                    <div className="mt-0.5 w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                    </div>
                    Không cần ra tiệm, tiết kiệm thời gian
                  </li>
                  <li className="flex items-start gap-3 text-[13px] text-slate-600 font-medium leading-relaxed">
                    <div className="mt-0.5 w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                    </div>
                    Nhận file chất lượng cao ngay lập tức
                  </li>
                </ul>

                <div className="mt-auto bg-slate-50 rounded-2xl border border-slate-100 py-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[260px]">
                   <div className="absolute top-10 bottom-10 left-1/2 w-[2px] bg-slate-200 -translate-x-1/2 z-0">
                      <motion.div 
                        animate={{ top: ["0%", "100%", "0%"] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="absolute w-full h-[50px] bg-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.6)] -translate-y-1/2 rounded-full"
                      />
                   </div>
                   
                   <motion.div 
                     animate={{ y: [0, -4, 0] }}
                     transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                     className="w-[110px] bg-white rounded-[12px] border border-slate-200 p-2.5 relative z-10 mb-6 shadow-sm flex flex-col items-center"
                   >
                      <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-full mb-1.5 flex items-center justify-center"><Camera className="w-4.5 h-4.5"/></div>
                      <span className="text-[10px] text-slate-700 font-bold tracking-widest uppercase">Selfie</span>
                   </motion.div>
                   
                   <motion.div 
                     animate={{ scale: [1, 1.15, 1] }}
                     transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                     className="w-11 h-11 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center z-10 mb-6 shadow-[0_0_15px_rgba(99,102,241,0.2)] text-indigo-600"
                   >
                      <Scan className="w-5 h-5" />
                   </motion.div>

                   <div className="relative z-10">
                     <motion.div 
                       animate={{ y: [0, 4, 0] }}
                       transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                       className="w-[110px] h-[120px] bg-white rounded-[12px] border border-slate-200 overflow-hidden relative shadow-md"
                     >
                        <img src={pixaidAiImg} alt="Passport" className="w-full h-full object-cover object-top" />
                        <div className="absolute inset-x-0 bottom-0 bg-blue-600 py-1.5 flex justify-center">
                          <span className="text-[9.5px] text-white font-bold tracking-widest uppercase">Passport</span>
                        </div>
                     </motion.div>
                     
                     <motion.div 
                       initial={{ scale: 0 }}
                       animate={{ scale: [0, 1.2, 1, 1, 0] }}
                       transition={{ duration: 3, repeat: Infinity, times: [0, 0.2, 0.3, 0.8, 1] }}
                       className="absolute -top-3 -right-3 w-8 h-8 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center shadow-lg z-20"
                     >
                       <Check className="w-4 h-4 text-white" strokeWidth={3} />
                     </motion.div>
                   </div>
                </div>
              </motion.div>

              {/* Formats Card with Fan Layout */}
              <motion.div className="rounded-[32px] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-100 p-8 flex flex-col">
                <div className="w-[40px] h-[40px] rounded-xl bg-blue-50 flex items-center justify-center mb-6 border border-blue-100">
                  <FileCheck2 className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-[20px] font-bold text-slate-900 mb-6 tracking-tight">Hỗ trợ đa dạng hồ sơ</h3>
                <ul className="flex flex-col gap-4 mb-6">
                  <li className="flex items-center gap-3 text-[14px] text-slate-600 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                    Tất cả ảnh hồ sơ visa
                  </li>
                  <li className="flex items-center gap-3 text-[14px] text-slate-600 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                    Passport
                  </li>
                  <li className="flex items-center gap-3 text-[14px] text-slate-600 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                    Căn cước công dân
                  </li>
                  <li className="flex items-center gap-3 text-[14px] text-slate-600 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                    Thẻ sinh viên
                  </li>
                  <li className="flex items-center gap-3 text-[14px] text-slate-600 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                    Bằng lái xe
                  </li>
                </ul>

                <div className="mt-auto">
                   {/* Visual Fan Layout */}
                   <div className="h-[100px] relative w-full flex items-center justify-center group mb-4">
                     {/* Passport */}
                     <div className="absolute w-[70px] h-[90px] bg-[#1a2b4c] rounded-[14px] border border-[#2a3f6c] shadow-lg -translate-x-[60px] rotate-[-12deg] transition-transform duration-300 group-hover:-translate-y-4 group-hover:rotate-[-15deg] flex flex-col items-center justify-center p-2 z-10">
                        <div className="w-6 h-6 border border-[#c19b6c] rounded-full mb-2 opacity-80"></div>
                        <div className="w-full h-1 bg-[#8b7355] rounded-full mb-1 opacity-80"></div>
                        <div className="w-3/4 h-1 bg-[#8b7355] rounded-full opacity-80"></div>
                     </div>
                     {/* Visa */}
                     <div className="absolute w-[70px] h-[90px] bg-[#8B1E32] rounded-[14px] border border-[#a32a40] shadow-lg -translate-x-[30px] rotate-[-6deg] transition-transform duration-300 group-hover:-translate-y-3 group-hover:rotate-[-8deg] z-20">
                     </div>
                     {/* ID Card (Center) */}
                     <div className="absolute w-[95px] h-[65px] bg-white rounded-[10px] border border-slate-200 shadow-xl z-30 transition-transform duration-300 group-hover:-translate-y-2 flex flex-col p-2">
                        <div className="w-1/3 h-1.5 bg-slate-200 rounded-full mb-2"></div>
                        <div className="flex gap-2">
                           <div className="w-7 h-7 rounded-full bg-slate-100 shrink-0"></div>
                           <div className="flex-1 flex flex-col gap-1 pt-1">
                             <div className="w-full h-1 bg-slate-100 rounded-full"></div>
                             <div className="w-full h-1 bg-slate-100 rounded-full"></div>
                             <div className="w-2/3 h-1 bg-slate-100 rounded-full"></div>
                           </div>
                        </div>
                     </div>
                     {/* Driver License */}
                     <div className="absolute w-[85px] h-[55px] bg-white/60 backdrop-blur-md rounded-[10px] border border-white shadow-lg translate-x-[30px] rotate-[6deg] transition-transform duration-300 group-hover:-translate-y-3 group-hover:rotate-[8deg] z-40 p-2 flex flex-col justify-end">
                        <div className="w-full h-1 bg-green-200/50 rounded-full mb-1"></div>
                        <div className="w-3/4 h-1 bg-green-200/50 rounded-full mb-1"></div>
                        <div className="w-1/2 h-1 bg-green-200/50 rounded-full"></div>
                     </div>
                     {/* Student ID */}
                     <div className="absolute w-[60px] h-[90px] bg-white rounded-[10px] border border-slate-200 shadow-lg translate-x-[60px] rotate-[12deg] transition-transform duration-300 group-hover:-translate-y-4 group-hover:rotate-[15deg] z-10 overflow-hidden flex flex-col">
                        <div className="w-full h-4 bg-orange-500 shrink-0"></div>
                        <div className="flex-1 flex flex-col items-center pt-2 gap-1.5">
                           <div className="w-5 h-5 rounded-full bg-slate-100"></div>
                           <div className="w-3/4 h-1 bg-slate-200 rounded-full"></div>
                           <div className="w-1/2 h-1 bg-slate-200 rounded-full"></div>
                        </div>
                     </div>
                   </div>

                  <div className="bg-slate-50 px-4 py-3 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center border-2 border-white z-40"><Check className="w-3 h-3 text-blue-600" /></div>
                      <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-white z-30"><Check className="w-3 h-3 text-indigo-600" /></div>
                      <div className="w-6 h-6 rounded-full bg-sky-100 flex items-center justify-center border-2 border-white z-20"><Check className="w-3 h-3 text-sky-600" /></div>
                      <div className="w-6 h-6 rounded-full bg-cyan-100 flex items-center justify-center border-2 border-white z-10"><Check className="w-3 h-3 text-cyan-600" /></div>
                    </div>
                    <div className="text-[12px] font-bold text-slate-600">100+ Định dạng</div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
