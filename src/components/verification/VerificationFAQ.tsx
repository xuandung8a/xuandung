import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Vì sao tôi cần chụp ảnh chân dung trước khi tạo ảnh thẻ?',
    answer: 'Ảnh chân dung trực diện giúp hệ thống AI nhận diện chính xác các đặc điểm khuôn mặt, từ đó tự động căn chỉnh tỷ lệ, tách nền và thay phông nền chuẩn xác theo quy định ICAO.'
  },
  {
    question: 'Tôi có thể sử dụng ảnh có sẵn trong điện thoại không?',
    answer: 'Có, bạn có thể tải lên ảnh có sẵn miễn là ảnh đó đáp ứng các điều kiện về ánh sáng, tư thế (nhìn thẳng) và không bị che khuất khuôn mặt. Tuy nhiên, chúng tôi khuyến khích chụp ảnh mới để có chất lượng tốt nhất.'
  },
  {
    question: 'Vì sao hệ thống yêu cầu nhìn thẳng vào camera?',
    answer: 'Các loại giấy tờ tùy thân như Visa, Hộ chiếu, CCCD đều yêu cầu ảnh chụp chính diện để nhận diện sinh trắc học. Nếu bạn nhìn nghiêng, ảnh thẻ sẽ không hợp lệ.'
  },
  {
    question: 'Tôi có cần tháo kính khi chụp ảnh không?',
    answer: 'Theo chuẩn ICAO mới nhất, bạn nên tháo kính khi chụp ảnh thẻ để tránh tình trạng tròng kính lóa sáng hoặc gọng kính che khuất mí mắt, làm giảm tỷ lệ đậu hồ sơ.'
  },
  {
    question: 'Nếu ảnh bị mờ hoặc thiếu sáng thì phải làm sao?',
    answer: 'Bạn nên di chuyển đến khu vực có ánh sáng tốt hơn (gần cửa sổ hoặc phòng bật đủ đèn) và lau sạch ống kính camera trước khi thử lại.'
  },
  {
    question: 'Dữ liệu ảnh của tôi có được bảo mật không?',
    answer: 'Hoàn toàn bảo mật. PixaID cam kết không chia sẻ dữ liệu sinh trắc học của bạn cho bên thứ ba. Ảnh sau khi xử lý sẽ được lưu trữ an toàn và bạn có thể xóa bất cứ lúc nào.'
  }
];

export function VerificationFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="py-16 md:py-20 border-t border-slate-100">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            Câu hỏi thường gặp
          </h2>
          <p className="text-slate-500">
            Giải đáp các thắc mắc trong quá trình chuẩn bị chụp ảnh và xác thực khuôn mặt.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${isOpen ? 'border-blue-200 bg-blue-50/30' : 'border-slate-200 bg-white hover:border-slate-300'}`}
              >
                <button
                  className="w-full px-5 py-4 md:px-6 md:py-5 flex items-center justify-between text-left focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className={`font-semibold text-[15px] md:text-[16px] pr-4 ${isOpen ? 'text-blue-700' : 'text-slate-800'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-blue-100 text-blue-600' : 'bg-slate-50 text-slate-400'}`}>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 md:px-6 md:pb-6 pt-0 text-[14.5px] text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
