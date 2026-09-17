import { useEffect, useState } from 'react';


export function Team() {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#f8fafc] min-h-screen pt-[130px] pb-20 font-sans relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-[80px] left-[5%] opacity-30 pointer-events-none hidden md:block">
        <div className="grid grid-cols-4 gap-3">
          {Array.from({length: 16}).map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>)}
        </div>
      </div>
      <div className="absolute top-[80px] left-[-50px] w-[250px] h-[250px] bg-slate-200/50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-[60px] right-[5%] w-[200px] h-[200px] bg-slate-200/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <h1 className="text-[36px] md:text-[46px] font-extrabold text-[#0f172a] tracking-tight mb-2">
            Nhà sáng lập <span className="text-[#12aebc]">PixaID</span>
          </h1>
          <p className="text-[15.5px] md:text-[16px] text-[#475569] leading-[1.7] max-w-[650px] mx-auto">
            Khác biệt của chúng tôi không đến từ một đội ngũ đông đảo, 
            <br className="hidden sm:block" />
            mà đến từ sự <span className="text-[#12aebc] font-bold">tập trung cao độ</span> và <span className="text-[#12aebc] font-bold">trách nhiệm tuyệt đối</span> của người đứng đầu.
          </p>
        </div>

        {/* Founder Card */}
        <div className="bg-white rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col md:flex-row border border-slate-100">
          
          {/* Left: Image Container - Full Bleed */}
          <div className="w-full md:w-[42%] relative min-h-[400px] md:min-h-full bg-[#061e2e] overflow-hidden shrink-0">
            
            {/* The actual image or elegant fallback */}
            {!imgError ? (
              <img 
                src="/101.png" 
                alt="Lê Xuân Dũng - Founder PixaID" 
                className="absolute inset-0 w-full h-full object-cover object-center"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                {/* Concentric circles for fallback */}
                <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] aspect-square border border-white/5 rounded-full pointer-events-none"></div>
                <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square border border-white/5 rounded-full pointer-events-none"></div>

                <div className="w-32 h-32 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl flex items-center justify-center mb-8 relative z-10">
                  <div className="absolute inset-0 rounded-full border-t border-white/20 rotate-45"></div>
                  <span className="text-4xl font-light tracking-[0.2em] ml-2 text-white/90">LXD</span>
                </div>
                <div className="h-px w-10 bg-[#12aebc] mb-5 relative z-10"></div>
                <p className="text-[12px] font-bold tracking-[0.3em] text-white/60 uppercase relative z-10">Visionary</p>
              </div>
            )}
          </div>

          {/* Right: Content Container */}
          <div className="w-full md:w-[58%] p-8 sm:px-10 sm:py-8 md:px-14 md:pt-10 md:pb-8 flex flex-col justify-center bg-white relative">
            
            <div className="mb-5 relative">
              {/* Quote Icon */}
              <span className="text-[70px] text-[#12aebc] font-serif leading-[0.5] h-6 block mb-3 select-none">“</span>
              <h3 className="text-[20px] md:text-[21px] font-bold text-[#111827] leading-[1.4]">
                Một tổ chức tinh gọn có thể tập trung sâu hơn, phản ứng nhanh hơn và giải quyết những bài toán phức tạp hiệu quả hơn.
              </h3>
            </div>
            
            <div className="space-y-3 text-[13.5px] md:text-[14px] text-[#4b5563] leading-[1.7] mb-8">
              <p>
                Đó là niềm tin mãnh liệt khiến tôi quyết định thành lập <strong>PixaID</strong>. Xuất phát từ sự thấu hiểu nhu cầu thực tế của các doanh nghiệp, tổ chức khi phải xử lý hàng ngàn ảnh hồ sơ mỗi ngày một cách thủ công mỗi đợt tuyển dụng hay nộp hồ sơ thẩm định.
              </p>
              <p>
                Khác với những nền tảng công nghệ khác, tại PixaID, mọi thuật toán AI, mọi đường nét giao diện đều được tôi <strong>trực tiếp tinh chỉnh và giám sát</strong>. Sứ mệnh của chúng tôi không chỉ là tạo ra sản phẩm tốt, mà là giải quyết đúng vấn đề, mang lại chất lượng tuyệt đối cho từng bức ảnh.
              </p>
              <p>
                PixaID không chỉ cung cấp một công cụ xử lý ảnh.<br/>Tôi ở đây để mang đến sự an tâm tuyệt đối, giúp bạn loại bỏ rủi ro hồ sơ bị từ chối và tối ưu hóa toàn bộ quy trình thẩm định.
              </p>
            </div>

            <div className="pt-5 border-t border-slate-100 flex flex-row items-center justify-between">
              <div>
                <h4 className="text-[17px] font-extrabold text-[#111827] mb-0.5 tracking-tight">Lê Xuân Dũng</h4>
                <p className="text-[#12aebc] font-bold text-[11px] uppercase tracking-wider">FOUNDER & CEO</p>
              </div>
              
              <div className="flex gap-2">
                <a href="#" className="w-[34px] h-[34px] rounded-full border border-slate-200 flex items-center justify-center text-[#12aebc] hover:bg-[#12aebc] hover:text-white hover:border-[#12aebc] transition-colors" title="Theo dõi TikTok">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
                <a href="#" className="w-[34px] h-[34px] rounded-full border border-slate-200 flex items-center justify-center text-[#12aebc] hover:bg-[#12aebc] hover:text-white hover:border-[#12aebc] transition-colors" title="Kết nối Facebook">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>



      </div>
    </div>
  );
}
