import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home, Clock, User, Eye, HelpCircle, MessageCircleQuestion, Headphones, ArrowRight } from 'lucide-react';
import { faqData } from '../data/faqData';

export function FAQ() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#f2f5f8] min-h-screen font-sans text-[#333] selection:bg-[#42b8c3]/20">
      
      {/* 1. Header Spacer */}
      <div className="pt-[100px] lg:pt-[120px]"></div>

      {/* 2. Document Layout */}
      <main className="max-w-[950px] mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        
        {/* WHITE BOARD CONTAINER */}
        <div className="bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100 p-6 sm:px-8 sm:py-6 md:px-10 md:py-8 font-sans">
        
          {/* Blog Header Section */}
          <div className="relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2.5 text-[14px] mb-5">
              <Link to="/" className="bg-[#f1f5f9] p-1.5 rounded-md text-[#334155] hover:bg-[#e2e8f0] transition-colors">
                <Home size={15} strokeWidth={2.5} />
              </Link>
              <span className="text-slate-400 text-[13px] font-medium">&gt;</span>
              <span className="bg-[#e0f4f5] px-3.5 py-1 rounded-full text-[#1b8c90] text-[13.5px] font-medium leading-none flex items-center h-[26px]">Trợ giúp</span>
            </div>

            {/* Title */}
            <h1 className="text-[26px] sm:text-[30px] font-extrabold text-[#0f172a] leading-snug mb-3">
              Câu hỏi thường gặp trên PixaID
            </h1>

            {/* Metadata */}
            <div className="flex flex-wrap max-md:flex-nowrap max-md:whitespace-nowrap max-md:justify-between items-center text-[13.5px] max-md:text-[11.5px] text-[#475569] font-medium mb-6">
              <div className="flex items-center gap-1.5 max-md:gap-1">
                <Clock size={15} strokeWidth={2.5} className="text-[#1b8c90]" />
                <span><span className="max-md:hidden">Cập nhật: </span>18/08/2026</span>
              </div>
              <span className="text-slate-300 mx-3.5 max-md:mx-1">|</span>
              <div className="flex items-center gap-1.5 max-md:gap-1">
                <User size={15} fill="currentColor" strokeWidth={1.5} className="text-[#1b8c90]" />
                <span className="text-[#475569] hover:text-[#1b8c90] cursor-pointer transition-colors">Ban Quản Trị</span>
              </div>
              <span className="text-slate-300 mx-3.5 max-md:mx-1">|</span>
              <div className="flex items-center gap-1.5 max-md:gap-1">
                <Eye size={16} strokeWidth={2.5} className="text-[#1b8c90]" />
                <span>24,152<span className="max-md:hidden"> lượt xem</span></span>
              </div>
            </div>
          </div>

          {/* Banner Area */}
          <div className="w-full relative rounded-2xl overflow-hidden mb-10 py-8 sm:py-10 px-6 bg-gradient-to-br from-[#eaf7f8] via-[#f6fcfc] to-[#e4f4f5] border border-teal-50 shadow-[0_2px_15px_rgba(40,156,160,0.06)] flex flex-col items-center justify-center text-center">
            {/* Abstract Decorative Elements */}
            <div className="absolute top-[-20%] left-[-10%] w-[40%] aspect-square rounded-full bg-gradient-to-tr from-[#c8eaeb]/40 to-transparent blur-2xl pointer-events-none"></div>
            <div className="absolute bottom-[-30%] right-[-5%] w-[50%] aspect-square rounded-full bg-gradient-to-bl from-[#bce4e5]/40 to-transparent blur-2xl pointer-events-none"></div>
            
            {/* Dot Pattern - Left */}
            <div className="absolute top-8 left-8 w-16 h-16 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1b8c90 2px, transparent 2px)', backgroundSize: '12px 12px' }}></div>
            {/* Dot Pattern - Right */}
            <div className="absolute bottom-8 right-8 w-16 h-16 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1b8c90 2px, transparent 2px)', backgroundSize: '12px 12px' }}></div>

            <div className="relative z-10 flex flex-col items-center">
              {/* Icon Badge */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#1b8c90] rounded-full flex items-center justify-center shadow-[0_0_0_6px_rgba(188,228,229,0.4)] mb-5">
                <HelpCircle className="w-7 h-7 sm:w-8 sm:h-8 text-white" strokeWidth={1.5} />
              </div>
              
              <h2 className="text-xl sm:text-2xl md:text-[32px] font-extrabold text-[#0f172a] tracking-tight mb-2">
                CÂU HỎI THƯỜNG GẶP
              </h2>
              
              <p className="text-[14.5px] sm:text-[15px] text-[#475569] max-w-md mx-auto leading-relaxed">
                Tổng hợp những thắc mắc phổ biến của khách hàng và câu trả lời chi tiết từ PixaID.
              </p>
            </div>
          </div>

          <div className="text-[16px] leading-[1.7] text-[#111]">
            <p className="mb-4 text-[#334155]">
              Để giúp bạn có trải nghiệm tốt nhất, PixaID đã tổng hợp các câu hỏi thường gặp nhất trong quá trình sử dụng dịch vụ. Nếu bạn không tìm thấy câu trả lời, đừng ngần ngại <Link to="/lien-he" className="text-[#1b8c90] font-bold hover:underline">liên hệ với chúng tôi</Link>!
            </p>

            {faqData.map((category, index) => (
              <div key={category.id}>
                <h3 className="text-[18px] font-bold mt-10 mb-4 text-[#0F172A]">
                  {index + 1}. {category.name}
                </h3>
                <ul className="space-y-5 mb-8">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="relative pl-5 text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:bg-[#2563EB] before:rounded-full">
                      <strong className="text-[#1E293B] font-semibold">{item.question}</strong><br/>
                      <span className="text-[#333]">{item.answer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Support CTA Box */}
          <div className="mt-14 relative overflow-hidden bg-white border border-slate-200/80 rounded-[20px] px-6 py-6 sm:py-8 flex flex-col items-center text-center shadow-[0_2px_20px_rgba(0,0,0,0.02)] max-w-[700px] mx-auto">
            
            {/* Background Decorations */}
            <div className="absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-gradient-to-tr from-[#eaf6f7] to-transparent opacity-60 pointer-events-none"></div>
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-bl from-[#eaf6f7] to-transparent opacity-60 pointer-events-none"></div>
            
            {/* Dot Pattern - Top Left */}
            <div className="absolute top-6 left-6 w-12 h-12 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1b8c90 2px, transparent 2px)', backgroundSize: '12px 12px' }}></div>
            {/* Dot Pattern - Bottom Right */}
            <div className="absolute bottom-6 right-6 w-12 h-12 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1b8c90 2px, transparent 2px)', backgroundSize: '12px 12px' }}></div>

            {/* Icon Badge */}
            <div className="relative mb-4 mt-1">
              {/* Decorative dashes (sparkles) */}
              <svg className="absolute -top-3 -left-3 w-5 h-5 text-[#1b8c90] opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 10l-2-2" />
                <path d="M9 4v-3" />
                <path d="M14 6l2-2" />
              </svg>
              
              <div className="w-12 h-12 bg-[#1b8c90] rounded-full flex items-center justify-center text-white ring-[5px] ring-[#f0f9fa] shadow-sm">
                <MessageCircleQuestion size={22} strokeWidth={1.5} />
              </div>
            </div>

            <h4 className="text-[19px] sm:text-[22px] font-extrabold text-[#0f172a] mb-2">
              Không tìm thấy câu trả lời?
            </h4>
            
            <p className="text-[14px] sm:text-[14.5px] text-[#475569] mb-5 max-w-[450px]">
              Đội ngũ <strong className="text-[#1b8c90] font-bold">PixaID</strong> luôn sẵn sàng hỗ trợ bạn giải đáp mọi thắc mắc.
            </p>
            
            <Link to="/lien-he" className="relative z-10 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13.5px] font-bold text-white bg-[#1b8c90] rounded-full hover:bg-[#15797d] transition-colors shadow-[0_4px_12px_rgba(27,140,144,0.25)] hover:shadow-[0_6px_16px_rgba(27,140,144,0.35)] hover:-translate-y-0.5">
              <Headphones size={15} strokeWidth={2.5} />
              Liên hệ hỗ trợ
              <span className="w-[1px] h-3.5 bg-white/30 mx-1"></span>
              <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
          </div>

        </div> {/* END WHITE BOARD */}
      </main>

    </div>
  );
}
