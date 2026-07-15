import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Camera, Clock, DollarSign, RefreshCcw, Hand, ScanLine, Check, CarFront, UserCheck, ShieldCheck, FileCheck2, Sparkles, Smartphone, Upload, Scan, Eraser, CheckCircle2 } from 'lucide-react';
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
    { icon: Upload, title: "Upload", iconClasses: "text-indigo-600 bg-indigo-50 border-indigo-100" },
    { icon: Scan, title: "AI Detect", iconClasses: "text-blue-600 bg-blue-50 border-blue-100" },
    { icon: Eraser, title: "Background", iconClasses: "text-purple-600 bg-purple-50 border-purple-100" },
    { icon: ShieldCheck, title: "ICAO Rules", iconClasses: "text-rose-600 bg-rose-50 border-rose-100" },
    { icon: UserCheck, title: "Human Review", iconClasses: "text-amber-600 bg-amber-50 border-amber-100" },
    { icon: CheckCircle2, title: "Done", iconClasses: "text-emerald-600 bg-emerald-50 border-emerald-100" },
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-[#FAFBFF] z-10 font-sans">
      {/* Premium Background Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Radial Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,white,transparent_70%)] opacity-80"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(240,245,255,0.6),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(245,243,255,0.5),transparent_50%)]"></div>
        
        {/* Soft floating blur circles */}
        <div className="absolute top-[5%] left-[15%] w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-[140px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[700px] h-[700px] bg-indigo-50/40 rounded-full blur-[160px]" />
        
        {/* Dot Grid Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIxIiBmaWxsPSJyZ2JhKDAsMCwwLDAuMDQpIi8+Cjwvc3ZnPg==')] opacity-100 mix-blend-multiply"></div>
        
        {/* Subtle Noise Texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04] mix-blend-overlay"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Heading & Stats */}
        <div className="flex flex-col items-center mb-20">
          <div className="text-center max-w-[800px] mx-auto mb-14 flex flex-col items-center">
            <h2 className="text-[32px] md:text-[40px] font-bold text-slate-900 mb-4 tracking-tight">
              Tại sao nên chọn <span className="text-blue-600">PixaID?</span>
            </h2>
            <p className="text-[16px] text-slate-600 font-medium leading-[1.6]">
              Nền tảng tạo ảnh thẻ đạt chuẩn Việt Nam, tiên phong tự động hoá và xử lý hình ảnh chuẩn ICAO toàn diện
            </p>
          </div>

          {/* Massive Stats Row (Linear Style) */}
          <div className="flex flex-wrap justify-center items-center w-full max-w-[1100px] mt-2 mb-4">
            <div className="w-1/2 md:w-1/4 flex flex-col items-center justify-center border-r border-slate-200/60 mb-8 md:mb-0">
              <span className="text-blue-600 font-extrabold text-[44px] md:text-[56px] tracking-tighter mb-1 flex items-center drop-shadow-sm">
                <AnimatedCounter value={1.5} isFloat duration={2.5} />M+
              </span>
              <span className="text-slate-500 text-[15px] font-semibold text-center px-2 uppercase tracking-wider">Ảnh thẻ đã tạo</span>
            </div>
            <div className="w-1/2 md:w-1/4 flex flex-col items-center justify-center md:border-r border-slate-200/60 mb-8 md:mb-0">
              <span className="text-blue-600 font-extrabold text-[44px] md:text-[56px] tracking-tighter mb-1 flex items-center drop-shadow-sm">
                <AnimatedCounter value={100} duration={2} />+
              </span>
              <span className="text-slate-500 text-[15px] font-semibold text-center px-2 uppercase tracking-wider">Loại hồ sơ</span>
            </div>
            <div className="w-1/2 md:w-1/4 flex flex-col items-center justify-center border-r border-slate-200/60 md:mb-0">
              <span className="text-blue-600 font-extrabold text-[44px] md:text-[56px] tracking-tighter mb-1 flex items-center drop-shadow-sm">
                <AnimatedCounter value={99.9} isFloat duration={2.5} />%
              </span>
              <span className="text-slate-500 text-[15px] font-semibold text-center px-2 uppercase tracking-wider">Tỷ lệ ICAO</span>
            </div>
            <div className="w-1/2 md:w-1/4 flex flex-col items-center justify-center">
              <span className="text-blue-600 font-extrabold text-[44px] md:text-[56px] tracking-tighter mb-1 flex items-center drop-shadow-sm">
                <AnimatedCounter value={30} duration={1.5} />s
              </span>
              <span className="text-slate-500 text-[15px] font-semibold text-center px-2 uppercase tracking-wider">Tốc độ xử lý</span>
            </div>
          </div>
        </div>

        {/* 2x2 Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
          
          {/* Top Left: AI Flow (col-span-1, row-span-2) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="lg:col-span-1 lg:row-span-2 rounded-[28px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-slate-100 flex flex-col overflow-hidden transition-all duration-300"
          >
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-b from-blue-50 to-white flex items-center justify-center shadow-sm border border-blue-100/50 group-hover:shadow-blue-100 transition-all duration-300">
                  <Sparkles className="w-6 h-6 text-blue-600" />
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-blue-500/10"></div>
                </div>
                <div className="px-3 py-1 bg-indigo-50/80 rounded-full border border-indigo-100">
                  <span className="text-[11px] font-extrabold text-indigo-600 uppercase tracking-widest">AI Core</span>
                </div>
              </div>
              
              <h3 className="text-[26px] font-bold text-slate-900 mb-6 tracking-tight leading-[1.2]">
                Xử lý tự động hóa <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">chuyên nghiệp</span>
              </h3>
              
              <ul className="flex flex-col gap-3 mb-8">
                <li className="flex items-center gap-4 p-3 rounded-xl bg-slate-50/50 border border-slate-100/50 group-hover:bg-blue-50/40 group-hover:border-blue-100/50 transition-colors duration-300">
                  <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 border border-slate-100">
                    <Check className="w-4 h-4 text-blue-600" strokeWidth={3} />
                  </div>
                  <span className="text-[15px] text-slate-700 font-semibold">Tự động tách & thay phông chuẩn</span>
                </li>
                <li className="flex items-center gap-4 p-3 rounded-xl bg-slate-50/50 border border-slate-100/50 group-hover:bg-blue-50/40 group-hover:border-blue-100/50 transition-colors duration-300">
                  <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 border border-slate-100">
                    <Check className="w-4 h-4 text-blue-600" strokeWidth={3} />
                  </div>
                  <span className="text-[15px] text-slate-700 font-semibold">Tự động thay trang phục công sở</span>
                </li>
                <li className="flex items-center gap-4 p-3 rounded-xl bg-slate-50/50 border border-slate-100/50 group-hover:bg-blue-50/40 group-hover:border-blue-100/50 transition-colors duration-300">
                  <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 border border-slate-100">
                    <Check className="w-4 h-4 text-blue-600" strokeWidth={3} />
                  </div>
                  <span className="text-[15px] text-slate-700 font-semibold">Nâng cao chất lượng nét như Studio</span>
                </li>
              </ul>

              {/* Advanced Abstract Visual Flow with Staggered Animation */}
              <div className="mt-auto w-full bg-slate-50/80 rounded-2xl p-6 border border-slate-100 relative overflow-hidden group">
                <div className="flex flex-col gap-5 relative z-0">
                  {/* Connecting Line */}
                  <div className="absolute left-[23px] top-4 bottom-4 w-[2px] bg-slate-200 z-0 rounded-full">
                     <motion.div 
                        initial={{ top: "0%", height: "0%" }}
                        animate={{ top: "0%", height: "100%" }}
                        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
                        className="w-full bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                     />
                  </div>
                  
                  {/* Steps with sequenced glowing */}
                  {workflowSteps.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-5 relative z-10">
                      <motion.div 
                        animate={{ 
                          opacity: [0.4, 1, 0.4], 
                          scale: [0.95, 1.05, 0.95], 
                          boxShadow: ["0px 0px 0px rgba(0,0,0,0)", "0px 0px 20px rgba(59,130,246,0.4)", "0px 0px 0px rgba(0,0,0,0)"] 
                        }}
                        transition={{ duration: 3.5, repeat: Infinity, delay: idx * (3.5 / workflowSteps.length), ease: "easeInOut" }}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center border bg-white ${step.iconClasses} relative z-10`}
                      >
                         <step.icon className="w-5 h-5" />
                      </motion.div>
                      <motion.span 
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 3.5, repeat: Infinity, delay: idx * (3.5 / workflowSteps.length), ease: "easeInOut" }}
                        className="text-[14px] font-bold text-slate-700"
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
            whileHover={{ y: -8, scale: 1.01, transition: { duration: 0.3 } }}
            className="lg:col-span-2 rounded-[28px] bg-blue-600 shadow-[0_12px_40px_rgba(37,99,235,0.25)] flex flex-col md:flex-row relative overflow-hidden transition-all duration-300 group cursor-default min-h-[420px]"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-700 opacity-90"></div>
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 group-hover:bg-blue-300/50 transition-colors duration-700"></div>
            
            {/* Massive 3D Shield Background (Enlarged, Blurred, Glowing) */}
            <div className="absolute right-[-15%] top-[-10%] opacity-25 blur-[4px] pointer-events-none group-hover:scale-105 group-hover:opacity-30 group-hover:blur-[6px] transition-all duration-700 drop-shadow-[0_0_60px_rgba(255,255,255,0.3)]">
              <ShieldCheck className="w-[550px] h-[550px] text-white" strokeWidth={1} />
            </div>

            {/* AI Network Particles on the Right */}
            <div className="absolute right-0 top-0 bottom-0 w-[50%] overflow-hidden pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity duration-700">
              <div className="absolute right-[20%] top-[20%] w-2 h-2 rounded-full bg-white animate-pulse"></div>
              <div className="absolute right-[40%] top-[40%] w-1.5 h-1.5 rounded-full bg-white/60 animate-ping"></div>
              <div className="absolute right-[30%] bottom-[30%] w-2.5 h-2.5 rounded-full bg-blue-200 animate-pulse" style={{ animationDelay: '0.5s'}}></div>
              <div className="absolute right-[50%] bottom-[20%] w-1.5 h-1.5 rounded-full bg-white/50 animate-pulse" style={{ animationDelay: '1s'}}></div>
              <div className="absolute right-[15%] top-[60%] w-3 h-3 rounded-full bg-blue-100 animate-pulse" style={{ animationDelay: '1.5s'}}></div>
              {/* Connecting abstract lines */}
              <svg className="absolute inset-0 w-full h-full">
                <line x1="80%" y1="20%" x2="60%" y2="40%" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="60%" y1="40%" x2="70%" y2="70%" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                <line x1="70%" y1="70%" x2="85%" y2="60%" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="85%" y1="60%" x2="80%" y2="20%" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                <line x1="80%" y1="20%" x2="70%" y2="50%" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
              </svg>
            </div>

            {/* Verified Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-10 bg-white/10 border border-white/20 backdrop-blur-lg px-4 py-2 rounded-xl shadow-2xl flex items-center gap-2 z-20"
            >
               <CheckCircle2 className="w-5 h-5 text-green-300 drop-shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
               <span className="text-white font-bold text-[13px] tracking-wide">100% Verified</span>
            </motion.div>

            <div className="relative z-10 p-10 md:p-12 flex-1 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6 w-max relative overflow-hidden">
                <motion.div 
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
                  className="absolute inset-0 w-[50%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12" 
                />
                <ShieldCheck className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-semibold tracking-wide">ICAO CERTIFIED</span>
              </div>
              <h3 className="text-[32px] md:text-[44px] font-bold text-white mb-6 tracking-tight leading-[1.1]">
                Kiểm duyệt chuẩn <br/> quốc tế ICAO
              </h3>
              <ul className="flex flex-col gap-4 max-w-[420px]">
                <li className="flex items-start gap-3 text-[16px] text-blue-50 font-medium leading-relaxed">
                  <div className="mt-1.5"><div className="w-1.5 h-1.5 rounded-sm bg-blue-300 rotate-45" /></div>
                  Công nghệ AI quét hơn 30+ điểm lỗi khuôn mặt, ánh sáng, phông nền.
                </li>
                <li className="flex items-start gap-3 text-[16px] text-blue-50 font-medium leading-relaxed">
                  <div className="mt-1.5"><div className="w-1.5 h-1.5 rounded-sm bg-blue-300 rotate-45" /></div>
                  Nhân viên chuyên môn kiểm duyệt lại thủ công từng ảnh.
                </li>
                <li className="flex items-start gap-3 text-[16px] text-blue-50 font-medium leading-relaxed">
                  <div className="mt-1.5"><div className="w-1.5 h-1.5 rounded-sm bg-blue-300 rotate-45" /></div>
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
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="lg:col-span-1 rounded-[28px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-slate-100 flex flex-col overflow-hidden transition-all duration-300 group"
          >
            <div className="p-8 flex-1 flex flex-col justify-center">
              <div className="w-[48px] h-[48px] rounded-2xl bg-[#EEF4FF] flex items-center justify-center mb-6">
                <Smartphone className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-[22px] font-bold text-slate-900 mb-5 tracking-tight">Chỉ cần 1 ảnh selfie</h3>
              <ul className="flex flex-col gap-4">
                <li className="flex items-start gap-3 text-[15px] text-slate-600 font-medium leading-relaxed">
                  <div className="mt-1.5"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                  Thao tác hoàn toàn trên điện thoại di động
                </li>
                <li className="flex items-start gap-3 text-[15px] text-slate-600 font-medium leading-relaxed">
                  <div className="mt-1.5"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                  Không cần ra tiệm, tiết kiệm thời gian
                </li>
                <li className="flex items-start gap-3 text-[15px] text-slate-600 font-medium leading-relaxed">
                  <div className="mt-1.5"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                  Nhận file chất lượng cao ngay lập tức
                </li>
              </ul>
            </div>
            
            {/* Visual Right/Bottom Side: Flowchart Animation */}
            <div className="w-full h-[280px] bg-slate-50 relative border-t border-slate-100 flex items-center justify-center overflow-hidden p-6 group-hover:bg-blue-50/40 transition-colors duration-500">
                <div className="absolute top-10 bottom-10 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-blue-300 to-transparent z-0"></div>
                
                <div className="flex flex-col items-center justify-center gap-3 relative z-10 w-full h-full">
                   {/* Selfie Box */}
                   <motion.div 
                     animate={{ y: [0, -3, 0] }}
                     transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                     className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-md relative bg-white"
                   >
                     <img src={traditionalStudioImg} alt="Selfie" className="w-full h-full object-cover grayscale contrast-75" />
                     <div className="absolute inset-x-0 bottom-0 bg-slate-900/60 backdrop-blur-sm text-center py-0.5">
                       <span className="text-[10px] text-white font-bold tracking-wide">Selfie</span>
                     </div>
                   </motion.div>

                   {/* AI Icon */}
                   <motion.div
                     animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.15, 0.9] }}
                     transition={{ duration: 2, repeat: Infinity }}
                     className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center z-10 my-0.5 shadow-[0_0_15px_rgba(59,130,246,0.5)] border border-white"
                   >
                     <Sparkles className="w-4 h-4 text-blue-600" />
                   </motion.div>

                   {/* Passport Box */}
                   <motion.div 
                     animate={{ y: [0, 3, 0] }}
                     transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                     className="w-28 h-32 rounded-xl overflow-hidden border-[4px] border-white shadow-xl relative bg-white"
                   >
                     <img src={pixaidAiImg} alt="Passport" className="w-full h-full object-cover object-top" />
                     <div className="absolute inset-x-0 bottom-0 bg-blue-600/90 backdrop-blur-sm text-center py-1">
                       <span className="text-[10px] text-white font-bold tracking-widest uppercase">Passport</span>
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
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="lg:col-span-1 rounded-[28px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-slate-100 flex flex-col p-8 transition-all duration-300"
          >
            <div className="w-[48px] h-[48px] rounded-2xl bg-[#EEF4FF] flex items-center justify-center mb-6">
              <FileCheck2 className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-[22px] font-bold text-slate-900 mb-5 tracking-tight">Hỗ trợ đa dạng hồ sơ</h3>
            <ul className="flex flex-col gap-4 mb-8">
              <li className="flex items-center gap-3 text-[16px] text-slate-600 font-medium leading-relaxed">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                Tất cả ảnh hồ sơ visa
              </li>
              <li className="flex items-center gap-3 text-[16px] text-slate-600 font-medium leading-relaxed">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                Passport
              </li>
              <li className="flex items-center gap-3 text-[16px] text-slate-600 font-medium leading-relaxed">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                Căn cước công dân
              </li>
              <li className="flex items-center gap-3 text-[16px] text-slate-600 font-medium leading-relaxed">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                Thẻ sinh viên
              </li>
              <li className="flex items-center gap-3 text-[16px] text-slate-600 font-medium leading-relaxed">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                Bằng lái xe
              </li>
            </ul>
            {/* Visual Cluster of Documents */}
            <div className="mt-auto w-full flex flex-col items-center">
              <div className="h-[120px] relative w-full flex items-center justify-center group mb-2">
                {/* 1. Passport (Deep Blue) */}
                <motion.div whileHover={{ y: -10, zIndex: 50 }} className="absolute w-[64px] h-[80px] bg-gradient-to-br from-[#1a3858] to-[#0f2136] rounded-md shadow-lg border border-slate-700/50 flex flex-col items-center p-2 z-10 rotate-[-15deg] -translate-x-[76px] translate-y-4 cursor-pointer">
                  <div className="w-4 h-4 rounded-full border border-yellow-500/60 mb-2"></div>
                  <div className="w-full h-1 bg-yellow-500/40 rounded-full mb-1"></div>
                  <div className="w-2/3 h-1 bg-yellow-500/40 rounded-full"></div>
                </motion.div>

                {/* 2. Visa (Red) */}
                <motion.div whileHover={{ y: -10, zIndex: 50 }} className="absolute w-[56px] h-[80px] bg-gradient-to-br from-[#8B2332] to-[#5a1420] rounded-md shadow-lg border border-slate-700/50 flex flex-col items-center justify-center z-20 rotate-[-5deg] -translate-x-[38px] translate-y-1 cursor-pointer">
                  <div className="w-8 h-8 bg-white/10 rounded-sm mb-2"></div>
                  <div className="w-full h-1 bg-white/20 rounded-full mb-1"></div>
                </motion.div>

                {/* 3. Citizen ID (Landscape, Front) */}
                <motion.div whileHover={{ y: -10, zIndex: 50 }} className="absolute w-[104px] h-[64px] bg-[#F8FAFC] rounded-md shadow-xl border border-slate-200 flex p-1.5 z-30 translate-x-0 -translate-y-2 cursor-pointer">
                  <div className="w-[32px] h-[44px] bg-slate-200 rounded-sm overflow-hidden shrink-0 mt-0.5"></div>
                  <div className="ml-2 flex-1 flex flex-col gap-1 justify-center">
                    <div className="w-full h-1 bg-slate-300 rounded-full"></div>
                    <div className="w-3/4 h-1 bg-slate-300 rounded-full"></div>
                    <div className="w-full h-1 bg-slate-300 rounded-full"></div>
                    <div className="w-1/2 h-1 bg-blue-400 rounded-full mt-1"></div>
                  </div>
                </motion.div>

                {/* 4. Driver's License (Green accent) */}
                <motion.div whileHover={{ y: -10, zIndex: 50 }} className="absolute w-[96px] h-[64px] bg-green-50/50 rounded-md shadow-lg border border-green-200 flex p-1.5 z-20 rotate-[5deg] translate-x-[38px] translate-y-1 cursor-pointer overflow-hidden">
                  <div className="absolute left-0 top-0 w-1.5 h-full bg-green-400"></div>
                  <div className="ml-2 w-[28px] h-[40px] bg-green-200/50 rounded-sm mt-0.5"></div>
                  <div className="ml-2 flex-1 flex flex-col gap-1 mt-1">
                    <div className="w-full h-1 bg-green-300 rounded-full"></div>
                    <div className="w-4/5 h-1 bg-green-300 rounded-full"></div>
                  </div>
                </motion.div>

                {/* 5. Student ID (Orange accent, Portrait) */}
                <motion.div whileHover={{ y: -10, zIndex: 50 }} className="absolute w-[56px] h-[80px] bg-white rounded-md shadow-md border border-slate-200 flex flex-col items-center pt-0 overflow-hidden z-10 rotate-[15deg] translate-x-[76px] translate-y-4 cursor-pointer">
                  <div className="w-full h-3 bg-orange-400 mb-2"></div>
                  <div className="w-6 h-6 rounded-full bg-slate-100 mb-2"></div>
                  <div className="w-8 h-1 bg-slate-200 rounded-full mb-1"></div>
                  <div className="w-6 h-1 bg-slate-200 rounded-full"></div>
                </motion.div>
              </div>

              <div className="bg-slate-50 px-5 py-2.5 rounded-full border border-slate-100 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-[13px] font-bold text-slate-700 uppercase tracking-wide">Hỗ trợ 100+ Định dạng</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
