import { useState } from 'react';
import { 
  ChevronDown, Bot, BookOpen, Search, ArrowRight,
  UploadCloud, Crop, Wand2, Download, AlertCircle, CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const MOBILE_TABS: { id: string; label: string }[] = [
  { id: 'huong-dan', label: 'Hướng dẫn sử dụng' },
  { id: 'dieu-kien', label: 'Điều kiện ảnh' },
  { id: 'loi-thuong-gap', label: 'Ảnh bị từ chối' },
  { id: 'tong-quan', label: 'Giới thiệu' },
  { id: 'cap-nhat', label: 'Tài khoản' },
  { id: 'bang-gia', label: 'Bảng giá' },
  { id: 'nap-tin-dung', label: 'Nạp tín dụng' },
];

export function UserGuide() {
  const [activeMenu, setActiveMenu] = useState('huong-dan');
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendChat = () => {
    if (!inputValue.trim()) return;
    const userMsg = { role: 'user' as const, content: inputValue.trim() };
    setChatMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Cảm ơn bạn đã đặt câu hỏi. Hiện tại Trợ lý PixaID đang trong giai đoạn thử nghiệm beta. Vui lòng tham khảo các hướng dẫn ở menu bên trái hoặc liên hệ bộ phận CSKH để được hỗ trợ nhé!'
      }]);
      setIsTyping(false);
    }, 1500);
  };

  const renderContent = () => {
    switch (activeMenu) {
      case 'tong-quan':
        return (
          <>
            <div className="flex items-center gap-2 text-[14px] text-slate-500 mb-10 max-md:hidden">
              <Link to="/" className="hover:text-slate-700 transition-colors">Trang chủ</Link>
              <span className="text-slate-400">›</span>
              <span className="hover:text-slate-700 cursor-pointer transition-colors">Tổng quan hệ thống</span>
              <span className="text-slate-400">›</span>
              <span className="text-slate-500">Giới thiệu phần mềm</span>
            </div>
            <div className="mb-8 text-left">
              <h1 className="text-[26px] md:text-[30px] font-semibold text-[#444444] tracking-normal mb-8 leading-[1.35]">
                Giới thiệu phần mềm PixaID
              </h1>
            </div>
            <div className="max-w-none">
              <h2 className="text-[18px] md:text-[20px] text-[#444444] font-semibold mb-4">PixaID là gì?</h2>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-6">
                PixaID là nền tảng số hóa ảnh thẻ chuyên nghiệp ứng dụng trí tuệ nhân tạo (AI). Giải pháp của chúng tôi giúp bạn tạo ảnh chân dung đúng khổ một cách nhanh chóng.
              </p>
              <h3 className="text-[16px] md:text-[17px] text-[#444444] font-semibold mb-4 mt-8">Các tính năng cốt lõi</h3>
              <ul className="list-disc pl-5 space-y-2 text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-6">
                <li>Bóc tách phông nền tự động với độ chính xác cao ngay cả với phần tóc tơ.</li>
                <li>Tự động nhận diện khuôn mặt và cắt (crop) đúng tỷ lệ yêu cầu của từng loại giấy tờ (CCCD, Visa, Hộ chiếu).</li>
                <li>Hỗ trợ thay đổi trang phục tự động bằng AI (chèn áo sơ mi, áo vest).</li>
                <li>Hệ thống lưu trữ đám mây giúp bạn quản lý hình ảnh mọi lúc mọi nơi.</li>
              </ul>
            </div>
          </>
        );

      case 'cap-nhat':
        return (
          <>
            <div className="flex items-center gap-2 text-[14px] text-slate-500 mb-10 max-md:hidden">
              <Link to="/" className="hover:text-slate-700 transition-colors">Trang chủ</Link>
              <span className="text-slate-400">›</span>
              <span className="hover:text-slate-700 cursor-pointer transition-colors">Tổng quan hệ thống</span>
              <span className="text-slate-400">›</span>
              <span className="text-slate-500">Cập nhật tài khoản</span>
            </div>
            <div className="mb-8 text-left">
              <h1 className="text-[26px] md:text-[30px] font-semibold text-[#444444] tracking-normal mb-8 leading-[1.35]">
                Cập nhật thông tin tài khoản
              </h1>
            </div>
            <div className="max-w-none">
              <h2 className="text-[18px] md:text-[20px] text-[#444444] font-semibold mb-4">Quản lý hồ sơ cá nhân</h2>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-6">
                Để đảm bảo tính bảo mật và quyền lợi khi sử dụng PixaID, bạn nên thường xuyên cập nhật thông tin tài khoản bao gồm số điện thoại, email và mật khẩu. Bạn có thể truy cập phần <strong>Cài đặt tài khoản</strong> ở góc trên bên phải màn hình để thực hiện.
              </p>
              <h3 className="text-[16px] md:text-[17px] text-[#444444] font-semibold mb-4 mt-8">Liên kết đăng nhập nhanh</h3>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-6">
                PixaID hỗ trợ phương thức đăng nhập SSO (Single Sign-On). Bạn có thể liên kết tài khoản PixaID với Google hoặc Facebook để bỏ qua bước nhập mật khẩu trong những lần sử dụng tiếp theo.
              </p>
            </div>
          </>
        );

      case 'dieu-kien':
        return (
          <>
            <div className="flex items-center gap-2 text-[14px] text-slate-500 mb-10 max-md:hidden">
              <Link to="/" className="hover:text-slate-700 transition-colors">Trang chủ</Link>
              <span className="text-slate-400">›</span>
              <span className="hover:text-slate-700 cursor-pointer transition-colors">Quy trình xử lý ảnh</span>
              <span className="text-slate-400">›</span>
              <span className="text-slate-500">Điều kiện ảnh</span>
            </div>
            <div className="mb-8 text-left">
              <h1 className="text-[26px] md:text-[30px] font-semibold text-[#444444] tracking-normal mb-8 leading-[1.35]">
                Điều kiện ảnh đầu vào chuẩn
              </h1>
            </div>
            <div className="max-w-none">
              <h2 className="text-[18px] md:text-[20px] text-[#444444] font-semibold mb-4">Để AI xử lý tốt nhất, ảnh của bạn cần đạt chuẩn</h2>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-6">
                Mặc dù công nghệ Deep Learning của PixaID rất mạnh mẽ, nhưng để cho ra một bức ảnh thẻ có thể sử dụng làm giấy tờ pháp lý (CCCD, Passport), bức ảnh gốc (ảnh selfie hoặc ảnh chụp điện thoại) cần tuân thủ một số quy định cơ bản.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 mb-8">
                <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
                  <h4 className="font-bold text-emerald-800 text-[15px] mb-2 flex items-center gap-2">
                    <CheckCircle2 size={16} /> Nên làm (DO)
                  </h4>
                  <ul className="text-[14px] text-emerald-700 space-y-1.5 pl-4 list-disc">
                    <li>Nhìn thẳng vào ống kính camera.</li>
                    <li>Ánh sáng phân bố đều trên mặt, không có bóng râm.</li>
                    <li>Mắt mở to, nét mặt thư giãn tự nhiên.</li>
                  </ul>
                </div>
                <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl">
                  <h4 className="font-bold text-rose-800 text-[15px] mb-2 flex items-center gap-2">
                    <AlertCircle size={16} /> Tránh (DON'T)
                  </h4>
                  <ul className="text-[14px] text-rose-700 space-y-1.5 pl-4 list-disc">
                    <li>Chụp góc nghiêng hoặc cúi/ngửa đầu.</li>
                    <li>Đeo kính râm, đội nón hoặc tóc che khuất mắt.</li>
                    <li>Ảnh chụp chung với người khác hoặc có vật cản.</li>
                  </ul>
                </div>
              </div>
            </div>
          </>
        );

      case 'loi-thuong-gap':
        return (
          <>
            <div className="flex items-center gap-2 text-[14px] text-slate-500 mb-10 max-md:hidden">
              <Link to="/" className="hover:text-slate-700 transition-colors">Trang chủ</Link>
              <span className="text-slate-400">›</span>
              <span className="hover:text-slate-700 cursor-pointer transition-colors">Quy trình xử lý ảnh</span>
              <span className="text-slate-400">›</span>
              <span className="text-slate-500">Xử lý lỗi</span>
            </div>
            <div className="mb-8 text-left">
              <h1 className="text-[26px] md:text-[30px] font-semibold text-[#444444] tracking-normal mb-8 leading-[1.35]">
                Xử lý lỗi ảnh bị từ chối
              </h1>
            </div>
            <div className="max-w-none">
              <h2 className="text-[18px] md:text-[20px] text-[#444444] font-semibold mb-4">Các mã lỗi phổ biến và cách khắc phục</h2>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-6">
                Khi tải ảnh lên, hệ thống PixaID sẽ quét tự động sơ bộ. Nếu ảnh không đủ điều kiện, hệ thống sẽ trả về cảnh báo. Dưới đây là cách khắc phục:
              </p>
              
              <h3 className="text-[16px] md:text-[17px] text-[#444444] font-semibold mb-2 mt-6">1. Lỗi "Không nhận diện được khuôn mặt"</h3>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-4">
                <strong>Nguyên nhân:</strong> Ảnh quá tối, bị mất nét mờ nhòe, hoặc góc mặt quay đi quá 15 độ.<br/>
                <strong>Khắc phục:</strong> Vui lòng chụp lại một bức ảnh mới ở nơi có ánh sáng tốt hơn và nhìn thẳng vào camera.
              </p>

              <h3 className="text-[16px] md:text-[17px] text-[#444444] font-semibold mb-2 mt-6">2. Lỗi "Kích thước file vượt quá giới hạn"</h3>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-4">
                <strong>Nguyên nhân:</strong> Dung lượng ảnh tải lên lớn hơn 20MB.<br/>
                <strong>Khắc phục:</strong> Nén ảnh lại hoặc sử dụng định dạng JPG thay vì định dạng RAW/TIFF.
              </p>
            </div>
          </>
        );

      case 'bang-gia':
        return (
          <>
            <div className="flex items-center gap-2 text-[14px] text-slate-500 mb-10 max-md:hidden">
              <Link to="/" className="hover:text-slate-700 transition-colors">Trang chủ</Link>
              <span className="text-slate-400">›</span>
              <span className="hover:text-slate-700 cursor-pointer transition-colors">Thanh toán & Gói cước</span>
              <span className="text-slate-400">›</span>
              <span className="text-slate-500">Bảng giá</span>
            </div>
            <div className="mb-8 text-left">
              <h1 className="text-[26px] md:text-[30px] font-semibold text-[#444444] tracking-normal mb-8 leading-[1.35]">
                Bảng giá dịch vụ
              </h1>
            </div>
            <div className="max-w-none">
              <h2 className="text-[18px] md:text-[20px] text-[#444444] font-semibold mb-4">Cơ chế tính phí theo tín dụng (Credit)</h2>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-6">
                PixaID không tính phí duy trì tài khoản hàng tháng. Chúng tôi áp dụng mô hình trả phí linh hoạt (Pay-as-you-go) dựa trên số lượng ảnh thẻ bạn xuất ra. Mỗi lần tải về file ảnh chất lượng cao không watermark, hệ thống sẽ trừ đi 1 Credit.
              </p>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-8">
                Bạn hoàn toàn được miễn phí ở các bước: Tải ảnh lên, xem AI bóc nền, thử các loại trang phục. Chỉ khi bạn hài lòng và bấm nút Tải xuống, tín dụng mới bị trừ.
              </p>
            </div>
          </>
        );

      case 'nap-tin-dung':
        return (
          <>
            <div className="flex items-center gap-2 text-[14px] text-slate-500 mb-10 max-md:hidden">
              <Link to="/" className="hover:text-slate-700 transition-colors">Trang chủ</Link>
              <span className="text-slate-400">›</span>
              <span className="hover:text-slate-700 cursor-pointer transition-colors">Thanh toán & Gói cước</span>
              <span className="text-slate-400">›</span>
              <span className="text-slate-500">Nạp tín dụng</span>
            </div>
            <div className="mb-8 text-left">
              <h1 className="text-[26px] md:text-[30px] font-semibold text-[#444444] tracking-normal mb-8 leading-[1.35]">
                Hướng dẫn nạp tín dụng (Credit)
              </h1>
            </div>
            <div className="max-w-none">
              <h2 className="text-[18px] md:text-[20px] text-[#444444] font-semibold mb-4">Các phương thức thanh toán hỗ trợ</h2>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-6">
                Bạn có thể mua các gói Credit trực tiếp trên hệ thống PixaID thông qua các phương thức thanh toán an toàn. Hệ thống sẽ tự động cộng Credit vào tài khoản của bạn ngay sau khi giao dịch thành công (thường mất từ 1-3 phút).
              </p>
              <ul className="list-disc pl-5 space-y-2 text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-6">
                <li><strong>Thanh toán qua mã QR (VietQR):</strong> Nhanh chóng, quét mã qua mọi ứng dụng ngân hàng nội địa.</li>
                <li><strong>Thẻ tín dụng quốc tế:</strong> Visa, MasterCard, JCB thông qua cổng thanh toán quốc tế Stripe an toàn bảo mật.</li>
                <li><strong>Ví điện tử:</strong> Hỗ trợ MoMo, ZaloPay đối với người dùng tại Việt Nam.</li>
              </ul>
            </div>
          </>
        );

      case 'huong-dan':
      default:
        return (
          <>
            <div className="flex items-center gap-2 text-[14px] text-slate-500 mb-10 max-md:hidden">
              <Link to="/" className="hover:text-slate-700 transition-colors">Trang chủ</Link>
              <span className="text-slate-400">›</span>
              <span className="hover:text-slate-700 cursor-pointer transition-colors">Quy trình xử lý ảnh</span>
              <span className="text-slate-400">›</span>
              <span className="text-slate-500">Hướng dẫn sử dụng</span>
            </div>

            <div className="mb-8 text-left">
              <h1 className="text-[26px] md:text-[30px] font-semibold text-[#444444] tracking-normal mb-8 leading-[1.35]">
                Hướng dẫn sử dụng phần mềm PixaID
              </h1>
            </div>

            <div className="max-w-none">
              <h2 className="text-[18px] md:text-[20px] text-[#444444] font-semibold mb-4">Quy trình số hóa ảnh thẻ tự động trên PixaID</h2>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-6">
                Tính năng xử lý ảnh tự động của phần mềm PixaID cho phép người dùng bóc tách phông nền và căn chỉnh khuôn mặt dễ dàng bằng AI. Với giao diện đơn giản và tốc độ cao, tính năng này giúp tạo ảnh thẻ đúng khổ.
              </p>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-8">
                PixaID sử dụng công nghệ <strong>Deep Learning (Học sâu)</strong>, đây là một phương thức cho phép hệ thống tự động nhận diện điểm mốc khuôn mặt để xử lý ảnh mà không cần can thiệp thủ công.
              </p>

              <h3 className="text-[16px] md:text-[17px] text-[#444444] font-semibold mb-4 mt-8">Các bước thực hiện trên PixaID</h3>
              <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-[#555555] mb-6">
                Sau khi truy cập phần mềm PixaID, bạn có thể thực hiện các thao tác tạo ảnh thẻ tự động bao gồm các nội dung sau:
              </p>

              <div className="space-y-4 mb-12">
                <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors bg-white">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[14px] shrink-0 mt-0.5">1</div>
                  <div>
                    <h4 className="text-[15px] font-bold text-blue-700 mb-1 flex items-center gap-2 hover:underline cursor-pointer">
                      1. Tải ảnh của bạn lên <ArrowRight size={14} />
                    </h4>
                    <p className="text-[14px] text-slate-600">Nhấp vào khu vực tải ảnh tại trang Upload hoặc kéo thả ảnh chân dung (JPG, PNG) vào hệ thống.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors bg-white">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[14px] shrink-0 mt-0.5">2</div>
                  <div>
                    <h4 className="text-[15px] font-bold text-blue-700 mb-1 flex items-center gap-2 hover:underline cursor-pointer">
                      2. Chọn định dạng giấy tờ <ArrowRight size={14} />
                    </h4>
                    <p className="text-[14px] text-slate-600">Hệ thống tự động cắt (crop) ảnh theo đúng chuẩn Visa, Hộ chiếu hoặc CCCD của hơn 50 quốc gia.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors bg-white">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[14px] shrink-0 mt-0.5">3</div>
                  <div>
                    <h4 className="text-[15px] font-bold text-blue-700 mb-1 flex items-center gap-2 hover:underline cursor-pointer">
                      3. AI tự động bóc nền & xử lý <ArrowRight size={14} />
                    </h4>
                    <p className="text-[14px] text-slate-600">Thuật toán bóc tách nền, cho phép bạn đổi phông Xanh/Trắng và tùy biến trang phục theo ý muốn.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors bg-white">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[14px] shrink-0 mt-0.5">4</div>
                  <div>
                    <h4 className="text-[15px] font-bold text-blue-700 mb-1 flex items-center gap-2 hover:underline cursor-pointer">
                      4. Thanh toán & Tải ảnh thành phẩm <ArrowRight size={14} />
                    </h4>
                    <p className="text-[14px] text-slate-600">Ảnh xuất ra đạt chuẩn 300 DPI chất lượng cao, sẵn sàng cho việc in ấn hoặc nộp hồ sơ xin việc, visa.</p>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50/50 border border-amber-200/50 rounded-xl p-5 flex items-start gap-3 mt-8">
                <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[14px] text-amber-900 block mb-1">Lưu ý quan trọng trước khi tải ảnh</strong>
                  <p className="text-[14px] text-amber-800 leading-relaxed m-0">
                    Phần mềm chỉ xử lý tốt nhất khi ảnh gốc của bạn đạt yêu cầu: <strong>nhìn thẳng khuôn mặt, không bị che khuất và đủ ánh sáng.</strong> Các ảnh đeo kính râm, ảnh chụp góc nghiêng hoặc mờ nhòe sẽ bị hệ thống AI từ chối phân tích.
                  </p>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="bg-white min-h-screen font-sans text-slate-800 pt-[80px] lg:pt-[100px] pb-24">
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
        
        {/* ======================= */}
        {/* 1. LEFT SIDEBAR (Menu)  */}
        {/* ======================= */}
        {/* Điện thoại: thanh mục cuộn ngang thay cho menu dọc dài */}
        <nav aria-label="Mục hướng dẫn" className="md:hidden sticky top-[64px] z-30 -mx-4 w-[calc(100%+2rem)] border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex overflow-x-auto scrollbar-hide px-4 gap-6">
            {MOBILE_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={(e) => { setActiveMenu(t.id); { const b = e.currentTarget; const c = b.parentElement as HTMLElement; c.scrollTo({ left: c.scrollLeft + b.getBoundingClientRect().left - c.getBoundingClientRect().left - (c.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); } }}
                aria-current={activeMenu === t.id ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap border-b-2 py-3.5 text-[14.5px] transition-colors ${activeMenu === t.id ? 'border-blue-600 font-bold text-blue-600' : 'border-transparent font-medium text-slate-600'}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </nav>

        <aside className="w-full max-md:hidden lg:w-[260px] shrink-0 lg:sticky lg:top-[120px] pb-10 border-b lg:border-b-0 lg:border-r border-slate-100 pr-0 lg:pr-6">
          {/* System Name / Version */}
          <div className="mb-8">
            <h2 className="text-[18px] font-bold text-slate-900 flex items-center gap-2">
              PixaID Cloud (v2) <ChevronDown size={16} className="text-slate-400" />
            </h2>
            <p className="text-[13px] text-slate-500 mt-1">Hệ thống số hóa ảnh thẻ AI</p>
          </div>

          {/* Nav Links */}
          <nav className="space-y-6">
            
            {/* Category 1 (Moved Quy trình xử lý ảnh to top) */}
            <div>
              <button className="flex items-center gap-2 text-[14px] font-bold text-slate-900 w-full mb-3 uppercase tracking-wide">
                <ChevronDown size={14} /> Quy trình xử lý ảnh
              </button>
              <ul className="pl-6 space-y-1">
                <li>
                  <a href="#" onClick={(e) => {e.preventDefault(); setActiveMenu('huong-dan');}} 
                    className={`block py-2 text-[14px] ${activeMenu === 'huong-dan' ? 'text-blue-600 font-bold bg-blue-50/50 rounded-r-lg px-2 -ml-2 border-l-2 border-blue-600' : 'text-slate-600 hover:text-slate-900'}`}>
                    Hướng dẫn sử dụng PixaID
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => {e.preventDefault(); setActiveMenu('dieu-kien');}} 
                    className={`block py-2 text-[14px] ${activeMenu === 'dieu-kien' ? 'text-blue-600 font-bold bg-blue-50/50 rounded-r-lg px-2 -ml-2 border-l-2 border-blue-600' : 'text-slate-600 hover:text-slate-900'}`}>
                    Điều kiện ảnh đầu vào chuẩn
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => {e.preventDefault(); setActiveMenu('loi-thuong-gap');}} 
                    className={`block py-2 text-[14px] ${activeMenu === 'loi-thuong-gap' ? 'text-blue-600 font-bold bg-blue-50/50 rounded-r-lg px-2 -ml-2 border-l-2 border-blue-600' : 'text-slate-600 hover:text-slate-900'}`}>
                    Xử lý lỗi ảnh bị từ chối
                  </a>
                </li>
              </ul>
            </div>

            {/* Category 2 (Moved Tổng quan hệ thống down) */}
            <div>
              <button className="flex items-center gap-2 text-[14px] font-bold text-slate-900 w-full mb-3 uppercase tracking-wide">
                <ChevronDown size={14} /> Tổng quan hệ thống
              </button>
              <ul className="pl-6 space-y-1">
                <li>
                  <a href="#" onClick={(e) => {e.preventDefault(); setActiveMenu('tong-quan');}} 
                    className={`block py-2 text-[14px] ${activeMenu === 'tong-quan' ? 'text-blue-600 font-bold bg-blue-50/50 rounded-r-lg px-2 -ml-2 border-l-2 border-blue-600' : 'text-slate-600 hover:text-slate-900'}`}>
                    Giới thiệu phần mềm PixaID
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => {e.preventDefault(); setActiveMenu('cap-nhat');}} 
                    className={`block py-2 text-[14px] ${activeMenu === 'cap-nhat' ? 'text-blue-600 font-bold bg-blue-50/50 rounded-r-lg px-2 -ml-2 border-l-2 border-blue-600' : 'text-slate-600 hover:text-slate-900'}`}>
                    Cập nhật thông tin tài khoản
                  </a>
                </li>
              </ul>
            </div>

            {/* Category 3 */}
            <div>
              <button className="flex items-center gap-2 text-[14px] font-bold text-slate-900 w-full mb-3 uppercase tracking-wide">
                <ChevronDown size={14} /> Thanh toán & Gói cước
              </button>
              <ul className="pl-6 space-y-1">
                <li>
                  <a href="#" onClick={(e) => {e.preventDefault(); setActiveMenu('bang-gia');}} className={`block py-2 text-[14px] ${activeMenu === 'bang-gia' ? 'text-blue-600 font-bold bg-blue-50/50 rounded-r-lg px-2 -ml-2 border-l-2 border-blue-600' : 'text-slate-600 hover:text-slate-900'}`}>
                    Bảng giá dịch vụ
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => {e.preventDefault(); setActiveMenu('nap-tin-dung');}} className={`block py-2 text-[14px] ${activeMenu === 'nap-tin-dung' ? 'text-blue-600 font-bold bg-blue-50/50 rounded-r-lg px-2 -ml-2 border-l-2 border-blue-600' : 'text-slate-600 hover:text-slate-900'}`}>
                    Nạp tín dụng (Credit)
                  </a>
                </li>
              </ul>
            </div>

          </nav>
        </aside>

        {/* ======================= */}
        {/* 2. MAIN CONTENT AREA    */}
        {/* ======================= */}
        <main className="flex-1 min-w-0 max-w-[850px] pt-4 lg:pt-0">
          {renderContent()}
        </main>

        {/* ======================= */}
        {/* 3. RIGHT SIDEBAR (Chat) */}
        {/* ======================= */}
        <aside className="hidden xl:block w-[320px] shrink-0 sticky top-[120px]">
          
          <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100/80 overflow-hidden flex flex-col h-[520px]">
            {/* Widget Header */}
            <div className="bg-blue-50/50 p-4 border-b border-blue-100/50 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-sm">
                <Bot size={18} />
              </div>
              <span className="font-bold text-[15px] text-slate-800">Trợ lý PixaID</span>
            </div>

            {/* Widget Body */}
            <div className="flex-1 p-6 overflow-y-auto">
              {chatMessages.length === 0 ? (
                <>
                  <h3 className="text-[20px] font-bold text-slate-900 leading-[1.3] mb-6">
                    PixaID có thể giúp gì anh/chị ngày hôm nay?
                  </h3>
                  
                  <ul className="space-y-3">
                    <li>
                      <a href="#" onClick={(e) => {e.preventDefault(); setActiveMenu('huong-dan');}} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group">
                        <BookOpen size={18} className="text-slate-400 group-hover:text-blue-600 mt-0.5" />
                        <span className="text-[14px] text-slate-600 group-hover:text-slate-900 font-medium">Hướng dẫn sử dụng sản phẩm</span>
                      </a>
                    </li>
                    <li>
                      <a href="#" onClick={(e) => {e.preventDefault(); setActiveMenu('nap-tin-dung');}} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group">
                        <BookOpen size={18} className="text-slate-400 group-hover:text-blue-600 mt-0.5" />
                        <span className="text-[14px] text-slate-600 group-hover:text-slate-900 font-medium">Hướng dẫn thanh toán tín dụng</span>
                      </a>
                    </li>
                    <li>
                      <a href="#" onClick={(e) => {e.preventDefault(); setActiveMenu('dieu-kien');}} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group">
                        <BookOpen size={18} className="text-slate-400 group-hover:text-blue-600 mt-0.5" />
                        <span className="text-[14px] text-slate-600 group-hover:text-slate-900 font-medium">Điều kiện để AI bóc phông nền tốt?</span>
                      </a>
                    </li>
                  </ul>
                </>
              ) : (
                <div className="space-y-4">
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] rounded-2xl p-3 text-[14px] leading-relaxed ${
                        msg.role === 'user' 
                          ? 'bg-blue-600 text-white rounded-br-sm' 
                          : 'bg-slate-100 text-slate-800 rounded-bl-sm'
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-slate-100 text-slate-500 rounded-2xl rounded-bl-sm p-3 py-4 flex gap-1 items-center">
                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Widget Input Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50/30">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                  placeholder="Vui lòng nhập câu hỏi tại đây..."
                  className="w-full bg-white border border-slate-200 rounded-full pl-4 pr-12 py-2.5 text-[14px] text-slate-700 shadow-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
                <button 
                  onClick={handleSendChat}
                  disabled={!inputValue.trim()}
                  className="absolute right-1.5 w-7 h-7 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white transition-colors disabled:opacity-50 disabled:hover:bg-blue-600"
                >
                  <Search size={14} strokeWidth={3} />
                </button>
              </div>
              <p className="text-[10px] text-slate-400 text-center mt-3 leading-relaxed">
                Phản hồi có thể chưa hoàn toàn chính xác trong một số trường hợp. Hãy kiểm tra kỹ trước khi thực hiện.
              </p>
            </div>
          </div>
          
        </aside>

      </div>
    </div>
  );
}
