import { motion } from 'framer-motion';
import { Check, X, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';

export function PricingCards() {
  const plans = [
    {
      name: "Cơ bản",
      desc: "Dành cho cá nhân cần tạo nhanh một ảnh duy nhất.",
      price: "Miễn phí",
      period: "",
      features: [
        "Tạo 1 ảnh tiêu chuẩn", 
        "Tự động nhận diện khuôn mặt AI", 
        "Xóa phông nền cơ bản", 
        "Tải file định dạng JPG"
      ],
      missing: [
        "Kiểm định hình học ICAO", 
        "Độ phân giải siêu nét 300 DPI", 
        "Thay trang phục AI", 
        "Bản in dàn trang khổ 4x6"
      ],
      cta: "Bắt đầu miễn phí",
      ctaLink: "/upload",
      popular: false,
      badge: "Cá nhân"
    },
    {
      name: "Chuyên nghiệp",
      desc: "Hoàn hảo cho hồ sơ xin visa, hộ chiếu và thi chứng chỉ.",
      price: "120k",
      period: "/ảnh",
      features: [
        "Tạo 5 ảnh hồ sơ khác nhau", 
        "Độ phân giải siêu nét 300/600 DPI", 
        "Thay phông nền quang phổ nâng cao", 
        "Kiểm tra chuẩn ICAO Doc 9303 đầy đủ", 
        "Tùy chọn thay trang phục công sở AI",
        "Tải file dàn trang sẵn sàng in ấn 4x6"
      ],
      missing: [],
      cta: "Tạo ảnh ngay",
      ctaLink: "/upload",
      popular: true,
      badge: "Phổ biến nhất"
    },
    {
      name: "Doanh nghiệp",
      desc: "Dành cho đại lý visa, studio ảnh và bộ phận HR nhân sự.",
      price: "1.2M",
      period: "/tháng",
      features: [
        "Tạo 100 ảnh chất lượng cao / tháng", 
        "Truy cập API REST (100 lượt/tháng)", 
        "Quản lý danh sách nhân sự tập trung", 
        "Tùy chỉnh màu phông nền theo thương hiệu", 
        "Xuất báo cáo tuân thủ ICAO hàng loạt",
        "Hỗ trợ kỹ thuật ưu tiên 24/7"
      ],
      missing: [],
      cta: "Bắt đầu dùng thử",
      ctaLink: "/enterprise",
      popular: false,
      badge: "Doanh nghiệp"
    },
    {
      name: "Tổ chức & Chính phủ",
      desc: "Giải pháp định danh quy mô lớn cho trường học & cơ quan.",
      price: "Liên hệ",
      period: "",
      features: [
        "Lưu lượng xử lý ảnh không giới hạn", 
        "Truy cập API & SDK không giới hạn", 
        "Triển khai On-Premise tại máy chủ nội bộ", 
        "Huấn luyện model AI theo quy định riêng", 
        "Cam kết chất lượng dịch vụ SLA 99.99%", 
        "Quản lý tài khoản và Account Manager riêng"
      ],
      missing: [],
      cta: "Liên hệ tư vấn",
      ctaLink: "/enterprise",
      popular: false,
      badge: "Quy mô lớn"
    }
  ];

  return (
    <section className="py-28 md:py-36 bg-[#F8FAFC] relative overflow-hidden z-10 border-t border-slate-200/60 font-sans">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10">
        

        {/* Pricing Cards Grid - Double-Bezel Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative rounded-[2rem] p-1.5 flex flex-col transition-all duration-500 ${
                plan.popular 
                  ? 'bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] shadow-[0_20px_60px_rgba(37,99,235,0.25)] scale-100 xl:scale-105 z-20' 
                  : 'bg-gradient-to-b from-slate-200/80 to-slate-100/60 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)] hover:border-blue-200 z-10'
              }`}
            >
              {/* Inner Core */}
              <div className={`h-full rounded-[calc(2rem-0.375rem)] p-7 md:p-8 flex flex-col justify-between relative overflow-hidden transition-colors duration-400 ${
                plan.popular 
                  ? 'bg-[#0F172A] text-white' 
                  : 'bg-white text-[#111827] group-hover:bg-gradient-to-b group-hover:from-white group-hover:to-blue-50/10'
              }`}>
                
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={`text-[12px] font-bold tracking-wider uppercase px-3.5 py-1 rounded-full ${
                      plan.popular 
                        ? 'bg-[#2563EB] text-white shadow-sm border border-blue-400/30' 
                        : 'bg-slate-100 text-slate-600 border border-slate-200/60'
                    }`}>
                      {plan.badge}
                    </span>
                    {plan.popular && (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                        <Sparkles className="w-3 h-3" /> Đề xuất
                      </span>
                    )}
                  </div>

                  {/* Plan Name & Desc */}
                  <h3 className="text-2xl font-black tracking-tight mb-2">
                    {plan.name}
                  </h3>
                  <p className={`text-[14px] leading-relaxed font-normal mb-8 min-h-[42px] ${
                    plan.popular ? 'text-slate-300' : 'text-[#6B7280]'
                  }`}>
                    {plan.desc}
                  </p>
                  
                  {/* Price */}
                  <div className="mb-8 pb-8 border-b border-slate-200/60 dark:border-white/10 flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-black tracking-tighter">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className={`text-sm font-semibold ${
                        plan.popular ? 'text-slate-400' : 'text-[#6B7280]'
                      }`}>
                        {plan.period}
                      </span>
                    )}
                  </div>

                  {/* Feature List */}
                  <div className="space-y-4 mb-8">
                    <div className={`text-[12px] font-bold uppercase tracking-wider ${
                      plan.popular ? 'text-blue-400' : 'text-slate-400'
                    }`}>
                      Bao gồm tính năng:
                    </div>
                    <ul className="space-y-3.5">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            plan.popular ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-50 text-[#2563EB]'
                          }`}>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                          <span className={`text-[14px] font-medium leading-snug ${
                            plan.popular ? 'text-slate-200' : 'text-[#111827]'
                          }`}>
                            {feat}
                          </span>
                        </li>
                      ))}
                      {plan.missing.map((feat, i) => (
                        <li key={i} className="flex items-start gap-3 opacity-40">
                          <div className="w-5 h-5 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center shrink-0 mt-0.5 text-slate-400">
                            <X className="w-3.5 h-3.5 stroke-[2.5]" />
                          </div>
                          <span className="text-[14px] font-medium leading-snug line-through text-slate-400">
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button with Button-in-Button Trailing Icon */}
                <div className="pt-4 mt-auto">
                  <Button 
                    asChild
                    className={`w-full rounded-full h-14 text-[16px] font-bold p-1.5 transition-all duration-300 flex items-center justify-between group/btn ${
                      plan.popular 
                        ? 'bg-[#2563EB] hover:bg-blue-600 text-white shadow-[0_8px_20px_rgba(37,99,235,0.4)] border-0' 
                        : 'bg-[#0F172A] hover:bg-slate-800 text-white shadow-md border-0'
                    }`}
                  >
                    <Link to={plan.ctaLink} className="w-full flex items-center justify-between pl-6 pr-1.5">
                      <span>{plan.cta}</span>
                      <div className={`w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-[1px] ${
                        plan.popular ? 'bg-white/20 text-white' : 'bg-white/15 text-white'
                      }`}>
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </Link>
                  </Button>
                </div>
                
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Trust Guarantees */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-center">
          <div className="flex items-center gap-2.5 text-[14px] font-bold text-[#6B7280]">
            <CheckCircle2 className="w-5 h-5 text-[#10B981]" /> Hoàn tiền 100% nếu ảnh không đạt chuẩn ICAO
          </div>
          <div className="flex items-center gap-2.5 text-[14px] font-bold text-[#6B7280]">
            <CheckCircle2 className="w-5 h-5 text-[#10B981]" /> Thanh toán bảo mật qua cổng chuyển khoản / thẻ ATM
          </div>
          <div className="flex items-center gap-2.5 text-[14px] font-bold text-[#6B7280]">
            <CheckCircle2 className="w-5 h-5 text-[#10B981]" /> Xuất hóa đơn đỏ VAT cho Doanh nghiệp
          </div>
        </div>

      </div>
    </section>
  );
}
