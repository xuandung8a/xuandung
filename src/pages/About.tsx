import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Target, Compass, ShieldCheck, Rocket } from 'lucide-react';

export function About() {
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  // Fallback for old pages (AI Technology and Careers)
  if (currentPath === '/cong-nghe-ai' || currentPath === '/tuyen-dung') {
    return (
      <div className="bg-white min-h-screen pt-24 pb-20 font-sans">
        <section className="relative overflow-hidden bg-gray-50 border-b border-gray-200">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-20 lg:py-32 relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
                {currentPath === '/cong-nghe-ai' ? 'Sức mạnh AI định hình lại chuẩn mực hình ảnh' :
                 'Gia nhập đội ngũ PixaID kiến tạo tương lai'}
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                {currentPath === '/cong-nghe-ai' ? 'Tại PixaID, chúng tôi sử dụng mạng nơ-ron học sâu (Deep Learning) để tự động hóa hoàn toàn quy trình xử lý ảnh thẻ, đạt độ chính xác lên tới 99.9%.' :
                 'Chúng tôi đang tìm kiếm những tài năng xuất chúng đam mê công nghệ trí tuệ nhân tạo và xử lý ảnh (Computer Vision) để cùng nhau tạo ra sản phẩm thay đổi hàng triệu người dùng.'}
              </p>
              {currentPath === '/tuyen-dung' && (
                <a href="#jobs" className="inline-block bg-blue-600 text-white font-bold py-4 px-8 rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
                  Xem Vị Trí Tuyển Dụng
                </a>
              )}
            </div>
          </div>
          
          <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent opacity-50 transform skew-x-12 translate-x-20"></div>
        </section>

        <section className="max-w-[1200px] mx-auto px-6 lg:px-8 py-20">
          {currentPath === '/cong-nghe-ai' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Mô hình AI độc quyền</h2>
                <p className="text-lg text-gray-600 mb-6">
                  PixaID không sử dụng các API bên thứ ba. Chúng tôi tự phát triển và huấn luyện các mô hình AI chuyên biệt trên hàng triệu bức ảnh chân dung để hiểu rõ các yếu tố ánh sáng, cấu trúc khuôn mặt và chuẩn mực ICAO.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mt-1">✓</div>
                    <span className="ml-3 text-gray-700 font-medium">Nhận diện khuôn mặt đa điểm siêu tốc</span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mt-1">✓</div>
                    <span className="ml-3 text-gray-700 font-medium">Bóc tách nền (Background Matting) hoàn hảo tới từng sợi tóc</span>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mt-1">✓</div>
                    <span className="ml-3 text-gray-700 font-medium">Tự động thay trang phục (Smart Wardrobe) giữ nguyên phối cảnh</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-100 rounded-3xl h-[400px] flex items-center justify-center relative overflow-hidden shadow-inner">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="w-32 h-32 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="absolute font-mono text-blue-600 font-bold">AI.PROCESSING</span>
              </div>
            </div>
          )}

          {currentPath === '/tuyen-dung' && (
            <div id="jobs">
              <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Các Vị Trí Đang Tuyển Dụng</h2>
              <div className="grid gap-6">
                {[
                  { title: 'Senior AI Engineer (Computer Vision)', type: 'Full-time', location: 'Hà Nội' },
                  { title: 'Frontend Developer (React/Tailwind)', type: 'Full-time', location: 'Hà Nội / Remote' },
                  { title: 'Product Marketing Manager', type: 'Full-time', location: 'Hà Nội' }
                ].map((job, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-2xl p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between hover:border-blue-300 hover:shadow-md transition-all group">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{job.title}</h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="bg-gray-100 px-3 py-1 rounded-full">{job.type}</span>
                        <span className="flex items-center gap-1">
                          📍 {job.location}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <button className="text-blue-600 font-medium border border-blue-200 bg-blue-50 hover:bg-blue-600 hover:text-white px-6 py-2.5 rounded-xl transition-colors">
                        Ứng tuyển
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-16 bg-blue-50 rounded-3xl p-10 text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Không tìm thấy vị trí phù hợp?</h3>
                <p className="text-blue-800 mb-6 max-w-2xl mx-auto">Chúng tôi luôn mở cửa chào đón những tài năng khao khát khẳng định bản thân. Hãy gửi CV của bạn về cho chúng tôi.</p>
                <a href="mailto:tuyendung@pixaid.vn" className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-xl shadow-sm border border-blue-100 hover:bg-gray-50 transition-colors">
                  Gửi CV (tuyendung@pixaid.vn)
                </a>
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  // --- TRADITIONAL CORPORATE / B2B ABOUT PAGE ---
  return (
    <div className="bg-white min-h-screen pt-[72px] font-sans text-gray-800">
      
      {/* 1. Hero Banner */}
      <section className="w-full h-[300px] md:h-[450px] bg-slate-200 relative overflow-hidden">
        <img 
          src="/92.png" 
          alt="Đội ngũ PixaID" 
          className="w-full h-full object-cover" 
        />
      </section>

      {/* 2. Giới thiệu */}
      <section className="max-w-[1200px] mx-auto px-4 lg:px-8 pt-12 md:pt-16 pb-10 md:pb-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#449f99] mb-6">Giới thiệu về PixaID</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-justify text-[15px]">
              <p>
                <strong>Thiên thời - Địa lợi - Nhân hòa</strong>, Người ứng với thiên thời thì sáng lập cơ nghiệp. Bắt nguồn từ nhu cầu chuẩn hóa và số hóa quy trình xử lý hình ảnh cá nhân trong công tác hành chính, hồ sơ doanh nghiệp, PixaID ra đời với mong muốn mang lại giải pháp toàn diện và tối ưu nhất.
              </p>
              <p>
                Được thành lập với mục tiêu phục vụ khối doanh nghiệp, trường học và các tổ chức hành chính, hiện tại PixaID đang cung cấp nền tảng xử lý ảnh hồ sơ, ảnh thẻ tiêu chuẩn ICAO cho hàng trăm nghìn khách hàng. Chúng tôi luôn nỗ lực không ngừng nghỉ để mang đến những sản phẩm công nghệ vững chắc, bảo mật và dễ dàng tích hợp, tạo nền tảng cho những bước tiến bền vững.
              </p>
              <p>
                Trải qua quá trình phát triển, PixaID đã và đang xây dựng được niềm tin vững chắc từ các đối tác lớn. Không chỉ dừng lại ở việc cung cấp dịch vụ, với phương châm lấy chữ "Tín" làm tôn chỉ, tập thể lãnh đạo và nhân viên PixaID luôn hướng tới việc xây dựng một môi trường hợp tác bền vững.
              </p>
            </div>
          </div>
          <div>
            <img 
              src="/90.png" 
              alt="Hoạt động công ty PixaID" 
              className="w-full rounded-2xl shadow-md object-cover h-[350px]" 
            />
          </div>
        </div>
      </section>

      {/* 3. Hệ sinh thái giải pháp (Thay thế Lịch sử hình thành) */}
      <section className="bg-white py-12 md:py-16 border-y border-gray-200">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-16 max-w-[900px] mx-auto flex flex-col items-center">
            <h2 className="text-xl md:text-2xl font-bold text-[#0066cc] uppercase tracking-wide mb-6">VỀ PIXAID</h2>
            <p className="text-xl md:text-[24px] text-[#0066cc] font-normal leading-[1.7] text-center">
              Được thành lập từ tháng 5 năm 2026, đến nay PixaID đã trở thành công ty công nghệ tiên phong tại Việt Nam trong việc cung cấp các giải pháp Số hóa hình ảnh, Định danh điện tử và Tối ưu hóa hồ sơ
            </p>
          </div>

          {/* Ecosystem Layout */}
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
            
            {/* Left: Professional Ecosystem Diagram */}
            <div className="relative w-full max-w-[500px] mx-auto flex justify-center items-center">
              <img 
                src="/95.png" 
                alt="Hệ sinh thái giải pháp PixaID Platform" 
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Right: Text Description */}
            <div className="lg:pl-12 xl:pl-16 flex flex-col justify-center h-full">
              <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-teal-400 rounded-full mb-6"></div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-[#1a2f4c] mb-6 leading-tight tracking-tight">
                PixaID - Nền tảng cho sự chuyển đổi số
              </h3>
              <div className="text-[15px] text-gray-600 leading-relaxed space-y-5 text-left font-medium">
                <p>
                  Với hệ sinh thái giải pháp từ PixaID, doanh nghiệp và các tổ chức có thể vận hành quy trình thu thập, kiểm duyệt và quản lý hình ảnh hồ sơ tại một nơi duy nhất.
                </p>
                <p>
                  Từ việc tự động hóa bóc tách nền, nhận diện khuôn mặt, đối chiếu chuẩn ICAO, cho đến cung cấp API/SDK tích hợp sâu vào hệ thống nội bộ, tất cả đều được vận hành trơn tru và bảo mật tuyệt đối. 
                </p>
                <p>
                  PixaID giúp giảm thiểu 90% thời gian xử lý thủ công, tối ưu chi phí vận hành từ đó tạo nền tảng cho sự tăng trưởng và nâng cao trải nghiệm người dùng cuối.
                </p>
              </div>
            </div>
            
          </div>
        </div>
      </section>


      {/* 4. Tầm nhìn - Sứ mệnh - Đội ngũ */}
      <section className="max-w-[1100px] mx-auto px-4 lg:px-8 py-10 md:py-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          
          {/* Left: Text Content */}
          <div className="flex flex-col justify-center">
            <h2 className="text-[36px] font-extrabold text-[#3a4959] mb-8">Đội ngũ PixaID</h2>
            
            <div className="border-l-[4px] border-[#0066cc] pl-6 mb-8">
              <p className="text-[18px] text-[#0066cc] leading-[1.6]">
                Thành lập năm 2026, PixaID quy tụ đội ngũ chuyên gia công nghệ tràn đầy nhiệt huyết, chung tầm nhìn kiến tạo nền tảng số hóa hàng đầu.
              </p>
            </div>
            
            <p className="text-[16px] text-gray-500 leading-[1.8]">
              Chúng tôi nỗ lực đặt sự phát triển con người và trải nghiệm khách hàng lên trên các lợi ích kinh doanh ngắn hạn. PixaID rất trân trọng những đóng góp sáng tạo của nhân viên vào sự phát triển chung của hệ sinh thái giải pháp. Đội ngũ quản lý luôn lắng nghe, hỗ trợ để mỗi cá nhân có thể phát huy mọi tiềm năng, góp phần đưa PixaID phát triển vươn xa hơn nữa.
            </p>
          </div>

          {/* Right: Graphic Image */}
          <div className="flex justify-center lg:justify-end lg:translate-x-6 relative z-10 -mb-4 lg:-mb-6">
            <img 
              src="/94.png" 
              alt="Tầm nhìn, Sứ mệnh, Giá trị cốt lõi, Chiến lược PixaID" 
              className="w-full max-w-[550px] h-auto object-contain scale-105" 
            />
          </div>
          
        </div>
      </section>

      {/* 5. Hệ sinh thái (Sapo Style) */}



    </div>
  );
}
