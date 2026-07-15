import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, UploadCloud, Cpu, Wand2, ShieldCheck, Download, Zap, FileCheck, Headphones } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    { id: '01', title: 'Tải ảnh Selfie', desc: 'Bắt đầu với bất kỳ bức ảnh chụp bằng điện thoại nào. Không cần phông nền hay đèn studio.', icon: UploadCloud },
    { id: '02', title: 'Phân tích bằng AI', desc: 'AI sẽ nhận diện khuôn mặt, mắt và vai để căn lề một cách hoàn hảo.', icon: Cpu },
    { id: '03', title: 'Tự động tinh chỉnh', desc: 'Phông nền được thay mới hoàn toàn. Xử lý triệt để bóng đổ và độ sáng khuôn mặt.', icon: Wand2 },
    { id: '04', title: 'Kiểm định ICAO', desc: 'Bức ảnh trải qua 30 bước kiểm tra chuẩn ICAO đảm bảo hợp lệ trên toàn cầu.', icon: ShieldCheck },
    { id: '05', title: 'Tải về & In ấn', desc: 'Nhận file kỹ thuật số 300 DPI độ nét cao hoặc bản in khổ 4x6 dàn trang sẵn ngay lập tức.', icon: Download }
  ];

  const features = [
    { title: 'Bảo mật tuyệt đối', desc: 'Ảnh của bạn được bảo vệ 100%', icon: ShieldCheck },
    { title: 'Xử lý siêu tốc', desc: 'Hoàn tất chỉ trong 30 giây', icon: Zap },
    { title: 'Chuẩn mọi loại giấy tờ', desc: 'Passport, Visa, CCCD, Thẻ SV,...', icon: FileCheck },
    { title: 'Hỗ trợ 24/7', desc: 'Đội ngũ luôn sẵn sàng hỗ trợ', icon: Headphones }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#FAFBFF] relative overflow-hidden font-sans z-10">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center w-full mx-auto mb-20 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-6"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-[13px] font-bold text-blue-600">Quy trình 5 bước đơn giản</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[36px] md:text-[44px] font-bold text-[#0F172A] mb-4 leading-tight tracking-tight"
          >
            Cách <span className="text-blue-600">hoạt động</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[15px] md:text-[16px] text-slate-500 font-medium max-w-[600px]"
          >
            Quy trình tạo ảnh tự động hoàn toàn được hỗ trợ bởi công nghệ AI tiên tiến.
          </motion.p>
        </div>

        {/* Timeline Steps */}
        <div className="relative mb-8 md:mb-20">
          {/* Connecting Line (Solid) */}
          <div className="hidden lg:block absolute top-[23px] left-[10%] right-[10%] h-[2px] bg-blue-600 z-0"></div>
          
          {/* Dashed line and arrow at the end */}
          <div className="hidden lg:block absolute top-[23px] left-[90%] right-[10px] h-0 border-t-[2px] border-dashed border-blue-600 z-0"></div>
          <div className="hidden lg:block absolute top-[18px] right-0 z-0">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-5 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col relative pt-6 group"
              >
                {/* Step Circle */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[46px] h-[46px] bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-[16px] shadow-[0_0_0_6px_#FAFBFF] z-20 transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-700">
                  {step.id}
                </div>

                {/* Card */}
                <div className="bg-white rounded-[24px] pt-12 pb-8 px-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col items-center text-center h-full transition-all duration-300 group-hover:shadow-[0_12px_40px_rgb(37,99,235,0.08)] group-hover:-translate-y-1">
                  <div className="w-[56px] h-[56px] rounded-full bg-blue-50 flex items-center justify-center mb-5 group-hover:bg-blue-600 transition-colors duration-300">
                    <step.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-[17px] font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{step.title}</h3>
                  <p className="text-[13px] text-slate-500 leading-relaxed mb-8 flex-1">{step.desc}</p>
                  
                  {/* Small Bar */}
                  <div className="w-6 h-1 bg-blue-600 rounded-full mt-auto opacity-80 group-hover:w-12 transition-all duration-300"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Feature Pills */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-[24px] lg:rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-6 lg:px-10 lg:py-5 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-2 max-w-[1050px] mx-auto mt-16"
        >
          {features.map((feat, idx) => (
            <React.Fragment key={idx}>
              <div className="flex items-center justify-start lg:justify-center gap-3.5 w-full lg:w-auto px-2 group">
                <feat.icon className="w-8 h-8 text-blue-600 shrink-0 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
                <div className="flex flex-col text-left">
                  <span className="text-[14px] font-bold text-[#0F172A] whitespace-nowrap">{feat.title}</span>
                  <span className="text-[12px] text-slate-500 leading-tight mt-0.5 max-w-[200px]">{feat.desc}</span>
                </div>
              </div>
              {idx < features.length - 1 && (
                <div className="hidden lg:block w-px h-10 bg-slate-200/60 shrink-0"></div>
              )}
            </React.Fragment>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
