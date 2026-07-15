import { motion } from 'framer-motion';
import { Check, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';

export function PricingCards() {
  const plans = [
    {
      name: "Cơ bản",
      desc: "Dành cho cá nhân cần một ảnh duy nhất.",
      price: "Miễn phí",
      features: ["Tạo 1 ảnh", "Độ phân giải tiêu chuẩn", "Xóa nền cơ bản", "Xuất có đóng dấu mờ"],
      missing: ["Kiểm định ICAO", "Xử lý ưu tiên"],
      cta: "Bắt đầu ngay",
      popular: false
    },
    {
      name: "Chuyên nghiệp",
      desc: "Hoàn hảo cho hồ sơ xin visa và hộ chiếu.",
      price: "120k",
      period: "/ảnh",
      features: ["Tạo 5 ảnh", "Độ phân giải cao 300 DPI", "Thay phông nền nâng cao", "Kiểm tra chuẩn ICAO đầy đủ", "Bản in dàn trang sẵn"],
      missing: [],
      cta: "Mua ngay",
      popular: true
    },
    {
      name: "Doanh nghiệp",
      desc: "Dành cho các đại lý nhỏ và đội ngũ nhân sự.",
      price: "1.2M",
      period: "/tháng",
      features: ["Tạo 100 ảnh/tháng", "Truy cập API (Giới hạn lượt)", "Quản lý nhóm", "Hỗ trợ ưu tiên", "Tùy chỉnh màu phông nền"],
      missing: [],
      cta: "Bắt đầu dùng thử",
      popular: false
    },
    {
      name: "Tổ chức",
      desc: "Dành cho các tổ chức quy mô lớn.",
      price: "Liên hệ",
      features: ["Tạo ảnh không giới hạn", "Truy cập API không giới hạn", "Quản lý tài khoản riêng", "Huấn luyện AI theo yêu cầu", "Cam kết chất lượng SLA", "Triển khai tại máy chủ nội bộ"],
      missing: [],
      cta: "Liên hệ kinh doanh",
      popular: false
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden z-10 border-b border-white/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground mb-6">
            Bảng giá đơn giản, minh bạch.
          </h2>
          <p className="text-[17px] text-slate-500 font-medium">
            Dù bạn cần một ảnh hộ chiếu hay hàng triệu lượt xác thực thẻ mỗi tháng, chúng tôi đều có gói phù hợp cho bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative flex flex-col p-8 rounded-3xl backdrop-blur-3xl transition-all duration-300 ${plan.popular ? 'bg-slate-900 border border-slate-700 shadow-[0_20px_60px_rgba(41,98,255,0.2)] scale-100 xl:scale-105 z-10' : 'glass-card hover:border-blue-200 hover:shadow-[0_12px_40px_rgba(59,130,246,0.1)]'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-secondary rounded-full text-[11px] font-black text-white uppercase tracking-widest shadow-[0_8px_16px_rgba(41,98,255,0.4)]">
                  Phổ biến nhất
                </div>
              )}
              
              <div className={`text-xl font-black mb-2 ${plan.popular ? 'text-white' : 'text-foreground'}`}>
                {plan.name}
              </div>
              <div className={`text-[13px] font-medium mb-8 h-10 ${plan.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                {plan.desc}
              </div>
              
              <div className="mb-8">
                <span className={`text-5xl font-black tracking-tighter ${plan.popular ? 'text-white' : 'text-foreground'}`}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className={`text-[15px] font-semibold ml-1 ${plan.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                    {plan.period}
                  </span>
                )}
              </div>
              
              <Button 
                className={`w-full rounded-full h-12 text-[15px] font-bold mb-8 transition-all ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-[0_4px_14px_rgba(41,98,255,0.4)] border-0 hover:shadow-[0_6px_20px_rgba(41,98,255,0.6)]' 
                    : 'glass bg-white/50 text-foreground hover:bg-white border-slate-200'
                }`}
              >
                {plan.cta}
              </Button>
              
              <ul className="flex-1 space-y-4">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${plan.popular ? 'text-blue-400' : 'text-primary'}`} />
                    <span className={`text-[14px] font-medium leading-snug ${plan.popular ? 'text-slate-300' : 'text-slate-600'}`}>
                      {feat}
                    </span>
                  </li>
                ))}
                {plan.missing.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 opacity-50">
                    <X className="w-5 h-5 shrink-0 text-slate-400" />
                    <span className={`text-[14px] font-medium leading-snug ${plan.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
              
            </motion.div>
          ))}
        </div>

        {/* Integrated CTA */}
        <div className="mt-32 max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-6 leading-[1.1]">
              Bạn đã sẵn sàng tạo <br className="hidden md:block" />
              <span className="text-blue-600">ảnh thẻ chuẩn?</span>
            </h2>
            
            <p className="text-[17px] text-slate-500 font-medium mb-10 max-w-2xl mx-auto">
              Gia nhập cùng hàng ngàn người dùng đã tạo ảnh thẻ thành công chỉ trong vài giây.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild className="rounded-full px-10 h-[56px] text-[16px] font-bold bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-lg border-0 w-full sm:w-auto">
                <Link to="/upload">Tạo ảnh ngay <ArrowRight className="w-5 h-5 ml-2" /></Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full px-10 h-[56px] text-[16px] font-bold border-slate-200 text-slate-900 hover:bg-slate-100 transition-all bg-white shadow-sm w-full sm:w-auto">
                <Link to="/enterprise">Liên hệ kinh doanh</Link>
              </Button>
            </div>
            
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-2 text-[14px] font-bold text-slate-500">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Không cần thẻ tín dụng
              </div>
              <div className="flex items-center gap-2 text-[14px] font-bold text-slate-500">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Hoàn tiền 100% nếu bị từ chối
              </div>
              <div className="flex items-center gap-2 text-[14px] font-bold text-slate-500">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Tải về ngay lập tức
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
