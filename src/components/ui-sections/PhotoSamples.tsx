import { useState, useRef } from 'react';
import type { MouseEvent, TouchEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';

export function PhotoSamples() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!sliderRef.current || !isDragging) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX);
  const handleTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);

  return (
    <section className="py-24 md:py-32 bg-transparent relative overflow-hidden z-10 border-b border-white/50" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground mb-6">
            Chất lượng Studio.<br/>Không cần ra tiệm.
          </h2>
          <p className="text-[17px] text-gray-500 font-medium">
            Hãy xem cách AI của chúng tôi biến một bức ảnh selfie điện thoại bình thường thành ảnh thẻ sinh trắc học hoàn hảo chỉ trong vài giây.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto relative rounded-[32px] overflow-hidden shadow-[0_40px_100px_rgba(41,98,255,0.15)] border-blue-200/50 select-none glass-card p-4"
        >
          <div 
            ref={sliderRef}
            className="relative w-full aspect-[4/3] md:aspect-[16/9] bg-slate-100/50 rounded-[24px] overflow-hidden cursor-ew-resize shadow-inner"
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onTouchEnd={() => setIsDragging(false)}
          >
            {/* Background Image (After) */}
            <div className="absolute inset-0">
              <img 
                src="/demo-passport.png" 
                alt="After" 
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute top-6 right-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-[13px] font-bold text-success shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success"></span> Đã xử lý
              </div>
            </div>

            {/* Foreground Image (Before) */}
            <div 
              className="absolute top-0 left-0 bottom-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img 
                src="/demo-person.png" 
                alt="Before Processing" 
                className="absolute top-0 left-0 w-full h-full object-cover object-center max-w-none"
                style={{ width: sliderRef.current?.getBoundingClientRect().width || '100vw' }}
                draggable="false"
              />
              <div className="absolute top-6 left-6 px-4 py-2 glass rounded-full text-[13px] font-bold text-slate-600 shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-slate-400"></span> Ảnh gốc
              </div>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.3)]"
              style={{ left: `calc(${sliderPosition}% - 2px)` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.2)] flex items-center justify-center text-primary">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
            
          </div>
        </motion.div>

      </div>
    </section>
  );
}

