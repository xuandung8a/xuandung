import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, UploadCloud, Cpu, Wand2, ShieldCheck, Download, Zap, FileCheck, Headphones } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    { id: '01', title: 'Tải ảnh Selfie', desc: 'Bắt đầu ngay với bất kỳ bức ảnh chụp bằng điện thoại di động. Không cần phòng studio hay đèn chiếu sáng cầu kỳ.', icon: UploadCloud },
    { id: '02', title: 'Phân tích hình học AI', desc: 'Thuật toán thị giác máy tính quét 468 điểm mốc khuôn mặt, định vị chuẩn xác mắt và đường trục đối xứng.', icon: Cpu },
    { id: '03', title: 'Retouch & Thay phông', desc: 'Xóa phông nền cũ đến từng sợi tóc. Loại bỏ bóng đổ trên mặt và cân bằng ánh sáng trắng tự nhiên.', icon: Wand2 },
    { id: '04', title: 'Kiểm duyệt ICAO Doc 9303', desc: 'Bức ảnh trải qua 30 bước kiểm định tự động theo tiêu chuẩn quốc tế khắt khe nhất cho hộ chiếu & visa.', icon: ShieldCheck },
    { id: '05', title: 'Tải file & Bản in 300 DPI', desc: 'Nhận ngay file kỹ thuật số độ nét cao và bản in dàn trang khổ 4x6 (10x15cm) sẵn sàng cho mọi máy in ảnh.', icon: Download }
  ];

  const features = [
    { title: 'Bảo mật quyền riêng tư', desc: 'Dữ liệu xóa tự động sau khi tải', icon: ShieldCheck },
    { title: 'Tốc độ xử lý tức thì', desc: 'Hoàn tất toàn quy trình < 30 giây', icon: Zap },
    { title: 'Hỗ trợ 100+ quốc gia', desc: 'Passport, Visa Châu Âu, Mỹ, Nhật...', icon: FileCheck },
    { title: 'Hỗ trợ chuyên gia 24/7', desc: 'Đội ngũ kỹ thuật hỗ trợ liên tục', icon: Headphones }
  ];

  return (
    <section className="py-28 md:py-36 bg-[#F8FAFC] relative overflow-hidden font-sans border-t border-slate-200/60 z-10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100/80 mb-6 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-[#2563EB]" />
            <span className="text-[13px] font-bold text-[#2563EB] tracking-wide uppercase">Quy trình vận hành AI tự động 100%</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-5xl font-black text-[#0F172A] mb-6 tracking-tight leading-[1.15]"
          >
            Cách PixaID biến ảnh chụp <br className="hidden sm:block" />
            <span className="text-[#2563EB]">thành ảnh thẻ chuẩn ICAO.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[17px] md:text-[18px] text-[#6B7280] font-normal leading-relaxed"
          >
            Năm bước tối giản được thiết kế với sự chính xác tuyệt đối, đem lại kết quả hoàn hảo cho bất kỳ hồ sơ định danh quan trọng nào.
          </motion.p>
        </div>

        {/* Timeline Steps - Double-Bezel Architecture */}
        <div className="relative mb-20">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-[#2563EB] via-indigo-500 to-blue-300 z-0 opacity-80"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-5 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col relative pt-7 group"
              >
                {/* Step Circle Marker */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[52px] h-[52px] bg-[#2563EB] rounded-full flex items-center justify-center text-white font-black text-[17px] shadow-[0_0_0_8px_#F8FAFC] z-20 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:shadow-[0_0_0_10px_#F8FAFC,0_8px_20px_rgba(37,99,235,0.4)]">
                  {step.id}
                </div>

                {/* Card - Doppelrand */}
                <div className="rounded-[2rem] p-1.5 bg-gradient-to-b from-slate-200/80 to-slate-100/60 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.03)] group-hover:shadow-[0_16px_40px_rgba(37,99,235,0.08)] group-hover:border-blue-200 transition-all duration-400 h-full flex flex-col">
                  <div className="rounded-[calc(2rem-0.375rem)] bg-white pt-12 pb-8 px-6 flex flex-col items-center text-center h-full transition-colors duration-400 group-hover:bg-gradient-to-b group-hover:from-white group-hover:to-blue-50/15">
                    
                    <div className="w-14 h-14 rounded-2xl bg-blue-50/80 border border-blue-100/60 flex items-center justify-center mb-5 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-sm">
                      <step.icon className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    
                    <h3 className="text-[18px] font-bold text-[#111827] mb-3 tracking-tight group-hover:text-[#2563EB] transition-colors">
                      {step.title}
                    </h3>
                    
                    <p className="text-[14px] text-[#6B7280] leading-relaxed font-normal mb-6 flex-1">
                      {step.desc}
                    </p>
                    
                    {/* Bottom Indicator Pill */}
                    <div className="w-8 h-1 bg-[#2563EB] rounded-full mt-auto opacity-70 group-hover:w-16 group-hover:opacity-100 transition-all duration-300"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Feature Guarantees Bar - Double-Bezel */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="rounded-[2rem] p-1.5 bg-gradient-to-b from-slate-200/80 to-slate-100/60 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.03)] max-w-[1100px] mx-auto"
        >
          <div className="rounded-[calc(2rem-0.375rem)] bg-white p-7 md:px-10 md:py-8 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4">
            {features.map((feat, idx) => (
              <React.Fragment key={idx}>
                <div className="flex items-center justify-start lg:justify-center gap-4 w-full lg:w-auto px-2 group">
                  <div className="w-12 h-12 rounded-xl bg-blue-50/80 text-[#2563EB] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#2563EB] group-hover:text-white">
                    <feat.icon className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[15px] font-bold text-[#111827] whitespace-nowrap group-hover:text-[#2563EB] transition-colors">{feat.title}</span>
                    <span className="text-[13px] text-[#6B7280] leading-tight mt-0.5">{feat.desc}</span>
                  </div>
                </div>
                {idx < features.length - 1 && (
                  <div className="hidden lg:block w-px h-12 bg-slate-200 shrink-0"></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
