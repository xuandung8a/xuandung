import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, Home, CreditCard, QrCode, Wallet, ShieldCheck, 
  ShoppingCart, Check, MoreHorizontal, Plus, Minus, Headphones, 
  MessageCircle, Shield, CheckCircle2, Lock, ArrowRight, Download
} from 'lucide-react';

const CYCLING_WORDS = [
  'chuyển khoản ngân hàng',
  'mã QR nhanh chóng',
  'thẻ quốc tế Visa/Master',
  'ví điện tử MoMo, ZaloPay',
];

const faqs = [
  { q: 'Thanh toán không thành công phải làm gì?', a: 'Kiểm tra lại số dư tài khoản, hạn mức giao dịch hoặc liên hệ ngân hàng. Nếu vấn đề vẫn tiếp diễn, vui lòng thử phương thức khác.' },
  { q: 'Tôi có thể kiểm tra lịch sử thanh toán ở đâu?', a: 'Bạn có thể xem toàn bộ lịch sử giao dịch và biên lai trong mục "Quản lý tài khoản" > "Lịch sử giao dịch".' },
  { q: 'Tôi đã thanh toán nhưng đơn hàng chưa được cập nhật?', a: 'Hệ thống ngân hàng có thể mất vài phút đồng bộ. Nếu sau 15 phút chưa cập nhật, vui lòng liên hệ CSKH kèm biên lai.' },
  { q: 'Tôi nhập sai thông tin thanh toán thì phải làm gì?', a: 'Đối với chuyển khoản, nếu nhập sai nội dung, giao dịch cần tra soát thủ công. Hãy liên hệ hỗ trợ ngay lập tức.' },
  { q: 'Tôi bị trừ tiền nhưng chưa nhận được ảnh?', a: 'Vui lòng kiểm tra mục "Đơn hàng của tôi". Nếu trạng thái là "Đã thanh toán" nhưng chưa có ảnh, hệ thống đang xử lý.' },
  { q: 'Mất bao lâu để hệ thống xác nhận thanh toán?', a: 'Thanh toán qua QR Code, Ví điện tử hoặc Thẻ thường được xác nhận ngay lập tức (dưới 1 phút).' },
  { q: 'Thanh toán có được hoàn tiền không?', a: 'Thanh toán trực tuyến chưa mở nên hiện chưa phát sinh giao dịch. Điều kiện hoàn tiền sẽ được công bố khi mở bán.' },
];

