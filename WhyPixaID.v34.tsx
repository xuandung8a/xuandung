import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Camera, Clock, DollarSign, RefreshCcw, Hand, ScanLine, Check, CarFront, UserCheck, ShieldCheck, FileCheck2, Sparkles, Smartphone } from 'lucide-react';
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
  return (
    <section className="py-32 relative overflow-hidden bg-[#FAFBFF] z-10 font-sans">
      {/* Background Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Radial Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,white,transparent_70%)] opacity-80"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(240,245,255,0.6),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(245,243,255,0.5),transparent_50%)]"></div>
        
        {/* Soft floating blur circles (Static for performance) */}
        <div className="absolute top-[5%] left-[15%] w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-[140px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[700px] h-[700px] bg-indigo-50/40 rounded-full blur-[160px]" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Heading & Stats */}
        <div className="flex flex-col items-center mb-16">
          <div className="text-center max-w-[800px] mx-auto mb-10 flex flex-col items-center">
            <h2 className="text-[32px] md:text-[40px] font-bold text-slate-900 mb-3 tracking-tight">
              Tại sao nên chọn <span className="text-blue-600">PixaID?</span>
            </h2>
            <p className="text-[15px] text-gray-600 font-medium leading-[1.6]">
              Nền tảng tạo ảnh thẻ đạt chuẩn Việt Nam, tiên phong tự động hoá và xử lý hình ảnh chuẩn ICAO toàn diện
            </p>
          </div>

          {/* Stats Row */}
          <div className="flex flex-wrap justify-center items-center w-full max-w-[1000px] mt-2 mb-4">
            <div className="w-1/2 md:w-1/4 flex flex-col items-center justify-center border-r border-slate-200 mb-6 md:mb-0">
              <span className="text-blue-600 font-bold text-3xl md:text-[38px] tracking-tight mb-1.5 flex items-center">
                <AnimatedCounter value={1500000} duration={2.5} />+
              </span>
              <span className="text-slate-500 text-[14px] font-medium text-center px-2">Ảnh thẻ được tạo</span>
            </div>
            <div className="w-1/2 md:w-1/4 flex flex-col items-center justify-center md:border-r border-slate-200 mb-6 md:mb-0">
              <span className="text-blue-600 font-bold text-3xl md:text-[38px] tracking-tight mb-1.5 flex items-center">
                <AnimatedCounter value={100} duration={2} />+
              </span>
              <span className="text-slate-500 text-[14px] font-medium text-center px-2">Loại hồ sơ hỗ trợ</span>
            </div>
            <div className="w-1/2 md:w-1/4 flex flex-col items-center justify-center border-r border-slate-200 md:mb-0">
              <span className="text-blue-600 font-bold text-3xl md:text-[38px] tracking-tight mb-1.5 flex items-center">
                <AnimatedCounter value={99.9} isFloat duration={2.5} />%
              </span>
              <span className="text-slate-500 text-[14px] font-medium text-center px-2">Tỷ lệ duyệt ICAO</span>
            </div>
            <div className="w-1/2 md:w-1/4 flex flex-col items-center justify-center">
              <span className="text-blue-600 font-bold text-3xl md:text-[38px] tracking-tight mb-1.5 flex items-center">
                <AnimatedCounter value={30} duration={1.5} />s
              </span>
              <span className="text-slate-500 text-[14px] font-medium text-center px-2">Thời gian xử lý</span>
            </div>
          </div>
        </div>

        {/* New 2x2 Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
          
          {/* Top Left: AI Flow (col-span-1) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="lg:col-span-1 rounded-[28px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-slate-100 flex flex-col overflow-hidden transition-all duration-300"
          >
            <div className="p-8 flex-1 flex flex-col">
              <div className="w-[48px] h-[48px] rounded-2xl bg-[#EEF4FF] flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-[22px] font-bold text-slate-900 mb-5 tracking-tight">Xử lý tự động hóa <br/> chuyên nghiệp</h3>
              <ul className="flex flex-col gap-4 mb-8">
                <li className="flex items-start gap-3 text-[15px] text-slate-500 font-medium leading-relaxed">
                  <div className="mt-1"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                  Tự động tách & thay phông chuẩn
                </li>
                <li className="flex items-start gap-3 text-[15px] text-slate-500 font-medium leading-relaxed">
                  <div className="mt-1"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                  Tự động thay trang phục công sở
                </li>
                <li className="flex items-start gap-3 text-[15px] text-slate-500 font-medium leading-relaxed">
                  <div className="mt-1"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                  Nâng cao chất lượng ảnh nét như Studio
                </li>
              </ul>

              {/* Visual Flow Representation */}
              <div className="mt-auto w-full bg-slate-50 rounded-2xl p-5 border border-slate-100 relative group overflow-hidden">
                <motion.div 
                  initial={{ top: "-10%" }}
                  whileInView={{ top: "110%" }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 w-full h-[2px] bg-blue-500/80 shadow-[0_0_15px_rgba(59,130,246,0.8)] z-10 hidden group-hover:block"
                ></motion.div>
                
                <div className="flex flex-col gap-3 relative z-0">
                  <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                      <Camera className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[12px] font-bold text-slate-700">Tải ảnh lên</span>
                      <span className="text-[10px] text-slate-400">Ảnh selfie hoặc chụp sẵn</span>
                    </div>
                  </div>
                  <div className="w-[2px] h-3 bg-blue-200 ml-7"></div>
                  <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-blue-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                      <RefreshCcw className="w-4 h-4 text-blue-600 animate-spin-slow group-hover:text-blue-500" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[12px] font-bold text-blue-700">AI Xử lý</span>
                      <span className="text-[10px] text-blue-500">Tách nền, thay áo, chỉnh ICAO</span>
                    </div>
                  </div>
                  <div className="w-[2px] h-3 bg-blue-200 ml-7"></div>
                  <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                      <UserCheck className="w-4 h-4 text-amber-600" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[12px] font-bold text-slate-700">Chuyên gia duyệt</span>
                      <span className="text-[10px] text-slate-400">Kiểm tra thủ công</span>
                    </div>
                  </div>
                  <div className="w-[2px] h-3 bg-blue-200 ml-7"></div>
                  <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                      <Check className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[12px] font-bold text-slate-700">Hoàn thành</span>
                      <span className="text-[10px] text-slate-400">Tải file chất lượng cao</span>
                    </div>
                  </div>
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
            className="lg:col-span-2 rounded-[28px] bg-blue-600 shadow-[0_12px_40px_rgba(37,99,235,0.25)] flex flex-col md:flex-row relative overflow-hidden transition-all duration-300 group cursor-default"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-700 opacity-90"></div>
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 group-hover:bg-blue-300/40 transition-colors duration-700"></div>
            
            {/* 3D Shield Background */}
            <div className="absolute right-[-5%] top-[10%] opacity-15 pointer-events-none group-hover:scale-105 transition-transform duration-700">
              <ShieldCheck className="w-[350px] h-[350px] text-white" strokeWidth={1} />
            </div>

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
              <h3 className="text-[32px] md:text-[42px] font-bold text-white mb-6 tracking-tight leading-[1.1]">
                Kiểm duyệt chuẩn <br/> quốc tế ICAO
              </h3>
              <ul className="flex flex-col gap-4 max-w-[400px]">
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

          {/* Bottom Left: Easy to use (col-span-2) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="lg:col-span-2 rounded-[28px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-slate-100 flex flex-col md:flex-row overflow-hidden transition-all duration-300 group"
          >
            <div className="p-8 md:p-10 flex-1 flex flex-col justify-center">
              <div className="w-[48px] h-[48px] rounded-2xl bg-[#EEF4FF] flex items-center justify-center mb-6">
                <Smartphone className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-[26px] font-bold text-slate-900 mb-5 tracking-tight">Dễ dùng - Triển khai nhanh</h3>
              <ul className="flex flex-col gap-4">
                <li className="flex items-start gap-3 text-[15px] text-slate-500 font-medium leading-relaxed">
                  <div className="mt-1"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                  Thao tác hoàn toàn trên điện thoại di động
                </li>
                <li className="flex items-start gap-3 text-[15px] text-slate-500 font-medium leading-relaxed">
                  <div className="mt-1"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                  Không cần chỉnh sửa thủ công
                </li>
                <li className="flex items-start gap-3 text-[15px] text-slate-500 font-medium leading-relaxed">
                  <div className="mt-1"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                  Nhận ngay ảnh đạt chuẩn chỉ sau vài giây
                </li>
              </ul>
            </div>
            {/* Visual Right Side for Easy to use */}
            <div className="w-full md:w-[45%] h-[250px] md:h-auto bg-slate-50 relative border-t md:border-t-0 md:border-l border-slate-100/50 flex items-center justify-center overflow-hidden p-6 group-hover:bg-blue-50/30 transition-colors duration-500">
                <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-sm">
                   <img src={pixaidAiImg} alt="PixaID Mobile Flow" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                   
                   {/* Scan animation on hover */}
                   <motion.div 
                     initial={{ top: "-10%" }}
                     whileInView={{ top: "110%" }}
                     transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                     className="absolute left-0 w-full h-[3px] bg-blue-400 shadow-[0_0_20px_rgba(96,165,250,0.9)] z-10 hidden group-hover:block"
                   ></motion.div>

                   <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center">
                      <div className="bg-white/95 backdrop-blur-md rounded-xl py-2 px-4 shadow-lg flex items-center gap-3">
                        <ScanLine className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-bold text-slate-800">Auto Scan</span>
                      </div>
                   </div>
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
              <li className="flex items-start gap-3 text-[15px] text-slate-500 font-medium leading-relaxed">
                <div className="mt-1"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                Visa, Passport hơn 200 quốc gia
              </li>
              <li className="flex items-start gap-3 text-[15px] text-slate-500 font-medium leading-relaxed">
                <div className="mt-1"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                Bằng lái xe, Căn cước công dân
              </li>
              <li className="flex items-start gap-3 text-[15px] text-slate-500 font-medium leading-relaxed">
                <div className="mt-1"><div className="w-1.5 h-1.5 rounded-sm bg-blue-600 rotate-45" /></div>
                Sơ yếu lý lịch, Thẻ nhân viên
              </li>
            </ul>
            <div className="mt-auto flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center border-2 border-white z-30 shadow-sm"><Check className="w-5 h-5 text-blue-600" /></div>
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-white z-20 shadow-sm"><Check className="w-5 h-5 text-indigo-600" /></div>
                <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center border-2 border-white z-10 shadow-sm"><Check className="w-5 h-5 text-sky-600" /></div>
              </div>
              <div className="text-[14px] font-bold text-slate-800">100+ Định dạng</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
