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
    { icon: Upload, title: "Upload", iconClasses: "text-blue-400 bg-blue-400/10 border-blue-400/20" },
    { icon: Scan, title: "AI Detect", iconClasses: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20" },
    { icon: Eraser, title: "Background", iconClasses: "text-purple-400 bg-purple-400/10 border-purple-400/20" },
    { icon: ShieldCheck, title: "ICAO Rules", iconClasses: "text-rose-400 bg-rose-400/10 border-rose-400/20" },
    { icon: UserCheck, title: "Human Review", iconClasses: "text-amber-400 bg-amber-400/10 border-amber-400/20" },
    { icon: CheckCircle2, title: "Done", iconClasses: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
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

        {/* Top Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {/* Stat 1 */}
          <motion.div whileHover={{ y: -5 }} className="bg-[#161B22] rounded-[24px] p-6 flex justify-between items-center shadow-lg border border-slate-800">
            <div className="flex flex-col">
              <span className="text-white font-bold text-[36px] md:text-[42px] leading-none mb-1">
                1.5M+
              </span>
              <span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Ảnh thẻ đã tạo</span>
            </div>
            <div className="flex flex-col items-end justify-between h-full gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                <Camera className="w-5 h-5 text-blue-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
          </motion.div>
          {/* Stat 2 */}
          <motion.div whileHover={{ y: -5 }} className="bg-[#161B22] rounded-[24px] p-6 flex justify-between items-center shadow-lg border border-slate-800">
            <div className="flex flex-col">
              <span className="text-white font-bold text-[36px] md:text-[42px] leading-none mb-1">
                100+
              </span>
              <span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Loại hồ sơ</span>
            </div>
            <div className="flex flex-col items-end justify-between h-full gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                <FileCheck2 className="w-5 h-5 text-blue-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
          </motion.div>
          {/* Stat 3 */}
          <motion.div whileHover={{ y: -5 }} className="bg-[#161B22] rounded-[24px] p-6 flex justify-between items-center shadow-lg border border-slate-800">
            <div className="flex flex-col">
              <span className="text-white font-bold text-[36px] md:text-[42px] leading-none mb-1">
                99.9%
              </span>
              <span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Tỷ lệ ICAO</span>
            </div>
            <div className="flex flex-col items-end justify-between h-full gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-blue-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
          </motion.div>
          {/* Stat 4 */}
          <motion.div whileHover={{ y: -5 }} className="bg-[#161B22] rounded-[24px] p-6 flex justify-between items-center shadow-lg border border-slate-800">
            <div className="flex flex-col">
              <span className="text-white font-bold text-[36px] md:text-[42px] leading-none mb-1">
                30s
              </span>
              <span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Tốc độ xử lý</span>
            </div>
            <div className="flex flex-col items-end justify-between h-full gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-emerald-400" />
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
          <motion.div className="lg:col-span-1 rounded-[32px] bg-[#161B22] shadow-xl border border-slate-800 flex flex-col p-8">
            <div className="w-[40px] h-[40px] rounded-xl bg-slate-800 flex items-center justify-center mb-6 border border-slate-700">
              <Sparkles className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-[24px] font-bold text-white mb-6 tracking-tight leading-[1.3]">
              Xử lý tự động hóa <br/> chuyên nghiệp
            </h3>
            <ul className="flex flex-col gap-4 mb-8">
              <li className="flex items-center gap-3 text-[14px] text-slate-300 font-medium">
                <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
                Tự động tách & thay phông chuẩn
              </li>
              <li className="flex items-center gap-3 text-[14px] text-slate-300 font-medium">
                <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
                Tự động thay trang phục công sở
              </li>
              <li className="flex items-center gap-3 text-[14px] text-slate-300 font-medium">
                <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
                Nâng cao chất lượng nét như Studio
              </li>
            </ul>

            {/* Vertical Flow */}
            <div className="mt-auto bg-[#0D1117] rounded-2xl p-6 border border-slate-800 relative">
               <div className="absolute left-[39px] top-[36px] bottom-[36px] w-[2px] bg-slate-800 z-0 rounded-full">
                  <motion.div 
                    animate={{ top: ["0%", "100%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute w-full h-[20px] bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,1)] rounded-full -translate-y-1/2"
                  />
               </div>
               <div className="flex flex-col gap-4 relative z-10">
                 {workflowSteps.map((step, idx) => (
                   <div key={idx} className="flex items-center gap-4">
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${step.iconClasses} bg-[#161B22] z-10`}>
                       <step.icon className="w-4 h-4" />
                     </div>
                     <span className="text-[13px] font-bold text-slate-300">{step.title}</span>
                   </div>
                 ))}
               </div>
            </div>
          </motion.div>

          {/* Right Column: ICAO + Bottom 2 Cards (col-span-2) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* ICAO Hero Card */}
            <motion.div className="rounded-[32px] bg-gradient-to-br from-[#1a4c9c] to-[#0e2a5c] shadow-2xl flex flex-col relative overflow-hidden min-h-[400px] p-10 border border-blue-500/20">
              
              <div className="absolute right-0 top-0 bottom-0 w-[55%] pointer-events-none overflow-hidden flex items-center justify-center">
                {/* Concentric Shields & Network */}
                <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[400px] h-[450px]">
                  <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-25">
                     <path d="M100 0 L190 20 V110 C190 170 100 230 100 230 C100 230 10 170 10 110 V20 L100 0 Z" stroke="white" strokeWidth="0.75"/>
                     <path d="M100 25 L170 40 V110 C170 160 100 205 100 205 C100 205 30 160 30 110 V40 L100 25 Z" stroke="white" strokeWidth="0.75"/>
                     <path d="M100 50 L150 60 V110 C150 150 100 180 100 180 C100 180 50 150 50 110 V60 L100 50 Z" stroke="white" strokeWidth="0.75"/>
                     
                     {/* Network Dots & Lines on the right side */}
                     <circle cx="150" cy="60" r="2.5" fill="white" className="opacity-80"/>
                     <circle cx="170" cy="110" r="2.5" fill="white" className="opacity-80"/>
                     <circle cx="150" cy="150" r="2.5" fill="white" className="opacity-80"/>
                     <circle cx="100" cy="180" r="2.5" fill="white" className="opacity-80"/>
                     <circle cx="125" cy="90" r="2.5" fill="white" className="opacity-80"/>
                     <circle cx="190" cy="110" r="2.5" fill="white" className="opacity-80"/>
                     
                     <path d="M150 60 L125 90 L170 110 L150 150 L100 180" stroke="white" strokeWidth="0.5" strokeDasharray="2 2" className="opacity-70"/>
                     <path d="M125 90 L150 150" stroke="white" strokeWidth="0.5" strokeDasharray="2 2" className="opacity-70"/>
                     <path d="M170 110 L190 110" stroke="white" strokeWidth="0.5" strokeDasharray="2 2" className="opacity-70"/>
                  </svg>
                </div>
                
                {/* Thick Checkmark */}
                <div className="absolute right-[22%] top-1/2 -translate-y-1/2 z-10">
                   <svg width="140" height="110" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)]">
                     <polyline points="21 5 9 17 3 11"></polyline>
                   </svg>
                </div>
              </div>

              <div className="flex justify-between items-center mb-10 relative z-20">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/40 border border-slate-700/50 backdrop-blur-md">
                  <Award className="w-3.5 h-3.5 text-slate-300" />
                  <span className="text-slate-200 text-[10px] font-bold tracking-widest uppercase">ICAO CERTIFIED</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 backdrop-blur-md">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 text-[10px] font-bold tracking-wide">100% Verified</span>
                </div>
              </div>

              <h3 className="text-[36px] md:text-[42px] font-bold text-white mb-8 tracking-tight leading-[1.2] relative z-20 max-w-[500px]">
                Kiểm duyệt chuẩn <br/> quốc tế ICAO
              </h3>

              <ul className="flex flex-col gap-6 relative z-20 max-w-[450px]">
                <li className="flex items-start gap-4 text-[14px] text-blue-50 font-medium leading-[1.6]">
                  <div className="mt-0.5 shrink-0">
                    <Search className="w-5 h-5 text-blue-300/80" strokeWidth={2} />
                  </div>
                  Công nghệ AI quét hơn 30+ điểm lỗi khuôn mặt, ánh sáng, phông nền.
                </li>
                <li className="flex items-start gap-4 text-[14px] text-blue-50 font-medium leading-[1.6]">
                  <div className="mt-0.5 shrink-0">
                    <Eye className="w-5 h-5 text-blue-300/80" strokeWidth={2} />
                  </div>
                  Nhân viên chuyên môn kiểm duyệt lại thủ công từng ảnh.
                </li>
                <li className="flex items-start gap-4 text-[14px] text-blue-50 font-medium leading-[1.6]">
                  <div className="mt-0.5 shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-blue-300/80" strokeWidth={2} />
                  </div>
                  Đảm bảo tỷ lệ chấp nhận tuyệt đối khi nộp hồ sơ xin Visa, Passport.
                </li>
              </ul>
            </motion.div>

            {/* Bottom 2 Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
              
              {/* Selfie Card */}
              <motion.div className="rounded-[32px] bg-[#161B22] shadow-xl border border-slate-800 p-8 flex flex-col">
                <div className="w-[40px] h-[40px] rounded-xl bg-slate-800 flex items-center justify-center mb-6 border border-slate-700">
                  <Smartphone className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-[20px] font-bold text-white mb-6 tracking-tight">Chỉ cần 1 ảnh selfie</h3>
                <ul className="flex flex-col gap-4 mb-8">
                  <li className="flex items-start gap-3 text-[13px] text-slate-300 font-medium leading-relaxed">
                    <div className="mt-0.5 w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                    </div>
                    Thao tác hoàn toàn trên điện thoại di động
                  </li>
                  <li className="flex items-start gap-3 text-[13px] text-slate-300 font-medium leading-relaxed">
                    <div className="mt-0.5 w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                    </div>
                    Không cần ra tiệm, tiết kiệm thời gian
                  </li>
                  <li className="flex items-start gap-3 text-[13px] text-slate-300 font-medium leading-relaxed">
                    <div className="mt-0.5 w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                    </div>
                    Nhận file chất lượng cao ngay lập tức
                  </li>
                </ul>

                <div className="mt-auto bg-[#0D1117] rounded-2xl border border-slate-800 p-6 flex flex-col items-center justify-center relative overflow-hidden">
                   <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-slate-800 -translate-x-1/2 z-0"></div>
                   
                   <div className="w-[90px] h-[60px] bg-slate-800 rounded-lg border border-slate-600 overflow-hidden relative z-10 mb-4 shadow-lg flex flex-col items-center justify-center">
                      <div className="w-10 h-10 bg-slate-700 rounded-full mb-1 flex items-center justify-center"><UserCheck className="w-5 h-5 text-slate-400"/></div>
                      <span className="text-[9px] text-white font-bold tracking-widest uppercase mb-1">Selfie</span>
                   </div>
                   
                   <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500 flex items-center justify-center z-10 mb-4 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                      <Sparkles className="w-4 h-4 text-blue-400" />
                   </div>

                   <div className="w-[90px] h-[100px] bg-white rounded-lg border border-slate-300 overflow-hidden relative z-10 shadow-xl">
                      <img src={pixaidAiImg} alt="Passport" className="w-full h-full object-cover object-top" />
                      <div className="absolute inset-x-0 bottom-0 bg-blue-600 py-1.5 flex justify-center">
                        <span className="text-[9px] text-white font-bold tracking-widest uppercase">Passport</span>
                      </div>
                   </div>
                </div>
              </motion.div>

              {/* Formats Card */}
              <motion.div className="rounded-[32px] bg-[#161B22] shadow-xl border border-slate-800 p-8 flex flex-col">
                <div className="w-[40px] h-[40px] rounded-xl bg-slate-800 flex items-center justify-center mb-6 border border-slate-700">
                  <FileCheck2 className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-[20px] font-bold text-white mb-6 tracking-tight">Hỗ trợ đa dạng hồ sơ</h3>
                <ul className="flex flex-col gap-4 mb-6">
                  <li className="flex items-center justify-between text-[13px] text-slate-300 font-medium">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-500 text-[10px] font-bold uppercase w-4">US</span>
                      Visa Mỹ (2x2 inch)
                    </div>
                    {/* Tiny US Flag mock */}
                    <div className="w-6 h-4 bg-white flex flex-col">
                      <div className="h-1/2 flex"><div className="w-1/2 bg-blue-800"></div><div className="w-1/2 flex flex-col"><div className="h-1/2 bg-red-600"></div><div className="h-1/2 bg-white"></div></div></div>
                      <div className="h-1/2 flex flex-col"><div className="h-1/2 bg-red-600"></div><div className="h-1/2 bg-white"></div></div>
                    </div>
                  </li>
                  <li className="flex items-center justify-between text-[13px] text-slate-300 font-medium">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-500 text-[10px] font-bold uppercase w-4">JP</span>
                      Visa Nhật Bản
                    </div>
                    <div className="w-4 h-5 bg-red-800 rounded-sm"></div>
                  </li>
                  <li className="flex items-center justify-between text-[13px] text-slate-300 font-medium">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-500 text-[10px] font-bold uppercase w-4">EU</span>
                      Passport Châu Âu
                    </div>
                    <div className="w-4 h-5 bg-red-800 rounded-sm"></div>
                  </li>
                  <li className="flex items-center justify-between text-[13px] text-slate-300 font-medium">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-500 text-[10px] font-bold uppercase w-4">VN</span>
                      Căn cước công dân VN
                    </div>
                    <div className="w-6 h-4 bg-[#e2e8f0] rounded-sm"></div>
                  </li>
                </ul>

                <div className="mt-auto">
                  <div className="flex items-center gap-2 mb-4 justify-center">
                    {/* Visual cards row */}
                    <div className="w-10 h-6 bg-red-800 rounded-sm border border-slate-600"></div>
                    <div className="w-14 h-8 bg-white rounded-sm border border-slate-300 p-0.5 flex flex-col gap-1">
                       <div className="w-full h-1 bg-slate-200"></div>
                       <div className="w-2/3 h-1 bg-slate-200"></div>
                    </div>
                    <div className="w-14 h-8 bg-green-50 rounded-sm border border-green-200 flex p-0.5">
                       <div className="w-2 h-full bg-green-200"></div>
                       <div className="flex-1 ml-1 flex flex-col gap-0.5">
                         <div className="w-full h-1 bg-green-200"></div>
                         <div className="w-2/3 h-1 bg-green-200"></div>
                       </div>
                    </div>
                  </div>

                  <div className="bg-[#0D1117] px-4 py-3 rounded-2xl border border-slate-800 flex items-center justify-between">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center border-2 border-[#0D1117] z-40"><Check className="w-3 h-3 text-blue-600" /></div>
                      <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-[#0D1117] z-30"><Check className="w-3 h-3 text-indigo-600" /></div>
                      <div className="w-6 h-6 rounded-full bg-sky-100 flex items-center justify-center border-2 border-[#0D1117] z-20"><Check className="w-3 h-3 text-sky-600" /></div>
                      <div className="w-6 h-6 rounded-full bg-cyan-100 flex items-center justify-center border-2 border-[#0D1117] z-10"><Check className="w-3 h-3 text-cyan-600" /></div>
                    </div>
                    <div className="text-[12px] font-bold text-slate-300">100+ Định dạng</div>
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
