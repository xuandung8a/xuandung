import { motion, useInView } from 'framer-motion';
import { UploadCloud, Cpu, Wand2, ShieldCheck, Download, Sparkles, Zap, Award, Headset, ArrowRight } from 'lucide-react';
import { useRef } from 'react';

export function PipelineSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const steps = [
    { icon: UploadCloud, title: "Tải ảnh Selfie", desc: "Bắt đầu với bất kỳ bức ảnh chụp bằng điện thoại nào. Không cần phòng nền hay đèn studio." },
    { icon: Cpu, title: "Phân tích bằng AI", desc: "AI sẽ nhận diện khuôn mặt, mắt và vai để căn lề một cách hoàn hảo." },
    { icon: Wand2, title: "Tự động tinh chỉnh", desc: "Phông nền được thay mới hoàn toàn. Xử lý triệt để bóng đổ và độ sáng khuôn mặt." },
    { icon: ShieldCheck, title: "Kiểm định ICAO", desc: "Bức ảnh trải qua 30 bước kiểm tra chuẩn ICAO đảm bảo hợp lệ trên toàn cầu." },
    { icon: Download, title: "Tải về & In ấn", desc: "Nhận file kỹ thuật số 300 DPI độ nét cao hoặc bản in khổ 4x6 dàn trang sẵn ngay lập tức." },
  ];

  const features = [
    { icon: ShieldCheck, title: "Bảo mật tuyệt đối", desc: "Ảnh của bạn được bảo vệ 100%" },
    { icon: Zap, title: "Xử lý siêu tốc", desc: "Hoàn tất chỉ trong 30 giây" },
    { icon: Award, title: "Chuẩn mọi loại giấy tờ", desc: "Passport, Visa, CCCD, Thẻ SV,..." },
    { icon: Headset, title: "Hỗ trợ 24/7", desc: "Đội ngũ luôn sẵn sàng hỗ trợ" },
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden" ref={containerRef}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100/50 text-blue-600 mb-6 font-medium text-[13px]"
          >
            <Sparkles className="w-4 h-4" />
            Quy trình 5 bước đơn giản
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-[54px] font-black tracking-tight text-[#1a202c] mb-6 leading-tight"
          >
            Cách <span className="text-blue-600">hoạt động</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[17px] text-slate-500 font-medium"
          >
            Quy trình tạo ảnh tự động hoàn toàn được hỗ trợ bởi công nghệ AI tiên tiến.
          </motion.p>
        </div>

        {/* Steps Flow */}
        <div className="relative mt-12">
          {/* Continuous Line Background */}
          <div className="hidden lg:block absolute top-[28px] left-[5%] right-[5%] h-[2px] bg-blue-600 z-0"></div>
          
          {/* Dashed arrow at the end */}
          <div className="hidden lg:flex absolute top-[19px] -right-2 items-center z-0 text-blue-600">
            <div className="w-12 border-t-2 border-dashed border-blue-600"></div>
            <ArrowRight className="w-5 h-5 -ml-1" strokeWidth={3} />
          </div>

          <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-4 relative z-10">
            {steps.map((step, index) => {
              const delay = index * 0.15;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay }}
                  className="flex-1 relative pt-8 lg:pt-8"
                >
                  {/* Floating Number Badge */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl shadow-[0_0_0_8px_#f8fafc] z-20">
                    0{index + 1}
                  </div>
                  
                  {/* Card Body */}
                  <div className="bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8 pt-10 flex flex-col items-center text-center h-full relative z-10">
                    <div className="w-16 h-16 rounded-full text-blue-600 flex items-center justify-center mb-5 bg-white shadow-[0_4px_20px_rgb(59,130,246,0.15)] border border-blue-50">
                      <step.icon className="w-7 h-7" strokeWidth={2} />
                    </div>
                    
                    <h3 className="text-[17px] font-bold text-slate-900 mb-3 whitespace-nowrap">
                      {step.title}
                    </h3>
                    <p className="text-[14px] text-slate-500 font-medium leading-relaxed flex-1">
                      {step.desc}
                    </p>
                    
                    {/* Bottom Dash */}
                    <div className="w-6 h-1 bg-blue-600 rounded-full mt-6"></div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Features Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-24 max-w-5xl mx-auto bg-white rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-3 hidden md:flex items-center justify-between"
        >
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-4 px-6 relative w-full justify-center">
              <feature.icon className="w-8 h-8 text-blue-600 shrink-0" strokeWidth={1.5} />
              <div className="flex flex-col">
                <span className="text-[14px] font-bold text-slate-900 leading-tight">{feature.title}</span>
                <span className="text-[12px] text-slate-500 font-medium mt-0.5">{feature.desc}</span>
              </div>
              {/* Divider */}
              {idx < features.length - 1 && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-8 bg-slate-200"></div>
              )}
            </div>
          ))}
        </motion.div>

        {/* Mobile View Bottom Features */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
           {features.map((feature, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100">
              <feature.icon className="w-7 h-7 text-blue-600 shrink-0" strokeWidth={1.5} />
              <div className="flex flex-col">
                <span className="text-[14px] font-bold text-slate-900">{feature.title}</span>
                <span className="text-[12px] text-slate-500">{feature.desc}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
