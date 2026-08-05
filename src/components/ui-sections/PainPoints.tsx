import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const painPoints = [
  "Không biết hồ sơ cần ảnh kích thước nào.",
  "Lo ảnh không đạt chuẩn, bị trả hồ sơ.",
  "Ngại ra tiệm chụp, mất thời gian di chuyển.",
  "Ngại makeup hay chuẩn bị quần áo.",
  "Muốn có ảnh đẹp nhưng vẫn giống khuôn mặt thật.",
  "Cần ảnh gấp ngay trong ngày.",
  "Muốn chụp ngay tại nhà bằng điện thoại.",
  "Sợ các app AI xử lý sai tiêu chuẩn.",
  "Không muốn chụp đi chụp lại nhiều lần."
];

export function PainPoints() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-red-50/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-amber-50/50 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-600 font-semibold text-sm mb-6 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            Thực trạng hiện nay
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6 leading-tight"
          >
            Bạn có đang gặp những <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">vấn đề</span> này?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed"
          >
            Làm ảnh thẻ thủ công hay dùng app chỉnh sửa không đạt chuẩn đang làm mất quá nhiều thời gian và tiền bạc của bạn.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {painPoints.map((point, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + (idx * 0.05) }}
              className="bg-white p-6 md:p-8 rounded-[24px] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex items-start gap-4 group hover:shadow-[0_8px_30px_-4px_rgba(239,68,68,0.1)] hover:border-red-100 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0 group-hover:bg-red-500 transition-colors duration-300">
                <X className="w-5 h-5 text-red-500 group-hover:text-white transition-colors duration-300" strokeWidth={3} />
              </div>
              <p className="text-slate-700 font-semibold text-[15px] leading-relaxed pt-2 group-hover:text-slate-900 transition-colors duration-300">
                {point}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
