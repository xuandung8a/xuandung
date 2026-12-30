import { useState, useEffect } from 'react';
import { Home, ShieldCheck, UserCheck, Star, Bot, Zap, Image as ImageIcon, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ExplainerVideo } from './ExplainerVideo';
import { Link } from 'react-router-dom';

export function QuickDemoVideo() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const eventData = [
    {
      image: "/31.png",
      title: "Ra mắt giải pháp AI toàn diện cho dịch vụ ảnh thẻ thông minh",
      subtitle: "Đội ngũ sáng lập PixaID",
      paragraphs: [
        "Tại sự kiện công nghệ quy mô lớn, PixaID đã chính thức ra mắt nền tảng tạo ảnh thẻ ứng dụng trí tuệ nhân tạo (AI). Giải pháp tích hợp nhận diện khuôn mặt, tự động căn chỉnh theo khổ ảnh, thay nền và kiểm tra chất lượng ảnh chỉ trong vài giây.",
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
      desc: "Sử dụng ảnh bạn đã có hoặc chụp ảnh mới. Ảnh được tự động kiểm tra và báo lỗi nếu chưa đạt."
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
      desc: "Ảnh được xử lý ngay trên thiết bị của bạn, chỉ lưu lại khi bạn đồng ý."
    },
    {
      icon: UserCheck,
      title: "Hỗ trợ tận tâm",
      desc: "Gửi câu hỏi qua trang liên hệ khi bạn cần giúp."
    },
    {
      icon: Star,
      title: "Xem trước khi tải",
      desc: "Kiểm tra ảnh trên màn hình và tạo lại miễn phí nếu chưa ưng."
    }
  ];

  return (
    <section className="bg-white pt-10 pb-12 md:pt-12 md:pb-16 font-sans border-b border-slate-100 overflow-hidden">

      {/* Top Section: 3 Banners */}
      <div className="max-w-5xl mx-auto px-4 lg:px-6 mb-8 lg:mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full items-start">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            className="w-full max-md:-mt-0.5 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
          >
            <img src="/22.png" alt="Ảnh thẻ chuẩn chỉ 3 phút" className="w-full h-auto block" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-full rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
          >
            <img src="/24.png" alt="Dịch vụ chuyên nghiệp" className="w-full h-auto block" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
          >
            <img src="/86.png" alt="Đạt chuẩn quốc tế" className="w-full h-auto block" />
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        {/* Bottom Section: How it works */}
        <div className="mt-8 md:mt-12 mb-16 max-md:mb-4 text-center flex flex-col items-center">
          <h2 className="text-[#111827] text-[28px] md:text-[32px] font-medium leading-[1.25] mb-3 max-md:hidden">
            Ứng dụng PixaID hoạt động như thế nào?
          </h2>
          <div className="w-10 h-[2px] bg-[#fbbf24] max-md:bg-[#1646E8] mb-5 max-md:hidden"></div>
          <div className="mb-8 hidden flex-col gap-1 md:flex">
            <p className="text-[15.5px] md:text-[16px] text-[#111827] font-medium">
              Chụp ảnh thẻ hoàn hảo trong chưa đầy 3 phút!
            </p>
            <p className="text-[13.5px] md:text-[14px] text-[#64748b] font-normal">
              Chỉ vài thao tác là có ảnh thẻ cực xịn!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 lg:gap-12 w-full max-w-[960px] mx-auto relative">
            
            {/* Animated Connecting Line */}
            <div className="hidden md:block absolute top-[60px] left-[18%] right-[18%] h-[2px] z-0">
               <svg width="100%" height="2" className="text-blue-200">
                  <motion.line 
                    x1="0" y1="1" x2="100%" y2="1" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeDasharray="8 8" 
                    animate={{ strokeDashoffset: [0, -32] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  />
               </svg>
            </div>

            {/* Step 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              className="flex flex-col items-center group cursor-pointer relative z-10 max-md:hidden"
            >
              <div className="relative w-[190px] h-[190px] md:w-[120px] md:h-[120px] mx-auto mb-3 md:mb-6 flex items-center justify-center">
                <div className="absolute w-[150px] h-[150px] md:w-[100px] md:h-[100px] bg-[#F4F6F8] md:group-hover:bg-blue-50 md:group-hover:scale-110 transition-all duration-500 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
                <motion.div 
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0 }}
                  className="w-[85%] h-[85%] relative z-10"
                >
                  <img src="/26.png" alt="Chụp hoặc tải ảnh lên" className="w-full h-full object-contain md:group-hover:scale-110 md:group-hover:drop-shadow-xl transition-all duration-500" />
                </motion.div>
              </div>
              <h3 className="text-[19px] md:text-[17px] font-semibold text-[#111827] md:group-hover:text-blue-600 transition-colors mb-3 md:mb-2.5">Chụp hoặc tải ảnh lên</h3>
              <p className="text-[15px] md:text-[14.5px] text-[#64748b] font-normal leading-[1.65] max-w-[300px] md:max-w-[270px]">
                Sử dụng ảnh bạn đã có hoặc chụp ảnh mới. Hệ thống kiểm tra và báo lỗi nếu ảnh chưa đạt.
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center group cursor-pointer relative z-10 max-md:hidden"
            >
              <div className="relative w-[190px] h-[190px] md:w-[120px] md:h-[120px] mx-auto mb-3 md:mb-6 flex items-center justify-center">
                <div className="absolute w-[150px] h-[150px] md:w-[100px] md:h-[100px] bg-[#F4F6F8] md:group-hover:bg-indigo-50 md:group-hover:scale-110 transition-all duration-500 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
                <motion.div 
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1 }}
                  className="w-[85%] h-[85%] relative z-10"
                >
                  <img src="/28.png" alt="AI tự động tối ưu ảnh" className="w-full h-full object-contain md:group-hover:scale-110 md:group-hover:drop-shadow-xl transition-all duration-500" />
                </motion.div>
              </div>
              <h3 className="text-[19px] md:text-[17px] font-semibold text-[#111827] md:group-hover:text-indigo-600 transition-colors mb-3 md:mb-2.5">AI tự động tối ưu ảnh</h3>
              <p className="text-[15px] md:text-[14.5px] text-[#64748b] font-normal leading-[1.65] max-w-[300px] md:max-w-[270px]">
                Hệ thống AI sẽ tự động cắt, căn chỉnh kích thước và điều chỉnh phông nền cho bức ảnh của bạn.
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center group cursor-pointer relative z-10 max-md:hidden"
            >
              <div className="relative w-[190px] h-[190px] md:w-[120px] md:h-[120px] mx-auto mb-3 md:mb-6 flex items-center justify-center">
                <div className="absolute w-[150px] h-[150px] md:w-[100px] md:h-[100px] bg-[#F4F6F8] md:group-hover:bg-amber-50 md:group-hover:scale-110 transition-all duration-500 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
                <motion.div 
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 2 }}
                  className="w-[85%] h-[85%] relative z-10"
                >
                  <img src="/30.png" alt="Kiểm tra tự động" className="w-full h-full object-contain md:group-hover:scale-110 md:group-hover:drop-shadow-xl transition-all duration-500" />
                </motion.div>
              </div>
              <h3 className="text-[19px] md:text-[17px] font-semibold text-[#111827] md:group-hover:text-amber-600 transition-colors mb-3 md:mb-2.5">Kiểm tra tự động</h3>
              <p className="text-[15px] md:text-[14.5px] text-[#64748b] font-normal leading-[1.65] max-w-[300px] md:max-w-[270px]">
                Ảnh được chấm tự động theo 12 tiêu chí, kết quả hiện trong vài giây.
              </p>
            </motion.div>

          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="max-w-[1000px] mx-auto border-t border-[#e2e8f0] relative z-10"></div>

      {/* Benefits Section */}
      <div className="max-w-[1000px] mx-auto px-4 lg:px-6 mt-0 mb-2 relative lg:-left-8">
        <div className="flex flex-col-reverse lg:flex-row justify-start items-start gap-12 lg:gap-8 max-md:gap-0">
          
          {/* Left: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full lg:w-[32%] flex-shrink-0 flex justify-center max-md:hidden lg:justify-start lg:-mt-11"
          >
            <motion.img 
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              src="/32.png" 
              alt="PixaID Benefits" 
              className="w-full max-w-[340px] lg:max-w-none h-auto object-contain mix-blend-multiply"
            />
          </motion.div>

          {/* Right: Content */}
          <div className="flex w-full flex-col items-center pt-8 text-center md:pt-2 lg:w-[63%] lg:items-start lg:pt-6 lg:text-left">
            
            <h2 className="mb-4 text-[#111827] text-[30px] font-medium leading-[1.2] md:mb-3 md:text-[32px] md:leading-[1.25] lg:whitespace-nowrap">
              Lợi ích của ứng dụng ảnh thẻ PixaID
            </h2>
            <div className="mb-2 h-[2px] w-16 bg-[#fbbf24] max-md:bg-[#1646E8] md:mb-5 lg:w-10"></div>
            <p className="mb-8 max-w-full max-md:hidden max-md:max-w-[320px] max-md:text-[17px] max-md:text-[#111827] text-[#4b5563] text-[16px] leading-[1.6] lg:mb-10 lg:max-w-[95%] lg:text-[14px]">
              <span className="max-md:font-semibold">Thoải mái chụp ảnh tại nhà bằng điện thoại di động.</span> Nhận kết quả khiến bạn hài lòng 100%!
            </p>
            <div className="relative -mt-4 mb-4 h-[400px] w-full max-w-[320px] overflow-hidden md:hidden">
              <img src="/32.png" alt="PixaID Benefits" className="-mt-10 h-auto w-full object-contain mix-blend-multiply" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-x-5 gap-y-6 md:gap-x-10">
              
              {/* Feature 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex flex-col items-center border-b border-[#e2e8f0] pb-6 text-center group cursor-default md:items-start md:text-left max-md:items-center max-md:text-center"
              >
                <svg className="mb-3 h-[22px] w-[22px] text-[#fbbf24] max-md:text-[#1646E8] md:h-[18px] md:w-[18px] group-hover:scale-125 group-hover:-translate-y-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <h3 className="text-[#111827] text-[15px] font-semibold mb-1.5 group-hover:text-[#fbbf24] transition-colors duration-300">Linh hoạt và tiện lợi</h3>
                <p className="text-[#64748b] text-[13px] md:text-[12.5px] leading-[1.55] md:leading-[1.6]">
                  <span className="md:hidden">Tự tạo ảnh thẻ chuẩn ngay trên điện thoại, mọi lúc bạn cần.</span><span className="max-md:hidden">Không còn phải đến tiệm chụp ảnh hay xếp hàng chờ đợi. Tự tạo ảnh thẻ chuẩn ngay trên điện thoại, mọi lúc bạn cần.</span>
                </p>
              </motion.div>

              {/* Feature 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col items-center border-b border-[#e2e8f0] pb-6 text-center group cursor-default md:items-start md:text-left max-md:items-center max-md:text-center"
              >
                <svg className="mb-3 h-[22px] w-[22px] text-[#fbbf24] max-md:text-[#1646E8] md:h-[18px] md:w-[18px] group-hover:scale-125 group-hover:-translate-y-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <h3 className="text-[#111827] text-[15px] font-semibold mb-1.5 group-hover:text-[#fbbf24] transition-colors duration-300">Dịch vụ trọn gói</h3>
                <p className="text-[#64748b] text-[13px] md:text-[12.5px] leading-[1.55] md:leading-[1.6]">
                  <span className="md:hidden">Từ chụp ảnh, đổi phông đến tải tệp để in.</span><span className="max-md:hidden">Từ chụp ảnh, kiểm tra tiêu chí ảnh thẻ, đổi phông, ghép áo sơ mi đến tải tệp để in, tất cả trong một quy trình nhanh chóng.</span>
                </p>
              </motion.div>

              {/* Feature 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex flex-col items-center border-b border-[#e2e8f0] pb-6 text-center max-md:border-b-0 max-md:pb-0 md:items-start md:border-b-0 md:pb-0 md:text-left group cursor-default max-md:items-center max-md:text-center"
              >
                <svg className="mb-3 h-[22px] w-[22px] text-[#fbbf24] max-md:text-[#1646E8] md:h-[18px] md:w-[18px] group-hover:scale-125 group-hover:-translate-y-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                <h3 className="text-[#111827] text-[15px] font-semibold mb-1.5 group-hover:text-[#fbbf24] transition-colors duration-300">Hỗ trợ chuyên nghiệp</h3>
                <p className="text-[#64748b] text-[13px] md:text-[12.5px] leading-[1.55] md:leading-[1.6]">
                  <span className="md:hidden">Luôn sẵn sàng hỗ trợ và giải đáp thắc mắc.</span><span className="max-md:hidden">Đội ngũ PixaID luôn sẵn sàng hỗ trợ, giải đáp mọi thắc mắc và đồng hành cùng bạn trong suốt quá trình tạo ảnh thẻ.</span>
                </p>
              </motion.div>

              {/* Feature 4 */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex flex-col items-center text-center group cursor-default md:items-start md:text-left max-md:items-center max-md:text-center"
              >
                <svg className="mb-3 h-[22px] w-[22px] text-[#fbbf24] max-md:text-[#1646E8] md:h-[18px] md:w-[18px] group-hover:scale-125 group-hover:-translate-y-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
                <h3 className="text-[#111827] text-[15px] font-semibold mb-1.5 group-hover:text-[#fbbf24] transition-colors duration-300">Kiểm tra tiêu chuẩn<span className="max-md:hidden"> ảnh</span></h3>
                <p className="text-[#64748b] text-[13px] md:text-[12.5px] leading-[1.55] md:leading-[1.6]">
                  <span className="md:hidden">AI kiểm tra theo chuẩn giấy tờ, nhân viên duyệt chất lượng.</span><span className="max-md:hidden">Mỗi bức ảnh được AI phân tích, căn chỉnh và kiểm tra theo tiêu chuẩn của từng loại giấy tờ trước khi được đội ngũ PixaID kiểm duyệt chất lượng.</span>
                </p>
              </motion.div>

            </div>
          </div>

        </div>
      </div>

      {/* Featured Section (Match Stripe Book of the Week Design) */}
      <div className="max-w-[1000px] mx-auto px-4 lg:px-6 mt-4 mb-12 md:mb-16 pt-1 max-md:pt-8 border-t border-[#e2e8f0]">
        
        {/* Top Header */}
        <div className="mb-6 max-md:mb-2 text-center flex flex-col items-center">
          <h2 className="text-[#111827] text-[28px] md:text-[32px] font-medium leading-[1.25] mb-2">
            PixaID trên hành trình đổi mới công nghệ
          </h2>
          <div className="w-10 h-[2px] bg-[#fbbf24] max-md:bg-[#1646E8] mb-3 max-md:mb-0"></div>
          <p className="text-[#64748b] text-[13.5px] md:text-[14px] font-normal max-w-full max-md:hidden">
            Mang AI đến gần hơn với trải nghiệm ảnh thẻ thông minh.
          </p>
        </div>

        {/* Main Card */}
        {/* Main Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="flex flex-col md:flex-row relative border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl overflow-hidden group hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] transition-shadow duration-500 bg-white"
        >
          
          {/* Left Panel: Showcase */}
          <div className="w-full md:w-[40%] lg:w-[35%] bg-slate-900 flex items-center justify-center p-0 overflow-hidden relative max-md:aspect-[2/3]">
            <motion.img 
              key={currentImageIndex}
              initial={{ opacity: 0.4, scale: 1.1, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
              src={`${eventData[currentImageIndex].image}?v=3`} 
              alt="PixaID Poster" 
              className="w-full h-full object-cover max-md:absolute max-md:inset-0 group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
            />
            {/* Progress Bar Timer */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-black/30 z-10">
              <motion.div 
                key={`progress-${currentImageIndex}`}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
                className="h-full bg-white/80"
              />
            </div>
            {/* Subtle Overlay to make image look premium */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Right Panel: Content */}
          <div className="w-full md:w-[60%] lg:w-[65%] bg-gradient-to-br from-slate-50 to-white p-8 pr-5 md:p-10 md:pr-10 lg:p-12 flex flex-col justify-center relative overflow-hidden">
            
            {/* Background Glow Effect on Hover */}
            <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[200%] transition-all duration-[1.5s] ease-in-out pointer-events-none rotate-12 z-0" />

            {/* Animated Ambient Background Orbs */}
            <motion.div 
              animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.3, 0.15], x: [0, 20, 0], y: [0, -20, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[-15%] right-[-10%] w-[350px] h-[350px] bg-blue-300/30 rounded-full blur-[80px] pointer-events-none"
            />
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.25, 0.1], x: [0, -30, 0], y: [0, 30, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[-15%] left-[-10%] w-[350px] h-[350px] bg-indigo-300/20 rounded-full blur-[80px] pointer-events-none"
            />

            <div className="grid">
              {/* Bản vô hình của mọi ảnh, xếp chồng để thẻ luôn cao bằng ảnh dài nhất, không nhảy khi đổi ảnh */}
              {eventData.map((ev, k) => (
                <div key={`sizer-${k}`} aria-hidden className="invisible col-start-1 row-start-1 flex flex-col mt-[-10px] md:mt-[-20px] relative z-10">
                  <h3 className="text-[18px] font-normal leading-[1.3] mb-0">{ev.title}</h3>
                  {ev.subtitle ? <p className="text-[18px] font-normal leading-[1.3] mb-4 md:mb-6">{ev.subtitle}</p> : <div className="mb-4 md:mb-6"></div>}
                  <div className="text-[14px] leading-[1.7] mb-0 flex flex-col gap-3">
                    {ev.paragraphs.map((p, idx) => (
                      <p key={idx}>
                        {p.includes('Đó là cách PixaID') ? (
                          <>
                            {p.slice(0, p.indexOf('Đó là cách PixaID')).trimEnd()}
                            <span className="max-md:hidden"> {p.slice(p.indexOf('Đó là cách PixaID'))}</span>
                          </>
                        ) : (
                          p
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
              <div className="col-start-1 row-start-1">
              <motion.div
                key={currentImageIndex}
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                className="flex flex-col mt-[-10px] md:mt-[-20px] relative z-10"
              >
                {/* Title */}
                <motion.h3 
                  variants={{ hidden: { opacity: 0, y: 15, filter: 'blur(8px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)' } }}
                  transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                  className="text-[#0a2540] text-[18px] md:text-[18px] font-normal leading-[1.3] mb-0"
                >
                  {eventData[currentImageIndex].title}
                </motion.h3>
                
                {/* Subtitle */}
                {eventData[currentImageIndex].subtitle ? (
                  <motion.p 
                    variants={{ hidden: { opacity: 0, y: 15, filter: 'blur(8px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)' } }}
                    transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                    className="text-[#6b7c93] text-[18px] md:text-[18px] font-normal leading-[1.3] mb-4 md:mb-6"
                  >
                    {eventData[currentImageIndex].subtitle}
                  </motion.p>
                ) : (
                  <div className="mb-4 md:mb-6"></div>
                )}
                
                {/* Body */}
                <motion.div 
                  variants={{ hidden: { opacity: 0, y: 15, filter: 'blur(8px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)' } }}
                  transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                  className="text-[#425466] text-[14px] md:text-[14px] leading-[1.7] mb-0 flex flex-col gap-3"
                >
                  {eventData[currentImageIndex].paragraphs.map((p, idx) => (
                    <p key={idx}>
                      {p.includes('Đó là cách PixaID') ? (
                        <>
                          {p.slice(0, p.indexOf('Đó là cách PixaID')).trimEnd()}
                          <span className="max-md:hidden"> {p.slice(p.indexOf('Đó là cách PixaID'))}</span>
                        </>
                      ) : (
                        p
                      )}
                    </p>
                  ))}
                </motion.div>
              </motion.div>
              </div>
            </div>
            
            {/* Footer / CTA */}
            <div className="mt-10 md:mt-16">
              <p className="text-[#6b7c93] text-[12.5px] mb-4 max-w-[420px] leading-relaxed">
                Tìm hiểu thêm về công nghệ và định hướng phát triển của chúng tôi:
              </p>
              
              <div className="flex flex-row flex-wrap gap-4 mt-2 relative z-10 max-md:flex-nowrap max-md:gap-3">
                <Link to="/gioi-thieu" className="group relative flex items-center gap-3 px-4 py-2.5 max-md:flex-1 max-md:min-w-0 max-md:justify-center max-md:gap-1.5 max-md:px-1.5 bg-white border border-slate-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="w-6 h-6 max-md:w-5 max-md:h-5 bg-[#0a2540] rounded-md flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 z-10 shadow-inner">
                    <span className="text-white text-[11px] font-bold">P</span>
                  </div>
                  <span className="text-[#0a2540] text-[13.5px] max-md:text-[12.5px] max-md:whitespace-nowrap font-semibold z-10">Thông cáo báo chí</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300 z-10 ml-0.5 max-md:hidden" />
                </Link>

                <Link to="/upload" className="group relative flex items-center gap-3 px-4 py-2.5 max-md:flex-1 max-md:min-w-0 max-md:justify-center max-md:gap-1.5 max-md:px-1.5 bg-[#0a2540] border border-[#0a2540] rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_20px_rgba(10,37,64,0.25)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="w-6 h-6 max-md:w-5 max-md:h-5 bg-white rounded-md flex items-center justify-center group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 z-10 shadow-sm p-[3px]">
                     <img src="/26.png" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-white text-[13.5px] max-md:text-[12.5px] max-md:whitespace-nowrap font-semibold z-10">Trải nghiệm ngay</span>
                  <ArrowRight className="w-4 h-4 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 z-10 ml-0.5 max-md:hidden" />
                </Link>
              </div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* Premium SaaS Explainer Video */}
      <div id="demo-video" className="w-full max-w-[1400px] mx-auto px-4 lg:px-6 mt-2 md:mt-4 pt-4 md:pt-6 border-t border-[#e2e8f0] relative">
        {/* Abstract Background Shapes for Video Section */}
        <div className="absolute top-[20%] left-[-15%] w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] -z-10 pointer-events-none hidden xl:block"></div>
        <div className="absolute bottom-[-10%] right-[-15%] w-[600px] h-[600px] bg-indigo-50/50 rounded-full blur-[120px] -z-10 pointer-events-none hidden xl:block"></div>
        
        {/* Decorative Grid Pattern */}
        <div className="absolute top-[15%] left-[-5%] w-[200px] h-[300px] -z-10 opacity-[0.25] hidden xl:block" style={{ backgroundImage: 'radial-gradient(#94a3b8 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[200px] h-[200px] -z-10 opacity-[0.25] hidden xl:block" style={{ backgroundImage: 'radial-gradient(#94a3b8 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}></div>

        <div className="mb-5 md:mb-3 text-center flex flex-col items-center px-4 relative z-10">
          <h2 className="text-[#111827] text-[28px] md:text-[32px] font-medium leading-[1.25] mb-2 max-md:relative max-md:top-0.5 max-md:mb-4 max-md:text-[25px] max-md:leading-[1.25] max-md:[text-wrap:balance]">
            Khám phá cách PixaID tạo nên ảnh thẻ hoàn hảo
          </h2>
          <div className="w-10 h-[2px] bg-[#fbbf24] max-md:bg-[#1646E8] mb-1.5 max-md:mb-4 max-md:w-16"></div>
          <p className="max-md:hidden text-[#64748b] text-[13.5px] md:text-[14px] font-normal max-w-full max-md:max-w-[300px] max-md:text-[16px] max-md:leading-[1.6] max-md:text-[#111827] max-md:[text-wrap:balance]">
            Hãy dành 15 giây để xem ứng dụng <span className="md:hidden">tôi hoạt động</span><span className="max-md:hidden">chúng tôi tạo ảnh thẻ đạt chuẩn</span>
          </p>
        </div>
        <ExplainerVideo />
      </div>
    </section>
  );
}
