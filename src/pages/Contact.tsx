import { useEffect, useState } from 'react';
import { Mail, MapPin, Phone, ArrowRight, X } from 'lucide-react';

export function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Support Section */}
      <div className="max-w-[1200px] mx-auto px-5 pt-[120px] pb-16 md:pt-[160px] md:pb-24 text-center">
        <h2 className="text-[28px] md:text-[34px] font-bold text-[#2d3748] uppercase tracking-normal mb-3">
          PIXAID SẴN SÀNG HỖ TRỢ BẠN
        </h2>
        <p className="text-[#4a5568] text-[17px] md:text-[19px] max-w-[850px] mx-auto mb-14 leading-[1.6] font-normal">
          Bạn đang cần tư vấn thêm về tính năng, báo giá dịch vụ, hướng dẫn sử dụng hoặc trở thành đối tác PixaID - chúng tôi luôn sẵn sàng kết nối cùng bạn
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {/* Card 1 */}
          <div className="bg-white border border-slate-100 p-8 shadow-sm flex flex-col h-full group hover:shadow-md transition-shadow relative">
            <div className="absolute left-0 top-8 bottom-8 w-1 bg-[#12aebc] rounded-r-md"></div>
            <h3 className="text-[20px] font-bold text-[#0f172a] uppercase tracking-wide mb-4 pl-4">Tư vấn giải pháp</h3>
            <p className="text-[#475569] text-[15px] leading-relaxed mb-8 flex-grow pl-4">
              Bạn cần tư vấn tích hợp API nhận diện khuôn mặt, chống giả mạo (liveness detection) hay xây dựng hệ thống eKYC riêng cho doanh nghiệp? Hãy để chuyên gia PixaID hỗ trợ bạn.
            </p>
            <div className="pl-4">
              <button onClick={() => setIsModalOpen(true)} className="inline-block px-6 py-2.5 border border-[#12aebc] text-[#12aebc] font-semibold text-[14px] uppercase rounded transition-colors hover:bg-[#12aebc] hover:text-white">
                Liên hệ tư vấn
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-slate-100 p-8 shadow-sm flex flex-col h-full group hover:shadow-md transition-shadow relative">
            <div className="absolute left-0 top-8 bottom-8 w-1 bg-rose-400 rounded-r-md"></div>
            <h3 className="text-[20px] font-bold text-[#0f172a] uppercase tracking-wide mb-4 pl-4">Hỗ trợ kỹ thuật</h3>
            <p className="text-[#475569] text-[15px] leading-relaxed mb-8 flex-grow pl-4">
              Đội ngũ kỹ sư của chúng tôi luôn trực tuyến để gỡ lỗi tích hợp API, giải đáp tài liệu kỹ thuật và đảm bảo hệ thống sinh trắc học của bạn vận hành xuyên suốt.
            </p>
            <div className="pl-4">
              <button onClick={() => setIsModalOpen(true)} className="inline-block px-6 py-2.5 border border-[#12aebc] text-[#12aebc] font-semibold text-[14px] uppercase rounded transition-colors hover:bg-[#12aebc] hover:text-white">
                Liên hệ hỗ trợ
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-slate-100 p-8 shadow-sm flex flex-col h-full group hover:shadow-md transition-shadow relative">
            <div className="absolute left-0 top-8 bottom-8 w-1 bg-[#1877F2] rounded-r-md"></div>
            <h3 className="text-[20px] font-bold text-[#0f172a] uppercase tracking-wide mb-4 pl-4">Hợp tác</h3>
            <p className="text-[#475569] text-[15px] leading-relaxed mb-8 flex-grow pl-4">
              PixaID luôn chào đón các đối tác chiến lược, nhà tích hợp hệ thống (SI) và báo chí cùng đồng hành để kiến tạo những giải pháp định danh an toàn hàng đầu.
            </p>
            <div className="pl-4">
              <button onClick={() => setIsModalOpen(true)} className="inline-block px-6 py-2.5 border border-[#12aebc] text-[#12aebc] font-semibold text-[14px] uppercase rounded transition-colors hover:bg-[#12aebc] hover:text-white">
                Liên hệ hợp tác
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Online Contact Section */}
      <div className="w-full relative py-20 overflow-hidden bg-gradient-to-br from-[#f0f9ff] via-[#e6f6f8] to-[#f0f9ff]">
        {/* Decorative elements */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#12aebc]/10 rounded-full blur-[100px] z-0 pointer-events-none"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#0068FF]/5 rounded-full blur-[100px] z-0 pointer-events-none"></div>

        <div className="max-w-[1000px] mx-auto px-5 text-center relative z-10">
          <h2 className="text-[28px] md:text-[36px] font-black text-[#0f172a] mb-4 tracking-tight">
            Kết nối trực tuyến với <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#12aebc] to-[#0068FF]">PixaID</span>
          </h2>
          <p className="text-[#475569] text-[16px] md:text-[18px] max-w-[850px] mx-auto mb-10 leading-relaxed">
            Chúng tôi hoạt động linh hoạt trên các nền tảng số để đảm bảo tốc độ phản hồi nhanh nhất.<br className="hidden md:block" />
            Đừng ngần ngại liên hệ nếu bạn cần hỗ trợ về tích hợp API và các giải pháp sinh trắc học.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mt-8 max-md:grid max-md:grid-cols-4 max-md:items-start max-md:gap-x-1 max-md:gap-y-0">
            {/* Zalo */}
            <a href="https://zalo.me/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-2 py-2 hover:-translate-y-1 transition-transform duration-300 max-md:flex-col max-md:gap-2 max-md:px-0">
              <div className="w-12 h-12 rounded-full bg-[#0068FF]/10 text-[#0068FF] flex items-center justify-center group-hover:bg-[#0068FF] group-hover:text-white group-hover:shadow-[0_4px_15px_rgb(0,104,255,0.3)] transition-all duration-300">
                <span className="text-[14px] font-black tracking-tighter">Zalo</span>
              </div>
              <div className="flex flex-col text-left max-md:items-center max-md:text-center">
                <span className="text-[15px] max-md:text-[13px] font-bold text-[#0f172a] leading-tight mb-0.5 group-hover:text-[#0068FF] transition-colors">Zalo Official</span>
                <span className="text-[13px] max-md:text-[11.5px] text-[#475569] leading-tight">Chat trực tiếp</span>
              </div>
            </a>
            
            {/* Facebook */}
            <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-2 py-2 hover:-translate-y-1 transition-transform duration-300 max-md:flex-col max-md:gap-2 max-md:px-0">
              <div className="w-12 h-12 rounded-full bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center group-hover:bg-[#1877F2] group-hover:text-white group-hover:shadow-[0_4px_15px_rgb(24,119,242,0.3)] transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </div>
              <div className="flex flex-col text-left max-md:items-center max-md:text-center">
                <span className="text-[15px] max-md:text-[13px] font-bold text-[#0f172a] leading-tight mb-0.5 group-hover:text-[#1877F2] transition-colors">Facebook</span>
                <span className="text-[13px] max-md:text-[11.5px] text-[#475569] leading-tight">Theo dõi tin tức</span>
              </div>
            </a>

            {/* TikTok */}
            <a href="https://tiktok.com/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-2 py-2 hover:-translate-y-1 transition-transform duration-300 max-md:flex-col max-md:gap-2 max-md:px-0">
              <div className="w-12 h-12 rounded-full bg-slate-200 text-[#0f172a] flex items-center justify-center group-hover:bg-[#0f172a] group-hover:text-white group-hover:shadow-[0_4px_15px_rgb(0,0,0,0.2)] transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
              </div>
              <div className="flex flex-col text-left max-md:items-center max-md:text-center">
                <span className="text-[15px] max-md:text-[13px] font-bold text-[#0f172a] leading-tight mb-0.5 group-hover:text-black transition-colors">TikTok</span>
                <span className="text-[13px] max-md:text-[11.5px] text-[#475569] leading-tight">Video hướng dẫn</span>
              </div>
            </a>

            {/* Gmail */}
            <a href="mailto:support@pixaid.vn" className="group flex items-center gap-3 px-2 py-2 hover:-translate-y-1 transition-transform duration-300 max-md:flex-col max-md:gap-2 max-md:px-0">
              <div className="w-12 h-12 rounded-full bg-[#EA4335]/10 text-[#EA4335] flex items-center justify-center group-hover:bg-[#EA4335] group-hover:text-white group-hover:shadow-[0_4px_15px_rgb(234,67,53,0.3)] transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
              </div>
              <div className="flex flex-col text-left max-md:items-center max-md:text-center">
                <span className="text-[15px] max-md:text-[13px] font-bold text-[#0f172a] leading-tight mb-0.5 group-hover:text-[#EA4335] transition-colors">Email Hỗ trợ</span>
                <span className="text-[13px] max-md:text-[11.5px] text-[#475569] leading-tight">Gửi yêu cầu</span>
              </div>
            </a>
          </div>
        </div>
      </div>
      
      {/* Contact Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-[500px] rounded-lg shadow-2xl p-6 md:p-8 animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="text-center mb-6">
              <h3 className="text-[22px] font-bold text-[#0f172a] mb-2">Liên hệ tư vấn Giải pháp PixaID</h3>
              <p className="text-[#475569] text-[14px]">Quý khách vui lòng điền đầy đủ thông tin, PixaID sẽ liên hệ bạn sớm nhất</p>
            </div>

            <form 
              className="space-y-3.5" 
              action="https://formspree.io/f/YOUR_FORMSPREE_ID" 
              method="POST" 
              onSubmit={async (e) => { 
                e.preventDefault(); 
                const form = e.currentTarget;
                
                // Nếu chưa có Formspree ID, báo lỗi giả lập để user biết cách cài đặt
                if (form.action.includes("YOUR_FORMSPREE_ID")) {
                  alert("Vui lòng thay YOUR_FORMSPREE_ID trong file Contact.tsx bằng ID thực tế của bạn để form có thể gửi mail.");
                  return;
                }

                try {
                  const response = await fetch(form.action, {
                    method: form.method,
                    body: new FormData(form),
                    headers: { 'Accept': 'application/json' }
                  });
                  if (response.ok) {
                    alert("Cảm ơn bạn! Yêu cầu của bạn đã được gửi thành công. Chúng tôi sẽ liên hệ lại sớm nhất.");
                    form.reset();
                    setIsModalOpen(false);
                  } else {
                    alert("Có lỗi xảy ra. Vui lòng thử lại sau.");
                  }
                } catch (error) {
                  alert("Có lỗi kết nối mạng. Vui lòng thử lại sau.");
                }
              }}
            >
              <input type="text" name="Họ tên" placeholder="Họ và Tên *" required className="w-full px-4 py-2.5 rounded bg-[#f8fafc] border border-slate-200 focus:outline-none focus:border-[#12aebc] focus:bg-white focus:ring-1 focus:ring-[#12aebc] transition-all placeholder:text-slate-400 text-[#0f172a] text-[14px]" />
              <input type="tel" name="Số điện thoại" placeholder="Phone *" required className="w-full px-4 py-2.5 rounded bg-[#f8fafc] border border-slate-200 focus:outline-none focus:border-[#12aebc] focus:bg-white focus:ring-1 focus:ring-[#12aebc] transition-all placeholder:text-slate-400 text-[#0f172a] text-[14px]" />
              <input type="email" name="Email" placeholder="E-mail *" required className="w-full px-4 py-2.5 rounded bg-[#f8fafc] border border-slate-200 focus:outline-none focus:border-[#12aebc] focus:bg-white focus:ring-1 focus:ring-[#12aebc] transition-all placeholder:text-slate-400 text-[#0f172a] text-[14px]" />
              <textarea name="Nội dung" placeholder="Chia sẻ thêm về nội dung cần được tư vấn *" required rows={3} className="w-full px-4 py-2.5 rounded bg-[#f8fafc] border border-slate-200 focus:outline-none focus:border-[#12aebc] focus:bg-white focus:ring-1 focus:ring-[#12aebc] transition-all placeholder:text-slate-400 text-[#0f172a] text-[14px] resize-none"></textarea>
              
              <div className="space-y-3 pt-2 pb-1">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input type="checkbox" name="Đồng ý Chính sách bảo mật" required className="mt-1 w-4 h-4 rounded border-slate-300 text-[#12aebc] focus:ring-[#12aebc] cursor-pointer" />
                  <span className="text-[13px] text-slate-600 group-hover:text-slate-800 transition-colors">
                    Tôi đã xem và đồng ý <a href="#" className="text-[#12aebc] hover:underline font-medium">Chính sách bảo mật của PixaID</a> *
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input type="checkbox" name="Đồng ý Điều khoản dịch vụ" required className="mt-1 w-4 h-4 rounded border-slate-300 text-[#12aebc] focus:ring-[#12aebc] cursor-pointer" />
                  <span className="text-[13px] text-slate-600 group-hover:text-slate-800 transition-colors">
                    Tôi đã xem và đồng ý <a href="#" className="text-[#12aebc] hover:underline font-medium">Điều khoản dịch vụ của PixaID</a> *
                  </span>
                </label>
              </div>

              <button type="submit" className="w-full mt-6 bg-[#12aebc] text-white font-bold text-[15px] py-3 rounded hover:bg-[#0e909d] transition-colors shadow-md shadow-[#12aebc]/20">
                Đăng Ký Tư Vấn
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
