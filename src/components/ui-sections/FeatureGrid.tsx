import { motion } from 'framer-motion';
import { ScanFace, Scissors, Move3d, ImageMinus, Sun, Activity, Shirt, FileSpreadsheet, HardDriveDownload, Sparkles, CheckCircle2 } from 'lucide-react';

export function FeatureGrid() {
  const features = [
    { 
      icon: ScanFace, 
      title: "Phân tích khuôn mặt 468 điểm", 
      desc: "Tự động nhận diện mắt, sống mũi, đỉnh đầu và vai với độ chính xác sub-pixel, đảm bảo vị trí khuôn mặt luôn đạt tỷ lệ vàng ICAO.",
      badge: "Vision AI 4.0"
    },
    { 
      icon: Scissors, 
      title: "Căn lề & Crop thông minh", 
      desc: "Tự động tính toán khoảng cách đỉnh đầu (3-5mm) và tỷ lệ chiều cao khuôn mặt (70-80%) theo chuẩn quy định hồ sơ quốc tế.",
      badge: "Tự động hóa"
    },
    { 
      icon: Move3d, 
      title: "Đo góc nghiêng 3 chiều", 
      desc: "Hệ thống định vị 3D kiểm tra chính xác góc xoay đầu (Pitch, Yaw, Roll) để đảm bảo khuôn mặt luôn nhìn thẳng hoàn hảo vào camera.",
      badge: "ICAO Doc 9303"
    },
    { 
      icon: ImageMinus, 
      title: "Xóa & Thay nền quang phổ", 
      desc: "Tách nền mượt mà đến từng sợi tóc. Thay thế ngay lập tức bằng nền trắng, xanh dương, xám hoặc nền tùy chỉnh theo yêu cầu tổ chức.",
      badge: "Zero-Halo"
    },
    { 
      icon: Sun, 
      title: "Cân bằng ánh sáng Studio", 
      desc: "Thuật toán Retouch AI loại bỏ hoàn toàn bóng đổ trên mặt, xử lý ảnh chụp thiếu sáng hoặc chói sáng và cân bằng màu da tự nhiên.",
      badge: "Smart Light"
    },
    { 
      icon: Activity, 
      title: "Kiểm định chất lượng ảnh", 
      desc: "Tự động kiểm tra độ phân giải, phát hiện ảnh mờ nhoè, nhiễu hạt (noise), độ tương phản kém trước khi cho phép xuất file.",
      badge: "Pre-Flight"
    },
    { 
      icon: Shirt, 
      title: "Thay trang phục công sở AI", 
      desc: "Kho dữ liệu trang phục đồ sộ với áo sơ mi, vest nam nữ, áo dài truyền thống và đồng phục cơ quan được ghép tự nhiên không tì vết.",
      badge: "Tùy chọn AI"
    },
    { 
      icon: FileSpreadsheet, 
      title: "Báo cáo tuân thủ chi tiết", 
      desc: "Chấm điểm từng thông số kỹ thuật (độ nghiêng, nền, ánh sáng) và xuất báo cáo chất lượng minh bạch cho từng bức ảnh được xử lý.",
      badge: "Bảo hành 100%"
    },
    { 
      icon: HardDriveDownload, 
      title: "Xuất file đa định dạng", 
      desc: "Tải ngay file gốc 300/600 DPI, chuẩn 2x3, 3x4, 4x6, 35x45mm, 51x51mm hoặc file dàn trang A4/4x6 sẵn sàng cho máy in ảnh tự động.",
      badge: "Siêu nét 300 DPI"
    },
  ];

  return (
    <section className="py-28 md:py-36 bg-[#F8FAFC] relative overflow-hidden font-sans border-t border-slate-200/60 z-10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100/80 mb-6 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-[#2563EB]" />
            <span className="text-[13px] font-bold text-[#2563EB] tracking-wide uppercase">Công nghệ lõi PixaID Vision™</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-5xl font-black text-[#0F172A] mb-6 tracking-tight leading-[1.15]"
          >
            Hệ sinh thái tính năng <br className="hidden sm:block" />
            <span className="text-[#2563EB]">sinh trắc học toàn diện.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[17px] md:text-[18px] text-[#6B7280] font-normal leading-relaxed"
          >
            Mọi công cụ cần thiết để tự động hóa 100% quy trình xử lý, kiểm duyệt và xuất bản ảnh thẻ đạt chuẩn quy định quốc tế.
          </motion.p>
        </div>

        {/* Feature Cards Grid - Double-Bezel Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-[2rem] p-1.5 bg-gradient-to-b from-slate-200/70 via-slate-100 to-white border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(37,99,235,0.08)] hover:border-blue-200 transition-all duration-400"
              >
                {/* Inner Core */}
                <div className="h-full rounded-[calc(2rem-0.375rem)] bg-white p-7 md:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-400 group-hover:bg-gradient-to-b group-hover:from-white group-hover:to-blue-50/20">
                  
                  <div>
                    {/* Top Row: Icon & Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50/80 border border-blue-100/60 flex items-center justify-center text-[#2563EB] shadow-sm group-hover:scale-110 group-hover:bg-[#2563EB] group-hover:text-white group-hover:shadow-md transition-all duration-300">
                        <Icon className="w-6 h-6 stroke-[1.75]" />
                      </div>
                      <span className="text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60 group-hover:bg-blue-50 group-hover:text-[#2563EB] group-hover:border-blue-200 transition-colors duration-300">
                        {feature.badge}
                      </span>
                    </div>

                    {/* Title & Desc */}
                    <h3 className="text-xl md:text-[22px] font-bold text-[#111827] mb-3 tracking-tight group-hover:text-[#2563EB] transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-[15px] md:text-[16px] text-[#6B7280] leading-relaxed font-normal">
                      {feature.desc}
                    </p>
                  </div>

                  {/* Bottom indicator */}
                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Hoạt động tự động 24/7
                    </span>
                    <span className="font-mono">→</span>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Highlights strip */}
        <div className="mt-16 bg-white rounded-2xl border border-slate-200/80 p-6 md:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-around gap-6 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div>
              <div className="text-[15px] font-bold text-[#111827]">Không cần cài đặt ứng dụng</div>
              <div className="text-[13px] text-[#6B7280]">Hoạt động trực tiếp trên trình duyệt Web & Mobile</div>
            </div>
          </div>
          <div className="hidden sm:block w-px h-10 bg-slate-200"></div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div>
              <div className="text-[15px] font-bold text-[#111827]">Sẵn sàng tích hợp API</div>
              <div className="text-[13px] text-[#6B7280]">Tài liệu OpenAPI 3.0 cho Developer & Doanh nghiệp</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
