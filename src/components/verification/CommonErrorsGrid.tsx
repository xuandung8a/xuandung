import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

interface ErrorItem {
  id: number;
  title: string;
  description: string;
}

const errors: ErrorItem[] = [
  { id: 1, title: 'Khuôn mặt bị nghiêng', description: 'Đầu không giữ thẳng, bị xoay sang trái/phải hoặc ngước lên/cúi xuống.' },
  { id: 2, title: 'Ánh sáng không đều', description: 'Bị bóng râm che một phần khuôn mặt hoặc chụp ngược sáng khiến ảnh bị tối.' },
  { id: 3, title: 'Ảnh bị mờ, nhòe', description: 'Camera chưa lấy nét, bị rung tay hoặc độ phân giải camera quá thấp.' },
  { id: 4, title: 'Khuôn mặt bị che', description: 'Tóc mái quá dài che mắt, đeo kính râm đen hoặc đeo khẩu trang.' },
  { id: 5, title: 'Khung hình bị lệch', description: 'Camera đặt quá gần/quá xa hoặc ảnh bị cắt ngang đỉnh đầu / cằm.' },
  { id: 6, title: 'Nhiều người trong ảnh', description: 'Camera nhận diện có nhiều hơn 1 khuôn mặt trong cùng một khung hình.' }
];

export function CommonErrorsGrid() {
  return (
    <div className="py-16 md:py-20 border-t border-slate-100">
      <div className="text-center mb-10 md:mb-14">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
          Những lỗi thường khiến ảnh không đạt yêu cầu
        </h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Hãy tránh các lỗi phổ biến dưới đây để hệ thống AI có thể nhận diện và xử lý ảnh của bạn một cách nhanh chóng, chính xác nhất.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {errors.map((error, idx) => (
          <motion.div
            key={error.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: idx * 0.1 }}
            className="bg-red-50/50 border border-red-100 rounded-2xl p-5 md:p-6 hover:bg-red-50 hover:border-red-200 transition-colors"
          >
            <div className="flex items-start gap-4">
              <div className="bg-white p-2 rounded-xl shadow-sm border border-red-100 shrink-0">
                <AlertCircle className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h4 className="text-[16px] font-bold text-slate-900 mb-1.5">{error.title}</h4>
                <p className="text-[13.5px] text-slate-600 leading-relaxed">{error.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
