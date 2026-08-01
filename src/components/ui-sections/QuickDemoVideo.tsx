import { Home, ShieldCheck, UserCheck, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export function QuickDemoVideo() {
  const steps = [
    {
      icon: "/26.png",
      title: "Chụp hoặc tải ảnh lên",
      desc: "Sử dụng ảnh bạn đã có hoặc chụp ảnh mới. Chúng tôi sẽ tự động kiểm tra để đảm bảo ảnh đạt chuẩn."
    },
    {
      icon: "/28.png",
      title: "AI tinh chỉnh ảnh",
      desc: "Hệ thống AI sẽ tự động định vị khuôn mặt, căn chỉnh tỷ lệ vàng và thay đổi phông nền."
    },
    {
      icon: "/30.png",
      title: "Chuyên gia xác duyệt",
      desc: "Chuyên gia sẽ đối chiếu lại toàn bộ thông số, phản hồi chi tiết cho bạn trong vòng chưa đầy 1 phút."
    }
  ];

  const benefits = [
    {
      icon: Home,
      title: "Hoàn thiện tại nhà",
      desc: "Chụp ảnh mọi lúc mọi nơi chỉ với điện thoại. Không cần tìm studio hay chờ đợi."
    },
    {
      icon: ShieldCheck,
      title: "Dịch vụ uy tín",
      desc: "Được tin dùng bởi hơn 1 triệu người dùng với hơn 18 triệu bức ảnh đã xử lý thành công."
    },
    {
      icon: UserCheck,
      title: "Hỗ trợ tận tâm",
      desc: "Đội ngũ chuyên gia luôn sẵn sàng giải đáp thắc mắc và hỗ trợ bạn mọi lúc."
    },
    {
      icon: Star,
      title: "Cam kết chấp nhận",
      desc: "Đảm bảo 100% hồ sơ được duyệt. Xử lý lại miễn phí nếu ảnh không đạt yêu cầu."
    }
  ];

  return (
    <section className="bg-white pt-10 pb-16 md:pt-12 md:pb-24 font-sans border-b border-slate-100 overflow-hidden">
      {/* Top Section: 3 Banners */}
      <div className="max-w-[85rem] mx-auto px-4 lg:px-6 mb-16 lg:mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full items-start">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            className="w-full rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <img src="/22.png" alt="Ảnh thẻ chuẩn chỉ 3 phút" className="w-full h-auto block" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-full rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <img src="/24.png" alt="Dịch vụ chuyên nghiệp" className="w-full h-auto block" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <img src="/25.png" alt="Đạt chuẩn quốc tế" className="w-full h-auto block" />
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        {/* Bottom Section: How it works */}
        <div className="mt-10 md:mt-16 mb-10 text-center">
          <h2 className="text-[28px] md:text-[32px] lg:text-[36px] font-bold text-[#111827] mb-4">
            Ứng dụng PixaID hoạt động như thế nào?
          </h2>
          <div className="w-16 h-[2px] bg-[#F59E0B] mx-auto mb-4"></div>
          <div className="flex flex-col gap-1 mb-6 md:mb-8">
            <p className="text-[17px] md:text-[19px] text-[#111827] font-semibold">
              Chụp ảnh thẻ hoàn hảo trong chưa đầy 3 phút!
            </p>
            <p className="text-[15px] md:text-[16px] text-[#6B7280] font-normal">
              Chỉ vài thao tác là có ảnh thẻ cực xịn!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 lg:gap-24 max-w-6xl mx-auto">
            
            {/* Step 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <div className="relative w-[120px] h-[120px] md:w-[140px] md:h-[140px] mx-auto mb-6 flex items-center justify-center">
                <div className="absolute w-[95px] h-[95px] md:w-[110px] md:h-[110px] bg-[#F4F6F8] rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
                <img src="/26.png" alt="Chụp tải ảnh lên" className="w-[85%] h-[85%] object-contain relative z-10" />
              </div>
              <h3 className="text-[20px] md:text-[22px] font-medium text-[#111827] mb-3">Chụp hoặc tải ảnh lên</h3>
              <p className="text-[14.5px] md:text-[15px] text-[#6B7280] font-normal leading-relaxed max-w-[260px]">
                PixaID sẽ tự động kiểm tra chất lượng trước khi xử lý.
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="relative w-[120px] h-[120px] md:w-[140px] md:h-[140px] mx-auto mb-6 flex items-center justify-center">
                <div className="absolute w-[95px] h-[95px] md:w-[110px] md:h-[110px] bg-[#F4F6F8] rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
                <img src="/28.png" alt="AI xử lý ảnh" className="w-[85%] h-[85%] object-contain relative z-10" />
              </div>
              <h3 className="text-[20px] md:text-[22px] font-medium text-[#111827] mb-3">AI tự động tối ưu ảnh</h3>
              <p className="text-[14.5px] md:text-[15px] text-[#6B7280] font-normal leading-relaxed max-w-[260px]">
                Tự động cắt, căn chỉnh và thay phông nền để tạo ảnh thẻ đạt chuẩn.
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="relative w-[120px] h-[120px] md:w-[140px] md:h-[140px] mx-auto mb-6 flex items-center justify-center">
                <div className="absolute w-[95px] h-[95px] md:w-[110px] md:h-[110px] bg-[#F4F6F8] rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
                <img src="/30.png" alt="Xác nhận hoàn tất" className="w-[85%] h-[85%] object-contain relative z-10" />
              </div>
              <h3 className="text-[20px] md:text-[22px] font-medium text-[#111827] mb-3">Kiểm duyệt bởi chuyên gia</h3>
              <p className="text-[14.5px] md:text-[15px] text-[#6B7280] font-normal leading-relaxed max-w-[260px]">
                Đội ngũ chuyên gia sẽ rà soát ảnh trước khi hoàn tất.
              </p>
            </motion.div>

          </div>
        </div>

      </div>

      {/* Book of the Week Section Design (Image 1) */}
      <div className="max-w-6xl mx-auto px-5 lg:px-8 mt-20 mb-24">
        <div className="bg-white border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-[32px] p-6 md:p-10 lg:p-12">
          
          <div className="flex justify-between items-start mb-8 md:mb-10 px-2 md:px-4">
            <div>
              <h2 className="text-[#0A2540] text-[26px] md:text-[32px] font-bold leading-tight mb-1 tracking-tight">Book of the week</h2>
              <p className="text-[#425466] text-[18px] md:text-[22px] leading-tight font-medium">Entrepreneurship starts with ideas.</p>
            </div>
            <div className="hidden md:flex flex-col items-center justify-center w-[72px] h-[92px] border border-gray-300 rounded-[24px] p-2 text-center shadow-sm bg-[#F8FAFC]">
              <span className="text-[10px] text-[#425466] leading-[1.2] uppercase font-serif font-bold tracking-wider">The Library<br/>of Stripe</span>
            </div>
          </div>

          <div className="bg-white rounded-[24px] flex flex-col md:flex-row overflow-hidden shadow-sm border border-gray-200">
          {/* Left Side: Image */}
          <div className="w-full md:w-[45%]">
            <img src="/31.png" alt="Masters of Doom" className="w-full h-full object-cover" />
          </div>

          {/* Right Side: Text content */}
          <div className="w-full md:w-[55%] p-8 md:p-14 flex flex-col justify-center">
            <h3 className="text-[24px] md:text-[28px] leading-[1.3] font-medium text-[#0A2540] mb-2 tracking-tight">
              Masters of Doom: How Two Guys Created an Empire and Transformed Pop Culture
            </h3>
            <p className="text-[18px] md:text-[20px] text-[#637282] mb-6">David Kushner</p>
            
            <p className="text-[#425466] text-[15px] leading-relaxed mb-10 md:mb-12 font-medium">
              In the early 1990s, a small group of programmers transformed the personal computer into a new platform for mass entertainment. Kushner follows John Carmack and John Romero as they build id Software, create Doom and Quake, and pioneer 3D graphics, shareware distribution, networked play, and user-generated modifications. The <a href="#" className="underline decoration-gray-300 underline-offset-4 hover:text-[#0A2540]">book</a> shows how two founders with contrasting talents and open technology created an entire industry, only for the same friction that fueled their success to tear them apart.
            </p>

            <div className="mt-auto">
              <p className="text-[12px] text-[#637282] mb-3 font-medium">
                For more ideas on economic progress and technological advancement, see our in-house publications:
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="flex items-center gap-2 bg-white border border-gray-200 shadow-sm rounded-md px-3 py-1.5 text-[13px] font-semibold text-[#0A2540] hover:bg-gray-50 transition-colors">
                  <div className="w-4 h-4 bg-black rounded-[3px] flex items-center justify-center text-white text-[10px] font-bold">S</div>
                  Stripe Press
                </button>
                <button className="flex items-center gap-2 bg-white border border-gray-200 shadow-sm rounded-md px-3 py-1.5 text-[13px] font-semibold text-[#0A2540] hover:bg-gray-50 transition-colors">
                  <div className="w-4 h-4 bg-gray-100 rounded-full overflow-hidden flex items-center justify-center border border-gray-200">
                    <img src="/26.png" className="w-full h-full object-cover" />
                  </div>
                  Works in Progress
                </button>
              </div>
            </div>
          </div>
        </div>
        
        </div>
      </div>
    </section>
  );
}
