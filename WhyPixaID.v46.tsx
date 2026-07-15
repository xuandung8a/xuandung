import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Camera, Clock, DollarSign, RefreshCcw, Hand, ScanLine, Check, CarFront, UserCheck, ShieldCheck, FileCheck2, Sparkles, Smartphone, Upload, Scan, Eraser, CheckCircle2, TrendingUp, ImageIcon, BadgeCheck } from 'lucide-react';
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

const BlueCheck = () => (
  <div className="w-5 h-5 mt-0.5 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 border border-blue-500/30">
    <Check className="w-3 h-3 text-blue-400" strokeWidth={3} />
  </div>
);

export function WhyPixaID() {
  const workflowSteps = [
    { icon: Upload, title: "Upload", iconClasses: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]" },
    { icon: Scan, title: "AI Detect", iconClasses: "text-blue-400 bg-blue-500/10 border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]" },
    { icon: Eraser, title: "Background", iconClasses: "text-purple-400 bg-purple-500/10 border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]" },
    { icon: ShieldCheck, title: "ICAO Rules", iconClasses: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]" },
    { icon: UserCheck, title: "Human Review", iconClasses: "text-amber-400 bg-amber-500/10 border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]" },
    { icon: CheckCircle2, title: "Done", iconClasses: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]" },
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-[#0A0F1C] z-10 font-sans border-y border-white/5">
      {/* Premium Dark Background Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Deep Radial Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(30,58,138,0.3),transparent_70%)]"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.8),transparent_60%)]"></div>
        
        {/* Soft floating blur circles */}
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[150px]" />
        
        {/* Light Dot Grid Pattern for Dark Mode */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+Cjwvc3ZnPg==')] mix-blend-screen opacity-60"></div>
        
        {/* Subtle Noise Texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Heading (Dark Mode Text) */}
        <div className="flex flex-col items-center mb-16">
          <div className="text-center max-w-[800px] mx-auto flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-md mb-6"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-blue-300 text-sm font-semibold tracking-wide">CÔNG NGHỆ LÕI</span>
            </motion.div>
            <h2 className="text-[36px] md:text-[48px] font-extrabold text-white mb-5 tracking-tight leading-[1.2]">
              Tại sao nên chọn <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">PixaID?</span>
            </h2>
            <p className="text-[16px] text-slate-400 font-medium leading-[1.6] max-w-[600px]">
              Nền tảng tạo ảnh thẻ đạt chuẩn Việt Nam, tiên phong tự động hoá và xử lý hình ảnh chuẩn ICAO toàn diện
            </p>
          </div>
        </div>

        {/* Massive Stats Row (Glassmorphism Dark Cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { val: 1.5, sfx: "M+", label: "ẢNH THẺ ĐÃ TẠO", icon: ImageIcon, isFloat: true },
            { val: 100, sfx: "+", label: "LOẠI HỒ SƠ", icon: FileCheck2 },
            { val: 99.9, sfx: "%", label: "TỶ LỆ ICAO", icon: ShieldCheck, isFloat: true },
            { val: 30, sfx: "s", label: "TỐC ĐỘ XỬ LÝ", icon: Clock }
          ].map((stat, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="bg-white/[0.03] backdrop-blur-xl rounded-2xl p-6 flex items-center justify-between border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:bg-white/[0.05] hover:border-white/20 transition-colors duration-300"
            >
              <div className="flex flex-col">
                <span className="text-white font-extrabold text-[36px] md:text-[44px] tracking-tight leading-none mb-2 drop-shadow-md">
                  <AnimatedCounter value={stat.val} isFloat={stat.isFloat} duration={2} />{stat.sfx}
                </span>
                <span className="text-slate-400 text-[11px] font-bold tracking-widest">{stat.label}</span>
              </div>
              <div className="flex flex-col items-end gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
                  <stat.icon className="w-5 h-5 text-blue-400" />
                </div>
                <TrendingUp className="w-5 h-5 text-emerald-400 opacity-80" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* 2x2 Dark Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
          
          {/* Floating Elements (Now Dark/Glassy) */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-6 top-[30%] w-16 h-16 bg-slate-800/80 backdrop-blur-md rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.4)] border border-white/10 flex items-center justify-center z-50 hidden xl:flex"
          >
            <ShieldCheck className="w-8 h-8 text-blue-400 fill-blue-900" strokeWidth={1.5} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 10, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-12 bottom-[20%] w-24 h-24 bg-slate-800/80 backdrop-blur-md rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.4)] border border-white/10 flex items-center justify-center z-50 hidden xl:flex rotate-12"
          >
            <BadgeCheck className="w-16 h-16 text-slate-300" strokeWidth={0.5} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 top-[40%] w-16 h-16 bg-slate-800/80 backdrop-blur-md rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.4)] border border-white/10 flex items-center justify-center z-50 hidden xl:flex"
          >
            <ShieldCheck className="w-8 h-8 text-blue-400 fill-blue-900" strokeWidth={1.5} />
          </motion.div>

          {/* Top Left: AI Flow (col-span-1, row-span-2) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4, transition: { duration: 0.3 } }}
            className="lg:col-span-1 lg:row-span-2 rounded-[32px] bg-[#121620]/90 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.3)] border border-white/10 flex flex-col overflow-hidden transition-all duration-300 group hover:border-white/20 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]"
          >
            <div className="p-8 flex-1 flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 shadow-inner">
                <Sparkles className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-[24px] font-bold text-white mb-6 tracking-tight">Xử lý tự động hóa <br/> chuyên nghiệp</h3>
              <ul className="flex flex-col gap-4 mb-8">
                <li className="flex items-start gap-3 text-[15px] text-slate-300 font-medium leading-relaxed">
                  <BlueCheck /> Tự động tách & thay phông chuẩn
                </li>
                <li className="flex items-start gap-3 text-[15px] text-slate-300 font-medium leading-relaxed">
                  <BlueCheck /> Tự động thay trang phục công sở
                </li>
                <li className="flex items-start gap-3 text-[15px] text-slate-300 font-medium leading-relaxed">
                  <BlueCheck /> Nâng cao chất lượng nét như Studio
                </li>
              </ul>

              {/* Advanced Abstract Visual Flow */}
              <div className="mt-auto w-full bg-[#1A1F2C]/80 rounded-2xl p-6 border border-white/5 relative overflow-hidden">
                <div className="flex flex-col gap-5 relative z-0">
                  {/* Glowing Connecting Line */}
                  <div className="absolute left-[23px] top-4 bottom-4 w-[2px] bg-slate-800/50 z-0 rounded-full">
                     <motion.div 
                        initial={{ top: "0%", height: "0%" }}
                        animate={{ top: "0%", height: "100%" }}
                        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
                        className="w-full bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,1)]"
                     />
                  </div>
                  
                  {/* Steps with intense neon glows */}
                  {workflowSteps.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-5 relative z-10">
                      <motion.div 
                        animate={{ 
                          opacity: [0.3, 1, 0.3], 
                          scale: [0.95, 1.1, 0.95], 
                          boxShadow: ["0px 0px 0px rgba(0,0,0,0)", `0px 0px 25px ${step.iconClasses.includes('cyan') ? 'rgba(6,182,212,0.6)' : 'rgba(59,130,246,0.6)'}`, "0px 0px 0px rgba(0,0,0,0)"] 
                        }}
                        transition={{ duration: 3.5, repeat: Infinity, delay: idx * (3.5 / workflowSteps.length), ease: "easeInOut" }}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center border bg-[#1E2434] ${step.iconClasses} relative z-10`}
                      >
                         <step.icon className="w-5 h-5" />
                      </motion.div>
                      <motion.span 
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 3.5, repeat: Infinity, delay: idx * (3.5 / workflowSteps.length), ease: "easeInOut" }}
                        className="text-[14px] font-bold text-white drop-shadow-md"
                      >
                        {step.title}
                      </motion.span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Top Right: ICAO Hero Card (col-span-2) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.3 } }}
            className="lg:col-span-2 rounded-[32px] bg-blue-600 shadow-[0_12px_40px_rgba(37,99,235,0.4)] flex flex-col md:flex-row relative overflow-hidden transition-all duration-300 group cursor-default min-h-[440px] border border-blue-400/30"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-900 opacity-90"></div>
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-400/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
            
            <div className="absolute right-[-10%] top-[-10%] opacity-20 blur-[2px] pointer-events-none drop-shadow-[0_0_60px_rgba(255,255,255,0.2)]">
              <ShieldCheck className="w-[550px] h-[550px] text-white" strokeWidth={1} />
            </div>

            {/* AI Network Grid */}
            <div className="absolute right-0 top-0 bottom-0 w-[50%] overflow-hidden pointer-events-none opacity-50">
              <svg className="absolute inset-0 w-full h-full">
                <line x1="80%" y1="20%" x2="60%" y2="40%" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="60%" y1="40%" x2="70%" y2="70%" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                <line x1="70%" y1="70%" x2="85%" y2="60%" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="85%" y1="60%" x2="80%" y2="20%" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              </svg>
              <div className="absolute right-[20%] top-[20%] w-2 h-2 rounded-full bg-white animate-pulse"></div>
              <div className="absolute right-[40%] top-[40%] w-1.5 h-1.5 rounded-full bg-white/80 animate-ping"></div>
            </div>

            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-8 right-8 bg-white/10 border border-white/20 backdrop-blur-xl px-4 py-2 rounded-xl shadow-2xl flex items-center gap-2 z-20"
            >
               <CheckCircle2 className="w-5 h-5 text-green-300 drop-shadow-[0_0_10px_rgba(74,222,128,1)]" />
               <span className="text-white font-bold text-[13px] tracking-wide drop-shadow-md">100% Verified</span>
            </motion.div>

            <div className="relative z-10 p-10 md:p-12 flex-1 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/40 border border-white/10 backdrop-blur-md mb-8 w-max shadow-inner">
                <ShieldCheck className="w-4 h-4 text-slate-200" />
                <span className="text-slate-200 text-sm font-semibold tracking-wide">ICAO CERTIFIED</span>
              </div>
              <h3 className="text-[36px] md:text-[48px] font-bold text-white mb-8 tracking-tight leading-[1.1] drop-shadow-lg">
                Kiểm duyệt chuẩn <br/> quốc tế ICAO
              </h3>
              <ul className="flex flex-col gap-5 max-w-[440px]">
                <li className="flex items-start gap-3 text-[16px] text-blue-50 font-medium leading-relaxed drop-shadow-sm">
                  <div className="w-5 h-5 mt-0.5 rounded-full bg-blue-300/30 flex items-center justify-center shrink-0 border border-blue-200/50 shadow-[0_0_10px_rgba(255,255,255,0.2)]"><Check className="w-3 h-3 text-white" strokeWidth={3} /></div>
                  Công nghệ AI quét hơn 30+ điểm lỗi khuôn mặt, ánh sáng, phông nền.
                </li>
                <li className="flex items-start gap-3 text-[16px] text-blue-50 font-medium leading-relaxed drop-shadow-sm">
                  <div className="w-5 h-5 mt-0.5 rounded-full bg-blue-300/30 flex items-center justify-center shrink-0 border border-blue-200/50 shadow-[0_0_10px_rgba(255,255,255,0.2)]"><Check className="w-3 h-3 text-white" strokeWidth={3} /></div>
                  Nhân viên chuyên môn kiểm duyệt lại thủ công từng ảnh.
                </li>
                <li className="flex items-start gap-3 text-[16px] text-blue-50 font-medium leading-relaxed drop-shadow-sm">
                  <div className="w-5 h-5 mt-0.5 rounded-full bg-blue-300/30 flex items-center justify-center shrink-0 border border-blue-200/50 shadow-[0_0_10px_rgba(255,255,255,0.2)]"><Check className="w-3 h-3 text-white" strokeWidth={3} /></div>
                  Đảm bảo tỷ lệ chấp nhận tuyệt đối khi nộp hồ sơ xin Visa, Passport.
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Bottom Left: Easy to use (col-span-1) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4, transition: { duration: 0.3 } }}
            className="lg:col-span-1 rounded-[32px] bg-[#121620]/90 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.3)] border border-white/10 flex flex-col overflow-hidden transition-all duration-300 group hover:border-white/20 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]"
          >
            <div className="p-8 flex-1 flex flex-col justify-center">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 shadow-inner">
                <Smartphone className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-[24px] font-bold text-white mb-6 tracking-tight">Chỉ cần 1 ảnh selfie</h3>
              <ul className="flex flex-col gap-4">
                <li className="flex items-start gap-3 text-[15px] text-slate-300 font-medium leading-relaxed">
                  <BlueCheck /> Thao tác hoàn toàn trên điện thoại
                </li>
                <li className="flex items-start gap-3 text-[15px] text-slate-300 font-medium leading-relaxed">
                  <BlueCheck /> Không cần ra tiệm, tiết kiệm thời gian
                </li>
                <li className="flex items-start gap-3 text-[15px] text-slate-300 font-medium leading-relaxed">
                  <BlueCheck /> Nhận file chất lượng cao ngay lập tức
                </li>
              </ul>
            </div>
            
            {/* Visual Right/Bottom Side: Dark Flowchart Animation */}
            <div className="w-full h-[280px] bg-[#1A1F2C]/80 relative border-t border-white/5 flex items-center justify-center overflow-hidden p-6">
                <div className="absolute top-10 bottom-10 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-blue-500/30 to-transparent z-0"></div>
                
                <div className="flex flex-col items-center justify-center gap-4 relative z-10 w-full h-full">
                   <motion.div 
                     animate={{ y: [0, -3, 0] }}
                     transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                     className="w-24 h-16 rounded-xl overflow-hidden border border-slate-700 shadow-md relative bg-slate-800 flex items-center justify-center"
                   >
                     <Camera className="w-6 h-6 text-slate-500 mb-4" />
                     <div className="absolute inset-x-0 bottom-0 bg-slate-900/80 backdrop-blur-sm text-center py-1 border-t border-slate-700">
                       <span className="text-[10px] text-white font-bold tracking-wide">Selfie</span>
                     </div>
                   </motion.div>

                   <motion.div
                     animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.15, 0.9] }}
                     transition={{ duration: 2, repeat: Infinity }}
                     className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center z-10 shadow-[0_0_25px_rgba(59,130,246,0.8)] border border-blue-400/50"
                   >
                     <Sparkles className="w-4 h-4 text-blue-400 drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]" />
                   </motion.div>

                   <motion.div 
                     animate={{ y: [0, 3, 0] }}
                     transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                     className="w-24 h-24 rounded-xl overflow-hidden border-2 border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.3)] relative bg-slate-800 flex items-center justify-center"
                   >
                     <img src={pixaidAiImg} alt="Passport" className="w-full h-full object-cover grayscale opacity-60" />
                     <div className="absolute inset-x-0 bottom-0 bg-blue-600/90 backdrop-blur-sm text-center py-1 border-t border-blue-400/30">
                       <span className="text-[10px] text-white font-bold tracking-widest uppercase drop-shadow-md">PASSPORT</span>
                     </div>
                   </motion.div>
                </div>
            </div>
          </motion.div>

          {/* Bottom Right: Formats (col-span-1) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4, transition: { duration: 0.3 } }}
            className="lg:col-span-1 rounded-[32px] bg-[#121620]/90 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.3)] border border-white/10 flex flex-col p-8 transition-all duration-300 group hover:border-white/20 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 shadow-inner">
              <FileCheck2 className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-[24px] font-bold text-white mb-6 tracking-tight">Hỗ trợ đa dạng hồ sơ</h3>
            <ul className="flex flex-col gap-4 mb-8">
              <li className="flex items-start gap-3 text-[15px] text-slate-300 font-medium leading-relaxed">
                <BlueCheck /> 🇺🇸 Visa Mỹ (2x2 inch)
              </li>
              <li className="flex items-start gap-3 text-[15px] text-slate-300 font-medium leading-relaxed">
                <BlueCheck /> 🇯🇵 Visa Nhật Bản
              </li>
              <li className="flex items-start gap-3 text-[15px] text-slate-300 font-medium leading-relaxed">
                <BlueCheck /> 🇪🇺 Passport Châu Âu
              </li>
              <li className="flex items-start gap-3 text-[15px] text-slate-300 font-medium leading-relaxed">
                <BlueCheck /> 🇻🇳 Căn cước công dân VN
              </li>
            </ul>

            <div className="mt-auto">
              {/* Mock Passport/Visa Cards */}
              <div className="flex items-center justify-center gap-3 mb-6 relative">
                 <div className="w-14 h-20 bg-gradient-to-br from-[#8B2332] to-[#5a1420] rounded-md border border-white/10 shadow-[0_10px_20px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center z-20 rotate-[-5deg]">
                    <div className="w-4 h-4 rounded-full border border-yellow-500/60 mb-2"></div>
                    <div className="w-6 h-1 bg-yellow-500/60 rounded-full mb-1"></div>
                    <div className="w-8 h-1 bg-yellow-500/40 rounded-full"></div>
                 </div>
                 <div className="w-24 h-16 bg-slate-200 rounded-md flex p-1.5 shadow-[0_10px_20px_rgba(0,0,0,0.5)] border border-slate-300 z-30 relative top-2">
                    <div className="w-8 h-10 bg-slate-400/40 rounded-sm overflow-hidden shrink-0 border border-slate-300/50"></div>
                    <div className="ml-2 flex-1 flex flex-col gap-1 justify-center">
                       <div className="w-full h-1 bg-slate-400/50 rounded-full"></div>
                       <div className="w-3/4 h-1 bg-slate-400/50 rounded-full"></div>
                       <div className="w-full h-1 bg-slate-400/50 rounded-full"></div>
                       <div className="w-1/2 h-1 bg-slate-400/50 rounded-full mt-1"></div>
                    </div>
                 </div>
                 <div className="w-16 h-12 bg-gradient-to-br from-[#2d5b88] to-[#1a3858] rounded-md border border-white/10 shadow-[0_10px_20px_rgba(0,0,0,0.5)] z-10 rotate-[10deg] flex flex-col p-2">
                    <div className="w-3 h-3 rounded-full bg-white/20 mb-1"></div>
                    <div className="w-full h-1 bg-white/20 rounded-full mb-1"></div>
                    <div className="w-2/3 h-1 bg-white/20 rounded-full"></div>
                 </div>
              </div>

              {/* 100+ Formats row */}
              <div className="flex items-center justify-between bg-[#1A1F2C]/80 p-4 rounded-2xl border border-white/5">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center border-2 border-[#121620] z-30 shadow-sm"><Check className="w-5 h-5 text-blue-400" /></div>
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center border-2 border-[#121620] z-20 shadow-sm"><Check className="w-5 h-5 text-indigo-400" /></div>
                  <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center border-2 border-[#121620] z-10 shadow-sm"><Check className="w-5 h-5 text-cyan-400" /></div>
                </div>
                <div className="text-[14px] font-bold text-white drop-shadow-sm">100+ Định dạng</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