export function PaymentSupport() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setWordIndex(i => (i + 1) % CYCLING_WORDS.length);
        setFade(true);
      }, 350);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white min-h-screen font-sans text-[#334155] selection:bg-[#2563eb]/20">
      {/* Spacer for fixed header */}
      <div className="pt-[80px] lg:pt-[100px]"></div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .word-in  { animation: slideUp 0.4s cubic-bezier(.22,1,.36,1) forwards; }
        .word-out { opacity: 0; transform: translateY(-6px); transition: all 0.3s ease; }
        .hero-trust-item { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #64748b; }
        .hero-trust-dot  { width: 4px; height: 4px; border-radius: 50%; background: #cbd5e1; }
      `}</style>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[13px] text-slate-500 mb-6 max-md:hidden">
          <Link to="/" className="hover:text-blue-600 transition-colors">Trang chủ</Link>
          <ChevronRight size={13} />
          <Link to="/huong-dan-chup-anh" className="hover:text-blue-600 transition-colors">Hỗ trợ</Link>
          <ChevronRight size={13} />
          <span className="text-slate-800 font-medium">Hỗ trợ thanh toán</span>
        </div>



        {/* Payment Methods */}
        <section id="phuong-thuc" className="mb-24 relative">
          
          {/* Decorative Dots - Left */}
          <div className="hidden lg:block absolute left-[-60px] top-10 opacity-30 pointer-events-none">
            <div className="grid grid-cols-3 gap-2.5">
              {[...Array(15)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
              ))}
            </div>
          </div>

          {/* Decorative Dots - Right */}
          <div className="hidden lg:block absolute right-[-40px] bottom-10 opacity-30 pointer-events-none">
            <div className="grid grid-cols-3 gap-2.5">
              {[...Array(15)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
              ))}
            </div>
          </div>

          <div className="text-center mb-16 flex flex-col items-center relative z-10">
            <div className="flex items-center gap-6 mb-6">
              <div className="h-[1px] w-12 sm:w-16 bg-blue-200"></div>
              <div className="bg-[#4f80ff] text-white text-[13px] font-semibold px-5 py-1.5 rounded-full shadow-sm tracking-wide">
                Phương thức thanh toán
              </div>
              <div className="h-[1px] w-12 sm:w-16 bg-blue-200"></div>
            </div>
            <h2 className="text-[36px] sm:text-[42px] lg:text-[48px] font-black text-[#0f172a] mb-5 tracking-tight">
              Phương thức <span className="text-[#4f80ff]">thanh toán</span>
            </h2>
            <p className="text-slate-500 text-[15.5px] max-w-[500px]">PixaID hỗ trợ nhiều phương thức thanh toán nhanh chóng, tiện lợi và an toàn.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5 relative z-10 max-md:grid max-md:grid-cols-5 max-md:gap-1.5">
            {[
              {
                id: '01',
                title: 'Chuyển khoản ngân hàng',
                desc: 'Chuyển khoản qua tài khoản ngân hàng nội địa nhanh chóng.',
                icon: Home,
                color: 'bg-[#2563eb]',
                dotColor: 'bg-[#60a5fa]',
                dot1Pos: 'top-1 -right-3 w-1.5 h-1.5',
                dot2Pos: 'bottom-2 -right-4 w-1 h-1',
              },
              {
                id: '02',
                title: 'QR Code',
                desc: 'Quét mã QR để thanh toán nhanh qua ứng dụng ngân hàng.',
                icon: QrCode,
                color: 'bg-[#a855f7]',
                dotColor: 'bg-[#c084fc]',
                dot1Pos: '-top-1 -right-3 w-1.5 h-1.5',
                dot2Pos: 'top-5 -right-5 w-1 h-1',
              },
              {
                id: '03',
                title: 'Ví điện tử',
                desc: 'Thanh toán qua các ví điện tử phổ biến như MoMo, ZaloPay, v.v.',
                icon: Wallet,
                color: 'bg-[#f43f5e]',
                dotColor: 'bg-[#fb7185]',
                dot1Pos: '-top-1 -right-3 w-1 h-1',
                dot2Pos: 'bottom-4 -right-4 w-1.5 h-1.5',
              },
              {
                id: '04',
                title: 'Thanh toán trực tuyến',
                desc: 'Thanh toán bằng thẻ ATM, Visa, MasterCard, JCB, v.v.',
                icon: CreditCard,
                color: 'bg-[#10b981]',
                dotColor: 'bg-[#34d399]',
                dot1Pos: '-top-2 right-0 w-1.5 h-1.5',
                dot2Pos: 'top-3 -right-3 w-1 h-1',
              },
              {
                id: '05',
                title: 'Các phương thức khác',
                desc: 'Hỗ trợ thêm nhiều phương thức khác theo nhu cầu.',
                icon: MoreHorizontal,
                color: 'bg-[#7c3aed]',
                dotColor: 'bg-[#a78bfa]',
                dot1Pos: '-top-2 -right-1 w-1.5 h-1.5',
                dot2Pos: 'top-4 -right-4 w-1 h-1',
              }
            ].map((method) => (
              <div key={method.id} className="relative flex flex-col h-full max-md:h-auto max-md:min-w-0 max-md:items-center max-md:text-center bg-white border border-slate-100 rounded-[24px] max-md:rounded-[14px] p-6 max-md:px-1 max-md:py-3 sm:p-7 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_-10px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300">
                
                {/* Top Icon Area */}
                <div className="relative mb-8 max-md:mb-2 w-fit">
                  <div className={`w-[54px] h-[54px] max-md:w-9 max-md:h-9 max-md:rounded-[12px] rounded-[18px] text-white flex items-center justify-center ${method.color} shadow-sm`}>
                    <method.icon size={26} strokeWidth={2} className="max-md:w-[18px] max-md:h-[18px]" />
                  </div>
                  {/* Floating Dots */}
                  <div className={`absolute rounded-full ${method.dotColor} opacity-90 ${method.dot1Pos}`}></div>
                  <div className={`absolute rounded-full ${method.dotColor} opacity-70 ${method.dot2Pos}`}></div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-bold text-[#0f172a] text-[16px] max-md:text-[10.5px] max-md:leading-tight mb-3 max-md:mb-0 max-md:[overflow-wrap:anywhere]">{method.title}</h3>
                  <p className="text-[14px] text-slate-500 leading-relaxed pr-2 max-md:hidden">{method.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Guide Steps */}
        <section className="mb-24 relative overflow-hidden">
          <div className="text-center mb-16 px-4 md:px-0 max-w-5xl mx-auto flex flex-col items-center">
            <h2 className="text-[32px] sm:text-[36px] font-black text-[#0f172a] mb-3 tracking-tight">Hướng dẫn thanh toán</h2>
            <p className="text-slate-500 text-[15.5px] leading-relaxed max-w-[500px]">Thực hiện thanh toán đơn hàng PixaID chỉ với 4 bước đơn giản.</p>
          </div>
          
          <div className="relative max-w-5xl mx-auto px-4 max-md:px-2 sm:px-8">
            
            {/* The glowing horizontal line (hidden on mobile) */}
            <div className="hidden md:block absolute top-[58px] left-[12%] right-[12%] h-[6px] bg-gradient-to-r from-blue-50/50 via-[#dbeafe] to-blue-50/50 rounded-full z-0 overflow-hidden shadow-[inset_0_1px_3px_rgba(0,0,0,0.05)] border border-white/50">
               <div className="absolute inset-0 w-full h-[2px] top-1/2 -translate-y-1/2 border-t-[2px] border-dashed border-blue-300/60"></div>
            </div>
            
            <div className="grid grid-cols-4 gap-12 max-md:gap-x-1.5 max-md:gap-y-0 md:gap-4 relative z-10">
              
              {[
                { icon: ShoppingCart, num: '01', title: 'Tạo đơn hàng', desc: 'Chọn loại ảnh và dịch vụ cần sử dụng.' },
                { icon: CreditCard, num: '02', title: 'Chọn phương thức thanh toán', desc: 'Lựa chọn phương thức thanh toán phù hợp.' },
                { icon: CheckCircle2, num: '03', title: 'Hoàn tất thanh toán', desc: 'Thực hiện giao dịch theo hướng dẫn.' },
                { icon: Download, num: '04', title: 'Nhận kết quả', desc: 'Hệ thống xác nhận thanh toán và xử lý đơn hàng.' }
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center group cursor-default">
                  
                  {/* The Neumorphic Glass Circle */}
                  <div className="relative w-[116px] h-[116px] max-md:w-[64px] max-md:h-[64px] rounded-full bg-gradient-to-br from-white to-[#f1f5f9] border-[1.5px] border-white shadow-[6px_6px_16px_rgba(203,213,225,0.5),-6px_-6px_16px_rgba(255,255,255,1),inset_2px_2px_4px_rgba(255,255,255,0.8),inset_-2px_-2px_4px_rgba(203,213,225,0.3)] flex items-center justify-center mb-6 z-10 hover:-translate-y-1 transition-transform duration-300">
                    
                    {/* Inner glowing ring */}
                    <div className="w-[84px] h-[84px] max-md:w-[46px] max-md:h-[46px] rounded-full bg-white shadow-[inset_0px_0px_10px_rgba(148,163,184,0.1),0_4px_10px_rgba(0,0,0,0.04)] border-[3px] border-[#eff6ff] flex items-center justify-center relative overflow-hidden group-hover:border-blue-100 transition-colors duration-500">
                        {/* Soft blue glow inside */}
                        <div className="absolute inset-0 shadow-[inset_0_0_15px_rgba(59,130,246,0.2)] opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        {/* Icon */}
                        <step.icon size={36} strokeWidth={1.5} className="max-md:w-5 max-md:h-5 text-slate-600 drop-shadow-[0_4px_4px_rgba(0,0,0,0.08)] group-hover:text-blue-600 transition-all duration-500 group-hover:scale-110 relative z-10" />
                    </div>

                    {/* Number Badge */}
                    <div className="absolute top-[4px] left-[2px] w-[28px] h-[28px] max-md:top-0 max-md:left-0 max-md:w-[20px] max-md:h-[20px] max-md:text-[10px] bg-gradient-to-br from-[#1e40af] to-[#2563eb] rounded-full border-2 border-white shadow-[0_2px_5px_rgba(0,0,0,0.2)] flex items-center justify-center text-white text-[12px] font-bold z-20">
                      {step.num}
                    </div>
                  </div>
                  
                  <h3 className="text-[16px] max-md:text-[12px] max-md:leading-tight font-bold text-[#0f172a] mb-2 max-md:mb-1">{step.title}</h3>
                  <p className="text-[13.5px] max-md:text-[11px] text-slate-500 max-w-[180px] max-md:max-w-none leading-relaxed max-md:leading-snug">{step.desc}</p>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-[32px] sm:text-[40px] font-black text-[#0f172a] mb-5 tracking-tight">Các vấn đề thường gặp</h2>
            <p className="text-slate-500 text-[16px] sm:text-[17px] max-w-[600px] mx-auto leading-relaxed">Những câu hỏi phổ biến liên quan đến quá trình giao dịch và thanh toán trên hệ thống PixaID.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-0 max-w-5xl mx-auto px-4 md:px-8">
            <div className="flex flex-col">
              {faqs.slice(0, 4).map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={i} className="border-b border-slate-200/70 py-6">
                    <button 
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full flex justify-between items-start text-left group"
                    >
                      <span className="text-[17px] sm:text-[18px] font-semibold text-[#0f172a] pr-8 group-hover:text-blue-600 transition-colors leading-snug">
                        {faq.q}
                      </span>
                      <span className="shrink-0 mt-0.5 text-slate-400 group-hover:text-blue-600 transition-colors">
                        <Plus size={20} strokeWidth={2} className={`transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isOpen ? 'rotate-45 text-blue-600' : ''}`} />
                      </span>
                    </button>
                    <div className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isOpen ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                      <p className="text-slate-500 text-[15px] leading-relaxed max-w-[95%]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="flex flex-col">
              {faqs.slice(4).map((faq, i) => {
                const index = i + 4;
                const isOpen = openFaq === index;
                return (
                  <div key={index} className="border-b border-slate-200/70 py-6">
                    <button 
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex justify-between items-start text-left group"
                    >
                      <span className="text-[17px] sm:text-[18px] font-semibold text-[#0f172a] pr-8 group-hover:text-blue-600 transition-colors leading-snug">
                        {faq.q}
                      </span>
                      <span className="shrink-0 mt-0.5 text-slate-400 group-hover:text-blue-600 transition-colors">
                        <Plus size={20} strokeWidth={2} className={`transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isOpen ? 'rotate-45 text-blue-600' : ''}`} />
                      </span>
                    </button>
                    <div className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isOpen ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                      <p className="text-slate-500 text-[15px] leading-relaxed max-w-[95%]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Support CTA */}
        <section className="bg-[#f8fafc] rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row gap-10 items-center border border-slate-100 max-w-4xl mx-auto">
          
          {/* Left: Illustration */}
          <div className="md:w-[40%] flex justify-center relative">
            <div className="relative w-32 h-32">
              <Headphones size={120} strokeWidth={1.5} className="text-blue-600" />
              <div className="absolute bottom-4 right-0 bg-blue-500 rounded-full p-2 border-4 border-[#f8fafc]">
                <MessageCircle size={24} className="text-white" fill="currentColor" />
              </div>
            </div>
          </div>

          {/* Right: Text & Button */}
          <div className="md:w-[60%] text-center md:text-left">
            <h3 className="text-[24px] sm:text-[28px] font-bold text-[#0f172a] mb-3">Gặp vấn đề với thanh toán?</h3>
            <p className="text-slate-600 text-[15px] mb-8 leading-relaxed pr-4">Đội ngũ hỗ trợ của PixaID luôn sẵn sàng giải đáp và xử lý mọi vấn đề liên quan đến giao dịch của bạn một cách nhanh chóng nhất.</p>
            <Link to="/lien-he" className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 text-white font-bold text-[15px] rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 hover:shadow-blue-500/30">
              Liên hệ bộ phận CSKH
            </Link>
          </div>
          
        </section>

        {/* Footer Note */}
        <div className="mt-8 flex items-center justify-center gap-2 text-slate-500 text-[13px]">
          <ShieldCheck size={16} />
          <span>PixaID cam kết bảo mật thông tin và an toàn giao dịch cho mọi khách hàng.</span>
        </div>

      </main>
    </div>
  );
}
