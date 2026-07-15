import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Camera, Clock, DollarSign, RefreshCcw, Hand, ScanLine, Check, CarFront, UserCheck, ShieldCheck, FileCheck2, Sparkles, Smartphone, Upload, Scan, Eraser, CheckCircle2, TrendingUp, Shield, Award, Search, Eye, Lock, Trash2 } from 'lucide-react';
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
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 7);
    }, 428); // Sync with 3s laser animation (3000 / 7)
    return () => clearInterval(timer);
  }, []);

  const aiSteps = [
    { id: 0, icon: Upload, title: "Tải ảnh lên", desc: "Chỉ cần 1 bức ảnh selfie gốc" },
    { id: 1, icon: Scan, title: "AI nhận diện", desc: "Phân tích khuôn mặt 3D" },
    { id: 2, icon: Eraser, title: "Xóa phông thông minh", desc: "Tách tóc & nền chuẩn & mịn" },
    { id: 3, icon: Sparkles, title: "Retouch tự nhiên", desc: "Làm mịn da, sáng mắt" },
    { id: 4, icon: UserCheck, title: "Ghép trang phục", desc: "Vest, áo sơ mi công sở" },
    { id: 5, icon: CheckCircle2, title: "Hoàn thành", desc: "Ảnh thẻ đạt chuẩn ICAO" },
  ];

  return (
    <section className="pt-16 pb-24 md:pt-20 md:pb-32 relative overflow-hidden bg-[#FAFBFF] z-10 font-sans">
      {/* Background Dot Grid */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIxIiBmaWxsPSJyZ2JhKDAsMCwwLDAuMDUpIi8+Cjwvc3ZnPg==')] opacity-100 mix-blend-multiply pointer-events-none"></div>
      
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6"
          >
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-[13px] md:text-[14px] font-bold text-blue-600 tracking-wide uppercase">Công nghệ AI tiên phong</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[32px] md:text-[42px] lg:text-[48px] font-extrabold text-slate-900 mb-6 tracking-tight leading-tight"
          >
            Tại sao nên chọn <span className="text-blue-600">PixaID</span>?
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[16px] md:text-[18px] text-slate-600 font-medium max-w-[600px] leading-relaxed"
          >
            PixaID kết hợp AI tiên tiến và quy trình kiểm duyệt chặt chẽ để mang đến cho bạn ảnh thẻ đạt chuẩn nhanh chóng và chính xác.
          </motion.p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 max-w-[1100px] mx-auto relative">
          
          {/* Left Column: AI Flow (col-span-1) */}
          <div className="lg:col-span-1 rounded-[32px] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col p-6 md:p-8 relative">
            <h3 className="text-[17px] font-bold text-slate-900 mb-8">
              Quy trình 6 bước đơn giản
            </h3>

            {/* Continuous Timeline */}
            <div className="relative flex-1 flex flex-col">
               {/* The Line */}
               <div className="absolute left-[20px] top-6 bottom-8 w-px bg-slate-200"></div>

               <div className="flex flex-col justify-between flex-1 relative z-10">
                  {aiSteps.map((step, index) => {
                     const isLast = index === 5;
                     const Icon = step.icon;
                     return (
                        <div key={step.id} className="flex items-start gap-4 bg-white">
                           {/* Icon Box */}
                           <div className={`w-[40px] h-[40px] rounded-[14px] flex items-center justify-center border shrink-0 relative z-10
                              ${isLast ? 'bg-green-50/50 border-green-200/60' : 'bg-blue-50/50 border-blue-100'}
                           `}>
                              <Icon className={`w-4 h-4 ${isLast ? 'text-green-500' : 'text-blue-500'}`} strokeWidth={1.5} />
                           </div>
                           
                           {/* Content */}
                           <div className="flex gap-2.5 pt-0.5">
                              {/* Number */}
                              <div className="w-[20px] h-[20px] rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold flex items-center justify-center shrink-0 mt-[1px]">
                                 {index + 1}
                              </div>
                              <div className="flex flex-col">
                                 <span className="text-[14px] font-bold text-slate-800 leading-snug">
                                    {step.title}
                                 </span>
                                 <span className="text-[12px] mt-0.5 leading-relaxed text-slate-500 max-w-[180px]">
                                    {step.desc}
                                 </span>
                              </div>
                           </div>
                        </div>
                     );
                  })}
               </div>
            </div>

            {/* Bottom mini security box */}
            <div className="mt-8 pt-6 border-t border-slate-100">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4 text-slate-500" />
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[14px] font-bold text-slate-800">Bảo mật tuyệt đối</span>
                    <span className="text-[12px] text-slate-500 leading-relaxed max-w-[200px]">Xóa ảnh sau 24h, bảo vệ thông tin của bạn.</span>
                 </div>
               </div>
            </div>
          </div>

          {/* Right Column: ICAO + Bottom 2 Cards (col-span-2) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            
            {/* ICAO Hero Card */}
            <div className="w-full relative rounded-[24px] overflow-hidden shadow-[0_15px_40px_rgba(14,42,92,0.2)] hover:scale-[1.01] transition-transform duration-300">
              <img src="/icao-card.png" alt="Kiểm duyệt chuẩn quốc tế ICAO" className="w-full h-auto object-cover object-center" />
            </div>

            {/* Bottom 2 Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
              
              {/* Selfie Card */}
              <motion.div className="rounded-[32px] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-5 md:p-6 flex flex-col">
                <h3 className="text-[17px] md:text-[18px] font-bold text-slate-900 mb-4 tracking-tight">Chỉ cần 1 ảnh selfie</h3>
                <ul className="flex flex-col gap-4 mb-8">
                  <li className="flex items-start gap-2.5 text-[13px] md:text-[14px] text-slate-600 font-medium leading-relaxed">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-[3px] fill-blue-500" />
                    Thao tác hoàn toàn trên điện thoại di động
                  </li>
                  <li className="flex items-start gap-2.5 text-[13px] md:text-[14px] text-slate-600 font-medium leading-relaxed">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-[3px] fill-blue-500" />
                    Không cần ra tiệm, tiết kiệm thời gian
                  </li>
                  <li className="flex items-start gap-2.5 text-[13px] md:text-[14px] text-slate-600 font-medium leading-relaxed">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-[3px] fill-blue-500" />
                    Nhận file chất lượng cao ngay lập tức
                  </li>
                  <li className="flex items-start gap-2.5 text-[13px] md:text-[14px] text-slate-600 font-medium leading-relaxed">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-[3px] fill-blue-500" />
                    Giao ảnh bản cứng tận nơi siêu tốc, sắc nét chuẩn Studio
                  </li>
                </ul>

                <div className="mt-auto bg-[#F8FAFC] rounded-[24px] border border-slate-100 flex items-center justify-center relative h-[140px] md:h-[160px]">
                   
                   {/* Background Grid */}
                   <div className="absolute inset-0 rounded-[24px] overflow-hidden">
                     <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDAuMTE4LCAwLjE1NywgMC4yMzUsIDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz4KPC9zdmc+')] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"></div>
                   </div>

                   {/* Before Photo */}
                   <motion.div 
                     initial={{ rotate: -15, x: -30, opacity: 0 }}
                     whileInView={{ rotate: -10, x: -20, opacity: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.8, type: "spring" }}
                     className="w-[85px] h-[110px] md:w-[95px] md:h-[125px] bg-white p-1.5 rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.08)] border border-slate-200 relative z-10"
                   >
                     <img src="/new-person.png" alt="Selfie" className="w-full h-full object-cover rounded-xl" />
                     <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-slate-700 text-white text-[9px] px-2.5 py-0.5 rounded-full font-bold tracking-wider border-[2px] border-white shadow-md">
                       SELFIE
                     </div>
                   </motion.div>

                   {/* AI Processing Icon */}
                   <motion.div 
                     initial={{ scale: 0 }}
                     whileInView={{ scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.5, delay: 0.3, type: "spring", bounce: 0.5 }}
                     className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
                   >
                     <div className="w-8 h-8 rounded-full bg-blue-600 shadow-[0_0_20px_rgba(59,130,246,0.5)] flex items-center justify-center border-[2px] border-white relative">
                        <Sparkles className="w-3.5 h-3.5 text-white relative z-10" />
                     </div>
                   </motion.div>

                   {/* After Photo */}
                   <motion.div 
                     initial={{ rotate: 15, x: 30, opacity: 0 }}
                     whileInView={{ rotate: 5, x: 20, opacity: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.8, delay: 0.1, type: "spring" }}
                     className="w-[85px] h-[110px] md:w-[95px] md:h-[125px] bg-white p-1.5 rounded-2xl shadow-[0_15px_35px_rgba(59,130,246,0.2)] border border-blue-200 relative z-30"
                   >
                     <div className="w-full h-full relative rounded-xl overflow-hidden bg-slate-100">
                       <img src="/new-passport.png" alt="Passport" className="w-full h-full object-cover" />
                       
                       {/* Scanner Effect */}
                       <motion.div 
                         initial={{ top: "-10%" }}
                         animate={{ top: "110%" }}
                         transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                         className="absolute left-0 right-0 h-[2px] bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)] z-10"
                       />
                     </div>
                     <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[9px] px-2.5 py-0.5 rounded-full font-bold tracking-wider border-[2px] border-white shadow-md flex items-center gap-1 w-max">
                       <CheckCircle2 className="w-2.5 h-2.5" />
                       PASSPORT
                     </div>
                   </motion.div>
                </div>
              </motion.div>

              {/* Formats Card with Fan Layout */}
              <motion.div className="rounded-[32px] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-5 md:p-6 flex flex-col">
                <h3 className="text-[17px] md:text-[18px] font-bold text-slate-900 mb-4 tracking-tight">Hỗ trợ đa dạng hồ sơ</h3>
                <ul className="flex flex-col gap-4 mb-8">
                  <li className="flex items-start gap-2.5 text-[13px] md:text-[14px] text-slate-600 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-[3px] fill-blue-500" />
                    Tất cả ảnh hồ sơ visa
                  </li>
                  <li className="flex items-start gap-2.5 text-[13px] md:text-[14px] text-slate-600 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-[3px] fill-blue-500" />
                    Passport
                  </li>
                  <li className="flex items-start gap-2.5 text-[13px] md:text-[14px] text-slate-600 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-[3px] fill-blue-500" />
                    Căn cước công dân
                  </li>
                  <li className="flex items-start gap-2.5 text-[13px] md:text-[14px] text-slate-600 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-[3px] fill-blue-500" />
                    Thẻ sinh viên
                  </li>
                  <li className="flex items-start gap-2.5 text-[13px] md:text-[14px] text-slate-600 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-[3px] fill-blue-500" />
                    Bằng lái xe
                  </li>
                </ul>

                <div className="mt-auto relative flex flex-col items-center justify-end h-[140px] md:h-[160px]">
                   {/* Visual Fan Layout */}
                   <div className="relative w-full flex items-center justify-center group mb-3 scale-[0.95] md:scale-[1] origin-bottom -translate-y-4">
                     {/* Passport */}
                     <img src="/doc-passport.png" alt="Passport" className="absolute w-[75px] h-[105px] rounded-[10px] shadow-lg -translate-x-[90px] rotate-[-15deg] transition-transform duration-300 group-hover:-translate-y-4 group-hover:rotate-[-20deg] object-cover z-10 border border-slate-200 bg-white" />
                     {/* Visa */}
                     <img src="/doc-visa.jpg" alt="Visa" className="absolute w-[95px] h-[65px] rounded-[8px] shadow-lg -translate-x-[45px] -translate-y-1 rotate-[-8deg] transition-transform duration-300 group-hover:-translate-y-4 group-hover:rotate-[-12deg] object-cover z-20 border border-slate-200 bg-white" />
                     {/* ID Card (Center) */}
                     <img src="/doc-cccd.png" alt="ID Card" className="absolute w-[110px] h-[70px] rounded-[8px] shadow-[0_15px_40px_rgba(0,0,0,0.15)] z-30 transition-transform duration-300 group-hover:-translate-y-3 object-cover border border-slate-200 bg-white" />
                     {/* Student ID */}
                     <img src="/doc-student.png" alt="Student ID" className="absolute w-[95px] h-[65px] rounded-[8px] shadow-lg translate-x-[45px] -translate-y-1 rotate-[8deg] transition-transform duration-300 group-hover:-translate-y-4 group-hover:rotate-[12deg] object-cover z-20 border border-slate-200 bg-white" />
                     {/* Driver License */}
                     <img src="/doc-driver.png" alt="Driver License" className="absolute w-[95px] h-[65px] rounded-[8px] shadow-lg translate-x-[90px] translate-y-1 rotate-[15deg] transition-transform duration-300 group-hover:-translate-y-4 group-hover:rotate-[20deg] object-cover z-10 border border-slate-200 bg-white" />
                   </div>

                  <div className="bg-[#F8FAFC] px-3.5 py-2 rounded-full flex items-center gap-3 w-max mx-auto relative z-40 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100">
                    <div className="flex gap-1">
                      <div className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-blue-600" strokeWidth={3} />
                      </div>
                      <div className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-blue-600" strokeWidth={3} />
                      </div>
                      <div className="w-4 h-4 rounded-full bg-cyan-100 flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-cyan-600" strokeWidth={3} />
                      </div>
                      <div className="w-4 h-4 rounded-full bg-teal-100 flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-teal-600" strokeWidth={3} />
                      </div>
                    </div>
                    <div className="text-[12px] md:text-[13px] font-bold text-slate-700 pr-1 whitespace-nowrap">100+ Định dạng</div>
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