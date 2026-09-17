import { Link } from 'react-router-dom';
import { UploadCloud, ChevronRight, Home, Clock, User, Eye } from 'lucide-react';

export function PhotoStandards() {
  return (
    <div className="bg-[#f2f5f8] min-h-screen font-sans text-[#333] selection:bg-[#42b8c3]/20">
      
      {/* 1. Header Spacer */}
      <div className="pt-[100px] lg:pt-[120px]"></div>

      {/* 2. Document Layout */}
      <main className="max-w-[950px] mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        
        {/* WHITE BOARD CONTAINER */}
        <div className="bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100 p-6 sm:px-8 sm:py-6 md:px-10 md:py-8 font-sans">
        
          {/* Blog Header Section */}
          <div className="relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-[14px] mb-2">
              <Link to="/" className="hover:opacity-80 transition-opacity flex items-center text-[#289CA0]">
                <Home size={18} fill="currentColor" />
              </Link>
              <span className="text-slate-400 text-[13px] font-normal mx-0.5">&gt;</span>
              <span className="bg-[#e4f6f7] px-3.5 py-[3px] rounded-full text-[#289CA0] text-[13.5px] font-medium leading-none flex items-center h-[24px]">Tin tức</span>
            </div>

            {/* Title */}
            <h1 className="text-[24px] sm:text-[26px] font-bold text-[#289CA0] leading-snug mb-1.5">
              Tiêu chuẩn ảnh trên PixaID
            </h1>

            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-6 text-[14px] text-[#334155] font-normal mb-2">
              <div className="flex items-center gap-1.5">
                <Clock size={16} strokeWidth={2.5} className="text-[#289CA0]" />
                <span>17/08/2026, 01:50 pm</span>
              </div>
              <div className="flex items-center gap-1.5">
                <User size={16} fill="currentColor" strokeWidth={1.5} className="text-[#289CA0]" />
                <span className="text-[#289CA0] hover:opacity-80 cursor-pointer transition-colors font-medium">Lê Xuân Dũng</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Eye size={17} strokeWidth={2.5} className="text-[#289CA0]" />
                <span>15,268</span>
              </div>
            </div>
          </div>

          {/* Banner Image */}
          <div className="w-full relative rounded-lg overflow-hidden mb-4">
            <img src="/100.png" alt="Tiêu chuẩn ảnh trên PixaID" className="w-full h-auto object-cover block" />
          </div>

        <div className="text-[16px] leading-[1.7] text-[#111]">
          {/* Main Heading like "1. Thu thập thông tin cá nhân" removed as it's now in the banner/title */}
          <p className="mb-4">
            Để đảm bảo chất lượng tốt nhất và tỷ lệ hợp lệ cao khi nộp hồ sơ, PixaID áp dụng các tiêu chuẩn ảnh như sau:
          </p>

          {/* Subheading like "Thông tin cá nhân cơ bản:" */}
          <h3 className="text-[18px] font-bold mt-10 mb-4 text-[#0F172A]">1. Thông số kỹ thuật & Định dạng cơ bản:</h3>
          <ul className="space-y-5 mb-8">
            <li className="relative pl-5 text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:bg-[#2563EB] before:rounded-full">
              <span className="font-semibold text-[#1E293B]">Kích thước và tỷ lệ ảnh:</span> Chi tiết hỗ trợ mọi kích thước phổ biến như 3x4cm, 4x6cm (chuẩn Việt Nam) và 2x2 inch (51x51mm đối với Visa Mỹ, quốc tế). Hình ảnh phải được cắt xén (crop) theo đúng tỷ lệ khung hình tiêu chuẩn được yêu cầu bởi cơ quan cấp phát. Tuyệt đối không chấp nhận các bức ảnh bị bóp méo, kéo giãn làm sai lệch tỷ lệ thực tế.
            </li>
            <li className="relative pl-5 text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:bg-[#2563EB] before:rounded-full">
              <span className="font-semibold text-[#1E293B]">Phông nền (Background):</span> Nền phải là màu trắng trơn hoặc xanh dương nhạt (tùy theo loại giấy tờ). Không sử dụng phông nền có họa tiết, kết cấu (texture), bóng râm của người đổ lên tường, hoặc có bất kỳ đồ vật lọt vào khung hình. Khuyến nghị chụp trên tường trơn sáng màu, hệ thống AI của PixaID sẽ tự động tách nền và thay nền chuẩn xác 100%.
            </li>
            <li className="relative pl-5 text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:bg-[#2563EB] before:rounded-full">
              <span className="font-semibold text-[#1E293B]">Ánh sáng và độ phơi sáng:</span> Nguồn sáng phải phân bổ đồng đều trên toàn bộ khuôn mặt. Không chấp nhận hình ảnh bị thiếu sáng, cháy sáng (overexposed) làm mất chi tiết da, hoặc có bóng đổ hằn sâu chia nửa khuôn mặt. Hạn chế sử dụng đèn flash chiếu thẳng trực diện gây lóa (glare) hoặc mắt đỏ.
            </li>
            <li className="relative pl-5 text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:bg-[#2563EB] before:rounded-full">
              <span className="font-semibold text-[#1E293B]">Độ sắc nét và tương phản:</span> Hình ảnh thu được phải sắc nét cao, lấy nét chính xác vào đôi mắt. Tuyệt đối không sử dụng ảnh bị mờ nhòe do rung tay, ảnh có độ phân giải thấp bị vỡ hạt (pixelated). Không được sử dụng các phần mềm làm đẹp (beauty filters) làm mịn da quá mức, làm thay đổi cấu trúc tự nhiên của khuôn mặt.
            </li>
            <li className="relative pl-5 text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:bg-[#2563EB] before:rounded-full">
              <span className="font-semibold text-[#1E293B]">Chất lượng xuất bản:</span> Đối với nhu cầu in ấn, ảnh phải đạt độ phân giải tối thiểu 300 DPI và in trên giấy ảnh chất lượng cao chuyên dụng, không rạn nứt hay dính mực. Đối với hồ sơ điện tử trực tuyến, tệp tin xuất ra thường ở định dạng JPEG/JPG nguyên bản với dung lượng tối ưu từ 1MB đến 5MB để đảm bảo giữ nguyên siêu dữ liệu (metadata).
            </li>
          </ul>

          {/* Subheading like "Thông tin liên quan đến sản phẩm/dịch vụ:" */}
          <h3 className="text-[18px] font-bold mt-10 mb-4 text-[#0F172A]">2. Yêu cầu sinh trắc học về khuôn mặt & Chủ thể:</h3>
          <ul className="space-y-5 mb-8">
            <li className="relative pl-5 text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:bg-[#2563EB] before:rounded-full">
              <span className="font-semibold text-[#1E293B]">Tỷ lệ khuôn mặt theo chuẩn ICAO:</span> Khoảng cách từ đỉnh cằm đến đỉnh đầu phải chiếm từ 70% đến tối đa 80% chiều cao của toàn bộ bức ảnh. Khuôn mặt phải được đặt ở vị trí chính giữa trung tâm của khung hình, đồng thời chừa một khoảng trống thích hợp từ đỉnh đầu đến mép trên của ảnh.
            </li>
            <li className="relative pl-5 text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:bg-[#2563EB] before:rounded-full">
              <span className="font-semibold text-[#1E293B]">Vị trí và góc chụp:</span> Chụp thẳng góc (Full face). Không chấp nhận các bức ảnh chụp nghiêng đầu (profile), chụp ngước cằm lên hoặc cúi gầm mặt xuống. Hai bên vai phải cân bằng và nằm ngang phẳng trong khung hình.
            </li>
            <li className="relative pl-5 text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:bg-[#2563EB] before:rounded-full">
              <span className="font-semibold text-[#1E293B]">Biểu cảm khuôn mặt:</span> Mắt phải mở to rõ ràng, nhìn thẳng trực diện vào ống kính camera. Biểu cảm khuôn mặt bắt buộc phải giữ ở trạng thái tự nhiên (Neutral expression). Tuyệt đối không cười tươi hở răng, không nhíu mày, há miệng hay nhắm mắt.
            </li>
            <li className="relative pl-5 text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:bg-[#2563EB] before:rounded-full">
              <span className="font-semibold text-[#1E293B]">Quy định về trang phục:</span> Khuyến khích mặc áo sơ mi hoặc áo có cổ, với màu sắc có sự tương phản rõ rệt so với phông nền (Ví dụ: mặc áo màu tối khi sử dụng phông nền trắng). Tránh mặc áo trễ cổ sâu, áo sát nách, áo hở vai, hoặc các trang phục rằn ri, quân phục (ngoại trừ trường hợp có quy định riêng biệt).
            </li>
            <li className="relative pl-5 text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:bg-[#2563EB] before:rounded-full">
              <span className="font-semibold text-[#1E293B]">Quy tắc không che khuất điểm nhận diện:</span> 
              <br/>- <strong>Tóc:</strong> Tóc mái không được mọc dài che khuất mắt hoặc lông mày. Tóc xõa hai bên không được che lấp vành tai và gò má.
              <br/>- <strong>Kính:</strong> Khuyến nghị tháo hoàn toàn kính râm và kính cận khi chụp. Kính có thể gây hiện tượng lóa đèn (glare) hoặc gọng kính quá dày che khuất mí mắt, làm giảm tỷ lệ nhận diện sinh trắc học bởi AI của cơ quan xét duyệt.
              <br/>- <strong>Mũ và phụ kiện:</strong> Tuyệt đối không được đội mũ, nón, băng đô hay tai nghe. Chỉ chấp nhận khăn trùm đầu vì lý do tôn giáo hoặc y khoa, nhưng phải đảm bảo khăn không tạo bóng đổ trên mặt và không che khuất bất kỳ phần nào của khuôn mặt từ chân tóc trên trán xuống tận dưới cằm.
            </li>
          </ul>
        </div>

        {/* Premium CTA Banner */}
        <div className="mt-16 relative overflow-hidden bg-gradient-to-br from-[#f8fafc] to-[#f1f5f9] border border-slate-200/80 rounded-2xl p-8 sm:p-12 flex flex-col items-center text-center shadow-sm">
          {/* Decorative background element */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-1 bg-gradient-to-r from-transparent via-[#42b8c3] to-transparent opacity-40"></div>
          
          <div className="bg-white p-3 rounded-2xl shadow-sm mb-6 border border-slate-100 text-[#42b8c3]">
            <UploadCloud size={28} strokeWidth={1.5} />
          </div>

          <h4 className="text-[22px] sm:text-[26px] font-bold text-[#0F172A] mb-4 tracking-tight">
            Không muốn phải tự nhớ các quy tắc?
          </h4>
          
          <p className="text-[15px] sm:text-[16px] text-[#475569] mb-10 leading-relaxed max-w-[550px]">
            Hệ thống AI của <strong className="text-[#0F172A] font-semibold">PixaID</strong> sẽ tự động kiểm tra, xử lý ánh sáng và căn chỉnh khuôn mặt của bạn đúng chuẩn ICAO 100% chỉ trong vài giây.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link to="/upload" className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-[14.5px] font-semibold text-white bg-[#42b8c3] rounded-full hover:bg-[#38a6b1] transition-all duration-300 shadow-[0_4px_14px_0_rgba(66,184,195,0.25)] hover:shadow-[0_6px_20px_rgba(66,184,195,0.35)] hover:-translate-y-0.5 w-full sm:w-auto">
              Tạo ảnh chuẩn ngay
              <ChevronRight size={16} strokeWidth={2.5} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        </div> {/* END WHITE BOARD */}
      </main>

    </div>
  );
}
