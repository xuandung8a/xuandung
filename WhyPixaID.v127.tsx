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
          <motion.div whileHover={{ y: -3 }} className="bg-white rounded-[14px] p-3.5 relative overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-200/60 group flex items-center gap-3">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-400/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200/50 flex items-center justify-center text-blue-600 shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-110 relative z-10">
              <Camera className="w-4 h-4" />
            </div>
            
            <div className="flex flex-col relative z-10 flex-1 justify-center">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-slate-900 font-bold text-[18px] md:text-[20px] tracking-tight leading-none">
                  <AnimatedCounter value={1.5} isFloat={true} />M+
                </span>
                <div className="inline-flex items-center px-1 rounded-sm text-emerald-600 bg-emerald-50">
                  <TrendingUp className="w-2.5 h-2.5 mr-0.5" strokeWidth={3} />
                  <span className="text-[8.5px] font-bold">+24%</span>
                </div>
              </div>
              <span className="text-slate-500 text-[8.5px] font-bold tracking-widest uppercase">Ảnh thẻ đã tạo</span>
            </div>
          </motion.div>

          {/* Stat 2 */}
          <motion.div whileHover={{ y: -3 }} className="bg-white rounded-[14px] p-3.5 relative overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-200/60 group flex items-center gap-3">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-400/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200/50 flex items-center justify-center text-blue-600 shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-110 relative z-10">
              <FileCheck2 className="w-4 h-4" />
            </div>
            
            <div className="flex flex-col relative z-10 flex-1 justify-center">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-slate-900 font-bold text-[18px] md:text-[20px] tracking-tight leading-none">
                  <AnimatedCounter value={100} />+
                </span>
                <div className="inline-flex items-center px-1 rounded-sm text-emerald-600 bg-emerald-50">
                  <TrendingUp className="w-2.5 h-2.5 mr-0.5" strokeWidth={3} />
                  <span className="text-[8.5px] font-bold">+12%</span>
                </div>
              </div>
              <span className="text-slate-500 text-[8.5px] font-bold tracking-widest uppercase">Loại hồ sơ</span>
            </div>
          </motion.div>

          {/* Stat 3 */}
          <motion.div whileHover={{ y: -3 }} className="bg-white rounded-[14px] p-3.5 relative overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-200/60 group flex items-center gap-3">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-400/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200/50 flex items-center justify-center text-blue-600 shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-110 relative z-10">
              <ShieldCheck className="w-4 h-4" />
            </div>
            
            <div className="flex flex-col relative z-10 flex-1 justify-center">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-slate-900 font-bold text-[18px] md:text-[20px] tracking-tight leading-none">
                  <AnimatedCounter value={99.9} isFloat={true} />%
                </span>
                <div className="inline-flex items-center px-1 rounded-sm text-emerald-600 bg-emerald-50">
                  <TrendingUp className="w-2.5 h-2.5 mr-0.5" strokeWidth={3} />
                  <span className="text-[8.5px] font-bold">+0.1%</span>
                </div>
              </div>
              <span className="text-slate-500 text-[8.5px] font-bold tracking-widest uppercase">Tỷ lệ ICAO</span>
            </div>
          </motion.div>

          {/* Stat 4 */}
          <motion.div whileHover={{ y: -3 }} className="bg-white rounded-[14px] p-3.5 relative overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-200/60 group flex items-center gap-3">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-400/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200/50 flex items-center justify-center text-blue-600 shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-110 relative z-10">
              <Clock className="w-4 h-4" />
            </div>
            
            <div className="flex flex-col relative z-10 flex-1 justify-center">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-slate-900 font-bold text-[18px] md:text-[20px] tracking-tight leading-none">
                  <AnimatedCounter value={30} />s
                </span>
                <div className="inline-flex items-center px-1 rounded-sm text-emerald-600 bg-emerald-50">
                  <TrendingUp className="w-2.5 h-2.5 mr-0.5" strokeWidth={3} />
                  <span className="text-[8.5px] font-bold">+50%</span>
                </div>
              </div>
              <span className="text-slate-500 text-[8.5px] font-bold tracking-widest uppercase">Tốc độ xử lý</span>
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

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
          
          {/* Left Column: AI Flow (col-span-1) */}
          {/* Left Column: AI Flow (col-span-1) */}
          {/* Left Column: AI Flow (col-span-1) */}
          <motion.div className="lg:col-span-1 rounded-[32px] bg-[#0B1221] shadow-[0_20px_60px_rgba(0,0,0,0.2)] border border-slate-800 flex flex-col p-8 relative overflow-hidden group">
            {/* Glowing Orbs */}
            <div className="absolute -top-24 -left-24 w-[300px] h-[300px] bg-blue-600/20 rounded-full blur-[80px] group-hover:bg-blue-500/30 transition-colors duration-700 pointer-events-none"></div>
            
            <div className="relative z-10 mb-8">
              <div className="w-[52px] h-[52px] rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-6 border border-blue-500/30 backdrop-blur-md shadow-[0_0_20px_rgba(59,130,246,0.2)] group-hover:scale-105 transition-transform duration-500">
                <Sparkles className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-[28px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300 mb-3 tracking-tight leading-[1.2]">
                Xử lý tự động hóa <br/> chuyên nghiệp
              </h3>
              <p className="text-[14px] text-slate-400 font-medium leading-relaxed max-w-[90%]">
                Hệ thống AI phân tích và xử lý ảnh siêu tốc, cho ra kết quả hoàn hảo chỉ trong 30 giây.
              </p>
            </div>

            {/* Continuous Timeline */}
            <div className="relative flex-1 flex flex-col mt-2">
               {/* The Line */}
               <div className="absolute left-[23px] top-2 bottom-2 w-[2px] bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute w-full h-[80px] bg-gradient-to-b from-transparent via-blue-500 to-transparent shadow-[0_0_20px_rgba(59,130,246,1)] -translate-y-1/2"
                  />
               </div>

               <div className="flex flex-col gap-7 relative z-10">
                  {/* Step 1: Upload */}
                  <div className="flex items-start gap-5 group/step">
                     <div className="w-[48px] h-[48px] rounded-2xl flex items-center justify-center border border-slate-700/60 bg-slate-800/80 shadow-lg relative z-10 transition-all duration-300 group-hover/step:scale-110 shrink-0 group-hover/step:border-blue-500/50 group-hover/step:bg-blue-500/20">
                        <Upload className="w-5 h-5 text-slate-400 group-hover/step:text-blue-400 transition-colors" />
                     </div>
                     <div className="pt-1.5 flex flex-col">
                        <span className="text-[16px] font-bold text-slate-200 group-hover/step:text-white transition-colors">Tải ảnh lên</span>
                        <span className="text-[13.5px] text-slate-500 mt-1 leading-snug">Chỉ cần 1 bức ảnh selfie gốc</span>
                     </div>
                  </div>

                  {/* Step 2: AI Detect */}
                  <div className="flex items-start gap-5 group/step">
                     <div className="w-[48px] h-[48px] rounded-2xl flex items-center justify-center border border-slate-700/60 bg-slate-800/80 shadow-lg relative z-10 transition-all duration-300 group-hover/step:scale-110 shrink-0 group-hover/step:border-indigo-500/50 group-hover/step:bg-indigo-500/20">
                        <Scan className="w-5 h-5 text-slate-400 group-hover/step:text-indigo-400 transition-colors" />
                     </div>
                     <div className="pt-1.5 flex flex-col">
                        <span className="text-[16px] font-bold text-slate-200 group-hover/step:text-white transition-colors">AI Nhận diện</span>
                        <span className="text-[13.5px] text-slate-500 mt-1 leading-snug">Phân tích khuôn mặt 3D</span>
                     </div>
                  </div>

                  {/* Step 3: Background */}
                  <div className="flex items-start gap-5 group/step">
                     <div className="w-[48px] h-[48px] rounded-2xl flex items-center justify-center border border-slate-700/60 bg-slate-800/80 shadow-lg relative z-10 transition-all duration-300 group-hover/step:scale-110 shrink-0 group-hover/step:border-purple-500/50 group-hover/step:bg-purple-500/20">
                        <Eraser className="w-5 h-5 text-slate-400 group-hover/step:text-purple-400 transition-colors" />
                     </div>
                     <div className="pt-1.5 flex flex-col">
                        <span className="text-[16px] font-bold text-slate-200 group-hover/step:text-white transition-colors">Xóa phông thông minh</span>
                        <span className="text-[13.5px] text-slate-500 mt-1 leading-snug">Tách tóc cực chuẩn & mịn</span>
                     </div>
                  </div>

                  {/* Step 4: Retouch */}
                  <div className="flex items-start gap-5 group/step">
                     <div className="w-[48px] h-[48px] rounded-2xl flex items-center justify-center border border-slate-700/60 bg-slate-800/80 shadow-lg relative z-10 transition-all duration-300 group-hover/step:scale-110 shrink-0 group-hover/step:border-rose-500/50 group-hover/step:bg-rose-500/20">
                        <Sparkles className="w-5 h-5 text-slate-400 group-hover/step:text-rose-400 transition-colors" />
                     </div>
                     <div className="pt-1.5 flex flex-col">
                        <span className="text-[16px] font-bold text-slate-200 group-hover/step:text-white transition-colors">Retouch tự nhiên</span>
                        <span className="text-[13.5px] text-slate-500 mt-1 leading-snug">Làm mịn da, sáng mắt</span>
                     </div>
                  </div>

                  {/* Step 5: Suit */}
                  <div className="flex items-start gap-5 group/step">
                     <div className="w-[48px] h-[48px] rounded-2xl flex items-center justify-center border border-slate-700/60 bg-slate-800/80 shadow-lg relative z-10 transition-all duration-300 group-hover/step:scale-110 shrink-0 group-hover/step:border-amber-500/50 group-hover/step:bg-amber-500/20">
                        <UserCheck className="w-5 h-5 text-slate-400 group-hover/step:text-amber-400 transition-colors" />
                     </div>
                     <div className="pt-1.5 flex flex-col">
                        <span className="text-[16px] font-bold text-slate-200 group-hover/step:text-white transition-colors">Ghép trang phục</span>
                        <span className="text-[13.5px] text-slate-500 mt-1 leading-snug">Vest, áo sơ mi công sở</span>
                     </div>
                  </div>

                  {/* Step 6: Done */}
                  <div className="flex items-start gap-5 group/step">
                     <div className="w-[48px] h-[48px] rounded-2xl flex items-center justify-center border border-emerald-500/40 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.2)] relative z-10 transition-all duration-300 group-hover/step:scale-110 shrink-0">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                     </div>
                     <div className="pt-1.5 flex flex-col">
                        <span className="text-[16px] font-bold text-emerald-400">Hoàn thành</span>
                        <span className="text-[13.5px] text-emerald-500/70 mt-1 leading-snug">Ảnh thẻ đạt chuẩn ICAO</span>
                     </div>
                  </div>

                  {/* Shield Box as the final destination of the laser line */}
                  <div className="mt-8 flex items-start gap-5 relative z-10">
                     <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="w-[60px] h-[60px] bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex items-center justify-center border border-slate-100 ml-[-6px] relative z-20">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                           <ShieldCheck className="w-5 h-5 text-blue-600" />
                        </div>
                     </motion.div>
                  </div>
               </div>
            </div>
          </motion.div>

          {/* Right Column: ICAO + Bottom 2 Cards (col-span-2) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* ICAO Hero Card */}
            {/* ICAO Hero Card (Thay thế bằng ảnh theo yêu cầu) */}
            <div className="rounded-[32px] overflow-hidden shadow-[0_20px_60px_rgba(14,42,92,0.25)] border border-blue-400/20 w-full relative bg-slate-100 flex items-center justify-center">
              <img 
                src="/icao-card.png" 
                alt="Kiểm duyệt chuẩn quốc tế ICAO" 
                className="w-full h-auto object-contain z-10"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                onLoad={(e) => {
                  e.currentTarget.style.display = 'block';
                  e.currentTarget.parentElement?.querySelector('div')?.classList.add('hidden');
                }}
              />
              {/* Fallback text when image is not uploaded yet */}
              <div className="p-8 text-center text-slate-500 absolute inset-0 flex flex-col items-center justify-center z-0">
                <p className="mb-2 font-medium">Bạn hãy lưu ảnh vào thư mục:</p>
                <code className="bg-slate-200 px-2 py-1 rounded text-blue-600 font-bold">public/icao-card.png</code>
              </div>
            </div>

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

                <div className="mt-auto bg-slate-50 rounded-2xl border border-slate-100 p-6 flex flex-col items-center justify-center relative overflow-hidden">
                   <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-slate-200 -translate-x-1/2 z-0"></div>
                   
                   <div className="w-[90px] h-[60px] bg-white rounded-lg border border-slate-200 overflow-hidden relative z-10 mb-4 shadow-sm flex flex-col items-center justify-center">
                      <div className="w-10 h-10 bg-slate-100 rounded-full mb-1 flex items-center justify-center"><UserCheck className="w-5 h-5 text-slate-400"/></div>
                      <span className="text-[9px] text-slate-500 font-bold tracking-widest uppercase mb-1">Selfie</span>
                   </div>
                   
                   <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center z-10 mb-4 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                      <Sparkles className="w-4 h-4 text-blue-500" />
                   </div>

                   <div className="w-[90px] h-[100px] bg-white rounded-lg border border-slate-200 overflow-hidden relative z-10 shadow-md">
                      <img src={pixaidAiImg} alt="Passport" className="w-full h-full object-cover object-top" />
                      <div className="absolute inset-x-0 bottom-0 bg-blue-600 py-1.5 flex justify-center">
                        <span className="text-[9px] text-white font-bold tracking-widest uppercase">Passport</span>
                      </div>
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
