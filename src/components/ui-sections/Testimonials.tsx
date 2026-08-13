import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Play, Star, Volume2 } from 'lucide-react';

const testimonials = [
  {
    name: "Lê Xuân Dũng",
    role: "Giám đốc Trung tâm Du học",
    content: "Chúng tôi xử lý hơn 500 thẻ nhân viên mỗi tháng. PixaID đã giúp xóa bỏ hoàn toàn tỷ lệ ảnh lỗi và tiết kiệm hàng trăm giờ làm việc.",
    videoThumb: "/83.png",
    rating: 5
  },
  {
    name: "Linh Nguyễn",
    role: "Phòng Tuyển sinh Đại học",
    content: "Việc tích hợp API diễn ra hoàn hảo. Giờ đây sinh viên tự tải ảnh lên và PixaID tự động đảm bảo ảnh đạt chuẩn 300 DPI khắt khe của chúng tôi.",
    videoThumb: "/85.png",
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

function MockVideoPlayer({ thumbnail, text, onStop }: { thumbnail: string, text: string, onStop: () => void }) {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const duration = 8000; // 8 seconds playback simulation
    const interval = 50;
    const steps = duration / interval;
    let currentStep = 0;
    
    const timer = setInterval(() => {
      currentStep++;
      setProgress((currentStep / steps) * 100);
      if (currentStep >= steps) {
        clearInterval(timer);
        onStop();
      }
    }, interval);
    
    return () => clearInterval(timer);
  }, [onStop]);

  return (
    <div className="w-full h-full relative overflow-hidden bg-slate-900 group cursor-pointer" onClick={onStop}>
      <motion.img 
        src={thumbnail}
        initial={{ scale: 1, x: "0%", y: "0%" }}
        animate={{ scale: 1.15, x: "-3%", y: "2%" }}
        transition={{ duration: 8, ease: "linear" }}
        className="w-full h-full object-cover opacity-80"
      />
      
      {/* Gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/10 to-transparent"></div>
      
      {/* Top right volume & audio visualizer */}
      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5 flex items-center gap-2.5 z-20 shadow-lg">
        <Volume2 className="w-3.5 h-3.5 text-white" />
        <div className="flex items-center gap-[2.5px] h-3.5">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              animate={{ height: ["40%", "100%", "30%", "90%", "40%"] }}
              transition={{ 
                duration: 1, 
                repeat: Infinity, 
                delay: i * 0.15,
                ease: "easeInOut"
              }}
              className="w-[2.5px] bg-white/90 rounded-full"
            />
          ))}
        </div>
      </div>

      {/* Captions - Animated word by word */}
      <div className="absolute bottom-5 left-4 right-4 z-10 flex justify-center">
        <p className="text-white text-[13.5px] leading-snug font-medium text-center drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
          {text.split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.3 }}
              className="inline-block mr-1"
            >
              {word}
            </motion.span>
          ))}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
        <div className="h-full bg-[#0066FF]" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [playingVideoIndex, setPlayingVideoIndex] = useState<number | null>(null);

  return (
    <section className="pt-6 md:pt-10 pb-10 md:pb-12 bg-slate-50/50 relative overflow-hidden" ref={containerRef}>
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-100/40 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-100/40 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 flex flex-col items-center mt-0">
          <div className="flex items-center justify-center gap-3 md:gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex items-center justify-center shrink-0 border border-slate-100">
               <svg viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 md:w-6 md:h-6">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  <path d="M8 9h8" />
                  <path d="M8 12.5h8" />
                  <path d="M8 16h6" />
               </svg>
            </div>
            <h2 className="text-[#111827] text-[28px] md:text-[32px] font-medium leading-[1.25]">
              Khách hàng nói gì về chúng tôi
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 xl:gap-10">
          {testimonials.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.32, 0.72, 0, 1] }}
              className="h-full"
            >
              <div className="flex flex-col rounded-[24px] overflow-hidden bg-white border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1.5 h-full group cursor-pointer">
                
                {/* Video Header (Thumbnail / Player) */}
                <div className="relative h-[220px] w-full bg-slate-100 shrink-0">
                  {playingVideoIndex === idx ? (
                    <MockVideoPlayer 
                      thumbnail={test.videoThumb}
                      text={test.content}
                      onStop={() => setPlayingVideoIndex(null)}
                    />
                  ) : (
                    <div 
                      className="w-full h-full relative cursor-pointer overflow-hidden group/video"
                      onClick={() => setPlayingVideoIndex(idx)}
                    >
                      <img 
                        src={test.videoThumb} 
                        alt={test.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover/video:scale-105"
                      />
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-slate-900/10 group-hover/video:bg-slate-900/20 transition-colors duration-500"></div>
                      
                      {/* Premium Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-transform duration-500 group-hover/video:scale-110">
                          <Play className="w-5 h-5 text-slate-900 ml-1 fill-slate-900" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Content Body */}
                <div className="flex flex-col p-6 pb-5 md:p-8 md:pb-6 relative bg-white h-full">
                  
                  {/* Background Watermark Quote */}
                  <div className="absolute top-6 right-6 text-slate-100/70 pointer-events-none z-0 transform translate-x-2 -translate-y-2">
                    <svg width="84" height="84" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.017 21L16.41 14.592C16.594 14.07 16.697 13.518 16.714 12.956H14.017V3H24V12.956C23.978 14.592 23.519 16.177 22.664 17.575C21.809 18.973 20.585 20.142 19.1 20.985L14.017 21ZM0 21L2.393 14.592C2.577 14.07 2.68 13.518 2.697 12.956H0V3H9.983V12.956C9.961 14.592 9.502 16.177 8.647 17.575C7.792 18.973 6.568 20.142 5.083 20.985L0 21Z" />
                    </svg>
                  </div>
                  
                  {/* Stars Row */}
                  <div className="flex gap-1 mb-4 relative z-10">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-[16px] h-[16px] fill-[#F59E0B] text-[#F59E0B]" />
                    ))}
                  </div>
                  
                  <p className="text-slate-700 font-medium text-[15.5px] leading-[1.7] mb-6 relative z-10">
                    "{test.content}"
                  </p>
                  
                  {/* Divider */}
                  <div className="w-full h-[1px] bg-slate-100/80 mb-4 relative z-10"></div>
                  
                  <div className="flex items-center gap-3.5 relative z-10">
                    <div className="w-11 h-11 rounded-full overflow-hidden shadow-sm shrink-0 border border-slate-100">
                      <img src={test.videoThumb} alt={test.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="text-slate-900 font-bold text-[14.5px] leading-tight mb-0.5">{test.name}</div>
                      <div className="text-slate-500 text-[13px]">{test.role}</div>
                    </div>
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

