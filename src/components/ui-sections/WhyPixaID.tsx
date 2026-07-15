import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, CheckCircle2, ScanFace, UploadCloud, Cpu, Download, Users, Headphones, Clock, Folder, ArrowRight, Sun, Scan, Check } from 'lucide-react';

export function WhyPixaID() {
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev >= 4 ? 1 : prev + 1));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    { id: 1, title: 'Tải ảnh lên', pending: 'Chờ tải', active: 'Đang tải lên...', done: 'Hoàn tất', icon: UploadCloud },
    { id: 2, title: 'Xử lý tự động', pending: 'Chờ xử lý', active: 'Đang xử lý...', done: 'Hoàn tất', icon: Cpu },
    { id: 3, title: 'Kiểm duyệt', pending: 'Chờ duyệt', active: 'Đang kiểm duyệt...', done: 'Đã duyệt', icon: ShieldCheck },
    { id: 4, title: 'Giao ảnh', pending: 'Chờ giao ảnh', active: 'Sắp hoàn tất...', done: 'Đã giao', icon: Download },
  ];

  return (
    <section className="pt-16 pb-24 md:pt-20 md:pb-32 relative overflow-hidden bg-transparent z-10 font-sans">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center w-full mx-auto mb-6 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 mb-4"
          >
            <ShieldCheck className="w-4 h-4 text-blue-600 fill-blue-600" />
            <span className="text-[13px] font-bold text-blue-600">Ảnh thẻ chuẩn ICAO</span>
            <span className="text-[13px] text-slate-400 mx-0.5">•</span>
            <span className="text-[13px] font-medium text-slate-500">Được tin dùng tại Việt Nam</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[32px] md:text-[40px] font-bold text-[#0F172A] mb-2 leading-tight"
          >
            Tại sao nên chọn PixaID?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[15px] md:text-[16px] text-[#475569] font-normal leading-relaxed max-w-[800px]"
          >
            Nền tảng tạo ảnh thẻ đạt chuẩn Việt Nam, tiên phong tự động hoá và xử lý hình ảnh chuẩn ICAO toàn diện
          </motion.p>
        </div>

        {/* Stats Bar */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0 mb-16 max-w-[850px] mx-auto z-20 relative pt-0">

          {/* Stat 1 */}
          <div className="flex flex-col items-center justify-center flex-1 w-full px-2">
            <div className="text-[28px] md:text-[32px] font-semibold text-[#1A56DB] mb-1.5 leading-none">50,000+</div>
            <div className="text-[14px] text-[#475569] font-normal text-center">Ảnh thẻ được xử lý</div>
          </div>

          <div className="hidden md:block w-px h-12 bg-slate-200/80 shrink-0"></div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center justify-center flex-1 w-full px-2">
            <div className="text-[28px] md:text-[32px] font-semibold text-[#1A56DB] mb-1.5 leading-none">98%</div>
            <div className="text-[14px] text-[#475569] font-normal text-center">Tỷ lệ chấp nhận</div>
          </div>

          <div className="hidden md:block w-px h-12 bg-slate-200/80 shrink-0"></div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center justify-center flex-1 w-full px-2">
            <div className="text-[28px] md:text-[32px] font-semibold text-[#1A56DB] mb-1.5 leading-none">100+</div>
            <div className="text-[14px] text-[#475569] font-normal text-center">Định dạng hỗ trợ</div>
          </div>

          <div className="hidden md:block w-px h-12 bg-slate-200/80 shrink-0"></div>

          {/* Stat 4 */}
          <div className="flex flex-col items-center justify-center flex-1 w-full px-2">
            <div className="text-[28px] md:text-[32px] font-semibold text-[#1A56DB] mb-1.5 leading-none">30s</div>
            <div className="text-[14px] text-[#475569] font-normal text-center">Thời gian trung bình</div>
          </div>

        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-[1200px] mx-auto">
          {/* Column 1: Left (Tall Card) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col h-full bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden group"
          >
            {/* Visual Header - Premium SaaS Style */}
            <div className="h-[340px] w-full relative bg-gradient-to-b from-[#F0F4FF] to-[#F8FAFC] flex items-center justify-center overflow-hidden border-b border-slate-50">
              {/* Decorative Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] bg-blue-400/20 rounded-full blur-3xl"></div>
              
              {/* Images Container */}
              <div className="relative flex items-center justify-center z-10 w-full h-full scale-[1.05] lg:scale-110">
                 <div className="relative w-[230px] h-[170px] flex items-center justify-center">
                   {/* Selfie Image (Left) */}
                   <div className="absolute left-0 top-[20px] w-[105px] h-[145px] bg-white p-1.5 rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.08)] border border-slate-100 -rotate-[8deg] group-hover:-rotate-[12deg] group-hover:-translate-x-3 group-hover:translate-y-1 transition-all duration-500 z-10">
                     <img src="/new-person.png" alt="Selfie" className="w-full h-full object-cover rounded-xl" />
                     <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-bold px-3.5 py-1 rounded-full shadow-lg tracking-wider">
                       SELFIE
                     </div>
                   </div>

                   {/* Passport Image (Right) */}
                   <div className="absolute right-0 top-[0px] w-[115px] h-[155px] bg-white p-1.5 rounded-2xl shadow-[0_20px_40px_rgba(37,99,235,0.15)] border border-blue-100 rotate-[6deg] group-hover:rotate-[10deg] group-hover:translate-x-3 group-hover:-translate-y-1 transition-all duration-500 z-20">
                     <img src="/new-passport.png" alt="Passport" className="w-full h-full object-cover rounded-xl" />
                     <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-4 py-1 rounded-full shadow-lg tracking-wider">
                       PASSPORT
                     </div>
                   </div>

                   {/* Center Arrow / AI Processing Icon */}
                   <div className="absolute left-1/2 top-1/2 -translate-x-1/2 mt-[10px] w-[42px] h-[42px] bg-white/90 backdrop-blur-md border-[2px] border-white rounded-full flex items-center justify-center z-30 shadow-[0_8px_20px_rgba(37,99,235,0.25)] group-hover:scale-110 transition-transform duration-500">
                     <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                       <ArrowRight className="w-4 h-4 text-white" />
                     </div>
                   </div>
                 </div>
              </div>
            </div>

            {/* Content Bottom */}
            <div className="p-5 md:p-6 flex flex-col flex-1 bg-white relative z-20">
              <div className="flex items-center gap-3.5 mb-6 px-1">
                <div className="w-[44px] h-[44px] rounded-2xl bg-white border border-slate-200/80 shadow-[0_3px_8px_rgba(0,0,0,0.04),0_1px_3px_rgba(0,0,0,0.02)] flex items-center justify-center relative overflow-hidden group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_16px_rgba(37,99,235,0.1)] group-hover:border-blue-100 transition-all duration-400">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/50 group-hover:to-transparent transition-all duration-400"></div>
                  <Sparkles className="w-5 h-5 text-blue-600 relative z-10 group-hover:scale-110 transition-transform duration-400" strokeWidth={2.2} />
                </div>
                <h3 className="text-[18px] font-bold text-[#0F172A] whitespace-nowrap">Chỉ cần 1 ảnh selfie</h3>
              </div>
              
              <ul className="flex flex-col gap-3.5 mb-6 px-1 w-full">
                {[
                  "Thao tác hoàn toàn trên điện thoại di động",
                  "Không cần ra tiệm, tiết kiệm thời gian",
                  "Giao ảnh bản cứng tận nơi siêu tốc",
                  "Hoàn tiền nếu ảnh thẻ từ chối"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-[14.5px] text-[#185392] font-medium z-10 relative group-hover:translate-x-1 group-hover:text-[#0C325E] transition-all duration-300" style={{ transitionDelay: `${idx * 50}ms` }}>
                    <CheckCircle2 className="w-[18px] h-[18px] text-blue-600 fill-blue-600 shrink-0 drop-shadow-sm" stroke="white" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Badges - Centered on one row */}
              <div className="my-auto flex flex-row justify-center items-center gap-1.5 w-full">
                <div className="flex items-center justify-center gap-1 px-1.5 py-1.5 bg-slate-50 text-slate-600 rounded-[8px] border border-slate-100/60 text-[9px] xl:text-[9.5px] font-semibold transition-all hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 cursor-default shadow-sm whitespace-nowrap">
                  <Scan className="w-3 h-3 shrink-0" />
                  Nền trắng chuẩn
                </div>
                <div className="flex items-center justify-center gap-1 px-1.5 py-1.5 bg-slate-50 text-slate-600 rounded-[8px] border border-slate-100/60 text-[9px] xl:text-[9.5px] font-semibold transition-all hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 cursor-default shadow-sm whitespace-nowrap">
                  <ScanFace className="w-3 h-3 shrink-0" />
                  Khuôn mặt chuẩn
                </div>
                <div className="flex items-center justify-center gap-1 px-1.5 py-1.5 bg-slate-50 text-slate-600 rounded-[8px] border border-slate-100/60 text-[9px] xl:text-[9.5px] font-semibold transition-all hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 cursor-default shadow-sm whitespace-nowrap">
                  <Sun className="w-3 h-3 shrink-0" />
                  Ánh sáng tự nhiên
                </div>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Middle (Two Stacked Cards) */}
          <div className="flex flex-col gap-6 h-full">

            {/* Top Card - BLUE image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="w-full rounded-[24px] shadow-[0_10px_30px_rgba(37,99,235,0.2)] overflow-hidden transition-transform duration-300 hover:scale-[1.02] bg-[#0E35B1]"
            >
              <img src="/icao-card.png" alt="Bảo mật cao, vận hành ổn định" className="w-full h-auto object-contain" />
            </motion.div>

            {/* Bottom Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex-1 bg-white rounded-[24px] shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 flex flex-col relative overflow-hidden"
            >
              <div className="p-8 z-10 flex-1 flex flex-col relative group">
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="w-[44px] h-[44px] rounded-2xl bg-white border border-slate-200/80 shadow-[0_3px_8px_rgba(0,0,0,0.04),0_1px_3px_rgba(0,0,0,0.02)] flex items-center justify-center relative overflow-hidden group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_16px_rgba(37,99,235,0.1)] group-hover:border-blue-100 transition-all duration-400">
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/50 group-hover:to-transparent transition-all duration-400"></div>
                    <Folder className="w-5 h-5 text-blue-600 relative z-10 group-hover:scale-110 transition-transform duration-400" strokeWidth={2.2} />
                  </div>
                  <h3 className="text-[18px] font-bold text-[#0F172A] whitespace-nowrap">Hỗ trợ đa dạng hồ sơ</h3>
                </div>
                
                <ul className="flex flex-col gap-3.5 mb-8 w-[65%] mt-2">
                  {[
                    "Tất cả ảnh hồ sơ visa",
                    "Passport",
                    "Căn cước công dân",
                    "Thẻ sinh viên",
                    "Bằng lái xe"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-[14.5px] text-[#185392] font-medium z-10 relative group-hover:translate-x-1 group-hover:text-[#0C325E] transition-all duration-300" style={{ transitionDelay: `${idx * 50}ms` }}>
                      <CheckCircle2 className="w-[18px] h-[18px] text-blue-600 fill-blue-600 shrink-0 drop-shadow-sm" stroke="white" strokeWidth={2} />
                      {item}
                    </li>
                  ))}
                  <li className="text-slate-400 font-bold ml-[26px] leading-none tracking-[0.1em] mt-1 z-10 relative">...</li>
                </ul>

                <div className="mt-auto flex items-center z-10 relative">
                  {/* Avatars Pill */}
                  <div className="flex items-center gap-3.5 bg-[#F0F5FA] border border-blue-100/60 rounded-full py-1.5 px-4 shadow-sm hover:bg-blue-50 hover:shadow transition-all duration-300 cursor-default">
                    <div className="flex -space-x-1.5 shrink-0">
                      <img src="/cv_photo.png" alt="CV" className="w-[28px] h-[28px] rounded-full border-2 border-[#F0F5FA] shadow-sm object-cover relative z-40" />
                      <img src="/student_photo.png" alt="Student" className="w-[28px] h-[28px] rounded-full border-2 border-[#F0F5FA] shadow-sm object-cover relative z-30" />
                      <img src="/id_2x3_photo.png" alt="2x3" className="w-[28px] h-[28px] rounded-full border-2 border-[#F0F5FA] shadow-sm object-cover relative z-20" />
                      <img src="/new-person.png" alt="Person" className="w-[28px] h-[28px] rounded-full border-2 border-[#F0F5FA] shadow-sm object-cover relative z-10" />
                    </div>
                    <span className="text-[13px] font-bold text-[#1A365D] tracking-tight whitespace-nowrap">
                      100+ định dạng
                    </span>
                  </div>
                </div>
              </div>

              {/* Document Fan Visual */}
              <div className="absolute right-[-80px] md:right-[-60px] top-[40%] md:top-[50%] -translate-y-1/2 w-[280px] h-[260px] z-0 pointer-events-none group">
                <div className="relative w-full h-full scale-[0.55] md:scale-[0.6] xl:scale-[0.7] origin-center transition-transform duration-500 group-hover:scale-[0.75]">
                  {/* Passport (Top Left) */}
                  <img src="/doc-passport.png" alt="Passport" className="absolute top-[10px] left-[30px] w-[140px] h-[190px] rounded-[12px] shadow-xl -rotate-[15deg] object-cover z-10 border border-slate-200 bg-white" />
                  {/* CCCD (Top Right) */}
                  <img src="/doc-cccd.jfif" alt="ID Card" className="absolute top-[40px] left-[130px] w-[150px] h-[95px] rounded-[8px] shadow-[0_15px_40px_rgba(0,0,0,0.15)] rotate-[10deg] object-cover z-20 border border-slate-200 bg-white" />
                  {/* Student ID (Bottom Left) */}
                  <img src="/doc-student.jfif" alt="Student ID" className="absolute top-[140px] left-0 w-[140px] h-[90px] rounded-[8px] shadow-lg -rotate-[5deg] object-cover z-30 border border-slate-200 bg-white" />
                  {/* Driver License (Bottom Right) */}
                  <img src="/doc-driver.png" alt="Driver License" className="absolute top-[170px] left-[120px] w-[140px] h-[90px] rounded-[8px] shadow-xl rotate-[15deg] object-cover z-40 border border-slate-200 bg-white" />
                </div>
              </div>
            </motion.div>

          </div>

          {/* Column 3: Right (Tall Card) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col h-full bg-white rounded-[24px] shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 overflow-hidden"
          >
            {/* Content Top */}
            <div className="p-8 pb-4">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-[44px] h-[44px] rounded-2xl bg-white border border-slate-200/80 shadow-[0_3px_8px_rgba(0,0,0,0.04),0_1px_3px_rgba(0,0,0,0.02)] flex items-center justify-center relative overflow-hidden group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_16px_rgba(37,99,235,0.1)] group-hover:border-blue-100 transition-all duration-400">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/50 group-hover:to-transparent transition-all duration-400"></div>
                  <Cpu className="w-5 h-5 text-blue-600 relative z-10 group-hover:scale-110 transition-transform duration-400" strokeWidth={2.2} />
                </div>
                <h3 className="text-[18px] font-bold text-[#0F172A] whitespace-nowrap">Quy trình AI tự động hóa</h3>
              </div>
              <ul className="flex flex-col gap-3.5">
                {[
                  "Tự động cắt phông, căn chỉnh mặt",
                  "Retouch làm sáng da tự nhiên",
                  "Ghép trang phục công sở đa dạng",
                  "Kiểm duyệt chuẩn ICAO"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-[14.5px] text-[#185392] font-medium z-10 relative group-hover:translate-x-1 group-hover:text-[#0C325E] transition-all duration-300" style={{ transitionDelay: `${idx * 50}ms` }}>
                    <CheckCircle2 className="w-[18px] h-[18px] text-blue-600 fill-blue-600 shrink-0 drop-shadow-sm" stroke="white" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual Bottom - Phone Mockup & Orbits */}
            <div className="flex-1 min-h-[360px] bg-gradient-to-b from-white to-blue-50/40 relative flex items-end justify-center pt-6 overflow-hidden group">
              
              {/* Orbit Rings Background */}
              <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
                <div className="w-[380px] h-[380px] rounded-full border border-dashed border-blue-200/50 animate-spin" style={{ animationDuration: '20s' }}></div>
              </div>
              <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
                <div className="w-[520px] h-[520px] rounded-full border border-dashed border-blue-200/50 animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }}></div>
              </div>

              {/* Floating Orbit Badges */}
              <div className="absolute top-[45%] right-[10px] -translate-y-1/2 z-10">
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[50px] h-[50px] bg-white rounded-full shadow-[0_4px_15px_rgba(37,99,235,0.1)] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                >
                  <ScanFace className="w-6 h-6 text-blue-600" />
                </motion.div>
              </div>
              <div className="absolute bottom-[30px] left-[25px] z-10">
                <motion.div
                  animate={{ y: [8, -8, 8] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[46px] h-[46px] bg-white rounded-full shadow-[0_4px_15px_rgba(37,99,235,0.1)] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                >
                  <Download className="w-5 h-5 text-blue-500" />
                </motion.div>
              </div>

              {/* Phone Mockup Frame */}
              <div className="w-[260px] h-[380px] bg-white rounded-t-[40px] border-[8px] border-b-0 border-[#1E293B] shadow-[0_0_40px_rgba(37,99,235,0.15)] relative flex flex-col items-center pt-[24px] px-3.5 z-20 translate-y-4 group-hover:translate-y-2 transition-transform duration-500">
                {/* Notch */}
                <div className="absolute top-0 w-[96px] h-[16px] bg-[#1E293B] rounded-b-[14px] z-30"></div>

                {/* UI Elements Inside Phone */}
                <div className="w-full flex flex-col gap-3 mt-3 relative z-20">
                  {steps.map((step) => {
                    const isActive = activeStep === step.id;
                    const isDone = activeStep > step.id;
                    const isPending = activeStep < step.id;
                    const Icon = step.icon;

                    return (
                      <div key={step.id} className={`w-full rounded-[14px] p-3 flex flex-col justify-center border transition-all duration-500 relative overflow-hidden ${isActive ? 'bg-blue-50/90 border-blue-200/60 shadow-[0_2px_12px_rgba(37,99,235,0.12)] gap-2.5' : isDone ? 'bg-[#F4F7FB] border-transparent' : 'bg-slate-50/50 border-transparent opacity-60'}`}>
                        {isActive && <div className="absolute left-[-1px] top-1/2 -translate-y-1/2 w-[4px] h-[60%] bg-blue-600 rounded-r-full z-10"></div>}
                        
                        <div className="flex items-center justify-between relative z-10">
                          <div className="flex items-center gap-3">
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-500 relative ${isActive ? 'bg-blue-600 shadow-sm' : isDone ? 'bg-blue-100/80' : 'bg-slate-200'}`}>
                              {isActive && <div className="absolute inset-0 bg-blue-600 rounded-lg animate-ping opacity-25"></div>}
                              <Icon className={`w-4 h-4 relative z-10 ${isActive ? 'text-white' : isDone ? 'text-blue-600' : 'text-slate-500'}`} />
                            </div>
                            <div className="flex flex-col">
                              <span className={`text-[11px] font-bold leading-tight transition-colors duration-500 ${isActive ? 'text-blue-900' : 'text-slate-700'}`}>{step.title}</span>
                              {!isActive && <span className="text-[9px] text-slate-400 mt-0.5">{isDone ? step.done : step.pending}</span>}
                            </div>
                          </div>
                          
                          {isActive ? (
                            <span className="text-[9px] text-blue-600 font-semibold">{step.active}</span>
                          ) : isDone ? (
                            <Check className="w-4 h-4 text-blue-600" strokeWidth={3} />
                          ) : null}
                        </div>

                        {/* Progress Bar (Only visible when active) */}
                        {isActive && (
                          <div className="w-full pl-1 pr-1 mt-0.5 relative z-10">
                            <div className="h-[4px] w-full bg-blue-200/80 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 2.2, ease: "easeInOut" }}
                                className="h-full bg-blue-600 rounded-full"
                              ></motion.div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

