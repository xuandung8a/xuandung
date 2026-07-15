import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Play, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Giám đốc Nhân sự, TechCorp",
    content: "Chúng tôi xử lý hơn 500 thẻ nhân viên mỗi tháng. PixaID đã giúp xóa bỏ hoàn toàn tỷ lệ ảnh lỗi và tiết kiệm hàng trăm giờ làm việc.",
    videoThumb: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Phòng Tuyển sinh Đại học",
    content: "Việc tích hợp API diễn ra hoàn hảo. Giờ đây sinh viên tự tải ảnh lên và PixaID tự động đảm bảo ảnh đạt chuẩn 300 DPI khắt khe của chúng tôi.",
    videoThumb: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80",
    rating: 5
  },
  {
    name: "Elena Rodriguez",
    role: "Quản lý Đại lý Visa",
    content: "Quy định ảnh xin Visa Châu Âu cực kỳ khắt khe về màu nền và tỷ lệ đầu. PixaID xử lý hoàn hảo 100% mọi lúc. Thật kỳ diệu.",
    videoThumb: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80",
    rating: 5
  }
];

export function Testimonials() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 bg-transparent relative overflow-hidden" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground mb-6">
            Khách hàng nói gì về PixaID.
          </h2>
          <p className="text-[17px] text-gray-500 font-medium">
            Lắng nghe từ những tổ chức đã tin dùng PixaID cho nhu cầu định danh quan trọng của họ.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden mb-6 shadow-md border border-gray-100">
                <img 
                  src={test.videoThumb} 
                  alt={test.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 transition-transform duration-300 group-hover:scale-110 group-hover:bg-white/30">
                    <Play className="w-6 h-6 text-white ml-1 fill-white" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6">
                  <div className="flex gap-1 mb-3">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="text-white font-medium text-[15px] leading-relaxed mb-4 line-clamp-3">
                    "{test.content}"
                  </p>
                  <div>
                    <div className="text-white font-bold">{test.name}</div>
                    <div className="text-white/70 text-[13px]">{test.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

