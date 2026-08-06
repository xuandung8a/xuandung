import { useState, useEffect } from 'react';
import { Home, ShieldCheck, UserCheck, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { ExplainerVideo } from './ExplainerVideo';

export function QuickDemoVideo() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const eventData = [
    {
      image: "/31.png",
      title: "Ra mắt giải pháp AI toàn diện cho dịch vụ ảnh thẻ thông minh",
      subtitle: "Đội ngũ sáng lập PixaID",
      paragraphs: [
        "Tại sự kiện công nghệ quy mô lớn, PixaID đã chính thức ra mắt nền tảng tạo ảnh thẻ ứng dụng trí tuệ nhân tạo (AI). Giải pháp tích hợp nhận diện khuôn mặt, tự động căn chỉnh theo tiêu chuẩn ICAO, thay nền và kiểm tra chất lượng ảnh chỉ trong vài giây.",
        "Với quy trình xử lý thông minh và chính xác, PixaID mang đến trải nghiệm tạo ảnh thẻ nhanh chóng, tiện lợi và đạt chuẩn cho nhiều loại giấy tờ, góp phần định hình thế hệ dịch vụ ảnh thẻ số hiện đại."
      ]
    },
    {
      image: "/33.png",
      title: "Dấu ấn PixaID tại các sự kiện công nghệ hàng đầu",
      subtitle: "Đội ngũ sáng lập PixaID",
      paragraphs: [
        "PixaID không chỉ xây dựng một nền tảng AI xử lý ảnh thẻ, mà còn tích cực hiện diện tại các sự kiện công nghệ để kết nối, học hỏi và đổi mới. Mỗi sự kiện là cơ hội để chúng tôi giới thiệu những giải pháp AI ứng dụng vào thực tiễn, lắng nghe phản hồi từ cộng đồng và mở rộng mạng lưới hợp tác với các doanh nghiệp, chuyên gia và nhà đầu tư.",
        "Chúng tôi tin rằng đổi mới không đến từ ý tưởng, mà từ việc liên tục thử nghiệm, cải tiến và tạo ra giá trị thực cho người dùng. Đó là cách PixaID từng bước khẳng định vị thế của một startup công nghệ Việt Nam trên hành trình xây dựng nền tảng ảnh thẻ AI thông minh, nhanh chóng và đáng tin cậy."
      ]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % eventData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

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
      <div className="max-w-5xl mx-auto px-4 lg:px-6 mb-8 lg:mb-10">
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

      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        {/* Bottom Section: How it works */}
        <div className="mt-8 md:mt-12 mb-16 text-center flex flex-col items-center">
          <h2 className="text-[#111827] text-[28px] md:text-[32px] font-medium leading-[1.25] mb-3">
            Ứng dụng PixaID hoạt động như thế nào?
          </h2>
          <div className="w-10 h-[2px] bg-[#fbbf24] mb-5"></div>
          <div className="flex flex-col gap-1 mb-8">
            <p className="text-[15.5px] md:text-[16px] text-[#111827] font-medium">
              Chụp ảnh thẻ hoàn hảo trong chưa đầy 3 phút!
            </p>
            <p className="text-[13.5px] md:text-[14px] text-[#64748b] font-normal">
              Chỉ vài thao tác là có ảnh thẻ cực xịn!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 w-full max-w-[960px] mx-auto">
            
            {/* Step 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <div className="relative w-[110px] h-[110px] md:w-[120px] md:h-[120px] mx-auto mb-6 flex items-center justify-center">
                <div className="absolute w-[90px] h-[90px] md:w-[100px] md:h-[100px] bg-[#F4F6F8] rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
                <img src="/26.png" alt="Chụp hoặc tải ảnh lên" className="w-[85%] h-[85%] object-contain relative z-10" />
              </div>
              <h3 className="text-[16px] md:text-[17px] font-semibold text-[#111827] mb-2.5">Chụp hoặc tải ảnh lên</h3>
              <p className="text-[14px] md:text-[14.5px] text-[#64748b] font-normal leading-[1.65] max-w-[270px]">
                Sử dụng ảnh bạn đã có hoặc chụp ảnh mới. Hệ thống sẽ kiểm tra kỹ lưỡng để đảm bảo ảnh đạt chuẩn.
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
              <div className="relative w-[110px] h-[110px] md:w-[120px] md:h-[120px] mx-auto mb-6 flex items-center justify-center">
                <div className="absolute w-[90px] h-[90px] md:w-[100px] md:h-[100px] bg-[#F4F6F8] rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
                <img src="/28.png" alt="AI tự động tối ưu ảnh" className="w-[85%] h-[85%] object-contain relative z-10" />
              </div>
              <h3 className="text-[16px] md:text-[17px] font-semibold text-[#111827] mb-2.5">AI tự động tối ưu ảnh</h3>
              <p className="text-[14px] md:text-[14.5px] text-[#64748b] font-normal leading-[1.65] max-w-[270px]">
                Hệ thống AI sẽ tự động cắt, căn chỉnh kích thước và điều chỉnh phông nền cho bức ảnh của bạn.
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
              <div className="relative w-[110px] h-[110px] md:w-[120px] md:h-[120px] mx-auto mb-6 flex items-center justify-center">
                <div className="absolute w-[90px] h-[90px] md:w-[100px] md:h-[100px] bg-[#F4F6F8] rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
                <img src="/30.png" alt="Kiểm duyệt bởi chuyên gia" className="w-[85%] h-[85%] object-contain relative z-10" />
              </div>
              <h3 className="text-[16px] md:text-[17px] font-semibold text-[#111827] mb-2.5">Kiểm duyệt bởi chuyên gia</h3>
              <p className="text-[14px] md:text-[14.5px] text-[#64748b] font-normal leading-[1.65] max-w-[270px]">
                Một trong những chuyên gia của chúng tôi sẽ rà soát kỹ lưỡng ảnh của bạn và phản hồi chưa đầy một phút.
              </p>
            </motion.div>

          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="w-full border-t border-[#e2e8f0] relative z-10"></div>

      {/* Benefits Section */}
      <div className="max-w-[1000px] mx-auto px-4 lg:px-6 mt-0 mb-10 relative lg:-left-8">
        <div className="flex flex-col-reverse lg:flex-row justify-start items-start gap-12 lg:gap-8">
          
          {/* Left: Image */}
          <div className="w-full lg:w-[32%] flex-shrink-0 flex justify-center lg:justify-start lg:-mt-11">
            <img 
              src="/32.png" 
              alt="PixaID Benefits" 
              className="w-full max-w-[340px] lg:max-w-none h-auto object-contain"
            />
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-[63%] flex flex-col pt-2 lg:pt-6">
            
            <h2 className="text-[#111827] text-[28px] md:text-[32px] font-medium leading-[1.25] mb-3 whitespace-nowrap">
              Lợi ích của ứng dụng ảnh thẻ PixaID
            </h2>
            <div className="w-10 h-[2px] bg-[#fbbf24] mb-5"></div>
            <p className="text-[#4b5563] text-[14px] leading-[1.6] mb-10 max-w-[95%]">
              Thoải mái chụp ảnh tại nhà bằng điện thoại di động. Nhận kết quả khiến bạn hài lòng 100%!
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
              
              {/* Feature 1 */}
              <div className="flex flex-col border-b border-[#e2e8f0] pb-6">
                <svg className="w-[18px] h-[18px] text-[#fbbf24] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <h3 className="text-[#111827] text-[15px] font-semibold mb-1.5">Linh hoạt và tiện lợi</h3>
                <p className="text-[#64748b] text-[12.5px] leading-[1.6]">
                  Không còn phải đến tiệm chụp ảnh hay xếp hàng chờ đợi. Tự tạo ảnh thẻ chuẩn ngay trên điện thoại, mọi lúc bạn cần.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="flex flex-col border-b border-[#e2e8f0] pb-6">
                <svg className="w-[18px] h-[18px] text-[#fbbf24] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <h3 className="text-[#111827] text-[15px] font-semibold mb-1.5">Dịch vụ trọn gói</h3>
                <p className="text-[#64748b] text-[12.5px] leading-[1.6]">
                  Từ làm đẹp khuôn mặt, thay trang phục chuẩn, kiểm tra tiêu chuẩn ảnh thẻ đến in ảnh và giao tận nơi – tất cả chỉ trong một quy trình nhanh chóng.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="flex flex-col border-b border-[#e2e8f0] pb-6">
                <svg className="w-[18px] h-[18px] text-[#fbbf24] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                <h3 className="text-[#111827] text-[15px] font-semibold mb-1.5">Hỗ trợ chuyên nghiệp</h3>
                <p className="text-[#64748b] text-[12.5px] leading-[1.6]">
                  Đội ngũ PixaID luôn sẵn sàng hỗ trợ, giải đáp mọi thắc mắc và đồng hành cùng bạn trong suốt quá trình tạo ảnh thẻ.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="flex flex-col border-b border-[#e2e8f0] pb-6">
                <svg className="w-[18px] h-[18px] text-[#fbbf24] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
                <h3 className="text-[#111827] text-[15px] font-semibold mb-1.5">Kiểm tra tiêu chuẩn ảnh</h3>
                <p className="text-[#64748b] text-[12.5px] leading-[1.6]">
                  Mỗi bức ảnh được AI phân tích, căn chỉnh và kiểm tra theo tiêu chuẩn của từng loại giấy tờ trước khi được đội ngũ PixaID kiểm duyệt chất lượng.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Featured Section (Match Stripe Book of the Week Design) */}
      <div className="max-w-[1000px] mx-auto px-4 lg:px-6 mt-10 mb-20 md:mb-24 pt-4 md:pt-5 border-t border-[#e2e8f0]">
        
        {/* Top Header */}
        <div className="mb-6 text-center flex flex-col items-center">
          <h2 className="text-[#111827] text-[28px] md:text-[32px] font-medium leading-[1.25] mb-2">
            PixaID trên hành trình đổi mới công nghệ
          </h2>
          <div className="w-10 h-[2px] bg-[#fbbf24] mb-3"></div>
          <p className="text-[#64748b] text-[13.5px] md:text-[14px] font-normal max-w-full">
            Mang AI đến gần hơn với trải nghiệm ảnh thẻ thông minh.
          </p>
        </div>

        {/* Main Card */}
        <div className="flex flex-col md:flex-row relative border border-[#e2e8f0] shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          
          {/* Left Panel: Green Showcase */}
          <div className="w-full md:w-[40%] lg:w-[35%] bg-[#1d331f] flex items-center justify-center p-0 overflow-hidden">
            <motion.img 
              key={currentImageIndex}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
              src={`${eventData[currentImageIndex].image}?v=3`} 
              alt="PixaID Poster" 
              className="w-full h-full object-cover rounded-none"
            />
          </div>

          {/* Right Panel: Content */}
          <div className="w-full md:w-[60%] lg:w-[65%] bg-[#f6f9fc] p-8 pr-5 md:p-10 md:pr-4 lg:p-10 lg:pr-4 flex flex-col justify-center relative">
            

            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col mt-[-10px] md:mt-[-20px]"
            >
              {/* Title */}
              <h3 className="text-[#0a2540] text-[18px] md:text-[18px] font-normal leading-[1.3] mb-0">
                {eventData[currentImageIndex].title}
              </h3>
              
              {/* Subtitle */}
              {eventData[currentImageIndex].subtitle ? (
                <p className="text-[#6b7c93] text-[18px] md:text-[18px] font-normal leading-[1.3] mb-4 md:mb-6">
                  {eventData[currentImageIndex].subtitle}
                </p>
              ) : (
                <div className="mb-4 md:mb-6"></div>
              )}
              
              {/* Body */}
              <div className="text-[#425466] text-[14px] md:text-[14px] leading-[1.7] mb-0 flex flex-col gap-3">
                {eventData[currentImageIndex].paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </motion.div>
            
            {/* Footer / CTA */}
            <div className="mt-10 md:mt-16">
              <p className="text-[#6b7c93] text-[12.5px] mb-4 max-w-[420px] leading-relaxed">
                Tìm hiểu thêm về công nghệ và định hướng phát triển của chúng tôi:
              </p>
              
              <div className="flex flex-row gap-3">
                <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#e2e8f0] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:bg-slate-50 transition-colors">
                  <div className="w-3.5 h-3.5 bg-[#0a2540] rounded-[2px] flex items-center justify-center">
                    <span className="text-white text-[8px] font-bold">P</span>
                  </div>
                  <span className="text-[#0a2540] text-[13px] font-medium">Thông cáo báo chí</span>
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#e2e8f0] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:bg-slate-50 transition-colors">
                  <img src="/26.png" className="w-3.5 h-3.5 rounded-full object-cover grayscale opacity-80" />
                  <span className="text-[#0a2540] text-[13px] font-medium">Trải nghiệm ngay</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Premium SaaS Explainer Video */}
      <div className="mt-8 md:mt-10 w-full border-t border-slate-100 pt-8 md:pt-10">
        <div className="mb-2 md:mb-3 text-center flex flex-col items-center px-4">
          <h2 className="text-[#111827] text-[28px] md:text-[32px] font-medium leading-[1.25] mb-2">
            Hành Trình Tạo Nên Một Ảnh Thẻ Hoàn Hảo
          </h2>
          <div className="w-10 h-[2px] bg-[#fbbf24] mb-3"></div>
          <p className="text-[#64748b] text-[13.5px] md:text-[14px] font-normal max-w-full">
            Hãy dành 15 giây để xem ứng dụng chúng tôi tạo ảnh thẻ đạt chuẩn
          </p>
        </div>
        <ExplainerVideo />
      </div>
    </section>
  );
}
