import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, XCircle, CheckCircle2, Truck, Cloud, Trash2, Lock, Minus, Sparkles } from 'lucide-react';

// --- Illustrations (React Components) ---

const IllustrationWrapper = ({ children, bg }: { children: React.ReactNode, bg: string }) => (
  <div className={`w-full h-full flex items-center justify-center overflow-hidden relative ${bg}`}>
    {/* Soft glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-400/20 rounded-full blur-[80px]"></div>
    {/* Float & Rotate animation */}
    <motion.div
      animate={{ y: [-6, 6, -6], rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      className="relative z-10 flex items-center justify-center w-full h-full"
    >
      {children}
    </motion.div>
  </div>
);

const SelfieIllustration = () => (
  <div className="w-full h-full bg-blue-50/50 rounded-[20px] overflow-hidden">
    <img 
      src="/faq-selfie.png" 
      alt="Chụp ảnh selfie bằng điện thoại" 
      className="w-full h-full object-cover"
    />
  </div>
);

const DocumentIllustration = () => (
  <div className="w-full h-full bg-slate-50/50 rounded-[20px] overflow-hidden">
    <img 
      src="/faq-documents.png" 
      alt="Các loại giấy tờ được hỗ trợ" 
      className="w-full h-full object-cover"
    />
  </div>
);

const ICAOIllustration = () => (
  <IllustrationWrapper bg="bg-gradient-to-br from-teal-50/50 to-green-50/50">
     <div className="bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.06)] border border-slate-100 p-6 flex flex-row items-center gap-8 w-[380px]">
        {/* Face Outline */}
        <div className="w-36 h-48 bg-slate-50 border border-slate-200 rounded-[40px] relative overflow-hidden flex items-center justify-center shrink-0 shadow-inner">
           <div className="absolute inset-0 opacity-20 flex flex-col items-center justify-end">
              <div className="w-16 h-20 bg-slate-800 rounded-[40px] z-10"></div>
              <div className="w-28 h-12 bg-slate-800 rounded-t-[40px] z-0 -mt-2"></div>
           </div>
           {/* Scanning laser */}
           <motion.div 
             animate={{ top: ['0%', '100%', '0%'] }}
             transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
             className="absolute left-0 right-0 h-[2px] bg-green-400 shadow-[0_0_20px_#4ade80] z-20"
           />
           {/* Guides */}
           <div className="absolute top-1/3 w-full h-[1px] border-t-2 border-dashed border-green-300/40"></div>
           <div className="absolute top-1/2 w-full h-[1px] border-t-2 border-dashed border-green-300/40"></div>
           <div className="absolute top-2/3 w-full h-[1px] border-t-2 border-dashed border-green-300/40"></div>
        </div>

        {/* Checks */}
        <div className="flex-1 space-y-4">
           {[
             "Head Position",
             "Eyes",
             "Background",
             "Shadow"
           ].map((text, i) => (
             <motion.div 
               initial={{ opacity: 0, x: -10 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: i * 0.2, duration: 0.5 }}
               key={i} 
               className="flex items-center gap-3"
             >
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0 shadow-sm">
                  <Check className="w-3 h-3" strokeWidth={3.5} />
                </div>
                <span className="text-[13px] font-semibold text-slate-700">{text}</span>
             </motion.div>
           ))}
        </div>
     </div>
  </IllustrationWrapper>
);

const RejectedApprovedIllustration = () => (
  <IllustrationWrapper bg="bg-gradient-to-br from-rose-50/50 to-emerald-50/50">
    <div className="w-full flex items-center justify-center relative h-64">
       {/* Rejected state */}
       <motion.div 
          animate={{ opacity: [1, 1, 0, 0, 1], scale: [1, 1, 0.9, 0.9, 1], x: [0, 0, -20, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bg-white rounded-2xl shadow-xl border border-rose-100 p-6 flex flex-col items-center w-40"
       >
          <div className="w-24 h-28 bg-rose-50 rounded-xl mb-4 flex items-center justify-center border border-rose-100/50">
             <div className="w-14 h-16 bg-rose-200/50 rounded-lg"></div>
          </div>
          <div className="flex items-center gap-2 text-rose-500 font-bold text-[13px]">
             <XCircle className="w-5 h-5" />
             Rejected
          </div>
       </motion.div>

       {/* Arrow */}
       <motion.div
          animate={{ opacity: [0, 0, 1, 0, 0], scale: [0.8, 0.8, 1, 0.8, 0.8] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute text-slate-400 z-0"
       >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
       </motion.div>

       {/* Approved state */}
       <motion.div 
          animate={{ opacity: [0, 0, 1, 1, 0], scale: [0.9, 0.9, 1, 1, 0.9], x: [20, 20, 0, 0, 20] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bg-white rounded-2xl shadow-xl border border-emerald-100 p-6 flex flex-col items-center w-40"
       >
          <div className="w-24 h-28 bg-emerald-50 rounded-xl mb-4 flex items-center justify-center border border-emerald-100/50">
             <div className="w-14 h-16 bg-emerald-200/50 rounded-lg"></div>
          </div>
          <div className="flex items-center gap-2 text-emerald-500 font-bold text-[13px]">
             <CheckCircle2 className="w-5 h-5" />
             Approved
          </div>
       </motion.div>
    </div>
  </IllustrationWrapper>
);

const PrintDeliveryIllustration = () => (
  <div className="w-full h-full bg-slate-50/50 rounded-[20px] overflow-hidden">
    <img 
      src="/faq-print.png" 
      alt="In ảnh và giao tận nơi" 
      className="w-full h-full object-cover"
    />
  </div>
);

const SecurityIllustration = () => (
  <div className="w-full h-full bg-slate-900 rounded-[20px] overflow-hidden">
    <img 
      src="/faq-security.png" 
      alt="Bảo mật dữ liệu tuyệt đối" 
      className="w-full h-full object-cover"
    />
  </div>
);

// --- Data ---

const faqs = [
  {
    question: "Tôi có cần ra tiệm chụp ảnh không?",
    answer: "Không. Chỉ cần một ảnh chụp bằng điện thoại tại nhà, PixaID sẽ tự động xóa nền, chỉnh sửa ánh sáng và căn chỉnh khuôn mặt theo đúng tiêu chuẩn.",
    illustration: SelfieIllustration
  },
  {
    question: "Tôi có thể dùng cho những loại giấy tờ nào?",
    answer: "PixaID hỗ trợ xử lý ảnh chuẩn cho hầu hết các loại giấy tờ cá nhân: Hộ chiếu (Passport), Visa các nước, Căn cước công dân, hồ sơ xin việc, bằng cấp và chứng chỉ.",
    illustration: DocumentIllustration
  },
  {
    question: "Ảnh của tôi có chắc đạt chuẩn ICAO không?",
    answer: "Có. AI của chúng tôi quét qua 15 điểm kiểm tra ICAO (tỷ lệ khuôn mặt, mắt nhìn thẳng, nền đồng nhất, không bóng đổ) để đảm bảo ảnh của bạn đạt chuẩn 100% khi nộp hồ sơ.",
    illustration: ICAOIllustration
  },
  {
    question: "Nếu ảnh không đạt thì sao?",
    answer: "Trường hợp hiếm hoi ảnh bị từ chối, hệ thống sẽ cảnh báo ngay lúc bạn upload. Chúng tôi cũng hỗ trợ chỉnh sửa lại hoàn toàn miễn phí cho đến khi bạn hài lòng.",
    illustration: RejectedApprovedIllustration
  },
  {
    question: "PixaID có in ảnh và giao tận nơi không?",
    answer: "Có. Bạn có thể chọn gói In & Giao hàng. Ảnh được in trên giấy ảnh chuyên dụng cao cấp chống nước, giữ màu trên 10 năm và giao tận cửa trong 1-2 ngày.",
    illustration: PrintDeliveryIllustration
  },
  {
    question: "Dữ liệu ảnh của tôi có được bảo mật không?",
    answer: "Tuyệt đối an toàn. Dữ liệu của bạn được mã hóa 256-bit trong suốt quá trình xử lý và sẽ tự động xóa vĩnh viễn khỏi máy chủ của chúng tôi sau khi bạn tải ảnh về.",
    illustration: SecurityIllustration
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const ActiveIllustration = faqs[activeIndex].illustration;

  return (
    <section className="py-24 md:py-32 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-slate-50/80 to-slate-100/50 relative overflow-hidden font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className="max-w-[1360px] mx-auto px-4 md:px-6 lg:px-8 relative z-10"
      >
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-[32px] md:text-[40px] font-bold text-[#0F172A] mb-2 leading-tight">
            Giải đáp trước khi bạn tạo ảnh
          </h2>
          <p className="text-[15px] md:text-[16px] text-[#475569] font-normal leading-relaxed max-w-[800px] mx-auto">
            Tìm hiểu về quy trình xử lý AI, tiêu chuẩn ICAO, in ảnh và chính sách bảo mật của PixaID.
          </p>
        </div>

        {/* Layout */}
        <div className="bg-white rounded-[24px] border border-gray-100 p-4 md:p-6 lg:p-6 lg:px-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            
            {/* Left: Accordion List */}
            <div className="lg:col-span-6 flex flex-col">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                
                return (
                  <div 
                    key={idx} 
                    className="relative cursor-pointer transition-all duration-300 ease-out overflow-hidden group pr-2 md:pr-4"
                    onClick={() => {
                      setOpenIndex(isOpen ? null : idx);
                      setActiveIndex(idx);
                    }}
                  >
                    {/* Divider line that spans the full width */}
                    {idx < faqs.length - 1 && (
                      <div className="absolute bottom-0 left-0 right-8 md:right-10 h-[1px] bg-gray-200 pointer-events-none"></div>
                    )}

                    <div className={`flex items-start justify-between w-full text-left focus:outline-none pb-4 md:pb-5 ${idx === 0 ? 'pt-1 md:pt-2' : 'pt-4 md:pt-5'}`}>
                      <span className="text-[16px] md:text-[17px] pr-4 leading-relaxed font-medium text-gray-900">
                        {faq.question}
                      </span>
                      
                      {/* Interactive Plus/Minus Icon */}
                      <div className="shrink-0 ml-4 mr-8 md:mr-10 relative mt-0.5">
                        <motion.div 
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
                          className={`w-[26px] h-[26px] rounded-full flex items-center justify-center transition-all duration-300 ${
                            isOpen 
                              ? 'border border-gray-400 text-gray-600 bg-white' 
                              : 'bg-[#0066FF] text-white'
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="w-3.5 h-3.5" strokeWidth={2} />
                          ) : (
                            <Plus className="w-4 h-4" strokeWidth={2.5} />
                          )}
                        </motion.div>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-0 pb-4 md:pb-5 text-[14.5px] md:text-[15px] text-gray-600 leading-relaxed">
                            <motion.p 
                              initial={{ y: -5, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ delay: 0.1, duration: 0.3 }}
                            >
                              {faq.answer}
                            </motion.p>
                            {/* Fake link for matching Image 1 exactly */}
                            <motion.div 
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.2 }}
                              className="mt-3 text-[#0066FF] font-medium text-[14.5px] flex items-center cursor-pointer hover:underline"
                            >
                              Tìm hiểu thêm <span className="ml-1 text-lg leading-none">→</span>
                            </motion.div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right: Interactive Preview */}
            <div className="lg:col-span-6 w-full relative h-full">
              {openIndex !== null && (
                <div className="w-full min-h-[300px] lg:absolute lg:inset-0 rounded-[20px] overflow-hidden relative lg:h-full">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIndex}
                      initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
                      transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <ActiveIllustration />
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

