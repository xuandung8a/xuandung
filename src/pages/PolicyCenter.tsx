import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function PolicyCenter() {
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  let title = 'Điều khoản sử dụng';
  if (currentPath === '/chinh-sach-bao-mat') title = 'Chính sách bảo mật thông tin';
  if (currentPath === '/chinh-sach-hoan-tien') title = 'Chính sách hoàn tiền';
  if (currentPath === '/chinh-sach-thanh-toan') title = 'Chính sách thanh toán';
  if (currentPath === '/chinh-sach-giao-nhan') title = 'Chính sách giao nhận';
  if (currentPath === '/chinh-sach-khieu-nai') title = 'Chính sách khiếu nại';
  if (currentPath === '/bao-cao') title = 'Báo cáo vi phạm';
  if (currentPath === '/chinh-sach-api') title = 'Chính sách đối tác & API';
  if (currentPath === '/chinh-sach-du-lieu-ca-nhan') title = 'Chính sách dữ liệu cá nhân';
  if (currentPath === '/chinh-sach-xu-ly-du-lieu') title = 'Chính sách xử lý dữ liệu khuôn mặt';
  if (currentPath === '/chinh-sach-luu-tru') title = 'Chính sách lưu trữ & xóa dữ liệu';

  return (
    <div className="font-sans bg-white pb-20">
      {/* Hero Banner */}
      <div 
        className="relative w-full h-[180px] md:h-[240px] flex items-center justify-center bg-cover bg-center mt-[60px] md:mt-[80px]"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-[#004e7c]/70 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#003b5c]/80"></div>
        <div className="relative z-10 text-center px-4 mt-4">
          <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-wider uppercase opacity-90">
            {title}
          </h1>
          <div className="w-16 h-0.5 bg-white/40 mx-auto mt-4 rounded-full"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1360px] mx-auto px-6 md:px-12 lg:px-16 pt-10 md:pt-12">
        {currentPath === '/dieu-khoan-su-dung' ? (
          <div className="text-[#333333] text-[15px] md:text-[16px] leading-[1.6]">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6 text-[#1f2937]">Điều khoản sử dụng dịch vụ</h2>
            
            <p className="mb-4">Chào mừng bạn đến với PixaID – nền tảng hỗ trợ tạo và xử lý ảnh hồ sơ, ảnh thẻ, ảnh hộ chiếu, ảnh visa và các loại ảnh giấy tờ trực tuyến bằng công nghệ AI kết hợp kiểm tra bởi nhân sự.</p>
            <p className="mb-4">Khi truy cập, sử dụng website pixaid.vn, tải ảnh lên, đặt dịch vụ hoặc thực hiện thanh toán trên PixaID, bạn xác nhận rằng đã đọc, hiểu và đồng ý tuân thủ các Điều khoản sử dụng này.</p>
            <p className="mb-4">Nếu bạn không đồng ý với bất kỳ nội dung nào, vui lòng không tiếp tục sử dụng dịch vụ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">1. Thông tin về PixaID</h3>
            <p className="mb-4">PixaID là nền tảng trực tuyến cung cấp dịch vụ hỗ trợ xử lý ảnh hồ sơ và ảnh giấy tờ, bao gồm nhưng không giới hạn:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh căn cước công dân.</li>
              <li>Ảnh hộ chiếu.</li>
              <li>Ảnh visa.</li>
              <li>Ảnh thẻ 3x4, 4x6.</li>
              <li>Ảnh hồ sơ xin việc, CV.</li>
              <li>Ảnh hồ sơ học tập.</li>
              <li>Ảnh giấy phép lái xe.</li>
              <li>Ảnh thẻ sinh viên, nhân viên.</li>
              <li>Các loại ảnh hồ sơ khác được hỗ trợ trên hệ thống.</li>
            </ul>
            <p className="mb-4">PixaID có thể sử dụng sự kết hợp giữa:</p>
            <p className="mb-4">Công nghệ AI xử lý ảnh → kiểm tra các tiêu chí kỹ thuật → nhân sự kiểm tra chất lượng trong những trường hợp phù hợp → cung cấp kết quả cho khách hàng.</p>
            <p className="mb-4">PixaID không phải là cơ quan nhà nước, cơ quan cấp hộ chiếu, cơ quan cấp visa hoặc cơ quan có thẩm quyền phê duyệt hồ sơ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">2. Định nghĩa</h3>
            <p className="mb-4">Trong Điều khoản này:</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">“PixaID”, “Chúng tôi”, “Nền tảng”</strong> – là website và dịch vụ do đơn vị vận hành PixaID cung cấp.</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">“Người dùng”, “Bạn”, “Khách hàng”</strong> – là cá nhân hoặc tổ chức truy cập, sử dụng hoặc đặt dịch vụ trên PixaID.</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">“Ảnh gốc”</strong> – là hình ảnh do người dùng tải lên hoặc chụp trực tiếp thông qua hệ thống.</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">“Ảnh kết quả”</strong> – là hình ảnh được PixaID xử lý, điều chỉnh, tạo nền, thay trang phục hoặc tối ưu theo yêu cầu dịch vụ.</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">“Dịch vụ”</strong> – là các tính năng xử lý ảnh, kiểm tra ảnh, xuất ảnh kỹ thuật số, in ảnh và giao ảnh nếu được cung cấp.</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">“Đơn hàng”</strong> – là yêu cầu sử dụng dịch vụ được người dùng tạo trên hệ thống.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">3. Điều kiện sử dụng dịch vụ</h3>
            <p className="mb-4">Để sử dụng PixaID, bạn cần:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cung cấp thông tin chính xác khi cần thiết.</li>
              <li>Có quyền hợp pháp đối với ảnh được tải lên.</li>
              <li>Không sử dụng dịch vụ cho mục đích vi phạm pháp luật.</li>
              <li>Không tải lên nội dung thuộc quyền sở hữu của người khác khi chưa được phép.</li>
              <li>Không cố gắng phá hoại, can thiệp hoặc làm gián đoạn hệ thống.</li>
              <li>Không sử dụng PixaID để tạo tài liệu giả mạo hoặc phục vụ hành vi gian lận.</li>
            </ul>
            <p className="mb-4">Nếu bạn sử dụng dịch vụ thay mặt cho người khác, bạn xác nhận rằng mình có quyền cung cấp ảnh và thông tin đó cho PixaID xử lý.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">4. Phạm vi dịch vụ của PixaID</h3>
            <p className="mb-4">Tùy từng loại dịch vụ, PixaID có thể hỗ trợ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Kiểm tra các yếu tố kỹ thuật của ảnh.</li>
              <li>Phân tích khuôn mặt và tư thế.</li>
              <li>Điều chỉnh hoặc thay đổi nền ảnh.</li>
              <li>Điều chỉnh ánh sáng, bố cục và kích thước.</li>
              <li>Hỗ trợ thay trang phục theo lựa chọn.</li>
              <li>Cắt ảnh theo kích thước yêu cầu.</li>
              <li>Xuất ảnh kỹ thuật số.</li>
              <li>Hỗ trợ in và giao ảnh nếu đơn hàng có lựa chọn.</li>
              <li>Kiểm tra chất lượng ảnh bởi nhân sự khi thuộc quy trình dịch vụ.</li>
              <li>Hoàn tiền theo chính sách được công bố trong từng trường hợp đủ điều kiện.</li>
            </ul>
            <p className="mb-4">Danh sách tính năng có thể thay đổi theo từng thời điểm, loại ảnh và gói dịch vụ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">5. Quy trình xử lý ảnh</h3>
            <p className="mb-4">Quy trình thông thường có thể bao gồm:</p>
            <ul className="list-none pl-0 mb-4 space-y-2">
              <li><strong className="font-semibold text-[#1f2937]">Bước 1:</strong> Người dùng tải ảnh lên hoặc chụp ảnh trực tiếp.</li>
              <li><strong className="font-semibold text-[#1f2937]">Bước 2:</strong> Hệ thống kiểm tra sơ bộ chất lượng và khả năng xử lý.</li>
              <li><strong className="font-semibold text-[#1f2937]">Bước 3:</strong> Công nghệ AI thực hiện các tác vụ xử lý ảnh đã được lựa chọn.</li>
              <li><strong className="font-semibold text-[#1f2937]">Bước 4:</strong> Ảnh được kiểm tra theo các tiêu chí kỹ thuật phù hợp.</li>
              <li><strong className="font-semibold text-[#1f2937]">Bước 5:</strong> Nhân sự PixaID có thể thực hiện kiểm tra chất lượng trong phạm vi dịch vụ.</li>
              <li><strong className="font-semibold text-[#1f2937]">Bước 6:</strong> Người dùng nhận ảnh kết quả hoặc file ảnh theo đơn hàng.</li>
            </ul>
            <p className="mb-4">PixaID cố gắng tạo ra ảnh phù hợp với yêu cầu kỹ thuật được công bố, tuy nhiên không thể bảo đảm rằng mọi cơ quan, đại sứ quán, tổ chức hoặc hệ thống tiếp nhận hồ sơ sẽ chấp nhận ảnh trong mọi trường hợp.</p>
            <p className="mb-4">Quyết định cuối cùng về việc chấp nhận ảnh thuộc về cơ quan hoặc tổ chức tiếp nhận hồ sơ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">6. Trách nhiệm của người dùng đối với ảnh tải lên</h3>
            <p className="mb-4">Người dùng cam kết rằng:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh được tải lên là ảnh của chính mình hoặc người mà mình có quyền đại diện.</li>
              <li>Không tải lên ảnh có nội dung bất hợp pháp.</li>
              <li>Không sử dụng ảnh của người khác để giả mạo danh tính.</li>
              <li>Không sử dụng PixaID nhằm tạo giấy tờ giả, hồ sơ giả hoặc thông tin gây hiểu nhầm.</li>
              <li>Không tải lên mã độc, tệp tin gây nguy hiểm hoặc nội dung làm ảnh hưởng đến hệ thống.</li>
              <li>Không sử dụng kết quả PixaID để thực hiện hành vi gian lận, lừa đảo hoặc vi phạm quy định của cơ quan có thẩm quyền.</li>
            </ul>
            <p className="mb-4">PixaID có quyền từ chối xử lý hoặc hủy đơn hàng nếu phát hiện dấu hiệu sử dụng dịch vụ trái pháp luật.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">7. Quy định về ảnh AI và tính trung thực</h3>
            <p className="mb-4">PixaID hướng tới việc xử lý ảnh theo hướng giữ nguyên nhận diện thực tế của người dùng.</p>
            <p className="mb-4">Các thao tác xử lý có thể bao gồm thay nền, điều chỉnh ánh sáng, căn chỉnh bố cục, thay trang phục hoặc các điều chỉnh kỹ thuật khác tùy gói dịch vụ.</p>
            <p className="mb-4">Người dùng không được yêu cầu PixaID:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thay đổi khuôn mặt thành một người khác.</li>
              <li>Tạo ảnh giả danh tính.</li>
              <li>Làm sai lệch đặc điểm nhận diện nhằm vượt qua quy trình xác minh.</li>
              <li>Tạo ảnh không phản ánh đúng người sử dụng hồ sơ.</li>
              <li>Tạo hoặc chỉnh sửa ảnh nhằm gian lận giấy tờ.</li>
            </ul>
            <p className="mb-4">PixaID có quyền từ chối những yêu cầu có nguy cơ vi phạm pháp luật hoặc làm sai lệch danh tính.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">8. Tiêu chuẩn ảnh và trách nhiệm phê duyệt</h3>
            <p className="mb-4">PixaID có thể cung cấp hướng dẫn và tiêu chí ảnh dựa trên các yêu cầu kỹ thuật phổ biến của từng loại hồ sơ.</p>
            <p className="mb-4">Tuy nhiên:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tiêu chuẩn ảnh có thể khác nhau giữa các quốc gia.</li>
              <li>Tiêu chuẩn có thể khác nhau giữa các cơ quan tiếp nhận.</li>
              <li>Quy định có thể thay đổi theo thời gian.</li>
              <li>Việc ảnh đạt tiêu chí kỹ thuật của PixaID không đồng nghĩa với việc hồ sơ chắc chắn được chấp thuận.</li>
            </ul>
            <p className="mb-4">Người dùng có trách nhiệm kiểm tra yêu cầu chính thức của cơ quan tiếp nhận trước khi sử dụng ảnh cho hồ sơ quan trọng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">9. Giá dịch vụ và thanh toán</h3>
            <p className="mb-4">Giá dịch vụ được hiển thị trên website tại thời điểm người dùng đặt hàng.</p>
            <p className="mb-4">Giá có thể thay đổi theo:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Loại ảnh.</li>
              <li>Kích thước ảnh.</li>
              <li>Số lượng ảnh.</li>
              <li>Gói kỹ thuật số hoặc in ấn.</li>
              <li>Phí vận chuyển.</li>
              <li>Chương trình khuyến mãi.</li>
              <li>Các dịch vụ bổ sung.</li>
            </ul>
            <p className="mb-4">Đơn hàng được xem là hoàn tất thanh toán khi hệ thống hoặc đơn vị thanh toán xác nhận giao dịch thành công.</p>
            <p className="mb-4">PixaID không chịu trách nhiệm đối với các khoản phí phát sinh do ngân hàng, ví điện tử, đơn vị trung gian thanh toán hoặc bên vận chuyển, trừ khi pháp luật hoặc chính sách riêng có quy định khác.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">10. Chính sách xử lý đơn hàng</h3>
            <p className="mb-4">Sau khi thanh toán thành công, PixaID bắt đầu xử lý đơn hàng theo quy trình tương ứng.</p>
            <p className="mb-4">Thời gian xử lý có thể phụ thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Loại dịch vụ.</li>
              <li>Số lượng ảnh.</li>
              <li>Chất lượng ảnh gốc.</li>
              <li>Tình trạng hệ thống.</li>
              <li>Thời điểm đặt hàng.</li>
              <li>Việc người dùng cần bổ sung hoặc chụp lại ảnh.</li>
              <li>Yêu cầu in và vận chuyển.</li>
            </ul>
            <p className="mb-4">Nếu ảnh gốc không đủ điều kiện xử lý, PixaID có thể yêu cầu người dùng cung cấp ảnh khác hoặc thực hiện lại thao tác chụp ảnh.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">11. Chính sách chỉnh sửa và xử lý lại</h3>
            <p className="mb-4">Trong trường hợp ảnh kết quả chưa phù hợp với yêu cầu dịch vụ đã đặt, người dùng có thể liên hệ PixaID để yêu cầu hỗ trợ.</p>
            <p className="mb-4">Tùy từng trường hợp, PixaID có thể:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Điều chỉnh lại ảnh.</li>
              <li>Xử lý lại ảnh.</li>
              <li>Yêu cầu ảnh gốc mới.</li>
              <li>Yêu cầu người dùng cung cấp thêm thông tin.</li>
              <li>Đề xuất phương án thay thế.</li>
              <li>Thực hiện hoàn tiền theo chính sách hoàn tiền áp dụng.</li>
            </ul>
            <p className="mb-4">Yêu cầu chỉnh sửa cần được gửi trong thời gian quy định tại chính sách dịch vụ hoặc thông báo của đơn hàng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">12. Chính sách hoàn tiền</h3>
            <p className="mb-4">PixaID cam kết xử lý khiếu nại liên quan đến chất lượng dịch vụ một cách minh bạch và hợp lý.</p>
            <p className="mb-4">Trong trường hợp dịch vụ không thể hoàn thành hoặc ảnh không đáp ứng điều kiện hoàn tiền được công bố, PixaID có thể thực hiện:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xử lý lại miễn phí.</li>
              <li>Cung cấp phương án thay thế.</li>
              <li>Hoàn tiền theo chính sách áp dụng.</li>
            </ul>
            <p className="mb-4">Đối với các gói dịch vụ có cam kết riêng, ví dụ “Hoàn tiền 100% nếu ảnh không đạt điều kiện cam kết sau quy trình xử lý”, điều kiện áp dụng sẽ được công bố rõ tại trang dịch vụ hoặc trước khi thanh toán.</p>
            <p className="mb-4">Việc hoàn tiền không mặc nhiên áp dụng cho mọi trường hợp người dùng không được cơ quan tiếp nhận hồ sơ chấp thuận, bởi quyết định cuối cùng thuộc về cơ quan tiếp nhận.</p>
            <p className="mb-4">Chi tiết được quy định tại <a href="/chinh-sach-hoan-tien" className="text-blue-600 hover:underline">Chính sách hoàn tiền</a> của chúng tôi.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">13. Dữ liệu cá nhân và ảnh người dùng</h3>
            <p className="mb-4">PixaID có thể xử lý các dữ liệu cần thiết để cung cấp dịch vụ, bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hình ảnh khuôn mặt.</li>
              <li>Ảnh hồ sơ.</li>
              <li>Thông tin liên hệ.</li>
              <li>Email.</li>
              <li>Số điện thoại.</li>
              <li>Thông tin đơn hàng.</li>
              <li>Thông tin thanh toán cần thiết.</li>
              <li>Dữ liệu kỹ thuật phục vụ vận hành hệ thống.</li>
            </ul>
            <p className="mb-4">Việc xử lý dữ liệu được thực hiện nhằm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cung cấp dịch vụ.</li>
              <li>Xử lý và kiểm tra ảnh.</li>
              <li>Hỗ trợ khách hàng.</li>
              <li>Quản lý đơn hàng.</li>
              <li>Phòng chống gian lận.</li>
              <li>Cải thiện chất lượng hệ thống.</li>
              <li>Thực hiện nghĩa vụ pháp lý khi cần thiết.</li>
            </ul>
            <p className="mb-4">PixaID không được tự ý sử dụng ảnh người dùng cho mục đích quảng cáo, công khai hoặc thương mại ngoài phạm vi đã thông báo và được phép theo quy định áp dụng.</p>
            <p className="mb-4">Chi tiết được quy định tại: <a href="/chinh-sach-bao-mat" className="text-blue-600 hover:underline">Chính sách bảo mật & bảo vệ dữ liệu cá nhân</a> của PixaID.</p>
            <p className="mb-4">Theo Nghị định 13/2023/NĐ-CP, người dùng có các quyền liên quan đến việc biết, đồng ý, truy cập, rút lại sự đồng ý, xóa và hạn chế xử lý dữ liệu trong các trường hợp pháp luật quy định.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">14. Lưu trữ và xóa dữ liệu</h3>
            <p className="mb-4">PixaID chỉ lưu trữ ảnh và dữ liệu trong phạm vi cần thiết để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hoàn thành đơn hàng.</li>
              <li>Cho phép người dùng truy cập lại kết quả.</li>
              <li>Hỗ trợ xử lý khiếu nại.</li>
              <li>Đáp ứng nghĩa vụ pháp lý.</li>
              <li>Bảo đảm an toàn và vận hành hệ thống.</li>
            </ul>
            <p className="mb-4">Thời gian lưu trữ cụ thể được quy định tại Chính sách bảo mật hoặc chính sách lưu trữ dữ liệu riêng.</p>
            <p className="mb-4">Người dùng có thể liên hệ PixaID để yêu cầu xóa dữ liệu cá nhân, trừ trường hợp PixaID cần tiếp tục lưu trữ theo quy định pháp luật hoặc để giải quyết tranh chấp hợp pháp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">15. Sử dụng nhà cung cấp công nghệ bên thứ ba</h3>
            <p className="mb-4">Để cung cấp dịch vụ, PixaID có thể sử dụng các nhà cung cấp công nghệ bên thứ ba, chẳng hạn như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hạ tầng máy chủ.</li>
              <li>Lưu trữ dữ liệu.</li>
              <li>Dịch vụ xử lý ảnh.</li>
              <li>Công nghệ AI.</li>
              <li>Dịch vụ thanh toán.</li>
              <li>Dịch vụ gửi email.</li>
              <li>Dịch vụ vận chuyển.</li>
              <li>Công cụ bảo mật và giám sát hệ thống.</li>
            </ul>
            <p className="mb-4">Các nhà cung cấp này chỉ được sử dụng trong phạm vi cần thiết cho mục đích cung cấp dịch vụ, theo thỏa thuận và quy định áp dụng.</p>
            <p className="mb-4">PixaID cần công bố rõ hơn trong Privacy Policy nếu ảnh được xử lý hoặc truyền đến máy chủ đặt ngoài Việt Nam.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">16. Quyền sở hữu trí tuệ</h3>
            <p className="mb-4">Toàn bộ nội dung trên PixaID, bao gồm nhưng không giới hạn:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tên thương hiệu PixaID.</li>
              <li>Logo.</li>
              <li>Giao diện website.</li>
              <li>Mã nguồn.</li>
              <li>Nội dung văn bản.</li>
              <li>Hình ảnh do PixaID sở hữu.</li>
              <li>Thiết kế.</li>
              <li>Biểu tượng.</li>
              <li>Cấu trúc sản phẩm.</li>
              <li>Tài liệu hướng dẫn.</li>
            </ul>
            <p className="mb-4">được bảo vệ bởi các quy định pháp luật về sở hữu trí tuệ.</p>
            <p className="mb-4">Người dùng không được sao chép, tái sử dụng, phân phối, bán lại hoặc khai thác thương mại các nội dung này nếu chưa được PixaID cho phép bằng văn bản.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">17. Quyền sử dụng ảnh kết quả</h3>
            <p className="mb-4">Sau khi hoàn tất thanh toán, người dùng được quyền sử dụng ảnh kết quả cho mục đích cá nhân hoặc mục đích hồ sơ hợp pháp theo gói dịch vụ đã mua.</p>
            <p className="mb-4">Người dùng không được:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Bán lại hệ thống xử lý ảnh.</li>
              <li>Tái phân phối dịch vụ AI của PixaID.</li>
              <li>Sử dụng ảnh kết quả để giả mạo danh tính.</li>
              <li>Sử dụng ảnh cho mục đích trái pháp luật.</li>
              <li>Tuyên bố rằng mình sở hữu công nghệ hoặc quy trình PixaID.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">18. Các hành vi bị nghiêm cấm</h3>
            <p className="mb-4">Người dùng không được:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tấn công hoặc phá hoại hệ thống.</li>
              <li>Dò quét lỗ hổng trái phép.</li>
              <li>Can thiệp vào kết quả thanh toán.</li>
              <li>Tạo đơn hàng giả.</li>
              <li>Sử dụng công cụ tự động gây quá tải.</li>
              <li>Thu thập dữ liệu người dùng khác.</li>
              <li>Tải lên nội dung bất hợp pháp.</li>
              <li>Sử dụng PixaID để gian lận hồ sơ.</li>
              <li>Sao chép trái phép giao diện hoặc mã nguồn.</li>
              <li>Sử dụng thương hiệu PixaID để gây nhầm lẫn.</li>
              <li>Tìm cách vượt qua giới hạn bảo mật hoặc kiểm soát truy cập.</li>
            </ul>
            <p className="mb-4">PixaID có quyền tạm ngừng hoặc chấm dứt quyền truy cập của tài khoản vi phạm.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">19. Tạm ngừng hoặc chấm dứt dịch vụ</h3>
            <p className="mb-4">PixaID có thể tạm ngừng một phần hoặc toàn bộ dịch vụ trong các trường hợp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Bảo trì hệ thống.</li>
              <li>Nâng cấp công nghệ.</li>
              <li>Sự cố máy chủ.</li>
              <li>Sự cố bảo mật.</li>
              <li>Sự cố từ nhà cung cấp bên thứ ba.</li>
              <li>Yêu cầu của cơ quan có thẩm quyền.</li>
              <li>Người dùng vi phạm Điều khoản sử dụng.</li>
              <li>Các trường hợp bất khả kháng.</li>
            </ul>
            <p className="mb-4">PixaID sẽ cố gắng thông báo trước khi có thể thực hiện được, ngoại trừ trường hợp khẩn cấp hoặc liên quan đến an toàn hệ thống.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">20. Giới hạn trách nhiệm</h3>
            <p className="mb-4">PixaID nỗ lực duy trì dịch vụ ổn định và cung cấp kết quả đúng với phạm vi dịch vụ đã công bố.</p>
            <p className="mb-4">Tuy nhiên, PixaID không chịu trách nhiệm đối với:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Việc cơ quan tiếp nhận từ chối hồ sơ vì lý do ngoài phạm vi kiểm soát.</li>
              <li>Quy định ảnh thay đổi sau thời điểm đặt hàng.</li>
              <li>Ảnh gốc không đáp ứng điều kiện xử lý.</li>
              <li>Thông tin người dùng cung cấp không chính xác.</li>
              <li>Sự cố từ ngân hàng, cổng thanh toán hoặc đơn vị vận chuyển.</li>
              <li>Sự kiện bất khả kháng.</li>
              <li>Việc người dùng sử dụng ảnh sai mục đích.</li>
              <li>Việc người dùng sử dụng ảnh cho hồ sơ không đúng loại tiêu chuẩn.</li>
            </ul>
            <p className="mb-4">Điều khoản này không loại trừ các trách nhiệm mà pháp luật không cho phép loại trừ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">21. Khiếu nại và hỗ trợ khách hàng</h3>
            <p className="mb-4">Nếu có vấn đề với dịch vụ, người dùng có thể liên hệ PixaID qua:</p>
            <ul className="list-none pl-0 mb-4 space-y-1.5">
              <li><strong className="font-semibold text-[#1f2937]">Email:</strong> support@pixaid.vn</li>
              <li><strong className="font-semibold text-[#1f2937]">Website:</strong> pixaid.vn</li>
            </ul>
            <p className="mb-4">Khi gửi yêu cầu hỗ trợ, người dùng nên cung cấp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mã đơn hàng.</li>
              <li>Email hoặc số điện thoại đặt hàng.</li>
              <li>Nội dung cần hỗ trợ.</li>
              <li>Hình ảnh hoặc thông tin liên quan.</li>
              <li>Thời điểm phát sinh vấn đề.</li>
            </ul>
            <p className="mb-4">PixaID sẽ tiếp nhận và xử lý yêu cầu trong thời gian hợp lý tùy theo tính chất vụ việc.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">22. Giải quyết tranh chấp</h3>
            <p className="mb-4">Các bên ưu tiên giải quyết tranh chấp thông qua thương lượng và hỗ trợ khách hàng.</p>
            <p className="mb-4">Nếu không thể giải quyết bằng thương lượng, tranh chấp sẽ được giải quyết theo quy định pháp luật Việt Nam tại cơ quan có thẩm quyền.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">23. Thay đổi Điều khoản sử dụng</h3>
            <p className="mb-4">PixaID có quyền cập nhật Điều khoản sử dụng để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phù hợp với quy định pháp luật.</li>
              <li>Bổ sung dịch vụ mới.</li>
              <li>Cải thiện quy trình vận hành.</li>
              <li>Tăng cường bảo mật.</li>
              <li>Điều chỉnh chính sách thương mại.</li>
            </ul>
            <p className="mb-4">Phiên bản mới sẽ được công bố trên website và có ngày cập nhật rõ ràng.</p>
            <p className="mb-4">Việc tiếp tục sử dụng dịch vụ sau khi Điều khoản được cập nhật được hiểu là người dùng đã đọc và chấp nhận phiên bản mới, trong phạm vi pháp luật cho phép.</p>
          </div>
        ) : currentPath === '/chinh-sach-bao-mat' ? (
          <div className="text-[#333333] text-[15px] md:text-[16px] leading-[1.6]">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6 text-[#1f2937]">CHÍNH SÁCH BẢO MẬT</h2>
            
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Cập nhật lần cuối:</strong> 18/09/2026</p>
            
            <p className="mb-4">PixaID tôn trọng quyền riêng tư và cam kết bảo vệ thông tin cá nhân của người dùng trong quá trình sử dụng dịch vụ tạo ảnh thẻ, ảnh hộ chiếu, ảnh visa và các dịch vụ xử lý ảnh trực tuyến tại website pixaid.vn.</p>
            <p className="mb-4">Chính sách bảo mật này giải thích cách PixaID thu thập, sử dụng, lưu trữ, bảo vệ và xử lý thông tin của người dùng khi truy cập website, tải ảnh lên, sử dụng công cụ xử lý ảnh hoặc mua dịch vụ của chúng tôi.</p>
            <p className="mb-4">Bằng việc sử dụng PixaID, bạn xác nhận đã đọc và hiểu chính sách này.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">1. Thông tin chung</h3>
            <p className="mb-4">PixaID cung cấp nền tảng hỗ trợ tạo và xử lý ảnh phục vụ các mục đích như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh căn cước công dân</li>
              <li>Ảnh hộ chiếu</li>
              <li>Ảnh visa</li>
              <li>Ảnh hồ sơ xin việc</li>
              <li>Ảnh giấy tờ hành chính</li>
              <li>Ảnh thẻ học sinh, sinh viên</li>
              <li>Các loại ảnh hồ sơ theo kích thước yêu cầu</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">2. Phạm vi áp dụng</h3>
            <p className="mb-4">Chính sách này áp dụng đối với mọi người dùng:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Truy cập website PixaID.</li>
              <li>Tải ảnh lên hệ thống.</li>
              <li>Sử dụng tính năng AI xử lý ảnh.</li>
              <li>Đặt mua ảnh kỹ thuật số hoặc ảnh in.</li>
              <li>Liên hệ bộ phận hỗ trợ.</li>
              <li>Gửi phản hồi, khiếu nại hoặc yêu cầu hỗ trợ.</li>
              <li>Sử dụng các dịch vụ và tính năng khác do PixaID cung cấp.</li>
            </ul>
            <p className="mb-4">Chính sách không áp dụng cho các website, dịch vụ hoặc nền tảng bên thứ ba mà PixaID không trực tiếp kiểm soát.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">3. Những thông tin PixaID có thể thu thập</h3>
            <p className="mb-4">Tùy thuộc vào cách bạn sử dụng dịch vụ, PixaID có thể thu thập các nhóm thông tin sau.</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">3.1. Thông tin người dùng cung cấp</p>
            <p className="mb-4">Khi sử dụng dịch vụ, bạn có thể cung cấp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ và tên.</li>
              <li>Địa chỉ email.</li>
              <li>Số điện thoại.</li>
              <li>Địa chỉ nhận hàng.</li>
              <li>Thông tin đơn hàng.</li>
              <li>Nội dung trao đổi với bộ phận hỗ trợ.</li>
              <li>Thông tin phản hồi hoặc yêu cầu chỉnh sửa.</li>
              <li>Các thông tin cần thiết để xử lý và giao sản phẩm.</li>
            </ul>
            <p className="mb-4">PixaID chỉ yêu cầu những thông tin cần thiết cho mục đích cung cấp dịch vụ, hỗ trợ khách hàng và thực hiện giao dịch.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">3.2. Hình ảnh người dùng tải lên</p>
            <p className="mb-4">Để sử dụng dịch vụ, người dùng có thể tải lên:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh chân dung.</li>
              <li>Ảnh selfie.</li>
              <li>Ảnh hộ chiếu hoặc ảnh giấy tờ liên quan nếu người dùng chủ động cung cấp.</li>
              <li>Ảnh dùng để tạo ảnh hồ sơ.</li>
              <li>Các tệp hình ảnh phục vụ quá trình chỉnh sửa.</li>
            </ul>
            <p className="mb-4">Hình ảnh khuôn mặt có thể chứa thông tin cá nhân của người dùng. PixaID chỉ sử dụng những hình ảnh này cho mục đích xử lý ảnh theo yêu cầu của người dùng và các hoạt động cần thiết để hoàn thành đơn hàng.</p>
            <p className="mb-4">PixaID không sử dụng ảnh của người dùng để bán cho bên thứ ba hoặc sử dụng cho mục đích quảng cáo cá nhân hóa nếu không có cơ sở phù hợp hoặc sự đồng ý cần thiết.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">3.3. Thông tin thiết bị và hoạt động truy cập</p>
            <p className="mb-4">Khi truy cập website, hệ thống có thể tự động ghi nhận một số thông tin kỹ thuật như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Địa chỉ IP.</li>
              <li>Loại thiết bị.</li>
              <li>Trình duyệt.</li>
              <li>Hệ điều hành.</li>
              <li>Thời gian truy cập.</li>
              <li>Trang đã truy cập.</li>
              <li>Thông tin lỗi kỹ thuật.</li>
              <li>Dữ liệu cần thiết để đảm bảo an toàn hệ thống.</li>
            </ul>
            <p className="mb-4">Các thông tin này chủ yếu được sử dụng để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Duy trì hoạt động website.</li>
              <li>Phát hiện lỗi.</li>
              <li>Cải thiện trải nghiệm người dùng.</li>
              <li>Ngăn chặn hành vi lạm dụng hoặc gian lận.</li>
              <li>Bảo vệ an ninh hệ thống.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">4. Mục đích sử dụng thông tin</h3>
            <p className="mb-4">PixaID sử dụng thông tin được thu thập cho các mục đích hợp pháp và cần thiết sau:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">4.1. Cung cấp dịch vụ</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tiếp nhận và xử lý ảnh.</li>
              <li>Kiểm tra chất lượng ảnh.</li>
              <li>Thực hiện xử lý nền, trang phục và kích thước ảnh.</li>
              <li>Kiểm duyệt kết quả trước khi bàn giao.</li>
              <li>Gửi ảnh kỹ thuật số cho người dùng.</li>
              <li>In và giao ảnh theo đơn hàng.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">4.2. Quản lý đơn hàng</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xác nhận đơn hàng.</li>
              <li>Gửi thông báo trạng thái xử lý.</li>
              <li>Liên hệ khi cần bổ sung thông tin.</li>
              <li>Hỗ trợ thanh toán.</li>
              <li>Xử lý hoàn tiền nếu đáp ứng điều kiện.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">4.3. Cải thiện chất lượng dịch vụ</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phát hiện lỗi trong quá trình xử lý.</li>
              <li>Cải thiện quy trình AI.</li>
              <li>Nâng cao độ chính xác của hệ thống kiểm tra ảnh.</li>
              <li>Cải thiện giao diện và trải nghiệm người dùng.</li>
              <li>Phân tích các lỗi kỹ thuật tổng hợp.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">4.4. Bảo vệ hệ thống</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phát hiện hành vi bất thường.</li>
              <li>Ngăn chặn spam, gian lận hoặc lạm dụng.</li>
              <li>Bảo vệ tài khoản và dữ liệu.</li>
              <li>Đảm bảo tính ổn định của website.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">4.5. Hỗ trợ khách hàng</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Trả lời câu hỏi.</li>
              <li>Xử lý yêu cầu chỉnh sửa.</li>
              <li>Giải quyết khiếu nại.</li>
              <li>Hỗ trợ các vấn đề liên quan đến đơn hàng.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">5. Nguyên tắc xử lý hình ảnh tại PixaID</h3>
            <p className="mb-4">PixaID hiểu rằng ảnh chân dung là dữ liệu quan trọng đối với người dùng. Vì vậy, chúng tôi áp dụng các nguyên tắc sau:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">5.1. Không thay đổi danh tính</p>
            <p className="mb-4">PixaID hướng đến việc xử lý ảnh hồ sơ theo yêu cầu, không nhằm mục đích thay đổi danh tính thực tế của người dùng.</p>
            <p className="mb-4">Hệ thống không được thiết kế để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thay đổi khuôn mặt thành người khác.</li>
              <li>Tạo khuôn mặt giả để sử dụng thay cho danh tính thật.</li>
              <li>Cố ý làm sai lệch đặc điểm nhận diện quan trọng.</li>
              <li>Biến đổi người dùng thành một cá nhân khác.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">5.2. Không sử dụng ảnh trái mục đích</p>
            <p className="mb-4">Ảnh được tải lên nhằm phục vụ quá trình xử lý dịch vụ mà người dùng yêu cầu.</p>
            <p className="mb-4">PixaID không chủ động sử dụng ảnh khách hàng cho:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Bán dữ liệu.</li>
              <li>Cung cấp ảnh cho bên quảng cáo.</li>
              <li>Huấn luyện mô hình nhận diện khuôn mặt cho mục đích thương mại độc lập.</li>
              <li>Công khai ảnh người dùng khi chưa có sự cho phép phù hợp.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">5.3. Kiểm duyệt bởi con người</p>
            <p className="mb-4">Trong những trường hợp cần thiết, ảnh có thể được nhân viên PixaID kiểm tra để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Đánh giá chất lượng ảnh.</li>
              <li>Kiểm tra mức độ phù hợp với yêu cầu.</li>
              <li>Hạn chế lỗi do AI tạo ra.</li>
              <li>Đảm bảo kết quả đúng với yêu cầu dịch vụ.</li>
            </ul>
            <p className="mb-4">Nhân viên chỉ được tiếp cận thông tin cần thiết để thực hiện nhiệm vụ được phân công.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">6. AI và bên cung cấp dịch vụ công nghệ</h3>
            <p className="mb-4">Để cung cấp dịch vụ, PixaID có thể sử dụng các nhà cung cấp công nghệ bên thứ ba, bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Dịch vụ lưu trữ dữ liệu.</li>
              <li>Dịch vụ xử lý hình ảnh.</li>
              <li>Dịch vụ AI.</li>
              <li>Dịch vụ gửi email.</li>
              <li>Dịch vụ thanh toán.</li>
              <li>Dịch vụ vận chuyển.</li>
              <li>Dịch vụ bảo mật và giám sát hệ thống.</li>
            </ul>
            <p className="mb-4">Trong trường hợp dữ liệu được truyền đến nhà cung cấp công nghệ, PixaID chỉ thực hiện trong phạm vi cần thiết để cung cấp dịch vụ.</p>
            <p className="mb-4">PixaID lựa chọn và đánh giá các nhà cung cấp dựa trên các yếu tố như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Khả năng bảo mật.</li>
              <li>Độ tin cậy.</li>
              <li>Chính sách xử lý dữ liệu.</li>
              <li>Mức độ cần thiết đối với dịch vụ.</li>
              <li>Khả năng kiểm soát quyền truy cập.</li>
            </ul>
            <p className="mb-4">PixaID không cho phép các nhà cung cấp sử dụng dữ liệu của người dùng ngoài phạm vi cần thiết cho dịch vụ, trừ trường hợp có cơ sở pháp lý hoặc thỏa thuận phù hợp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">7. Thời gian lưu trữ dữ liệu</h3>
            <p className="mb-4">PixaID chỉ lưu trữ dữ liệu trong khoảng thời gian cần thiết cho các mục đích đã nêu trong chính sách này.</p>
            <p className="mb-4">Thời gian lưu trữ có thể phụ thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Loại dữ liệu.</li>
              <li>Tình trạng đơn hàng.</li>
              <li>Yêu cầu hỗ trợ.</li>
              <li>Nghĩa vụ pháp lý.</li>
              <li>Yêu cầu xử lý tranh chấp.</li>
              <li>Yêu cầu bảo vệ an toàn hệ thống.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Đối với hình ảnh</p>
            <p className="mb-4">Ảnh người dùng tải lên có thể được lưu trữ tạm thời để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xử lý ảnh.</li>
              <li>Kiểm tra chất lượng.</li>
              <li>Cho phép người dùng xem kết quả.</li>
              <li>Hoàn thành đơn hàng.</li>
              <li>Xử lý yêu cầu chỉnh sửa hoặc hỗ trợ.</li>
            </ul>
            <p className="mb-4">Sau khi không còn cần thiết, PixaID sẽ thực hiện xóa, ẩn danh hoặc hạn chế lưu trữ theo quy trình nội bộ và khả năng kỹ thuật của hệ thống.</p>
            <p className="mb-4">PixaID không cam kết rằng mọi dữ liệu sẽ bị xóa ngay lập tức trong mọi trường hợp, vì một số bản sao kỹ thuật, bản sao lưu hoặc dữ liệu cần thiết cho nghĩa vụ pháp lý có thể cần được lưu giữ trong thời gian phù hợp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">8. Bảo mật dữ liệu</h3>
            <p className="mb-4">PixaID áp dụng các biện pháp kỹ thuật và tổ chức phù hợp nhằm bảo vệ dữ liệu người dùng, bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Kiểm soát quyền truy cập.</li>
              <li>Giới hạn nhân sự được phép tiếp cận dữ liệu.</li>
              <li>Sử dụng kết nối bảo mật khi truyền dữ liệu.</li>
              <li>Bảo vệ hệ thống lưu trữ.</li>
              <li>Theo dõi và phát hiện hoạt động bất thường.</li>
              <li>Sao lưu và khôi phục dữ liệu khi cần thiết.</li>
              <li>Hạn chế truy cập dữ liệu ngoài mục đích công việc.</li>
            </ul>
            <p className="mb-4">Tuy nhiên, không có phương thức truyền tải hoặc lưu trữ dữ liệu nào trên Internet có thể đảm bảo an toàn tuyệt đối 100%.</p>
            <p className="mb-4">Trong trường hợp phát hiện sự cố bảo mật có ảnh hưởng đáng kể đến người dùng, PixaID sẽ thực hiện các biện pháp xử lý phù hợp theo quy định áp dụng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">9. Thanh toán</h3>
            <p className="mb-4">PixaID có thể sử dụng các đơn vị cung cấp dịch vụ thanh toán bên thứ ba.</p>
            <p className="mb-4">PixaID không chủ động lưu trữ toàn bộ thông tin nhạy cảm của thẻ ngân hàng như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Số CVV/CVC.</li>
              <li>Mật khẩu ngân hàng.</li>
              <li>Mã OTP.</li>
              <li>Mật khẩu tài khoản ngân hàng.</li>
            </ul>
            <p className="mb-4">Thông tin thanh toán được xử lý thông qua hệ thống của đơn vị thanh toán tương ứng.</p>
            <p className="mb-4">Người dùng nên kiểm tra chính sách bảo mật của đơn vị thanh toán trước khi thực hiện giao dịch nếu cần thiết.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">10. Cookie và công nghệ tương tự</h3>
            <p className="mb-4">PixaID có thể sử dụng cookie hoặc công nghệ tương tự nhằm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Duy trì hoạt động website.</li>
              <li>Ghi nhớ tùy chọn người dùng.</li>
              <li>Cải thiện hiệu suất.</li>
              <li>Phân tích lưu lượng truy cập.</li>
              <li>Phát hiện hành vi bất thường.</li>
              <li>Cải thiện trải nghiệm sử dụng.</li>
            </ul>
            <p className="mb-4">Người dùng có thể điều chỉnh cài đặt cookie trong trình duyệt. Tuy nhiên, việc tắt một số cookie có thể khiến một số chức năng của website hoạt động không đầy đủ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">11. Chia sẻ thông tin với bên thứ ba</h3>
            <p className="mb-4">PixaID không bán, cho thuê hoặc trao đổi thông tin cá nhân của người dùng nhằm mục đích thương mại trái phép.</p>
            <p className="mb-4">Thông tin có thể được chia sẻ trong các trường hợp cần thiết sau:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">11.1. Nhà cung cấp dịch vụ</p>
            <p className="mb-2">Ví dụ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Nhà cung cấp AI.</li>
              <li>Nhà cung cấp lưu trữ.</li>
              <li>Đơn vị giao hàng.</li>
              <li>Đơn vị thanh toán.</li>
              <li>Đơn vị gửi email.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">11.2. Theo yêu cầu pháp luật</p>
            <p className="mb-4">PixaID có thể cung cấp thông tin khi:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Có yêu cầu hợp pháp từ cơ quan có thẩm quyền.</li>
              <li>Cần tuân thủ nghĩa vụ pháp lý.</li>
              <li>Cần bảo vệ quyền lợi hợp pháp của PixaID hoặc người dùng.</li>
              <li>Cần điều tra hành vi gian lận, lạm dụng hoặc vi phạm nghiêm trọng.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">11.3. Trong giao dịch doanh nghiệp</p>
            <p className="mb-4">Trong trường hợp sáp nhập, chuyển nhượng, tái cấu trúc hoặc chuyển giao một phần hoạt động kinh doanh, dữ liệu có thể được chuyển giao trong phạm vi cần thiết và phù hợp với quy định áp dụng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">12. Quyền của người dùng</h3>
            <p className="mb-4">Tùy theo quy định pháp luật áp dụng, người dùng có thể có các quyền liên quan đến dữ liệu cá nhân của mình, bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Quyền được biết về việc dữ liệu được thu thập và sử dụng.</li>
              <li>Quyền yêu cầu truy cập thông tin cá nhân.</li>
              <li>Quyền yêu cầu chỉnh sửa thông tin không chính xác.</li>
              <li>Quyền yêu cầu xóa dữ liệu trong trường hợp phù hợp.</li>
              <li>Quyền yêu cầu hạn chế việc xử lý dữ liệu trong một số trường hợp.</li>
              <li>Quyền phản đối một số hoạt động xử lý dữ liệu.</li>
              <li>Quyền rút lại sự đồng ý khi việc xử lý dựa trên sự đồng ý.</li>
              <li>Quyền khiếu nại hoặc gửi yêu cầu liên quan đến quyền riêng tư.</li>
            </ul>
            <p className="mb-4">Một số yêu cầu có thể bị giới hạn nếu việc thực hiện ảnh hưởng đến:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Nghĩa vụ pháp lý.</li>
              <li>Quyền lợi hợp pháp của bên khác.</li>
              <li>Khả năng xử lý tranh chấp.</li>
              <li>An toàn và bảo mật hệ thống.</li>
              <li>Việc hoàn thành đơn hàng đang thực hiện.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">13. Cách yêu cầu xóa dữ liệu</h3>
            <p className="mb-4">Người dùng có thể gửi yêu cầu xóa dữ liệu bằng cách liên hệ:</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Email:</strong> support@pixaid.vn</p>
            <p className="mb-4">Tiêu đề email đề xuất:</p>
            <p className="mb-4 italic">Yêu cầu xóa dữ liệu cá nhân – PixaID</p>
            <p className="mb-4">Nội dung nên bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ tên.</li>
              <li>Email hoặc thông tin xác định đơn hàng.</li>
              <li>Loại dữ liệu muốn xóa.</li>
              <li>Lý do yêu cầu nếu cần thiết.</li>
              <li>Thông tin xác minh quyền sở hữu dữ liệu.</li>
            </ul>
            <p className="mb-4">PixaID có thể yêu cầu xác minh danh tính hoặc thông tin đơn hàng để tránh việc xóa dữ liệu trái phép.</p>
            <p className="mb-4">Sau khi tiếp nhận, PixaID sẽ xem xét và xử lý yêu cầu trong thời gian hợp lý theo quy định áp dụng và khả năng thực tế của hệ thống.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">14. Trách nhiệm của người dùng</h3>
            <p className="mb-4">Người dùng có trách nhiệm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chỉ tải lên hình ảnh mà mình có quyền sử dụng.</li>
              <li>Không tải lên hình ảnh của người khác khi chưa có sự cho phép phù hợp.</li>
              <li>Không sử dụng PixaID cho mục đích giả mạo danh tính.</li>
              <li>Không tải lên nội dung vi phạm pháp luật.</li>
              <li>Không cố gắng truy cập trái phép vào hệ thống.</li>
              <li>Không chia sẻ thông tin đăng nhập hoặc liên kết nhận ảnh cho người không có quyền.</li>
              <li>Chủ động bảo vệ thiết bị và tài khoản của mình.</li>
            </ul>
            <p className="mb-4">PixaID có quyền tạm ngừng hoặc từ chối xử lý các yêu cầu có dấu hiệu vi phạm pháp luật, gian lận hoặc lạm dụng dịch vụ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">15. Dữ liệu của trẻ em</h3>
            <p className="mb-4">PixaID không chủ động thu thập thông tin cá nhân của trẻ em ngoài phạm vi cần thiết để cung cấp dịch vụ.</p>
            <p className="mb-4">Nếu người dùng tải ảnh của trẻ em để phục vụ hồ sơ học tập, giấy tờ hoặc mục đích hợp pháp khác, người dùng cần đảm bảo mình có quyền và sự đồng ý cần thiết từ người đại diện hợp pháp theo quy định áp dụng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">16. Liên kết đến website bên ngoài</h3>
            <p className="mb-4">Website PixaID có thể chứa liên kết đến các nền tảng hoặc website bên thứ ba.</p>
            <p className="mb-4">PixaID không chịu trách nhiệm trực tiếp về:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Nội dung của website bên ngoài.</li>
              <li>Chính sách bảo mật của bên thứ ba.</li>
              <li>Cách các bên đó thu thập và sử dụng dữ liệu.</li>
            </ul>
            <p className="mb-4">Người dùng nên đọc chính sách bảo mật của từng website trước khi cung cấp thông tin.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">17. Thay đổi chính sách bảo mật</h3>
            <p className="mb-4">PixaID có thể cập nhật chính sách bảo mật này để phản ánh:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thay đổi trong dịch vụ.</li>
              <li>Thay đổi về công nghệ.</li>
              <li>Thay đổi trong quy trình xử lý dữ liệu.</li>
              <li>Thay đổi pháp luật.</li>
              <li>Các yêu cầu bảo mật mới.</li>
            </ul>
            <p className="mb-4">Phiên bản cập nhật sẽ được đăng tải trên website cùng với ngày cập nhật mới nhất.</p>
            <p className="mb-4">Nếu có thay đổi quan trọng ảnh hưởng đáng kể đến quyền lợi người dùng, PixaID sẽ cố gắng thông báo bằng phương thức phù hợp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">18. Liên hệ về quyền riêng tư</h3>
            <p className="mb-4">Nếu bạn có câu hỏi, yêu cầu hoặc khiếu nại liên quan đến việc xử lý dữ liệu cá nhân, vui lòng liên hệ:</p>
            <p className="mb-4 font-semibold text-[#1f2937]">Bộ phận hỗ trợ quyền riêng tư PixaID</p>
            <ul className="list-none pl-0 mb-4 space-y-1.5">
              <li><strong className="font-semibold text-[#1f2937]">Website:</strong> pixaid.vn</li>
              <li><strong className="font-semibold text-[#1f2937]">Email:</strong> support@pixaid.vn</li>
              <li><strong className="font-semibold text-[#1f2937]">Tiêu đề email:</strong> Yêu cầu liên quan đến quyền riêng tư</li>
            </ul>
            <p className="mb-4">PixaID sẽ tiếp nhận và phản hồi các yêu cầu trong thời gian hợp lý.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">19. Xác nhận của người dùng</h3>
            <p className="mb-4">Khi tiếp tục sử dụng PixaID, người dùng xác nhận rằng:</p>
            <ul className="list-disc pl-6 mb-8 space-y-1.5">
              <li>Đã đọc và hiểu Chính sách bảo mật.</li>
              <li>Hiểu cách PixaID thu thập và sử dụng thông tin.</li>
              <li>Đồng ý cung cấp thông tin cần thiết để sử dụng dịch vụ.</li>
              <li>Hiểu rằng hình ảnh tải lên có thể được xử lý bởi hệ thống AI và nhân viên kiểm duyệt được ủy quyền.</li>
              <li>Có quyền sử dụng các hình ảnh đã tải lên hệ thống.</li>
            </ul>

            <div className="bg-blue-50/50 rounded-xl p-8 md:p-10 mt-12 mb-8 text-center border border-blue-100">
              <h4 className="text-[18px] md:text-[20px] font-semibold text-blue-900 mb-3">Quyền riêng tư của bạn là ưu tiên của chúng tôi.</h4>
              <p className="text-blue-800/80 mb-6 max-w-2xl mx-auto">PixaID chỉ thu thập và sử dụng thông tin cần thiết để cung cấp dịch vụ xử lý ảnh chất lượng, an toàn và minh bạch.</p>
              <div className="inline-flex items-center justify-center bg-white px-6 py-3.5 rounded-full shadow-sm border border-blue-100/50">
                <span className="text-gray-600 mr-2">Cần hỗ trợ về dữ liệu cá nhân?</span>
                <strong className="text-blue-700 font-semibold">support@pixaid.vn</strong>
              </div>
            </div>
          </div>
        ) : currentPath === '/chinh-sach-du-lieu-ca-nhan' ? (
          <div className="text-[#333333] text-[15px] md:text-[16px] leading-[1.6]">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6 text-[#1f2937]">CHÍNH SÁCH DỮ LIỆU CÁ NHÂN</h2>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Cập nhật lần cuối:</strong> 18/09/2026</p>
            <p className="mb-4">PixaID cam kết tôn trọng, bảo vệ và xử lý dữ liệu cá nhân của người dùng một cách minh bạch, có trách nhiệm và phù hợp với quy định pháp luật hiện hành.</p>
            <p className="mb-4">Chính sách Dữ liệu Cá nhân này được xây dựng nhằm giúp người dùng hiểu rõ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>PixaID thu thập những dữ liệu nào.</li>
              <li>Dữ liệu được sử dụng cho mục đích gì.</li>
              <li>Dữ liệu được xử lý bằng AI như thế nào.</li>
              <li>Ai có thể được tiếp cận dữ liệu.</li>
              <li>Dữ liệu được lưu trữ trong bao lâu.</li>
              <li>Người dùng có những quyền gì đối với dữ liệu cá nhân.</li>
              <li>Cách gửi yêu cầu truy cập, chỉnh sửa, hạn chế hoặc xóa dữ liệu.</li>
            </ul>
            <p className="mb-4">Chính sách này áp dụng cho các hoạt động xử lý dữ liệu cá nhân phát sinh khi người dùng truy cập và sử dụng website pixaid.vn hoặc các dịch vụ do PixaID cung cấp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">1. Đơn vị kiểm soát và xử lý dữ liệu</h3>
            <p className="mb-4">Trong phạm vi hoạt động của mình, PixaID có thể đóng vai trò là:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li><strong className="font-semibold text-[#1f2937]">Bên quyết định mục đích xử lý dữ liệu:</strong> khi xác định dữ liệu nào cần thu thập và sử dụng để cung cấp dịch vụ.</li>
              <li><strong className="font-semibold text-[#1f2937]">Bên xử lý dữ liệu:</strong> khi thực hiện các hoạt động xử lý ảnh, lưu trữ, kiểm tra hoặc cung cấp dịch vụ theo yêu cầu.</li>
              <li><strong className="font-semibold text-[#1f2937]">Bên sử dụng nhà cung cấp xử lý dữ liệu:</strong> khi sử dụng các dịch vụ AI, lưu trữ, thanh toán, email hoặc vận chuyển.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">2. Dữ liệu cá nhân là gì?</h3>
            <p className="mb-4">Dữ liệu cá nhân là thông tin dưới dạng ký hiệu, chữ viết, số, hình ảnh, âm thanh hoặc dạng tương tự gắn với một cá nhân cụ thể hoặc giúp xác định một cá nhân.</p>
            <p className="mb-4">Trong quá trình sử dụng PixaID, dữ liệu cá nhân có thể bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ tên.</li>
              <li>Email.</li>
              <li>Số điện thoại.</li>
              <li>Địa chỉ giao hàng.</li>
              <li>Thông tin đơn hàng.</li>
              <li>Hình ảnh chân dung.</li>
              <li>Hình ảnh khuôn mặt.</li>
              <li>Dữ liệu hình ảnh được tải lên để xử lý.</li>
              <li>Thông tin thiết bị và hoạt động truy cập.</li>
              <li>Nội dung trao đổi với bộ phận hỗ trợ.</li>
            </ul>
            <p className="mb-4">Một số dữ liệu, đặc biệt là hình ảnh khuôn mặt hoặc dữ liệu có khả năng nhận diện cá nhân, có thể được xem là dữ liệu cần được bảo vệ ở mức độ cao hơn tùy theo tính chất và quy định pháp luật áp dụng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">3. Các loại dữ liệu cá nhân PixaID xử lý</h3>
            <p className="mb-2 font-semibold text-[#1f2937]">3.1. Dữ liệu định danh và liên hệ</p>
            <p className="mb-4">Có thể bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ và tên.</li>
              <li>Địa chỉ email.</li>
              <li>Số điện thoại.</li>
              <li>Thông tin liên hệ khác do người dùng cung cấp.</li>
            </ul>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Mục đích:</strong> xác nhận đơn hàng, hỗ trợ khách hàng, gửi kết quả và liên hệ khi cần thiết.</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">3.2. Dữ liệu giao dịch</p>
            <p className="mb-4">Có thể bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mã đơn hàng.</li>
              <li>Sản phẩm hoặc dịch vụ đã đặt.</li>
              <li>Giá trị đơn hàng.</li>
              <li>Trạng thái thanh toán.</li>
              <li>Trạng thái xử lý.</li>
              <li>Địa chỉ nhận hàng.</li>
              <li>Thông tin giao nhận.</li>
            </ul>
            <p className="mb-4">PixaID chỉ xử lý dữ liệu cần thiết để hoàn thành giao dịch và cung cấp dịch vụ.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">3.3. Dữ liệu hình ảnh</p>
            <p className="mb-4">Có thể bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh selfie.</li>
              <li>Ảnh chân dung.</li>
              <li>Ảnh hồ sơ.</li>
              <li>Ảnh dùng để tạo ảnh thẻ.</li>
              <li>Ảnh được tải lên để chỉnh sửa.</li>
              <li>Ảnh kết quả sau xử lý.</li>
            </ul>
            <p className="mb-4">PixaID xử lý hình ảnh nhằm tạo ra sản phẩm hoặc kết quả theo yêu cầu của người dùng.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">3.4. Dữ liệu liên quan đến khuôn mặt</p>
            <p className="mb-4">Trong quá trình kiểm tra và xử lý ảnh, hệ thống có thể phân tích một số đặc điểm hình ảnh như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Vị trí khuôn mặt.</li>
              <li>Tư thế đầu.</li>
              <li>Vị trí mắt.</li>
              <li>Độ nghiêng khuôn mặt.</li>
              <li>Tỷ lệ khuôn mặt trong ảnh.</li>
              <li>Độ rõ nét.</li>
              <li>Ánh sáng.</li>
              <li>Nền ảnh.</li>
              <li>Các yếu tố kỹ thuật phục vụ kiểm tra tiêu chuẩn ảnh.</li>
            </ul>
            <p className="mb-4">Các dữ liệu này được sử dụng nhằm đánh giá tính phù hợp của ảnh với yêu cầu dịch vụ.</p>
            <p className="mb-4">PixaID không sử dụng dữ liệu khuôn mặt để xác định danh tính người dùng ngoài phạm vi cần thiết cho việc cung cấp dịch vụ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">4. Mục đích xử lý dữ liệu cá nhân</h3>
            <p className="mb-4">PixaID xử lý dữ liệu cá nhân cho các mục đích sau:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">4.1. Cung cấp dịch vụ</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tiếp nhận ảnh.</li>
              <li>Kiểm tra chất lượng ảnh.</li>
              <li>Xử lý ảnh bằng công nghệ AI.</li>
              <li>Thay đổi nền theo yêu cầu.</li>
              <li>Xử lý trang phục theo phạm vi dịch vụ.</li>
              <li>Điều chỉnh kích thước ảnh.</li>
              <li>Kiểm tra các tiêu chuẩn kỹ thuật.</li>
              <li>Thực hiện kiểm duyệt kết quả.</li>
              <li>Gửi ảnh hoàn thiện cho người dùng.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">4.2. Thực hiện hợp đồng và giao dịch</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xác nhận đơn hàng.</li>
              <li>Xử lý thanh toán.</li>
              <li>In ảnh.</li>
              <li>Giao hàng.</li>
              <li>Xử lý hoàn tiền.</li>
              <li>Giải quyết vấn đề liên quan đến đơn hàng.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">4.3. Bảo đảm chất lượng dịch vụ</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phát hiện ảnh không đạt yêu cầu.</li>
              <li>Xác định lỗi trong quá trình xử lý.</li>
              <li>Kiểm tra kết quả AI.</li>
              <li>Hỗ trợ yêu cầu chỉnh sửa.</li>
              <li>Hạn chế việc cung cấp ảnh không phù hợp.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">4.4. Bảo vệ hệ thống</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phát hiện gian lận.</li>
              <li>Ngăn chặn lạm dụng.</li>
              <li>Bảo vệ tài khoản.</li>
              <li>Phát hiện truy cập bất thường.</li>
              <li>Đảm bảo an toàn dữ liệu.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">4.5. Tuân thủ nghĩa vụ pháp lý</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thực hiện nghĩa vụ theo quy định pháp luật.</li>
              <li>Phản hồi yêu cầu hợp pháp từ cơ quan có thẩm quyền.</li>
              <li>Lưu trữ hồ sơ cần thiết để giải quyết tranh chấp.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">5. Căn cứ xử lý dữ liệu cá nhân</h3>
            <p className="mb-4">PixaID xử lý dữ liệu cá nhân dựa trên một hoặc nhiều căn cứ phù hợp, tùy từng trường hợp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Sự đồng ý của người dùng.</li>
              <li>Việc thực hiện hợp đồng hoặc cung cấp dịch vụ mà người dùng yêu cầu.</li>
              <li>Việc thực hiện nghĩa vụ pháp lý.</li>
              <li>Việc bảo vệ quyền và lợi ích hợp pháp của PixaID hoặc người dùng.</li>
              <li>Các căn cứ xử lý khác được pháp luật cho phép.</li>
            </ul>
            <p className="mb-4">Đối với những hoạt động cần sự đồng ý, PixaID sẽ cố gắng cung cấp thông tin rõ ràng để người dùng hiểu trước khi tiếp tục.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">6. Xử lý hình ảnh bằng AI</h3>
            <p className="mb-4">PixaID sử dụng công nghệ AI để hỗ trợ một số công đoạn xử lý ảnh, có thể bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phát hiện khuôn mặt.</li>
              <li>Kiểm tra bố cục.</li>
              <li>Kiểm tra ánh sáng.</li>
              <li>Kiểm tra nền.</li>
              <li>Điều chỉnh nền ảnh.</li>
              <li>Hỗ trợ xử lý trang phục.</li>
              <li>Điều chỉnh kích thước.</li>
              <li>Kiểm tra các yêu cầu kỹ thuật.</li>
            </ul>
            <p className="mb-4">AI được sử dụng như một công cụ hỗ trợ quá trình xử lý, không đồng nghĩa với việc mọi quyết định đều được thực hiện hoàn toàn tự động.</p>
            <p className="mb-4">Trong những trường hợp cần thiết, ảnh có thể được nhân viên được ủy quyền kiểm tra trước khi hoàn tất.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">7. Xử lý dữ liệu bởi nhân viên PixaID</h3>
            <p className="mb-4">Để đảm bảo chất lượng dịch vụ, một số nhân viên được phân quyền có thể tiếp cận hình ảnh hoặc thông tin đơn hàng trong phạm vi cần thiết.</p>
            <p className="mb-4">Việc tiếp cận dữ liệu nhằm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Kiểm tra chất lượng ảnh.</li>
              <li>Xác nhận ảnh có phù hợp yêu cầu hay không.</li>
              <li>Phát hiện lỗi AI.</li>
              <li>Hỗ trợ chỉnh sửa.</li>
              <li>Xử lý khiếu nại.</li>
              <li>Đảm bảo kết quả cuối cùng.</li>
            </ul>
            <p className="mb-4">Nhân viên PixaID có trách nhiệm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chỉ truy cập dữ liệu phục vụ công việc.</li>
              <li>Không tự ý sao chép hoặc chia sẻ dữ liệu.</li>
              <li>Không sử dụng ảnh khách hàng cho mục đích cá nhân.</li>
              <li>Tuân thủ các quy định bảo mật nội bộ.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">8. Chuyển dữ liệu cho bên thứ ba</h3>
            <p className="mb-4">Trong quá trình cung cấp dịch vụ, PixaID có thể sử dụng các nhà cung cấp bên thứ ba như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Nhà cung cấp AI.</li>
              <li>Nhà cung cấp lưu trữ đám mây.</li>
              <li>Nhà cung cấp máy chủ.</li>
              <li>Nhà cung cấp email.</li>
              <li>Đơn vị thanh toán.</li>
              <li>Đơn vị vận chuyển.</li>
              <li>Nhà cung cấp bảo mật và giám sát hệ thống.</li>
            </ul>
            <p className="mb-4">Dữ liệu chỉ được chia sẻ trong phạm vi cần thiết để thực hiện chức năng tương ứng.</p>
            <p className="mb-4">PixaID không bán dữ liệu cá nhân của người dùng cho các bên thứ ba.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">9. Dữ liệu có thể được lưu trữ ở đâu?</h3>
            <p className="mb-4">Dữ liệu có thể được lưu trữ trên:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Máy chủ do PixaID vận hành.</li>
              <li>Hệ thống lưu trữ đám mây.</li>
              <li>Hệ thống của nhà cung cấp công nghệ.</li>
              <li>Hệ thống sao lưu và khôi phục dữ liệu.</li>
            </ul>
            <p className="mb-4">Trong trường hợp nhà cung cấp đặt máy chủ ngoài Việt Nam, việc xử lý dữ liệu sẽ được thực hiện trong phạm vi cần thiết và phù hợp với quy định pháp luật áp dụng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">10. Thời gian lưu trữ dữ liệu cá nhân</h3>
            <p className="mb-4">PixaID lưu trữ dữ liệu trong thời gian cần thiết cho các mục đích:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cung cấp dịch vụ.</li>
              <li>Hoàn thành đơn hàng.</li>
              <li>Hỗ trợ khách hàng.</li>
              <li>Xử lý khiếu nại.</li>
              <li>Thực hiện nghĩa vụ pháp lý.</li>
              <li>Bảo vệ hệ thống.</li>
              <li>Giải quyết tranh chấp.</li>
            </ul>
            <p className="mb-4">Đối với hình ảnh tải lên, thời gian lưu trữ có thể phụ thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Trạng thái đơn hàng.</li>
              <li>Loại dịch vụ.</li>
              <li>Yêu cầu chỉnh sửa.</li>
              <li>Yêu cầu hỗ trợ.</li>
              <li>Chính sách lưu trữ kỹ thuật.</li>
              <li>Nghĩa vụ pháp lý.</li>
            </ul>
            <p className="mb-4">Khi dữ liệu không còn cần thiết, PixaID sẽ thực hiện các biện pháp phù hợp như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xóa dữ liệu.</li>
              <li>Ẩn danh dữ liệu.</li>
              <li>Hạn chế truy cập.</li>
              <li>Ngừng sử dụng dữ liệu cho mục đích ban đầu.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">11. Quyền của chủ thể dữ liệu</h3>
            <p className="mb-4">Theo quy định pháp luật áp dụng, người dùng có thể có các quyền sau:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">11.1. Quyền được biết</p>
            <p className="mb-4">Người dùng có quyền được biết về:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Việc dữ liệu cá nhân được thu thập.</li>
              <li>Loại dữ liệu được xử lý.</li>
              <li>Mục đích xử lý.</li>
              <li>Bên có thể tiếp cận dữ liệu.</li>
              <li>Thời gian lưu trữ.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">11.2. Quyền đồng ý hoặc rút lại sự đồng ý</p>
            <p className="mb-4">Trong trường hợp xử lý dữ liệu dựa trên sự đồng ý, người dùng có thể rút lại sự đồng ý theo phương thức phù hợp.</p>
            <p className="mb-4">Việc rút lại sự đồng ý không ảnh hưởng đến tính hợp pháp của hoạt động xử lý đã thực hiện trước thời điểm rút lại.</p>
            <p className="mb-4">Tuy nhiên, việc rút lại đồng ý có thể khiến PixaID không thể tiếp tục cung cấp một số dịch vụ cần dữ liệu đó.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">11.3. Quyền truy cập dữ liệu</p>
            <p className="mb-4">Người dùng có thể yêu cầu biết hoặc nhận thông tin về dữ liệu cá nhân mà PixaID đang xử lý trong phạm vi pháp luật cho phép.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">11.4. Quyền chỉnh sửa dữ liệu</p>
            <p className="mb-4">Người dùng có thể yêu cầu sửa thông tin không chính xác hoặc không đầy đủ.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">11.5. Quyền yêu cầu xóa dữ liệu</p>
            <p className="mb-4">Người dùng có thể yêu cầu xóa dữ liệu cá nhân trong trường hợp phù hợp.</p>
            <p className="mb-4">Tuy nhiên, yêu cầu xóa có thể bị giới hạn nếu dữ liệu cần được lưu giữ để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tuân thủ pháp luật.</li>
              <li>Hoàn thành nghĩa vụ giao dịch.</li>
              <li>Giải quyết tranh chấp.</li>
              <li>Bảo vệ quyền lợi hợp pháp.</li>
              <li>Đảm bảo an toàn hệ thống.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">11.6. Quyền hạn chế xử lý</p>
            <p className="mb-4">Người dùng có thể yêu cầu hạn chế một số hoạt động xử lý dữ liệu trong trường hợp pháp luật cho phép.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">11.7. Quyền phản đối xử lý</p>
            <p className="mb-4">Người dùng có thể phản đối một số hoạt động xử lý dữ liệu nếu có căn cứ phù hợp theo quy định áp dụng.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">11.8. Quyền khiếu nại, tố cáo hoặc yêu cầu giải quyết</p>
            <p className="mb-4">Người dùng có thể liên hệ PixaID để phản ánh các vấn đề liên quan đến việc xử lý dữ liệu cá nhân hoặc thực hiện quyền của mình.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">12. Cách gửi yêu cầu liên quan đến dữ liệu cá nhân</h3>
            <p className="mb-4">Người dùng có thể gửi yêu cầu đến:</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Email:</strong> support@pixaid.vn</p>
            <p className="mb-4">Tiêu đề email:</p>
            <p className="mb-4 italic">Yêu cầu dữ liệu cá nhân – PixaID</p>
            <p className="mb-4">Nội dung đề nghị bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ và tên.</li>
              <li>Email hoặc số điện thoại đã sử dụng.</li>
              <li>Mã đơn hàng nếu có.</li>
              <li>Loại yêu cầu: Truy cập dữ liệu, Chỉnh sửa dữ liệu, Xóa dữ liệu, Hạn chế xử lý, Rút lại sự đồng ý, Khiếu nại về quyền riêng tư.</li>
              <li>Mô tả yêu cầu cụ thể.</li>
            </ul>
            <p className="mb-4">PixaID có thể yêu cầu xác minh danh tính hoặc thông tin liên quan để đảm bảo yêu cầu được gửi bởi đúng chủ thể dữ liệu.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">13. Quy trình xử lý yêu cầu dữ liệu</h3>
            <p className="mb-4">Sau khi nhận được yêu cầu, PixaID có thể thực hiện các bước:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tiếp nhận yêu cầu.</li>
              <li>Kiểm tra thông tin người gửi.</li>
              <li>Xác minh quyền đối với dữ liệu.</li>
              <li>Đánh giá phạm vi yêu cầu.</li>
              <li>Kiểm tra các nghĩa vụ pháp lý liên quan.</li>
              <li>Thực hiện yêu cầu nếu đủ điều kiện.</li>
              <li>Phản hồi kết quả cho người dùng.</li>
            </ul>
            <p className="mb-4">Thời gian xử lý phụ thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tính chất yêu cầu.</li>
              <li>Khối lượng dữ liệu.</li>
              <li>Mức độ phức tạp.</li>
              <li>Yêu cầu xác minh.</li>
              <li>Quy định pháp luật áp dụng.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">14. Bảo vệ dữ liệu trẻ em</h3>
            <p className="mb-4">PixaID không chủ động thu thập dữ liệu trẻ em ngoài phạm vi cần thiết để cung cấp dịch vụ.</p>
            <p className="mb-4">Nếu người dùng tải ảnh trẻ em để phục vụ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hồ sơ học tập.</li>
              <li>Hồ sơ nhập học.</li>
              <li>Giấy tờ hành chính.</li>
              <li>Ảnh thẻ.</li>
              <li>Các mục đích hợp pháp khác.</li>
            </ul>
            <p className="mb-4">Người dùng cần đảm bảo có quyền và sự cho phép cần thiết từ cha mẹ hoặc người đại diện hợp pháp theo quy định áp dụng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">15. Trách nhiệm của người dùng đối với dữ liệu</h3>
            <p className="mb-4">Người dùng cam kết:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chỉ cung cấp thông vị chính xác.</li>
              <li>Chỉ tải lên hình ảnh mà mình có quyền sử dụng.</li>
              <li>Có sự cho phép phù hợp khi tải ảnh của người khác.</li>
              <li>Không sử dụng dịch vụ để giả mạo danh tính.</li>
              <li>Không tải lên dữ liệu vi phạm pháp luật.</li>
              <li>Không cố tình cung cấp dữ liệu sai lệch.</li>
              <li>Không truy cập trái phép vào dữ liệu của người khác.</li>
            </ul>
            <p className="mb-4">PixaID có quyền từ chối xử lý hoặc tạm ngừng dịch vụ nếu phát hiện dấu hiệu vi phạm.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">16. An toàn dữ liệu cá nhân</h3>
            <p className="mb-4">PixaID áp dụng các biện pháp phù hợp để bảo vệ dữ liệu, bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Kiểm soát quyền truy cập.</li>
              <li>Phân quyền nhân viên.</li>
              <li>Bảo vệ kết nối truyền dữ liệu.</li>
              <li>Bảo vệ hệ thống lưu trữ.</li>
              <li>Theo dõi hoạt động bất thường.</li>
              <li>Hạn chế quyền truy cập dữ liệu nhạy cảm.</li>
              <li>Sao lưu và khôi phục khi cần thiết.</li>
              <li>Xử lý sự cố bảo mật theo quy trình nội bộ.</li>
            </ul>
            <p className="mb-4">Tuy nhiên, không có hệ thống nào có thể đảm bảo an toàn tuyệt đối trước mọi rủi ro trên Internet.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">17. Vi phạm dữ liệu cá nhân</h3>
            <p className="mb-4">Trong trường hợp xảy ra sự cố có khả năng ảnh hưởng đến dữ liệu cá nhân, PixaID sẽ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xác định phạm vi sự cố.</li>
              <li>Áp dụng biện pháp ngăn chặn.</li>
              <li>Hạn chế thiệt hại.</li>
              <li>Khắc phục lỗ hổng.</li>
              <li>Đánh giá ảnh hưởng.</li>
              <li>Thực hiện nghĩa vụ thông báo hoặc xử lý theo quy định pháp luật áp dụng.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">18. Dữ liệu không được sử dụng cho mục đích ngoài phạm vi</h3>
            <p className="mb-4">PixaID không sử dụng dữ liệu cá nhân của người dùng cho các mục đích không liên quan đến dịch vụ nếu không có căn cứ phù hợp.</p>
            <p className="mb-4">Đặc biệt, PixaID không chủ động:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Bán ảnh người dùng.</li>
              <li>Bán dữ liệu khuôn mặt.</li>
              <li>Cung cấp ảnh cho bên quảng cáo.</li>
              <li>Công khai ảnh khách hàng.</li>
              <li>Sử dụng ảnh để tạo hồ sơ nhận diện cá nhân trái phép.</li>
              <li>Sử dụng ảnh vào mục đích thương mại độc lập ngoài phạm vi dịch vụ.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">19. Thay đổi chính sách dữ liệu cá nhân</h3>
            <p className="mb-4">PixaID có thể cập nhật chính sách này khi:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thay đổi dịch vụ.</li>
              <li>Thay đổi công nghệ.</li>
              <li>Thay đổi nhà cung cấp.</li>
              <li>Thay đổi quy trình xử lý dữ liệu.</li>
              <li>Có yêu cầu pháp luật mới.</li>
              <li>Cần cải thiện tính minh bạch và bảo mật.</li>
            </ul>
            <p className="mb-4">Ngày cập nhật mới nhất sẽ được hiển thị ở đầu trang.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">20. Liên hệ</h3>
            <p className="mb-4">Nếu bạn có câu hỏi hoặc yêu cầu liên quan đến dữ liệu cá nhân, vui lòng liên hệ:</p>
            <p className="mb-4 font-semibold text-[#1f2937]">PixaID – Bộ phận hỗ trợ dữ liệu cá nhân</p>
            <ul className="list-none pl-0 mb-4 space-y-1.5">
              <li><strong className="font-semibold text-[#1f2937]">Website:</strong> pixaid.vn</li>
              <li><strong className="font-semibold text-[#1f2937]">Email:</strong> support@pixaid.vn</li>
              <li><strong className="font-semibold text-[#1f2937]">Tiêu đề:</strong> Yêu cầu xử lý dữ liệu cá nhân</li>
            </ul>
            <p className="mb-4">PixaID cam kết tiếp nhận và xử lý các yêu cầu một cách nghiêm túc, minh bạch và có trách nhiệm.</p>

            <div className="bg-blue-50/50 rounded-xl p-8 md:p-10 mt-12 mb-8 text-center border border-blue-100">
              <p className="text-blue-800/80 mb-0 max-w-3xl mx-auto leading-relaxed">
                PixaID tôn trọng quyền riêng tư và quyền kiểm soát dữ liệu cá nhân của bạn. Chúng tôi chỉ xử lý dữ liệu trong phạm vi cần thiết để cung cấp dịch vụ, nâng cao chất lượng ảnh và bảo vệ trải nghiệm người dùng.
              </p>
            </div>
          </div>
        ) : currentPath === '/chinh-sach-xu-ly-du-lieu' ? (
          <div className="text-[#333333] text-[15px] md:text-[16px] leading-[1.6]">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6 text-[#1f2937]">CHÍNH SÁCH XỬ LÝ DỮ LIỆU KHUÔN MẶT</h2>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Cập nhật lần cuối:</strong> 18/09/2026</p>
            <p className="mb-4">PixaID hiểu rằng hình ảnh khuôn mặt là một loại dữ liệu cá nhân có tính riêng tư cao. Vì vậy, chúng tôi xây dựng Chính sách xử lý dữ liệu khuôn mặt này nhằm giải thích rõ cách PixaID tiếp nhận, phân tích, sử dụng, lưu trữ, bảo vệ và xử lý dữ liệu khuôn mặt trong quá trình cung cấp dịch vụ.</p>
            <p className="mb-4">Chính sách này áp dụng cho các hoạt động xử lý hình ảnh có chứa khuôn mặt khi người dùng sử dụng website pixaid.vn, bao gồm việc tải ảnh lên, chụp ảnh, kiểm tra chất lượng ảnh, xử lý ảnh bằng AI và kiểm duyệt kết quả.</p>
            <p className="mb-4">PixaID cam kết chỉ xử lý dữ liệu khuôn mặt trong phạm vi cần thiết để cung cấp dịch vụ mà người dùng yêu cầu.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">1. Phạm vi của chính sách</h3>
            <p className="mb-4">Chính sách này áp dụng đối với dữ liệu khuôn mặt được xử lý thông qua:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Website PixaID.</li>
              <li>Công cụ tải ảnh lên.</li>
              <li>Công cụ chụp ảnh trực tiếp.</li>
              <li>Hệ thống kiểm tra ảnh bằng AI.</li>
              <li>Hệ thống xử lý nền và trang phục.</li>
              <li>Hệ thống kiểm tra tiêu chuẩn ảnh.</li>
              <li>Quy trình kiểm duyệt ảnh bởi nhân viên.</li>
              <li>Các dịch vụ liên quan do PixaID cung cấp.</li>
            </ul>
            <p className="mb-4">Chính sách này là một phần bổ sung cho:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chính sách bảo mật.</li>
              <li>Chính sách dữ liệu cá nhân.</li>
              <li>Điều khoản sử dụng.</li>
              <li>Các chính sách khác được công bố trên website.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">2. Dữ liệu khuôn mặt là gì?</h3>
            <p className="mb-4">Dữ liệu khuôn mặt trong phạm vi dịch vụ PixaID có thể bao gồm hình ảnh hoặc thông tin hình học được trích xuất từ hình ảnh nhằm phục vụ việc kiểm tra và xử lý ảnh.</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Ví dụ:</strong></p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hình ảnh khuôn mặt trong ảnh tải lên.</li>
              <li>Vị trí khuôn mặt trong khung hình.</li>
              <li>Tỷ lệ khuôn mặt so với ảnh.</li>
              <li>Vị trí tương đối của mắt.</li>
              <li>Độ nghiêng đầu.</li>
              <li>Hướng nhìn.</li>
              <li>Vị trí tai khi cần kiểm tra tiêu chuẩn.</li>
              <li>Vùng vai và đầu.</li>
              <li>Các điểm mốc hình ảnh cần thiết để đánh giá bố cục.</li>
              <li>Kết quả kiểm tra kỹ thuật liên quan đến khuôn mặt.</li>
            </ul>
            <p className="mb-4">PixaID không mặc nhiên coi mọi dữ liệu hình ảnh là dữ liệu nhận dạng danh tính. Việc xử lý phụ thuộc vào mục đích kỹ thuật cụ thể và tính năng mà người dùng sử dụng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">3. PixaID thu thập dữ liệu khuôn mặt như thế nào?</h3>
            <p className="mb-4">Dữ liệu khuôn mặt có thể được thu thập khi người dùng:</p>
            <p className="mb-2 font-semibold text-[#1f2937]">3.1. Tải ảnh lên</p>
            <p className="mb-4">Người dùng chọn và tải ảnh chân dung từ thiết bị lên PixaID.</p>
            <p className="mb-2 font-semibold text-[#1f2937]">3.2. Chụp ảnh trực tiếp</p>
            <p className="mb-4">Người dùng sử dụng camera trên thiết bị để chụp ảnh phục vụ quá trình tạo ảnh.</p>
            <p className="mb-2 font-semibold text-[#1f2937]">3.3. Sử dụng tính năng kiểm tra ảnh</p>
            <p className="mb-4">Hệ thống có thể phân tích hình ảnh nhằm xác định ảnh có đáp ứng các yêu cầu kỹ thuật cơ bản hay không.</p>
            <p className="mb-2 font-semibold text-[#1f2937]">3.4. Yêu cầu chỉnh sửa hoặc hỗ trợ</p>
            <p className="mb-4">Người dùng có thể cung cấp lại ảnh hoặc ảnh bổ sung khi cần xử lý đơn hàng, chỉnh sửa hoặc giải quyết vấn đề.</p>
            <p className="mb-4">PixaID không thu thập dữ liệu khuôn mặt từ camera một cách âm thầm khi người dùng không chủ động sử dụng tính năng có liên quan.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">4. Mục đích xử lý dữ liệu khuôn mặt</h3>
            <p className="mb-4">PixaID xử lý dữ liệu khuôn mặt cho các mục đích sau:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">4.1. Kiểm tra khả năng sử dụng của ảnh</p>
            <p className="mb-4">Hệ thống có thể kiểm tra:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Có khuôn mặt trong ảnh hay không.</li>
              <li>Khuôn mặt có nằm trong vùng ảnh phù hợp không.</li>
              <li>Ảnh có bị mờ nghiêm trọng không.</li>
              <li>Khuôn mặt có bị che khuất quá mức không.</li>
              <li>Góc chụp có phù hợp không.</li>
              <li>Ánh sáng có đủ để xử lý không.</li>
              <li>Bố cục có đáp ứng yêu cầu cơ bản không.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">4.2. Hỗ trợ xử lý ảnh thẻ</p>
            <p className="mb-4">Dữ liệu khuôn mặt có thể được sử dụng để hỗ trợ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Căn chỉnh bố cục.</li>
              <li>Điều chỉnh kích thước ảnh.</li>
              <li>Xác định vị trí đầu và vai.</li>
              <li>Xử lý nền ảnh.</li>
              <li>Hỗ trợ thay đổi trang phục trong phạm vi dịch vụ.</li>
              <li>Tạo ảnh theo kích thước được lựa chọn.</li>
              <li>Kiểm tra tính phù hợp với yêu cầu ảnh.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">4.3. Kiểm tra tiêu chuẩn ảnh</p>
            <p className="mb-4">PixaID có thể sử dụng phân tích hình ảnh để hỗ trợ đánh giá các yếu tố như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tư thế đầu.</li>
              <li>Độ nghiêng.</li>
              <li>Vị trí mắt.</li>
              <li>Tỷ lệ khuôn mặt.</li>
              <li>Khoảng cách từ đầu đến mép ảnh.</li>
              <li>Độ rõ nét.</li>
              <li>Mức độ che khuất.</li>
              <li>Bố cục vai.</li>
              <li>Ánh sáng trên khuôn mặt.</li>
            </ul>
            <p className="mb-4">Các kết quả này chỉ phục vụ mục đích kiểm tra và xử lý ảnh, không phải là kết luận pháp lý rằng ảnh chắc chắn được cơ quan tiếp nhận chấp thuận.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">4.4. Phát hiện lỗi và cải thiện chất lượng</p>
            <p className="mb-4">Dữ liệu có thể được sử dụng để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xác định lỗi xử lý.</li>
              <li>Phát hiện ảnh không phù hợp.</li>
              <li>Hỗ trợ nhân viên kiểm duyệt.</li>
              <li>Xử lý yêu cầu chỉnh sửa.</li>
              <li>Cải thiện độ ổn định của quy trình dịch vụ.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">5. PixaID có nhận diện danh tính khuôn mặt không?</h3>
            <p className="mb-4">PixaID không cung cấp dịch vụ nhận diện danh tính hoặc xác minh danh tính sinh trắc học như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xác định một người là ai.</li>
              <li>Đối chiếu khuôn mặt với cơ sở dữ liệu danh tính.</li>
              <li>Tìm kiếm một người bằng khuôn mặt.</li>
              <li>Theo dõi một cá nhân qua nhiều hình ảnh.</li>
              <li>Xây dựng hồ sơ nhận diện khuôn mặt cho mục đích quảng cáo.</li>
              <li>Bán dữ liệu khuôn mặt cho bên thứ ba.</li>
            </ul>
            <p className="mb-4">Các phân tích khuôn mặt được thực hiện trong phạm vi cần thiết để hỗ trợ việc tạo và kiểm tra ảnh theo yêu cầu của người dùng.</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Mục đích của PixaID là xử lý ảnh hồ sơ, không phải nhận diện con người.</strong></p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">6. PixaID có lưu trữ dữ liệu sinh trắc học không?</h3>
            <p className="mb-4">Trong quá trình xử lý, hệ thống có thể tạo ra các dữ liệu kỹ thuật tạm thời từ hình ảnh, chẳng hạn như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Điểm mốc khuôn mặt.</li>
              <li>Vị trí khuôn mặt.</li>
              <li>Thông số căn chỉnh.</li>
              <li>Kết quả kiểm tra bố cục.</li>
              <li>Kết quả đánh giá chất lượng ảnh.</li>
            </ul>
            <p className="mb-4">Việc các dữ liệu này có được lưu trữ hay không phụ thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Kiến trúc hệ thống.</li>
              <li>Nhà cung cấp công nghệ.</li>
              <li>Quy trình xử lý.</li>
              <li>Mục đích kỹ thuật.</li>
              <li>Thời gian cần thiết để hoàn thành dịch vụ.</li>
            </ul>
            <p className="mb-4">PixaID không chủ động xây dựng cơ sở dữ liệu nhận diện khuôn mặt lâu dài của người dùng ngoài phạm vi cần thiết cho dịch vụ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">7. Sử dụng công nghệ AI trong xử lý khuôn mặt</h3>
            <p className="mb-4">PixaID có thể sử dụng AI hoặc các công nghệ thị giác máy tính để hỗ trợ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phát hiện khuôn mặt.</li>
              <li>Phân tích bố cục.</li>
              <li>Kiểm tra chất lượng.</li>
              <li>Phân tích ánh sáng.</li>
              <li>Xử lý nền.</li>
              <li>Hỗ trợ xử lý trang phục.</li>
              <li>Đánh giá các tiêu chí kỹ thuật.</li>
            </ul>
            <p className="mb-4">AI có thể đưa ra kết quả tự động, tuy nhiên:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Kết quả AI có thể không hoàn toàn chính xác.</li>
              <li>AI có thể nhận diện sai trong một số điều kiện.</li>
              <li>Ảnh có thể cần được kiểm tra bổ sung.</li>
            </ul>
            <p className="mb-4">Nhân viên PixaID có thể tham gia kiểm duyệt khi cần thiết.</p>
            <p className="mb-4">PixaID không tuyên bố rằng mọi quyết định xử lý ảnh đều được thực hiện hoàn toàn tự động.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">8. Kiểm duyệt bởi nhân viên</h3>
            <p className="mb-4">Trong một số trường hợp, nhân viên được phân quyền có thể xem hình ảnh để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Kiểm tra chất lượng.</li>
              <li>Đánh giá ảnh có phù hợp yêu cầu hay không.</li>
              <li>Phát hiện lỗi do AI.</li>
              <li>Hỗ trợ chỉnh sửa.</li>
              <li>Xử lý yêu cầu hoàn tiền hoặc khiếu nại.</li>
              <li>Đảm bảo kết quả cuối cùng.</li>
            </ul>
            <p className="mb-4">Nhân viên chỉ được tiếp cận dữ liệu trong phạm vi cần thiết cho nhiệm vụ được giao.</p>
            <p className="mb-4">PixaID yêu cầu nhân viên:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Không tự ý tải xuống ảnh khách hàng.</li>
              <li>Không chia sẻ ảnh ra ngoài hệ thống.</li>
              <li>Không sử dụng ảnh cho mục đích cá nhân.</li>
              <li>Không đăng tải ảnh lên mạng xã hội.</li>
              <li>Không sử dụng dữ liệu để nhận diện người dùng.</li>
              <li>Tuân thủ quy định bảo mật nội bộ.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">9. Chia sẻ dữ liệu khuôn mặt với nhà cung cấp công nghệ</h3>
            <p className="mb-4">Để vận hành dịch vụ, PixaID có thể sử dụng các nhà cung cấp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>API AI xử lý hình ảnh.</li>
              <li>API phát hiện khuôn mặt.</li>
              <li>Dịch vụ xử lý nền.</li>
              <li>Dịch vụ lưu trữ ảnh.</li>
              <li>Máy chủ và cơ sở dữ liệu.</li>
              <li>Dịch vụ bảo mật.</li>
              <li>Dịch vụ giám sát hệ thống.</li>
            </ul>
            <p className="mb-4">Khi cần truyền dữ liệu đến nhà cung cấp, PixaID cố gắng giới hạn:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Loại dữ liệu được truyền.</li>
              <li>Phạm vi mục đích.</li>
              <li>Thời gian lưu trữ.</li>
              <li>Quyền truy cập.</li>
              <li>Khả năng sử dụng lại dữ liệu.</li>
            </ul>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">PixaID không bán dữ liệu khuôn mặt của người dùng cho bên thứ ba.</strong></p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">10. Dữ liệu khuôn mặt có được dùng để huấn luyện AI không?</h3>
            <p className="mb-4">PixaID không chủ động sử dụng hình ảnh khuôn mặt của khách hàng để huấn luyện mô hình AI thương mại độc lập ngoài phạm vi cung cấp dịch vụ, trừ khi:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Người dùng có sự đồng ý phù hợp; hoặc</li>
              <li>Việc sử dụng được thực hiện trên dữ liệu đã được ẩn danh theo cách phù hợp; hoặc</li>
              <li>Có căn cứ pháp lý rõ ràng cho hoạt động đó.</li>
            </ul>
            <p className="mb-4">PixaID có thể sử dụng các dữ liệu tổng hợp hoặc dữ liệu đã loại bỏ yếu tố nhận diện cá nhân để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phân tích lỗi hệ thống.</li>
              <li>Cải thiện hiệu suất.</li>
              <li>Đánh giá chất lượng dịch vụ.</li>
              <li>Cải thiện quy trình kỹ thuật.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">11. Thời gian lưu trữ dữ liệu khuôn mặt</h3>
            <p className="mb-4">Dữ liệu khuôn mặt được lưu trữ trong khoảng thời gian cần thiết để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hoàn thành quá trình xử lý ảnh.</li>
              <li>Kiểm duyệt kết quả.</li>
              <li>Cho phép người dùng nhận ảnh.</li>
              <li>Xử lý yêu cầu chỉnh sửa.</li>
              <li>Hỗ trợ khách hàng.</li>
              <li>Giải quyết tranh chấp.</li>
              <li>Tuân thủ nghĩa vụ pháp lý.</li>
            </ul>
            <p className="mb-4">Thời gian lưu trữ thực tế có thể khác nhau tùy theo:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Loại dịch vụ.</li>
              <li>Trạng thái đơn hàng.</li>
              <li>Quy trình kỹ thuật.</li>
              <li>Nhà cung cấp AI.</li>
              <li>Hệ thống sao lưu.</li>
              <li>Yêu cầu pháp lý.</li>
            </ul>
            <p className="mb-4">Khi không còn cần thiết, PixaID sẽ thực hiện biện pháp phù hợp để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xóa dữ liệu.</li>
              <li>Ẩn danh dữ liệu.</li>
              <li>Hạn chế quyền truy cập.</li>
              <li>Ngừng sử dụng dữ liệu cho mục đích ban đầu.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">12. Quyền của người dùng đối với dữ liệu khuôn mặt</h3>
            <p className="mb-4">Trong phạm vi pháp luật áp dụng, người dùng có thể yêu cầu:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Được biết việc dữ liệu khuôn mặt được xử lý.</li>
              <li>Biết mục đích xử lý.</li>
              <li>Biết các bên có thể tiếp cận dữ liệu.</li>
              <li>Truy cập dữ liệu cá nhân liên quan.</li>
              <li>Chỉnh sửa thông tin không chính xác.</li>
              <li>Yêu cầu xóa dữ liệu.</li>
              <li>Yêu cầu hạn chế xử lý.</li>
              <li>Rút lại sự đồng ý trong trường hợp phù hợp.</li>
              <li>Phản đối một số hoạt động xử lý.</li>
              <li>Khiếu nại về việc xử lý dữ liệu.</li>
            </ul>
            <p className="mb-4">Một số yêu cầu có thể bị giới hạn nếu dữ liệu cần thiết để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hoàn thành đơn hàng.</li>
              <li>Tuân thủ nghĩa vụ pháp lý.</li>
              <li>Giải quyết tranh chấp.</li>
              <li>Bảo vệ an toàn hệ thống.</li>
              <li>Ngăn chặn gian lận.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">13. Cách yêu cầu xóa dữ liệu khuôn mặt</h3>
            <p className="mb-4">Người dùng có thể gửi yêu cầu đến:</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Email:</strong> support@pixaid.vn</p>
            <p className="mb-4">Tiêu đề:</p>
            <p className="mb-4 italic">Yêu cầu xóa dữ liệu khuôn mặt – PixaID</p>
            <p className="mb-4">Nội dung nên bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ tên.</li>
              <li>Email hoặc số điện thoại sử dụng dịch vụ.</li>
              <li>Mã đơn hàng nếu có.</li>
              <li>Mô tả dữ liệu muốn xóa.</li>
              <li>Yêu cầu cụ thể.</li>
              <li>Thông tin xác minh cần thiết.</li>
            </ul>
            <p className="mb-4">PixaID có thể yêu cầu xác minh để đảm bảo dữ liệu không bị xóa theo yêu cầu giả mạo hoặc trái phép.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">14. Rút lại sự đồng ý</h3>
            <p className="mb-4">Trong trường hợp việc xử lý dữ liệu dựa trên sự đồng ý, người dùng có thể rút lại sự đồng ý bằng cách liên hệ PixaID.</p>
            <p className="mb-4">Việc rút lại sự đồng ý:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Không ảnh hưởng đến tính hợp pháp của việc xử lý trước đó.</li>
              <li>Có thể khiến một số dịch vụ không thể tiếp tục.</li>
              <li>Không nhất thiết dẫn đến việc xóa ngay mọi dữ liệu nếu có nghĩa vụ pháp lý hoặc lý do hợp pháp khác để lưu trữ.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">15. Bảo mật dữ liệu khuôn mặt</h3>
            <p className="mb-4">PixaID áp dụng các biện pháp phù hợp để bảo vệ dữ liệu, bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Kiểm soát quyền truy cập.</li>
              <li>Phân quyền nhân viên.</li>
              <li>Bảo vệ đường truyền.</li>
              <li>Bảo vệ hệ thống lưu trữ.</li>
              <li>Giới hạn quyền truy cập dữ liệu nhạy cảm.</li>
              <li>Theo dõi hoạt động bất thường.</li>
              <li>Xử lý sự cố bảo mật.</li>
              <li>Hạn chế sao chép và tải xuống trái phép.</li>
            </ul>
            <p className="mb-4">Tuy nhiên, không có hệ thống nào trên Internet có thể đảm bảo an toàn tuyệt đối trong mọi trường hợp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">16. Không sử dụng dữ liệu khuôn mặt cho mục đích trái phép</h3>
            <p className="mb-4">PixaID không chủ động sử dụng dữ liệu khuôn mặt để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Bán dữ liệu sinh trắc học.</li>
              <li>Xây dựng hồ sơ nhận diện cá nhân.</li>
              <li>Theo dõi người dùng.</li>
              <li>Nhận diện người dùng trên các nền tảng khác.</li>
              <li>Cung cấp dữ liệu cho bên quảng cáo.</li>
              <li>Tạo cơ sở dữ liệu khuôn mặt thương mại độc lập.</li>
              <li>Sử dụng ảnh khách hàng làm tài liệu quảng cáo khi chưa có sự cho phép phù hợp.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">17. Trách nhiệm của người dùng</h3>
            <p className="mb-4">Người dùng có trách nhiệm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chỉ tải lên ảnh mà mình có quyền sử dụng.</li>
              <li>Có sự cho phép phù hợp khi tải ảnh của người khác.</li>
              <li>Không sử dụng dịch vụ để giả mạo danh tính.</li>
              <li>Không tải ảnh của người khác nhằm mục đích trái phép.</li>
              <li>Không sử dụng ảnh được xử lý để thực hiện hành vi gian lận.</li>
              <li>Không cố gắng truy cập dữ liệu của người dùng khác.</li>
            </ul>
            <p className="mb-4">PixaID có quyền từ chối xử lý các yêu cầu có dấu hiệu vi phạm pháp luật hoặc lạm dụng dịch vụ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">18. Dữ liệu của trẻ em</h3>
            <p className="mb-4">Nếu người dùng tải ảnh trẻ em để phục vụ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hồ sơ nhập học.</li>
              <li>Ảnh thẻ học sinh.</li>
              <li>Hồ sơ trường học.</li>
              <li>Giấy tờ hành chính.</li>
              <li>Mục đích hợp pháp khác.</li>
            </ul>
            <p className="mb-4">Người dùng cần đảm bảo có quyền và sự cho phép cần thiết từ cha mẹ hoặc người đại diện hợp pháp theo quy định áp dụng.</p>
            <p className="mb-4">PixaID không chủ động sử dụng dữ liệu khuôn mặt của trẻ em cho mục đích ngoài phạm vi cung cấp dịch vụ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">19. Sự cố liên quan đến dữ liệu khuôn mặt</h3>
            <p className="mb-4">Trong trường hợp phát hiện sự cố có khả năng ảnh hưởng đến dữ liệu khuôn mặt, PixaID sẽ thực hiện các biện pháp phù hợp như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xác định phạm vi sự cố.</li>
              <li>Ngăn chặn truy cập trái phép.</li>
              <li>Khắc phục nguyên nhân.</li>
              <li>Đánh giá mức độ ảnh hưởng.</li>
              <li>Tăng cường biện pháp bảo mật.</li>
              <li>Thực hiện nghĩa vụ thông báo nếu pháp luật yêu cầu.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">20. Thay đổi chính sách</h3>
            <p className="mb-4">PixaID có thể cập nhật chính sách này để phản ánh:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thay đổi công nghệ AI.</li>
              <li>Thay đổi nhà cung cấp.</li>
              <li>Thay đổi quy trình xử lý ảnh.</li>
              <li>Thay đổi hệ thống lưu trữ.</li>
              <li>Thay đổi pháp luật.</li>
              <li>Cải thiện tính minh bạch.</li>
            </ul>
            <p className="mb-4">Phiên bản mới nhất sẽ được đăng tải trên website cùng ngày cập nhật.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">21. Liên hệ về dữ liệu khuôn mặt</h3>
            <p className="mb-4">Nếu bạn có câu hỏi hoặc yêu cầu liên quan đến việc xử lý dữ liệu khuôn mặt, vui lòng liên hệ:</p>
            <p className="mb-4 font-semibold text-[#1f2937]">PixaID – Bộ phận bảo vệ dữ liệu</p>
            <ul className="list-none pl-0 mb-4 space-y-1.5">
              <li><strong className="font-semibold text-[#1f2937]">Website:</strong> pixaid.vn</li>
              <li><strong className="font-semibold text-[#1f2937]">Email:</strong> support@pixaid.vn</li>
              <li><strong className="font-semibold text-[#1f2937]">Tiêu đề email:</strong> Dữ liệu khuôn mặt – PixaID</li>
            </ul>
            <p className="mb-4">PixaID cam kết tiếp nhận và xử lý các yêu cầu liên quan đến quyền riêng tư một cách nghiêm túc, minh bạch và có trách nhiệm.</p>

            <div className="bg-blue-50/50 rounded-xl p-8 md:p-10 mt-12 mb-8 text-center border border-blue-100">
              <h4 className="text-[18px] md:text-[20px] font-semibold text-blue-900 mb-3">Quyền riêng tư của bạn là ưu tiên hàng đầu.</h4>
              <p className="text-blue-800/80 mb-0 max-w-3xl mx-auto leading-relaxed">
                PixaID bảo vệ dữ liệu khuôn mặt của bạn bằng các tiêu chuẩn bảo mật nghiêm ngặt. Chúng tôi chỉ xử lý dữ liệu để cung cấp dịch vụ tốt nhất và tuyệt đối không chia sẻ cho bên thứ ba vì mục đích thương mại ngoài phạm vi dịch vụ.
              </p>
            </div>
          </div>
        ) : currentPath === '/chinh-sach-luu-tru' ? (
          <div className="text-[#333333] text-[15px] md:text-[16px] leading-[1.6]">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6 text-[#1f2937]">CHÍNH SÁCH LƯU TRỮ & XÓA DỮ LIỆU</h2>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Cập nhật lần cuối:</strong> 18/09/2026</p>
            <p className="mb-4">PixaID tôn trọng quyền riêng tư của người dùng và cam kết chỉ lưu trữ dữ liệu trong khoảng thời gian cần thiết để cung cấp dịch vụ, hoàn thành đơn hàng, hỗ trợ khách hàng, bảo vệ hệ thống và thực hiện các nghĩa vụ pháp lý có liên quan.</p>
            <p className="mb-4">Chính sách này giải thích cách PixaID lưu trữ, quản lý, bảo vệ và xóa dữ liệu được tạo ra trong quá trình người dùng sử dụng dịch vụ tại pixaid.vn.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">1. Phạm vi áp dụng</h3>
            <p className="mb-4">Chính sách này áp dụng đối với các loại dữ liệu phát sinh khi người dùng:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Truy cập website PixaID.</li>
              <li>Tải ảnh lên hệ thống.</li>
              <li>Chụp ảnh trực tiếp.</li>
              <li>Sử dụng công cụ AI xử lý ảnh.</li>
              <li>Xem bản xem trước.</li>
              <li>Đặt mua ảnh kỹ thuật số.</li>
              <li>Đặt in ảnh và giao hàng.</li>
              <li>Yêu cầu chỉnh sửa.</li>
              <li>Liên hệ hỗ trợ.</li>
              <li>Gửi phản hồi hoặc khiếu nại.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">2. Các loại dữ liệu có thể được lưu trữ</h3>
            <p className="mb-4">Tùy thuộc vào dịch vụ người dùng sử dụng, PixaID có thể lưu trữ các nhóm dữ liệu sau:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">2.1. Ảnh gốc</p>
            <p className="mb-4">Là hình ảnh do người dùng tải lên hoặc chụp trực tiếp để bắt đầu quá trình xử lý.</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Ví dụ:</strong></p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh selfie.</li>
              <li>Ảnh chân dung.</li>
              <li>Ảnh hồ sơ.</li>
              <li>Ảnh dùng để tạo ảnh thẻ.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">2.2. Ảnh đang xử lý</p>
            <p className="mb-4">Là các tệp hình ảnh được tạo ra trong quá trình:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phân tích ảnh.</li>
              <li>Xử lý nền.</li>
              <li>Điều chỉnh bố cục.</li>
              <li>Xử lý trang phục.</li>
              <li>Điều chỉnh kích thước.</li>
              <li>Kiểm tra chất lượng.</li>
              <li>Chuẩn bị kết quả cuối cùng.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">2.3. Ảnh kết quả</p>
            <p className="mb-4">Có thể bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh sau xử lý.</li>
              <li>Ảnh xem trước.</li>
              <li>Ảnh có lớp bảo vệ hoặc watermark.</li>
              <li>Ảnh HD sau khi hoàn tất thanh toán.</li>
              <li>Ảnh được chuẩn bị để in.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">2.4. Dữ liệu đơn hàng</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mã đơn hàng.</li>
              <li>Loại dịch vụ.</li>
              <li>Trạng thái xử lý.</li>
              <li>Trạng thái thanh toán.</li>
              <li>Thông tin giao hàng.</li>
              <li>Lịch sử yêu cầu chỉnh sửa.</li>
              <li>Thông tin hoàn tiền.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">2.5. Dữ liệu kỹ thuật</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Nhật ký hệ thống.</li>
              <li>Thông tin lỗi.</li>
              <li>Thời gian xử lý.</li>
              <li>Trạng thái tác vụ AI.</li>
              <li>Dữ liệu phục vụ giám sát và bảo mật.</li>
              <li>Thông tin cần thiết để khắc phục sự cố.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">3. Mục đích lưu trữ dữ liệu</h3>
            <p className="mb-4">PixaID lưu trữ dữ liệu nhằm:</p>

            <p className="mb-2 font-semibold text-[#1f2937]">3.1. Hoàn thành dịch vụ</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xử lý ảnh.</li>
              <li>Kiểm duyệt kết quả.</li>
              <li>Tạo ảnh kỹ thuật số.</li>
              <li>Chuẩn bị ảnh in.</li>
              <li>Gửi kết quả đến người dùng.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">3.2. Hỗ trợ người dùng</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cho phép chỉnh sửa ảnh.</li>
              <li>Xử lý yêu cầu hỗ trợ.</li>
              <li>Kiểm tra lịch sử đơn hàng.</li>
              <li>Giải quyết lỗi.</li>
              <li>Xử lý khiếu nại.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">3.3. Bảo vệ quyền lợi giao dịch</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xác minh đơn hàng.</li>
              <li>Kiểm tra thanh toán.</li>
              <li>Xử lý hoàn tiền.</li>
              <li>Giải quyết tranh chấp.</li>
              <li>Đối soát giao dịch.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">3.4. Bảo vệ hệ thống</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phát hiện hành vi bất thường.</li>
              <li>Điều tra lỗi kỹ thuật.</li>
              <li>Phòng chống gian lận.</li>
              <li>Khôi phục hệ thống khi xảy ra sự cố.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">4. Nguyên tắc lưu trữ dữ liệu</h3>
            <p className="mb-4">PixaID áp dụng các nguyên tắc sau:</p>

            <p className="mb-2 font-semibold text-[#1f2937]">4.1. Chỉ lưu trữ dữ liệu cần thiết</p>
            <p className="mb-4">PixaID không chủ động lưu trữ dữ liệu không cần thiết cho việc cung cấp dịch vụ.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">4.2. Không lưu trữ vô thời hạn</p>
            <p className="mb-4">Dữ liệu sẽ được xem xét để xóa, ẩn danh hoặc hạn chế truy cập khi không còn cần thiết.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">4.3. Giới hạn quyền truy cập</p>
            <p className="mb-4">Chỉ những hệ thống hoặc nhân sự được phân quyền mới có thể tiếp cận dữ liệu trong phạm vi công việc.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">4.4. Không sử dụng dữ liệu ngoài mục đích</p>
            <p className="mb-4">Dữ liệu không được sử dụng cho mục đích không liên quan nếu không có căn cứ phù hợp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">5. Thời gian lưu trữ hình ảnh</h3>
            <p className="mb-4">Thời gian lưu trữ thực tế có thể phụ thuộc vào loại dịch vụ, trạng thái đơn hàng và quy trình kỹ thuật của PixaID.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">5.1. Ảnh trong quá trình xử lý</p>
            <p className="mb-4">Ảnh có thể được lưu trong thời gian cần thiết để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hoàn thành xử lý AI.</li>
              <li>Kiểm tra chất lượng.</li>
              <li>Nhân viên kiểm duyệt.</li>
              <li>Tạo kết quả cuối cùng.</li>
            </ul>
            <p className="mb-4">Sau khi quá trình xử lý hoàn tất và không còn nhu cầu kỹ thuật, dữ liệu có thể được xóa hoặc chuyển sang trạng thái không còn sử dụng.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">5.2. Ảnh của đơn hàng đã hoàn thành</p>
            <p className="mb-4">Đối với đơn hàng đã hoàn tất, ảnh có thể được lưu trong một khoảng thời gian phù hợp nhằm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cho phép người dùng tải lại kết quả nếu dịch vụ có hỗ trợ.</li>
              <li>Xử lý yêu cầu chỉnh sửa.</li>
              <li>Hỗ trợ khách hàng.</li>
              <li>Giải quyết tranh chấp.</li>
              <li>Đảm bảo nghĩa vụ giao dịch.</li>
            </ul>
            <p className="mb-4">Thời gian cụ thể nên được PixaID công bố theo chính sách sản phẩm thực tế.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">5.3. Ảnh chưa thanh toán</p>
            <p className="mb-4">Đối với ảnh được tải lên nhưng người dùng chưa hoàn tất thanh toán hoặc chưa tạo đơn hàng thành công, PixaID có thể áp dụng thời gian lưu trữ ngắn hơn.</p>
            <p className="mb-4">Dữ liệu có thể được xóa sau khi:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phiên xử lý hết hạn.</li>
              <li>Người dùng không tiếp tục sử dụng dịch vụ.</li>
              <li>Không còn nhu cầu kỹ thuật.</li>
              <li>Hệ thống thực hiện quy trình dọn dẹp định kỳ.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">6. Thời gian lưu trữ đề xuất cho PixaID</h3>
            <p className="mb-4">Dưới đây là thời gian lưu trữ đề xuất áp dụng cho các dữ liệu cơ bản:</p>
            
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white border border-gray-200">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="py-3 px-4 border-b border-gray-200 font-semibold text-[#1f2937]">Loại dữ liệu</th>
                    <th className="py-3 px-4 border-b border-gray-200 font-semibold text-[#1f2937]">Thời gian lưu trữ đề xuất</th>
                  </tr>
                </thead>
                <tbody className="text-[15px] md:text-[16px]">
                  <tr>
                    <td className="py-3 px-4 border-b border-gray-200">Ảnh tải lên chưa tạo đơn</td>
                    <td className="py-3 px-4 border-b border-gray-200">Tối đa 24–72 giờ</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-b border-gray-200">Ảnh đang xử lý</td>
                    <td className="py-3 px-4 border-b border-gray-200">Trong thời gian cần thiết để hoàn thành dịch vụ</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-b border-gray-200">Ảnh xem trước có watermark</td>
                    <td className="py-3 px-4 border-b border-gray-200">Đến khi đơn hàng hết hiệu lực hoặc được xử lý</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-b border-gray-200">Ảnh HD đã thanh toán</td>
                    <td className="py-3 px-4 border-b border-gray-200">Theo thời hạn cung cấp dịch vụ / thời gian lưu trữ đã công bố</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-b border-gray-200">Ảnh phục vụ chỉnh sửa</td>
                    <td className="py-3 px-4 border-b border-gray-200">Trong thời gian xử lý yêu cầu</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-b border-gray-200">Dữ liệu đơn hàng</td>
                    <td className="py-3 px-4 border-b border-gray-200">Theo thời hạn cần thiết cho giao dịch và pháp luật</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-b border-gray-200">Nhật ký kỹ thuật</td>
                    <td className="py-3 px-4 border-b border-gray-200">Theo thời gian cần thiết cho bảo mật và vận hành</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 border-b border-gray-200">Bản sao lưu hệ thống</td>
                    <td className="py-3 px-4 border-b border-gray-200">Theo chu kỳ sao lưu và chính sách lưu trữ backup</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">7. Xóa dữ liệu khi không còn cần thiết</h3>
            <p className="mb-4">Khi dữ liệu không còn cần thiết cho mục đích ban đầu, PixaID có thể thực hiện một hoặc nhiều biện pháp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xóa tệp khỏi hệ thống lưu trữ.</li>
              <li>Xóa bản ghi liên quan.</li>
              <li>Xóa dữ liệu trung gian.</li>
              <li>Xóa dữ liệu khỏi khu vực xử lý tạm thời.</li>
              <li>Ẩn danh dữ liệu.</li>
              <li>Hạn chế quyền truy cập.</li>
              <li>Ngừng sử dụng dữ liệu.</li>
            </ul>
            <p className="mb-4">Việc xóa có thể được thực hiện:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tự động theo lịch hệ thống.</li>
              <li>Theo quy trình dọn dẹp định kỳ.</li>
              <li>Theo yêu cầu hợp lệ của người dùng.</li>
              <li>Khi đơn hàng hoặc phiên xử lý hết hiệu lực.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">8. Xóa ảnh gốc và ảnh kết quả</h3>
            <p className="mb-4">PixaID có thể phân loại dữ liệu hình ảnh thành các nhóm riêng biệt:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">8.1. Ảnh gốc</p>
            <p className="mb-4">Ảnh người dùng tải lên ban đầu.</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">8.2. Ảnh trung gian</p>
            <p className="mb-4">Ảnh được tạo ra trong quá trình AI xử lý.</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">8.3. Ảnh kết quả</p>
            <p className="mb-4">Ảnh đã hoàn thiện và được cung cấp cho người dùng.</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">8.4. Ảnh phục vụ in ấn</p>
            <p className="mb-4">Ảnh có độ phân giải hoặc định dạng được chuẩn bị riêng cho đơn hàng in.</p>
            
            <p className="mb-4">Mỗi nhóm dữ liệu có thể có thời gian lưu trữ khác nhau tùy theo mục đích sử dụng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">9. Dữ liệu trong bản sao lưu</h3>
            <p className="mb-4">Để bảo vệ hệ thống và khôi phục khi xảy ra sự cố, PixaID có thể duy trì các bản sao lưu kỹ thuật.</p>
            <p className="mb-4">Khi dữ liệu chính được xóa, một số bản sao lưu có thể chưa được xóa ngay lập tức do:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chu kỳ sao lưu.</li>
              <li>Cơ chế khôi phục hệ thống.</li>
              <li>Yêu cầu an toàn dữ liệu.</li>
              <li>Giới hạn kỹ thuật của nhà cung cấp lưu trữ.</li>
            </ul>
            <p className="mb-4">Các bản sao lưu này không được sử dụng cho hoạt động cung cấp dịch vụ thông thường ngoài mục đích:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Khôi phục hệ thống.</li>
              <li>Bảo vệ dữ liệu.</li>
              <li>Điều tra sự cố.</li>
              <li>Tuân thủ nghĩa vụ pháp lý.</li>
            </ul>
            <p className="mb-4">PixaID sẽ áp dụng quy trình lưu giữ và ghi đè bản sao lưu theo khả năng kỹ thuật và chính sách vận hành thực tế.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">10. Yêu cầu xóa dữ liệu từ người dùng</h3>
            <p className="mb-4">Người dùng có thể yêu cầu PixaID xóa dữ liệu cá nhân hoặc hình ảnh của mình bằng cách liên hệ:</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Email:</strong> support@pixaid.vn</p>
            <p className="mb-4">Tiêu đề email:</p>
            <p className="mb-4 italic">Yêu cầu xóa dữ liệu – PixaID</p>
            <p className="mb-4">Nội dung nên bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ tên.</li>
              <li>Email hoặc số điện thoại đã sử dụng.</li>
              <li>Mã đơn hàng nếu có.</li>
              <li>Loại dữ liệu muốn xóa.</li>
              <li>Mô tả yêu cầu.</li>
              <li>Thông tin xác minh cần thiết.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">11. Quy trình xử lý yêu cầu xóa</h3>
            <p className="mb-4">PixaID có thể thực hiện quy trình sau:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tiếp nhận yêu cầu.</li>
              <li>Xác minh người gửi.</li>
              <li>Xác định dữ liệu liên quan.</li>
              <li>Kiểm tra nghĩa vụ lưu trữ nếu có.</li>
              <li>Xóa hoặc hạn chế dữ liệu đủ điều kiện.</li>
              <li>Phản hồi kết quả cho người dùng.</li>
            </ul>
            <p className="mb-4">PixaID có thể từ chối hoặc trì hoãn một phần yêu cầu nếu dữ liệu cần được giữ lại để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tuân thủ pháp luật.</li>
              <li>Hoàn thành nghĩa vụ giao dịch.</li>
              <li>Xử lý tranh chấp.</li>
              <li>Phòng chống gian lận.</li>
              <li>Bảo vệ an toàn hệ thống.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">12. Xóa dữ liệu không đồng nghĩa với xóa ngay lập tức mọi bản sao</h3>
            <p className="mb-4">Trong một số trường hợp, việc xóa dữ liệu khỏi hệ thống chính không đồng nghĩa với việc mọi bản sao kỹ thuật được xóa ngay lập tức.</p>
            <p className="mb-4">Một số dữ liệu có thể tiếp tục tồn tại trong thời gian giới hạn trong:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Bản sao lưu.</li>
              <li>Nhật ký hệ thống.</li>
              <li>Bộ nhớ đệm kỹ thuật.</li>
              <li>Hệ thống khôi phục thảm họa.</li>
              <li>Hồ sơ giao dịch cần lưu giữ.</li>
            </ul>
            <p className="mb-4">Các dữ liệu này sẽ được xử lý theo chu kỳ lưu trữ và quy trình kỹ thuật tương ứng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">13. Dữ liệu cần lưu giữ theo nghĩa vụ pháp lý</h3>
            <p className="mb-4">PixaID có thể tiếp tục lưu giữ một số thông tin trong trường hợp cần thiết để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tuân thủ quy định pháp luật.</li>
              <li>Thực hiện nghĩa vụ kế toán, giao dịch.</li>
              <li>Chứng minh giao dịch đã thực hiện.</li>
              <li>Giải quyết khiếu nại.</li>
              <li>Xử lý tranh chấp.</li>
              <li>Bảo vệ quyền và lợi ích hợp pháp.</li>
            </ul>
            <p className="mb-4">Trong trường hợp này, PixaID sẽ giới hạn việc sử dụng dữ liệu vào đúng mục đích cần lưu giữ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">14. Dữ liệu được lưu trữ bởi nhà cung cấp bên thứ ba</h3>
            <p className="mb-4">Một số dữ liệu có thể được xử lý hoặc lưu trữ thông qua:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Nhà cung cấp AI.</li>
              <li>Nhà cung cấp cloud storage.</li>
              <li>Nhà cung cấp máy chủ.</li>
              <li>Nhà cung cấp email.</li>
              <li>Đơn vị thanh toán.</li>
              <li>Đơn vị vận chuyển.</li>
            </ul>
            <p className="mb-4">Thời gian lưu trữ tại các nhà cung cấp này có thể phụ thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cấu hình dịch vụ.</li>
              <li>Hợp đồng.</li>
              <li>Chính sách kỹ thuật.</li>
              <li>Cơ chế backup.</li>
              <li>Yêu cầu pháp luật.</li>
            </ul>
            <p className="mb-4">PixaID cố gắng lựa chọn nhà cung cấp có chính sách bảo mật và lưu trữ phù hợp với mục đích cung cấp dịch vụ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">15. Bảo vệ dữ liệu trong quá trình lưu trữ</h3>
            <p className="mb-4">PixaID áp dụng các biện pháp phù hợp như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Kiểm soát quyền truy cập.</li>
              <li>Phân quyền hệ thống.</li>
              <li>Bảo vệ kết nối truyền dữ liệu.</li>
              <li>Giới hạn quyền tải xuống.</li>
              <li>Bảo vệ hệ thống lưu trữ.</li>
              <li>Theo dõi hoạt động bất thường.</li>
              <li>Sao lưu phục vụ khôi phục.</li>
              <li>Xử lý sự cố bảo mật.</li>
            </ul>
            <p className="mb-4">Tuy nhiên, không có hệ thống lưu trữ nào có thể đảm bảo an toàn tuyệt đối trước mọi rủi ro.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">16. Dữ liệu bị xóa có thể được khôi phục không?</h3>
            <p className="mb-4">Sau khi dữ liệu được xóa khỏi hệ thống chính, PixaID có thể không thể khôi phục dữ liệu đó trong quá trình vận hành thông thường.</p>
            <p className="mb-4">Người dùng nên tải xuống và lưu giữ kết quả nếu muốn sử dụng lâu dài, đặc biệt đối với:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh HD kỹ thuật số.</li>
              <li>Ảnh hồ sơ quan trọng.</li>
              <li>Ảnh đã hoàn tất đơn hàng.</li>
            </ul>
            <p className="mb-4">PixaID không đảm bảo khả năng khôi phục ảnh sau khi dữ liệu đã được xóa theo chính sách lưu trữ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">17. Trách nhiệm của người dùng</h3>
            <p className="mb-4">Người dùng có trách nhiệm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tải xuống và lưu giữ ảnh sau khi nhận kết quả.</li>
              <li>Không chia sẻ liên kết ảnh riêng tư cho người không có quyền.</li>
              <li>Không sử dụng ảnh của người khác trái phép.</li>
              <li>Liên hệ PixaID sớm nếu cần hỗ trợ khôi phục hoặc chỉnh sửa.</li>
              <li>Cung cấp thông tin chính xác khi yêu cầu xóa dữ liệu.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">18. Thay đổi chính sách lưu trữ</h3>
            <p className="mb-4">PixaID có thể cập nhật chính sách này khi:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thay đổi hệ thống lưu trữ.</li>
              <li>Thay đổi nhà cung cấp cloud.</li>
              <li>Thay đổi quy trình AI.</li>
              <li>Thay đổi thời gian lưu ảnh.</li>
              <li>Thay đổi chính sách backup.</li>
              <li>Có yêu cầu pháp luật mới.</li>
            </ul>
            <p className="mb-4">Phiên bản cập nhật sẽ được đăng tải trên website cùng ngày cập nhật mới nhất.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">19. Liên hệ</h3>
            <p className="mb-4">Nếu bạn có câu hỏi về việc lưu trữ, xóa hoặc quản lý dữ liệu, vui lòng liên hệ:</p>
            <p className="mb-4 font-semibold text-[#1f2937]">PixaID – Bộ phận hỗ trợ dữ liệu</p>
            <ul className="list-none pl-0 mb-4 space-y-1.5">
              <li><strong className="font-semibold text-[#1f2937]">Website:</strong> pixaid.vn</li>
              <li><strong className="font-semibold text-[#1f2937]">Email:</strong> support@pixaid.vn</li>
              <li><strong className="font-semibold text-[#1f2937]">Tiêu đề email:</strong> Lưu trữ & xóa dữ liệu – PixaID</li>
            </ul>
            <p className="mb-4">PixaID cam kết xử lý các yêu cầu liên quan đến dữ liệu một cách minh bạch, có trách nhiệm và phù hợp với quy định áp dụng.</p>

            <div className="bg-blue-50/50 rounded-xl p-8 md:p-10 mt-12 mb-8 text-center border border-blue-100">
              <h4 className="text-[18px] md:text-[20px] font-semibold text-blue-900 mb-3">Lưu trữ an toàn – Xóa bỏ an tâm</h4>
              <p className="text-blue-800/80 mb-0 max-w-3xl mx-auto leading-relaxed">
                Chúng tôi áp dụng các tiêu chuẩn lưu trữ nghiêm ngặt để bảo vệ quyền riêng tư của bạn. Dữ liệu chỉ được giữ lại khi thật sự cần thiết và sẽ được xóa bỏ an toàn theo chính sách lưu trữ đã công bố, giúp bạn hoàn toàn yên tâm khi sử dụng dịch vụ.
              </p>
            </div>
          </div>
        ) : currentPath === '/chinh-sach-hoan-tien' ? (
          <div className="text-[#333333] text-[15px] md:text-[16px] leading-[1.6]">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6 text-[#1f2937]">CHÍNH SÁCH HOÀN TIỀN</h2>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Cập nhật lần cuối:</strong> 18/09/2026</p>
            <p className="mb-4">Tại PixaID, chúng tôi cam kết cung cấp dịch vụ xử lý ảnh hồ sơ chất lượng, minh bạch và hướng đến sự hài lòng của khách hàng.</p>
            <p className="mb-4">Trong trường hợp dịch vụ không được hoàn thành như cam kết hoặc kết quả không đáp ứng các điều kiện hoàn tiền được quy định dưới đây, khách hàng có thể yêu cầu hoàn tiền theo chính sách này.</p>
            <p className="mb-4">Chính sách áp dụng cho các dịch vụ được cung cấp tại pixaid.vn, bao gồm ảnh kỹ thuật số, ảnh in và các dịch vụ xử lý ảnh liên quan.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">1. Phạm vi áp dụng</h3>
            <p className="mb-4">Chính sách này áp dụng cho các đơn hàng:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh thẻ kỹ thuật số.</li>
              <li>Ảnh hộ chiếu.</li>
              <li>Ảnh visa.</li>
              <li>Ảnh hồ sơ hành chính.</li>
              <li>Ảnh hồ sơ xin việc.</li>
              <li>Ảnh học sinh, sinh viên.</li>
              <li>Ảnh in giao tận nơi.</li>
              <li>Các dịch vụ xử lý ảnh khác được PixaID công bố.</li>
            </ul>
            <p className="mb-4">Mỗi sản phẩm hoặc chương trình có thể có điều kiện hoàn tiền riêng, được thông báo trước khi khách hàng thanh toán.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">2. Cam kết chất lượng của PixaID</h3>
            <p className="mb-4">PixaID kết hợp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Công nghệ AI hỗ trợ xử lý ảnh.</li>
              <li>Hệ thống kiểm tra tiêu chuẩn ảnh.</li>
              <li>Quy trình kiểm duyệt bởi nhân viên khi cần thiết.</li>
              <li>Quy trình tiếp nhận yêu cầu chỉnh sửa.</li>
              <li>Chính sách hỗ trợ khi kết quả không phù hợp.</li>
            </ul>
            <p className="mb-4">Mục tiêu của PixaID là tạo ra ảnh đáp ứng yêu cầu kỹ thuật và mục đích sử dụng mà khách hàng đã lựa chọn.</p>
            <p className="mb-4">Tuy nhiên, việc một bức ảnh có được cơ quan, đại sứ quán, trường học, doanh nghiệp hoặc tổ chức tiếp nhận hay không còn phụ thuộc vào quy định riêng của đơn vị đó.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">3. Trường hợp được hoàn tiền 100%</h3>
            <p className="mb-4">Khách hàng có thể được hoàn tiền 100% giá trị dịch vụ trong các trường hợp phù hợp sau:</p>

            <p className="mb-2 font-semibold text-[#1f2937]">3.1. PixaID không thể hoàn thành dịch vụ</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Ví dụ:</strong></p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hệ thống không thể xử lý ảnh do lỗi kỹ thuật.</li>
              <li>Đơn hàng không thể hoàn thành do lỗi từ phía PixaID.</li>
              <li>Không thể cung cấp sản phẩm đã thanh toán.</li>
              <li>Dịch vụ bị gián đoạn nghiêm trọng khiến đơn hàng không thể thực hiện.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">3.2. Kết quả không đáp ứng yêu cầu dịch vụ đã công bố</p>
            <p className="mb-4">Nếu PixaID đã xử lý ảnh nhưng kết quả không đáp ứng các tiêu chuẩn hoặc yêu cầu kỹ thuật đã được công bố cho loại ảnh mà khách hàng lựa chọn, khách hàng có thể yêu cầu:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chỉnh sửa lại ảnh; hoặc</li>
              <li>Hoàn tiền theo điều kiện áp dụng.</li>
            </ul>
            <p className="mb-4">PixaID sẽ ưu tiên hỗ trợ chỉnh sửa trước nếu vấn đề có thể khắc phục hợp lý.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">3.3. Kết quả bị từ chối do lỗi thuộc phạm vi cam kết của PixaID</p>
            <p className="mb-4">Trong trường hợp khách hàng sử dụng ảnh cho mục đích đã được công bố và cung cấp bằng chứng hợp lý cho thấy ảnh bị từ chối do lỗi xử lý thuộc trách nhiệm của PixaID, chúng tôi sẽ xem xét:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chỉnh sửa lại ảnh miễn phí; hoặc</li>
              <li>Hoàn tiền 100% giá trị dịch vụ nếu không thể khắc phục.</li>
            </ul>
            <p className="mb-4">Việc xem xét dựa trên:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Loại ảnh đã đặt.</li>
              <li>Tiêu chuẩn đã lựa chọn.</li>
              <li>Lý do từ chối.</li>
              <li>Tình trạng ảnh đầu vào.</li>
              <li>Phạm vi trách nhiệm của PixaID.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">4. Trường hợp không thuộc diện hoàn tiền</h3>
            <p className="mb-4">PixaID có thể không áp dụng hoàn tiền trong các trường hợp:</p>

            <p className="mb-2 font-semibold text-[#1f2937]">4.1. Ảnh đầu vào không phù hợp</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Ví dụ:</strong></p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh quá mờ.</li>
              <li>Khuôn mặt bị che khuất nghiêm trọng.</li>
              <li>Ảnh quá tối hoặc thiếu sáng.</li>
              <li>Ảnh bị cắt mất phần đầu hoặc vai.</li>
              <li>Ảnh có độ phân giải quá thấp.</li>
              <li>Ảnh không thể xử lý do chất lượng ban đầu.</li>
            </ul>
            <p className="mb-4">Trong trường hợp này, PixaID có thể yêu cầu khách hàng cung cấp ảnh mới hoặc hỗ trợ lựa chọn phương án phù hợp.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">4.2. Người dùng cung cấp thông tin sai</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Ví dụ:</strong></p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chọn sai loại ảnh.</li>
              <li>Chọn sai kích thước.</li>
              <li>Chọn sai quốc gia hoặc mục đích sử dụng.</li>
              <li>Nhập sai thông tin đơn hàng.</li>
              <li>Cung cấp sai địa chỉ nhận hàng.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">4.3. Thay đổi ý định sau khi dịch vụ đã hoàn thành</p>
            <p className="mb-4">Đối với sản phẩm kỹ thuật số đã được xử lý và cung cấp đầy đủ theo yêu cầu, việc hoàn tiền do thay đổi ý định có thể không được áp dụng, trừ khi pháp luật hoặc chính sách sản phẩm có quy định khác.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">4.4. Sử dụng ảnh ngoài phạm vi cam kết</p>
            <p className="mb-4">PixaID không đảm bảo ảnh được chấp thuận nếu người dùng sử dụng ảnh cho:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mục đích khác với loại ảnh đã chọn.</li>
              <li>Cơ quan có tiêu chuẩn riêng.</li>
              <li>Hồ sơ có yêu cầu đặc biệt chưa được thông báo.</li>
              <li>Quy định thay đổi sau thời điểm xử lý.</li>
              <li>Trường hợp cơ quan tiếp nhận yêu cầu ảnh khác với tiêu chuẩn đã cung cấp.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">4.5. Người dùng tự chỉnh sửa ảnh sau khi nhận</p>
            <p className="mb-4">PixaID không chịu trách nhiệm đối với kết quả nếu khách hàng:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tự chỉnh sửa ảnh.</li>
              <li>Thay đổi kích thước sai.</li>
              <li>Cắt ảnh sai tỷ lệ.</li>
              <li>Thay đổi nền.</li>
              <li>Làm giảm chất lượng ảnh.</li>
              <li>Sử dụng phần mềm khác làm biến đổi ảnh.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">5. Chính sách hoàn tiền đối với ảnh kỹ thuật số</h3>
            
            <p className="mb-2 font-semibold text-[#1f2937]">5.1. Trước khi xử lý</p>
            <p className="mb-4">Nếu đơn hàng chưa bắt đầu xử lý, khách hàng có thể yêu cầu hủy đơn và hoàn tiền tùy theo trạng thái đơn hàng.</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">5.2. Đang xử lý</p>
            <p className="mb-4">Nếu đơn hàng đang được xử lý, PixaID sẽ kiểm tra tình trạng thực tế để xác định:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Có thể hủy đơn hay không.</li>
              <li>Có thể hoàn tiền hay không.</li>
              <li>Có thể tiếp tục xử lý hoặc chỉnh sửa.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">5.3. Đã hoàn thành</p>
            <p className="mb-4">Nếu ảnh đã được hoàn thành và cung cấp đúng yêu cầu, việc hoàn tiền sẽ được xem xét theo các điều kiện tại chính sách này.</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">5.4. Ảnh không đạt yêu cầu</p>
            <p className="mb-4">Khách hàng có thể yêu cầu chỉnh sửa hoặc hoàn tiền nếu kết quả không đáp ứng phạm vi cam kết của PixaID.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">6. Chính sách hoàn tiền đối với ảnh in</h3>
            <p className="mb-4">Đối với đơn hàng ảnh in, PixaID có thể hỗ trợ hoàn tiền hoặc in lại trong các trường hợp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>In sai loại ảnh do lỗi PixaID.</li>
              <li>In sai kích thước đã đặt.</li>
              <li>Sản phẩm bị lỗi nghiêm trọng.</li>
              <li>Ảnh in bị hỏng trong quá trình xử lý hoặc đóng gói.</li>
              <li>Giao sai sản phẩm.</li>
              <li>Không thể hoàn thành đơn hàng do lỗi từ PixaID.</li>
            </ul>
            <p className="mb-4">Tùy trường hợp, PixaID có thể lựa chọn:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>In lại miễn phí.</li>
              <li>Gửi sản phẩm thay thế.</li>
              <li>Hoàn tiền một phần.</li>
              <li>Hoàn tiền toàn bộ.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">7. Trường hợp giao hàng thất bại</h3>
            <p className="mb-4">Nếu đơn hàng không thể giao do:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Sai địa chỉ do khách hàng cung cấp.</li>
              <li>Không có người nhận.</li>
              <li>Không liên lạc được với người nhận.</li>
              <li>Khách hàng từ chối nhận hàng.</li>
              <li>Thông পুরা tin giao hàng không đầy đủ.</li>
            </ul>
            <p className="mb-4">PixaID sẽ phối hợp với đơn vị vận chuyển để xử lý.</p>
            <p className="mb-4">Chi phí phát sinh do thông tin giao hàng không chính xác có thể được khấu trừ nếu có căn cứ phù hợp.</p>
            <p className="mb-4">Nếu lỗi giao hàng thuộc về PixaID hoặc đơn vị vận chuyển trong phạm vi trách nhiệm của PixaID, chúng tôi sẽ xem xét phương án gửi lại hoặc hoàn tiền phù hợp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">8. Thời hạn yêu cầu hoàn tiền</h3>
            <p className="mb-4">Khách hàng nên gửi yêu cầu hoàn tiền trong thời gian hợp lý kể từ khi:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Nhận được kết quả.</li>
              <li>Nhận được ảnh in.</li>
              <li>Phát hiện lỗi.</li>
              <li>Nhận thông báo từ chối ảnh.</li>
              <li>Phát hiện vấn đề liên quan đến đơn hàng.</li>
            </ul>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Thời hạn đề xuất:</strong></p>
            <p className="mb-4">Trong vòng 07 ngày kể từ ngày nhận kết quả hoặc nhận sản phẩm.</p>
            <p className="mb-4">Đối với trường hợp ảnh bị từ chối bởi cơ quan tiếp nhận sau thời điểm nhận ảnh, PixaID có thể xem xét yêu cầu nếu khách hàng cung cấp bằng chứng hợp lý và yêu cầu được gửi trong thời gian phù hợp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">9. Thông tin cần cung cấp khi yêu cầu hoàn tiền</h3>
            <p className="mb-4">Khách hàng vui lòng liên hệ:</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Email:</strong> support@pixaid.vn</p>
            <p className="mb-4">Tiêu đề email:</p>
            <p className="mb-4 italic">Yêu cầu hoàn tiền – [Mã đơn hàng]</p>
            <p className="mb-4">Nội dung nên bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ tên.</li>
              <li>Email hoặc số điện thoại đặt hàng.</li>
              <li>Mã đơn hàng.</li>
              <li>Ngày đặt hàng.</li>
              <li>Loại dịch vụ.</li>
              <li>Lý do yêu cầu hoàn tiền.</li>
              <li>Mô tả vấn đề.</li>
              <li>Hình ảnh kết quả nếu cần.</li>
              <li>Bằng chứng từ chối nếu có.</li>
              <li>Thông tin thanh toán liên quan.</li>
            </ul>
            <p className="mb-4">PixaID có thể yêu cầu thêm thông tin để xác minh đơn hàng và đánh giá nguyên nhân.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">10. Quy trình xử lý yêu cầu hoàn tiền</h3>
            <p className="mb-4">PixaID thực hiện theo quy trình:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Bước 1: Tiếp nhận</p>
            <p className="mb-4">Tiếp nhận yêu cầu qua email hoặc kênh hỗ trợ chính thức.</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Bước 2: Xác minh</p>
            <p className="mb-4">Kiểm tra:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mã đơn hàng.</li>
              <li>Trạng thái thanh toán.</li>
              <li>Loại sản phẩm.</li>
              <li>Lịch sử xử lý.</li>
              <li>Tình trạng kết quả.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Bước 3: Đánh giá</p>
            <p className="mb-4">Xác định vấn đề thuộc:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Lỗi kỹ thuật.</li>
              <li>Lỗi xử lý.</li>
              <li>Lỗi thông tin khách hàng.</li>
              <li>Vấn đề tiêu chuẩn bên thứ ba.</li>
              <li>Trường hợp khác.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Bước 4: Đề xuất giải pháp</p>
            <p className="mb-4">Có thể bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chỉnh sửa miễn phí.</li>
              <li>Xử lý lại ảnh.</li>
              <li>In lại sản phẩm.</li>
              <li>Hoàn tiền một phần.</li>
              <li>Hoàn tiền 100%.</li>
              <li>Từ chối yêu cầu nếu không đủ điều kiện.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Bước 5: Thông báo kết quả</p>
            <p className="mb-4">PixaID sẽ phản hồi kết quả sau khi hoàn tất việc xem xét.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">11. Thời gian hoàn tiền</h3>
            <p className="mb-4">Sau khi yêu cầu được chấp thuận, PixaID sẽ thực hiện hoàn tiền thông qua phương thức thanh toán phù hợp.</p>
            <p className="mb-4">Thời gian tiền về tài khoản có thể phụ thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ngân hàng.</li>
              <li>Đơn vị thanh toán.</li>
              <li>Phương thức thanh toán ban đầu.</li>
              <li>Thời gian xử lý của hệ thống trung gian.</li>
            </ul>
            <p className="mb-4">PixaID không kiểm soát hoàn toàn thời gian tiền được ghi có vào tài khoản khách hàng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">12. Phương thức hoàn tiền</h3>
            <p className="mb-4">Tùy theo phương thức thanh toán ban đầu, tiền có thể được hoàn:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Về tài khoản ngân hàng.</li>
              <li>Về phương thức thanh toán ban đầu.</li>
              <li>Qua phương thức khác được hai bên thống nhất.</li>
              <li>Theo quy trình của đơn vị thanh toán.</li>
            </ul>
            <p className="mb-4">PixaID có thể yêu cầu thông tin cần thiết để thực hiện hoàn tiền an toàn.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">13. Hoàn tiền một phần</h3>
            <p className="mb-4">Trong một số trường hợp, PixaID có thể áp dụng hoàn tiền một phần, chẳng hạn:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Một phần dịch vụ đã được hoàn thành.</li>
              <li>Chỉ một sản phẩm trong đơn hàng bị lỗi.</li>
              <li>Đơn hàng có nhiều sản phẩm.</li>
              <li>Chi phí in hoặc vận chuyển đã phát sinh.</li>
              <li>Vấn đề chỉ ảnh hưởng đến một phần giá trị đơn hàng.</li>
            </ul>
            <p className="mb-4">Mức hoàn tiền sẽ được xác định dựa trên tình trạng thực tế và phạm vi ảnh hưởng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">14. Trách nhiệm của khách hàng</h3>
            <p className="mb-4">Để quá trình xử lý hoàn tiền diễn ra nhanh chóng, khách hàng cần:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cung cấp thông tin chính xác.</li>
              <li>Gửi yêu cầu đúng kênh hỗ trợ.</li>
              <li>Cung cấp mã đơn hàng.</li>
              <li>Mô tả rõ vấn đề.</li>
              <li>Không chỉnh sửa hoặc làm thay đổi bằng chứng liên quan.</li>
              <li>Phối hợp khi PixaID cần xác minh.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">15. Giới hạn trách nhiệm</h3>
            <p className="mb-4">PixaID chịu trách nhiệm trong phạm vi dịch vụ đã công bố và các lỗi thuộc phạm vi kiểm soát hợp lý của PixaID.</p>
            <p className="mb-4">PixaID không chịu trách nhiệm đối với việc từ chối ảnh do:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Quy định riêng của cơ quan tiếp nhận.</li>
              <li>Tiêu chuẩn thay đổi sau khi ảnh được tạo.</li>
              <li>Người dùng chọn sai loại ảnh.</li>
              <li>Người dùng cung cấp ảnh đầu vào không phù hợp.</li>
              <li>Người dùng tự chỉnh sửa ảnh.</li>
              <li>Người dùng sử dụng ảnh sai mục đích.</li>
              <li>Các nguyên nhân nằm ngoài khả năng kiểm soát hợp lý của PixaID.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">16. Thay đổi chính sách hoàn tiền</h3>
            <p className="mb-4">PixaID có thể cập nhật chính sách hoàn tiền để phản ánh:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thay đổi sản phẩm.</li>
              <li>Thay đổi quy trình xử lý.</li>
              <li>Thay đổi phương thức thanh toán.</li>
              <li>Thay đổi dịch vụ in và giao hàng.</li>
              <li>Yêu cầu pháp luật.</li>
            </ul>
            <p className="mb-4">Phiên bản mới nhất sẽ được đăng tải trên website cùng ngày cập nhật.</p>

            <div className="bg-blue-50/50 rounded-xl p-8 md:p-10 mt-12 mb-8 text-center border border-blue-100">
              <h4 className="text-[18px] md:text-[20px] font-semibold text-blue-900 mb-3">Cam kết từ PixaID</h4>
              <p className="text-blue-800/80 mb-0 max-w-3xl mx-auto leading-relaxed">
                Sự hài lòng của bạn là ưu tiên số một của chúng tôi. Nếu có bất kỳ vấn đề nào về chất lượng dịch vụ, xin đừng ngần ngại liên hệ hỗ trợ. PixaID cam kết giải quyết các yêu cầu một cách minh bạch, nhanh chóng và luôn bảo vệ quyền lợi của khách hàng.
              </p>
            </div>
          </div>
        ) : currentPath === '/chinh-sach-thanh-toan' ? (
          <div className="text-[#333333] text-[15px] md:text-[16px] leading-[1.6]">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6 text-[#1f2937]">CHÍNH SÁCH THANH TOÁN</h2>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Cập nhật lần cuối:</strong> 18/09/2026</p>
            <p className="mb-4">PixaID cung cấp các dịch vụ xử lý ảnh hồ sơ trực tuyến, bao gồm ảnh kỹ thuật số, ảnh in và các dịch vụ liên quan tại website pixaid.vn.</p>
            <p className="mb-4">Chính sách thanh toán này quy định các phương thức thanh toán, quy trình xác nhận giao dịch, trạng thái đơn hàng, xử lý thanh toán không thành công và các vấn đề liên quan đến giao dịch của khách hàng.</p>
            <p className="mb-4">Bằng việc thực hiện thanh toán tại PixaID, khách hàng xác nhận đã đọc và đồng ý với chính sách này cùng các điều khoản có liên quan.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">1. Phạm vi áp dụng</h3>
            <p className="mb-4">Chính sách này áp dụng cho các giao dịch mua:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh thẻ kỹ thuật số.</li>
              <li>Ảnh hộ chiếu.</li>
              <li>Ảnh visa.</li>
              <li>Ảnh hồ sơ hành chính.</li>
              <li>Ảnh hồ sơ xin việc.</li>
              <li>Ảnh học sinh, sinh viên.</li>
              <li>Ảnh in giao tận nơi.</li>
              <li>Các dịch vụ xử lý ảnh khác được PixaID công bố.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">2. Thông tin giá sản phẩm</h3>
            <p className="mb-4">Giá dịch vụ được hiển thị trực tiếp trên website PixaID tại thời điểm khách hàng đặt hàng.</p>
            <p className="mb-4">Giá có thể thay đổi tùy thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Loại dịch vụ.</li>
              <li>Kích thước ảnh.</li>
              <li>Số lượng ảnh.</li>
              <li>Hình thức kỹ thuật số hoặc ảnh in.</li>
              <li>Chương trình khuyến mãi.</li>
              <li>Phí vận chuyển.</li>
              <li>Các tùy chọn bổ sung.</li>
            </ul>
            <p className="mb-4">Mức giá áp dụng cho đơn hàng là mức giá được hiển thị tại thời điểm khách hàng xác nhận thanh toán, trừ trường hợp có lỗi hiển thị rõ ràng hoặc cần điều chỉnh theo quy định pháp luật.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">3. Các phương thức thanh toán</h3>
            <p className="mb-4">PixaID có thể hỗ trợ một hoặc nhiều phương thức thanh toán sau:</p>

            <p className="mb-2 font-semibold text-[#1f2937]">3.1. Thanh toán qua ngân hàng</p>
            <p className="mb-4">Khách hàng có thể thanh toán thông qua:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chuyển khoản ngân hàng.</li>
              <li>QR Banking.</li>
              <li>Các phương thức chuyển khoản được PixaID công bố.</li>
            </ul>
            <p className="mb-4">Thông tin chuyển khoản phải được thực hiện đúng theo hướng dẫn hiển thị trên website.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">3.2. Thanh toán qua cổng thanh toán trực tuyến</p>
            <p className="mb-4">PixaID có thể tích hợp các đơn vị thanh toán trung gian phù hợp.</p>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Ví dụ:</strong></p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cổng thanh toán nội địa.</li>
              <li>Ví điện tử.</li>
              <li>Thanh toán QR.</li>
              <li>Các phương thức thanh toán trực tuyến khác.</li>
            </ul>
            <p className="mb-4">Phương thức thực tế sẽ phụ thuộc vào các cổng thanh toán được PixaID triển khai tại từng thời điểm.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">3.3. Thanh toán khi đặt ảnh in</p>
            <p className="mb-4">Đối với một số đơn hàng ảnh in, PixaID có thể yêu cầu thanh toán trước khi tiến hành in và giao hàng.</p>
            <p className="mb-4">Điều kiện thanh toán sẽ được hiển thị rõ trước khi khách hàng xác nhận đơn hàng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">4. Quy trình thanh toán</h3>
            <p className="mb-4">Quy trình thanh toán thông thường gồm:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Bước 1: Chọn dịch vụ</p>
            <p className="mb-4">Khách hàng lựa chọn:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Loại ảnh.</li>
              <li>Kích thước.</li>
              <li>Số lượng.</li>
              <li>Hình thức nhận ảnh.</li>
              <li>Các tùy chọn liên quan.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 2: Kiểm tra đơn hàng</p>
            <p className="mb-4">Khách hàng kiểm tra:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Sản phẩm.</li>
              <li>Giá tiền.</li>
              <li>Phí vận chuyển nếu có.</li>
              <li>Thông tin nhận hàng.</li>
              <li>Tổng số tiền thanh toán.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 3: Xác nhận thanh toán</p>
            <p className="mb-4">Khách hàng lựa chọn phương thức thanh toán và thực hiện giao dịch.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 4: Xác nhận giao dịch</p>
            <p className="mb-4">Sau khi hệ thống ghi nhận thanh toán thành công, đơn hàng sẽ được chuyển sang trạng thái xử lý tương ứng.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 5: Hoàn thành dịch vụ</p>
            <p className="mb-4">PixaID tiến hành xử lý, kiểm duyệt, cung cấp ảnh kỹ thuật số hoặc in và giao ảnh theo đơn hàng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">5. Xác nhận thanh toán thành công</h3>
            <p className="mb-4">Một giao dịch được xem là thanh toán thành công khi:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hệ thống PixaID ghi nhận trạng thái thanh toán thành công; hoặc</li>
              <li>Đơn vị thanh toán xác nhận giao dịch thành công; hoặc</li>
              <li>PixaID xác minh được khoản thanh toán hợp lệ.</li>
            </ul>
            <p className="mb-4">Khách hàng có thể nhận:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thông báo xác nhận đơn hàng.</li>
              <li>Email xác nhận nếu có hỗ trợ.</li>
              <li>Mã đơn hàng.</li>
              <li>Trạng thái xử lý trên website.</li>
            </ul>
            <p className="mb-4">Việc khách hàng bị trừ tiền nhưng hệ thống chưa cập nhật trạng thái thành công không đồng nghĩa với việc giao dịch đã mất hoặc đơn hàng bị hủy. PixaID sẽ kiểm tra và đối soát trong trường hợp này.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">6. Thanh toán không thành công</h3>
            <p className="mb-4">Giao dịch có thể không thành công do:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Số dư tài khoản không đủ.</li>
              <li>Nhập sai thông tin thanh toán.</li>
              <li>Ngân hàng từ chối giao dịch.</li>
              <li>Kết nối bị gián đoạn.</li>
              <li>Cổng thanh toán gặp lỗi.</li>
              <li>Giao dịch hết thời gian xử lý.</li>
              <li>Hệ thống phát hiện giao dịch bất thường.</li>
              <li>Các nguyên nhân khác từ đơn vị thanh toán.</li>
            </ul>
            <p className="mb-4">Trong trường hợp này, khách hàng có thể thử lại hoặc lựa chọn phương thức thanh toán khác.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">7. Trường hợp đã bị trừ tiền nhưng đơn hàng chưa cập nhật</h3>
            <p className="mb-4">Nếu tài khoản đã bị trừ tiền nhưng PixaID chưa ghi nhận đơn hàng thành công, khách hàng vui lòng:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Không thực hiện thanh toán lặp lại ngay lập tức.</li>
              <li>Kiểm tra email hoặc thông báo giao dịch.</li>
              <li>Lưu lại mã giao dịch nếu có.</li>
              <li>Liên hệ <a href="mailto:support@pixaid.vn" className="text-blue-600 hover:underline">support@pixaid.vn</a>.</li>
              <li>Cung cấp thông tin để PixaID đối soát.</li>
            </ul>
            <p className="mb-4">Thông tin cần cung cấp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ tên.</li>
              <li>Email hoặc số điện thoại.</li>
              <li>Thời gian thanh toán.</li>
              <li>Số tiền.</li>
              <li>Mã đơn hàng nếu có.</li>
              <li>Mã giao dịch.</li>
              <li>Ảnh chụp xác nhận thanh toán nếu cần.</li>
            </ul>
            <p className="mb-4">PixaID sẽ kiểm tra với hệ thống thanh toán và xử lý theo tình trạng thực tế.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">8. Đối soát thanh toán</h3>
            <p className="mb-4">Trong trường hợp giao dịch chưa được xác nhận tự động, PixaID có thể cần thời gian để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Kiểm tra hệ thống.</li>
              <li>Đối chiếu mã giao dịch.</li>
              <li>Xác minh với đơn vị thanh toán.</li>
              <li>Cập nhật trạng thái đơn hàng.</li>
              <li>Xác định giao dịch thành công, thất bại hoặc đang chờ xử lý.</li>
            </ul>
            <p className="mb-4">Thời gian đối soát phụ thuộc vào phương thức thanh toán và hệ thống trung gian liên quan.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">9. Thanh toán trùng hoặc thanh toán dư</h3>
            <p className="mb-4">Nếu khách hàng vô tình:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thanh toán hai lần cho cùng một đơn hàng.</li>
              <li>Thanh toán vượt số tiền cần thiết.</li>
              <li>Tạo nhiều giao dịch cho cùng một yêu cầu.</li>
            </ul>
            <p className="mb-4">Vui lòng liên hệ PixaID để được kiểm tra.</p>
            <p className="mb-4">Sau khi xác minh, PixaID sẽ xử lý theo một trong các phương án:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Hoàn lại khoản thanh toán dư.</li>
              <li>Ghi nhận vào đơn hàng khác nếu khách hàng yêu cầu và phù hợp.</li>
              <li>Xử lý theo quy định của đơn vị thanh toán.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">10. Hóa đơn và chứng từ thanh toán</h3>
            <p className="mb-4">Tùy theo mô hình vận hành và quy định áp dụng, PixaID có thể cung cấp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xác nhận đơn hàng.</li>
              <li>Biên nhận thanh toán điện tử.</li>
              <li>Thông tin giao dịch.</li>
              <li>Chứng từ liên quan.</li>
              <li>Hóa đơn theo quy định nếu đủ điều kiện phát hành.</li>
            </ul>
            <p className="mb-4">Khách hàng có nhu cầu về chứng từ vui lòng liên hệ bộ phận hỗ trợ.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">11. Bảo mật thông tin thanh toán</h3>
            <p className="mb-4">PixaID tôn trọng tính bảo mật của thông tin giao dịch.</p>
            <p className="mb-4">PixaID không yêu cầu khách hàng cung cấp công khai:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mật khẩu ngân hàng.</li>
              <li>Mã OTP.</li>
              <li>Mã PIN.</li>
              <li>Mật khẩu ví điện tử.</li>
              <li>Mã CVV/CVC qua email hoặc tin nhắn hỗ trợ.</li>
            </ul>
            <p className="mb-4">Khách hàng cần thực hiện thanh toán trên hệ thống chính thức hoặc cổng thanh toán được PixaID công bố.</p>
            <p className="mb-4">PixaID không chịu trách nhiệm đối với việc khách hàng tự cung cấp thông tin thanh toán cho website hoặc cá nhân giả mạo.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">12. Phí thanh toán</h3>
            <p className="mb-4">Một số phương thức thanh toán có thể phát sinh phí từ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ngân hàng.</li>
              <li>Ví điện tử.</li>
              <li>Cổng thanh toán.</li>
              <li>Đơn vị trung gian.</li>
            </ul>
            <p className="mb-4">Nếu có khoản phí do PixaID thu, khoản phí đó sẽ được hiển thị trước khi khách hàng xác nhận thanh toán.</p>
            <p className="mb-4">Các khoản phí do ngân hàng hoặc đơn vị thanh toán của khách hàng áp dụng sẽ phụ thuộc vào chính sách của đơn vị đó.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">13. Thanh toán cho ảnh kỹ thuật số</h3>
            <p className="mb-4">Đối với ảnh kỹ thuật số:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Khách hàng thanh toán theo giá hiển thị.</li>
              <li>PixaID xử lý ảnh sau khi đơn hàng được xác nhận.</li>
              <li>Kết quả được cung cấp theo phương thức đã công bố.</li>
              <li>Liên kết tải ảnh hoặc quyền truy cập ảnh có thể có thời hạn tùy theo dịch vụ.</li>
            </ul>
            <p className="mb-4">Khách hàng nên tải xuống và lưu giữ ảnh sau khi nhận được kết quả.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">14. Thanh toán cho ảnh in</h3>
            <p className="mb-4">Đối với ảnh in:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Giá có thể bao gồm phí xử lý ảnh và/hoặc phí in.</li>
              <li>Phí vận chuyển có thể được tính riêng.</li>
              <li>Đơn hàng chỉ được chuyển sang in sau khi thanh toán được xác nhận.</li>
              <li>Thời gian giao hàng phụ thuộc vào khu vực và đơn vị vận chuyển.</li>
            </ul>
            <p className="mb-4">Thông tin cụ thể sẽ được hiển thị trước khi xác nhận đơn hàng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">15. Hủy đơn hàng và hoàn tiền</h3>
            <p className="mb-4">Việc hủy đơn hàng và hoàn tiền được thực hiện theo: <strong className="font-semibold text-[#1f2937]">Chính sách hoàn tiền của PixaID</strong>.</p>
            <p className="mb-4">Khách hàng có thể xem chi tiết tại trang Chính sách hoàn tiền trên website.</p>
            <p className="mb-4">Việc hoàn tiền có thể phụ thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Trạng thái đơn hàng.</li>
              <li>Đơn hàng đã bắt đầu xử lý hay chưa.</li>
              <li>Sản phẩm kỹ thuật số đã được cung cấp hay chưa.</li>
              <li>Sản phẩm in đã được sản xuất hay chưa.</li>
              <li>Nguyên nhân yêu cầu hoàn tiền.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">16. Giao dịch đáng ngờ hoặc có dấu hiệu gian lận</h3>
            <p className="mb-4">PixaID có quyền tạm giữ, từ chối hoặc kiểm tra thêm giao dịch nếu phát hiện:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thông tin thanh toán bất thường.</li>
              <li>Giao dịch có dấu hiệu gian lận.</li>
              <li>Sử dụng phương thức thanh toán trái phép.</li>
              <li>Nhiều giao dịch bất thường.</li>
              <li>Hành vi lợi dụng hệ thống.</li>
              <li>Dấu hiệu vi phạm pháp luật.</li>
            </ul>
            <p className="mb-4">Trong trường hợp cần thiết, PixaID có thể yêu cầu xác minh thêm trước khi tiếp tục xử lý đơn hàng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">17. Trách nhiệm của khách hàng</h3>
            <p className="mb-4">Khách hàng có trách nhiệm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cung cấp thông tin chính xác.</li>
              <li>Kiểm tra tổng tiền trước khi thanh toán.</li>
              <li>Sử dụng phương thức thanh toán hợp pháp.</li>
              <li>Không chia sẻ thông tin thanh toán cho người khác.</li>
              <li>Không thực hiện giao dịch giả mạo.</li>
              <li>Lưu giữ thông tin xác nhận thanh toán.</li>
              <li>Liên hệ hỗ trợ khi phát hiện vấn đề.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">18. Thay đổi chính sách thanh toán</h3>
            <p className="mb-4">PixaID có thể cập nhật chính sách thanh toán để phản ánh:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Phương thức thanh toán mới.</li>
              <li>Thay đổi cổng thanh toán.</li>
              <li>Thay đổi quy trình đơn hàng.</li>
              <li>Thay đổi quy định pháp luật.</li>
              <li>Cải thiện an toàn giao dịch.</li>
            </ul>
            <p className="mb-4">Phiên bản mới nhất sẽ được công bố trên website.</p>
          </div>
        ) : currentPath === '/chinh-sach-giao-nhan' ? (
          <div className="text-[#333333] text-[15px] md:text-[16px] leading-[1.6]">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6 text-[#1f2937]">CHÍNH SÁCH GIAO NHẬN</h2>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Cập nhật lần cuối:</strong> 18/09/2026</p>
            <p className="mb-4">PixaID cung cấp dịch vụ xử lý ảnh hồ sơ trực tuyến và dịch vụ in ảnh giao tận nơi tại website pixaid.vn.</p>
            <p className="mb-4">Chính sách giao nhận này quy định phương thức cung cấp ảnh kỹ thuật số, quy trình in ấn, đóng gói, vận chuyển, thời gian giao hàng, phạm vi giao nhận và trách nhiệm của các bên.</p>
            <p className="mb-4">PixaID cam kết nỗ lực cung cấp sản phẩm đúng thông tin đơn hàng, đúng số lượng, đúng kích thước và giao đến khách hàng theo phương thức đã lựa chọn.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">1. Phạm vi áp dụng</h3>
            <p className="mb-4">Chính sách này áp dụng cho:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh kỹ thuật số.</li>
              <li>Ảnh hộ chiếu kỹ thuật số.</li>
              <li>Ảnh visa kỹ thuật số.</li>
              <li>Ảnh hồ sơ hành chính.</li>
              <li>Ảnh in.</li>
              <li>Combo ảnh in.</li>
              <li>Các sản phẩm ảnh vật lý khác được PixaID công bố.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">2. Các hình thức nhận sản phẩm</h3>
            <p className="mb-4">PixaID có thể cung cấp sản phẩm theo các hình thức:</p>

            <p className="mb-2 font-semibold text-[#1f2937]">2.1. Nhận ảnh kỹ thuật số trực tuyến</p>
            <p className="mb-4">Sau khi đơn hàng được xử lý hoàn tất, khách hàng có thể nhận ảnh thông qua:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Liên kết tải ảnh.</li>
              <li>Khu vực đơn hàng trên website.</li>
              <li>Email.</li>
              <li>Phương thức điện tử khác được PixaID công bố.</li>
            </ul>
            <p className="mb-4">Ảnh kỹ thuật số có thể được cung cấp dưới dạng tệp có độ phân giải và định dạng phù hợp với dịch vụ đã mua.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">2.2. Nhận ảnh in qua đơn vị vận chuyển</p>
            <p className="mb-4">Đối với đơn hàng ảnh in, PixaID sẽ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tiếp nhận đơn hàng.</li>
              <li>Xác nhận thanh toán.</li>
              <li>Xử lý và kiểm tra ảnh.</li>
              <li>In ảnh theo thông tin đã đặt.</li>
              <li>Đóng gói sản phẩm.</li>
              <li>Bàn giao cho đơn vị vận chuyển.</li>
              <li>Theo dõi trạng thái giao hàng khi có hỗ trợ.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">3. Phạm vi giao hàng</h3>
            <p className="mb-4">PixaID có thể cung cấp dịch vụ giao ảnh in đến các khu vực được hỗ trợ bởi đơn vị vận chuyển.</p>
            <p className="mb-4">Phạm vi giao hàng có thể bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Các tỉnh, thành phố tại Việt Nam.</li>
              <li>Khu vực nội thành.</li>
              <li>Khu vực ngoại thành.</li>
              <li>Khu vực huyện, xã.</li>
              <li>Các địa chỉ được đơn vị vận chuyển hỗ trợ.</li>
            </ul>
            <p className="mb-4">Một số khu vực đặc biệt, vùng xa hoặc địa chỉ khó tiếp cận có thể:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Có thời gian giao lâu hơn.</li>
              <li>Phát sinh phụ phí.</li>
              <li>Không được hỗ trợ tại một số thời điểm.</li>
            </ul>
            <p className="mb-4">Thông tin cụ thể sẽ được hiển thị hoặc thông báo trước khi khách hàng xác nhận đơn hàng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">4. Thời gian xử lý đơn hàng</h3>
            <p className="mb-4">Thời gian xử lý được tính từ khi:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Đơn hàng được xác nhận hợp lệ.</li>
              <li>Thanh toán được ghi nhận thành công.</li>
              <li>Thông tin nhận hàng đầy đủ.</li>
              <li>Ảnh đầu vào đủ điều kiện xử lý.</li>
            </ul>
            <p className="mb-4">Thời gian xử lý có thể bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xử lý ảnh AI.</li>
              <li>Kiểm tra chất lượng.</li>
              <li>Nhân viên kiểm duyệt.</li>
              <li>Chuẩn bị file in.</li>
              <li>In ảnh.</li>
              <li>Đóng gói.</li>
              <li>Bàn giao vận chuyển.</li>
            </ul>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Thời gian xử lý dự kiến:</strong></p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>PixaID sẽ cố gắng hoàn thành đơn hàng trong thời gian được hiển thị tại thời điểm đặt hàng.</li>
              <li>Đối với đơn hàng cần xử lý bổ sung hoặc ảnh đầu vào không đạt yêu cầu, thời gian có thể kéo dài hơn dự kiến.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">5. Thời gian giao hàng dự kiến</h3>
            <p className="mb-4">Thời gian giao hàng phụ thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Địa chỉ nhận hàng.</li>
              <li>Đơn vị vận chuyển.</li>
              <li>Thời điểm bàn giao.</li>
              <li>Điều kiện thời tiết.</li>
              <li>Ngày nghỉ, lễ, Tết.</li>
              <li>Tình trạng giao thông.</li>
              <li>Các yếu tố ngoài khả năng kiểm soát của PixaID.</li>
            </ul>
            <p className="mb-4">Thời gian dự kiến sẽ được thông báo tại thời điểm đặt hàng hoặc sau khi đơn hàng được bàn giao cho đơn vị vận chuyển.</p>
            <p className="mb-4">Thời gian giao hàng là thời gian dự kiến, không phải cam kết tuyệt đối, trừ khi PixaID có công bố riêng về dịch vụ giao hàng đảm bảo thời gian.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">6. Phí vận chuyển</h3>
            <p className="mb-4">Phí vận chuyển có thể:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Được tính riêng.</li>
              <li>Được cộng vào tổng giá trị đơn hàng.</li>
              <li>Được miễn phí theo chương trình khuyến mãi.</li>
              <li>Thay đổi tùy khu vực giao hàng.</li>
              <li>Phụ thuộc vào trọng lượng hoặc hình thức vận chuyển.</li>
            </ul>
            <p className="mb-4">Mọi khoản phí áp dụng sẽ được hiển thị trước khi khách hàng xác nhận thanh toán.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">7. Thông tin giao hàng</h3>
            <p className="mb-4">Khách hàng có trách nhiệm cung cấp chính xác:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ tên người nhận.</li>
              <li>Số điện thoại.</li>
              <li>Địa chỉ nhận hàng.</li>
              <li>Tỉnh/thành phố.</li>
              <li>Quận/huyện.</li>
              <li>Phường/xã.</li>
              <li>Ghi chú giao hàng nếu cần.</li>
            </ul>
            <p className="mb-4">PixaID không chịu trách nhiệm đối với việc giao hàng chậm hoặc thất bại do:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Sai địa chỉ.</li>
              <li>Thiếu thông tin.</li>
              <li>Số điện thoại không chính xác.</li>
              <li>Không có người nhận.</li>
              <li>Người nhận không thể liên lạc.</li>
              <li>Khách hàng thay đổi địa chỉ nhưng không thông báo.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">8. Theo dõi đơn hàng</h3>
            <p className="mb-4">Tùy thuộc vào hệ thống được triển khai, khách hàng có thể theo dõi:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Trạng thái xử lý ảnh.</li>
              <li>Trạng thái in.</li>
              <li>Trạng thái đóng gói.</li>
              <li>Mã vận đơn.</li>
              <li>Trạng thái giao hàng.</li>
            </ul>
            <p className="mb-4">Nếu có mã vận đơn, PixaID có thể cung cấp mã này qua:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Website.</li>
              <li>Email.</li>
              <li>Tin nhắn.</li>
              <li>Kênh hỗ trợ khách hàng.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">9. Giao hàng thất bại</h3>
            <p className="mb-4">Đơn hàng có thể giao thất bại do:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Không có người nhận.</li>
              <li>Không liên lạc được.</li>
              <li>Sai địa chỉ.</li>
              <li>Người nhận từ chối nhận.</li>
              <li>Địa chỉ nằm ngoài phạm vi hỗ trợ.</li>
              <li>Đơn vị vận chuyển không thể tiếp cận.</li>
              <li>Các nguyên nhân khách quan khác.</li>
            </ul>
            <p className="mb-4">Trong trường hợp này, PixaID có thể:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Liên hệ khách hàng để xác nhận lại.</li>
              <li>Yêu cầu bổ sung thông tin.</li>
              <li>Hỗ trợ giao lại.</li>
              <li>Cập nhật phương án xử lý.</li>
              <li>Hủy đơn và hoàn tiền theo điều kiện áp dụng.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">10. Kiểm tra sản phẩm khi nhận hàng</h3>
            <p className="mb-4">Khách hàng nên kiểm tra sản phẩm ngay khi nhận được, bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Đúng số lượng.</li>
              <li>Đúng kích thước.</li>
              <li>Đúng loại ảnh.</li>
              <li>Tình trạng bao bì.</li>
              <li>Tình trạng ảnh in.</li>
              <li>Các dấu hiệu hư hỏng do vận chuyển.</li>
            </ul>
            <p className="mb-4">Nếu phát hiện vấn đề, khách hàng nên:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chụp ảnh sản phẩm.</li>
              <li>Chụp ảnh bao bì nếu có hư hỏng.</li>
              <li>Ghi nhận tình trạng khi nhận.</li>
              <li>Liên hệ PixaID sớm nhất có thể.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">11. Sản phẩm bị hư hỏng trong quá trình vận chuyển</h3>
            <p className="mb-4">Nếu ảnh in bị:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Rách.</li>
              <li>Nhàu.</li>
              <li>Ướt.</li>
              <li>Cong nghiêm trọng.</li>
              <li>Hư hỏng.</li>
              <li>Không thể sử dụng do vận chuyển.</li>
            </ul>
            <p className="mb-4">Khách hàng vui lòng gửi thông tin và hình ảnh bằng chứng cho PixaID.</p>
            <p className="mb-4">Sau khi xác minh, PixaID có thể hỗ trợ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>In lại sản phẩm.</li>
              <li>Gửi sản phẩm thay thế.</li>
              <li>Hoàn tiền một phần.</li>
              <li>Hoàn tiền toàn bộ trong trường hợp phù hợp.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">12. Giao sai sản phẩm hoặc sai thông tin</h3>
            <p className="mb-4">Nếu PixaID giao:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Sai loại ảnh.</li>
              <li>Sai kích thước.</li>
              <li>Sai số lượng.</li>
              <li>Sai sản phẩm.</li>
              <li>Sai thông tin do lỗi xử lý đơn hàng.</li>
            </ul>
            <p className="mb-4">PixaID sẽ kiểm tra và hỗ trợ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Gửi lại sản phẩm đúng.</li>
              <li>In lại miễn phí.</li>
              <li>Thu hồi sản phẩm nếu cần.</li>
              <li>Hoàn tiền theo chính sách áp dụng.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">13. Thời gian giao hàng bị chậm</h3>
            <p className="mb-4">Thời gian giao hàng có thể bị ảnh hưởng bởi:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cao điểm đơn hàng.</li>
              <li>Ngày lễ, Tết.</li>
              <li>Thời tiết.</li>
              <li>Sự cố vận chuyển.</li>
              <li>Địa chỉ vùng xa.</li>
              <li>Sự cố hệ thống.</li>
              <li>Các nguyên nhân bất khả kháng.</li>
            </ul>
            <p className="mb-4">PixaID sẽ cố gắng cập nhật tình trạng đơn hàng và hỗ trợ khách hàng khi phát sinh chậm trễ đáng kể.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">14. Nhận ảnh kỹ thuật số</h3>
            <p className="mb-4">Đối với ảnh kỹ thuật số:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Khách hàng nhận ảnh sau khi đơn hàng hoàn tất.</li>
              <li>Liên kết tải ảnh có thể có thời hạn.</li>
              <li>Khách hàng nên tải xuống và lưu giữ ảnh ngay sau khi nhận.</li>
              <li>PixaID không đảm bảo khả năng khôi phục ảnh sau khi dữ liệu đã hết thời hạn lưu trữ theo chính sách.</li>
            </ul>
            <p className="mb-4">Nếu không nhận được ảnh, khách hàng vui lòng liên hệ: <a href="mailto:support@pixaid.vn" className="text-blue-600 hover:underline">support@pixaid.vn</a></p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">15. Thay đổi thông tin giao hàng</h3>
            <p className="mb-4">Khách hàng có thể yêu cầu thay đổi địa chỉ trước khi đơn hàng được bàn giao cho đơn vị vận chuyển.</p>
            <p className="mb-4">Sau khi đơn hàng đã được bàn giao, việc thay đổi địa chỉ phụ thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Khả năng hỗ trợ của đơn vị vận chuyển.</li>
              <li>Trạng thái đơn hàng.</li>
              <li>Chi phí phát sinh.</li>
              <li>Khả năng xử lý thực tế.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">16. Hủy đơn hàng liên quan đến giao nhận</h3>
            <p className="mb-4">Việc hủy đơn hàng được thực hiện theo: <strong className="font-semibold text-[#1f2937]">Chính sách hoàn tiền của PixaID</strong></p>
            <p className="mb-4">Đối với đơn hàng đã in hoặc đã bàn giao vận chuyển, việc hủy có thể bị giới hạn tùy theo tình trạng thực tế.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">17. Trách nhiệm của PixaID</h3>
            <p className="mb-4">PixaID có trách nhiệm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xử lý đơn hàng theo thông tin đã xác nhận.</li>
              <li>In ảnh đúng thông số đã đặt trong phạm vi dịch vụ.</li>
              <li>Đóng gói sản phẩm phù hợp.</li>
              <li>Bàn giao cho đơn vị vận chuyển.</li>
              <li>Cung cấp thông tin giao hàng khi có.</li>
              <li>Hỗ trợ xử lý vấn đề phát sinh thuộc phạm vi trách nhiệm.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">18. Trách nhiệm của khách hàng</h3>
            <p className="mb-4">Khách hàng có trách nhiệm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cung cấp địa chỉ chính xác.</li>
              <li>Đảm bảo có người nhận hàng.</li>
              <li>Kiểm tra thông tin trước khi đặt.</li>
              <li>Theo dõi trạng thái đơn hàng.</li>
              <li>Phối hợp khi đơn vị vận chuyển liên hệ.</li>
              <li>Kiểm tra sản phẩm khi nhận.</li>
              <li>Thông báo sớm nếu có vấn đề.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">19. Trường hợp bất khả kháng</h3>
            <p className="mb-4">PixaID không chịu trách nhiệm đối với sự chậm trễ do các sự kiện ngoài khả năng kiểm soát hợp lý, bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thiên tai.</li>
              <li>Dịch bệnh.</li>
              <li>Hỏa hoạn.</li>
              <li>Lũ lụt.</li>
              <li>Sự cố hạ tầng.</li>
              <li>Gián đoạn mạng diện rộng.</li>
              <li>Sự cố vận chuyển.</li>
              <li>Quy định hoặc hạn chế từ cơ quan có thẩm quyền.</li>
              <li>Các sự kiện bất khả kháng khác.</li>
            </ul>
            <p className="mb-4">PixaID sẽ cố gắng thông báo và hỗ trợ khách hàng trong khả năng thực tế.</p>
          </div>
        ) : currentPath === '/chinh-sach-khieu-nai' ? (
          <div className="text-[#333333] text-[15px] md:text-[16px] leading-[1.6]">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6 text-[#1f2937]">CHÍNH SÁCH KHIẾU NẠI</h2>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Cập nhật lần cuối:</strong> 18/09/2026</p>
            <p className="mb-4">PixaID luôn nỗ lực cung cấp dịch vụ xử lý ảnh hồ sơ chính xác, minh bạch và chuyên nghiệp. Chúng tôi tôn trọng quyền phản ánh, khiếu nại của khách hàng và cam kết tiếp nhận, xem xét các vấn đề phát sinh trong quá trình sử dụng dịch vụ một cách thiện chí, công bằng và có trách nhiệm.</p>
            <p className="mb-4">Chính sách này quy định quy trình tiếp nhận, xử lý và phản hồi khiếu nại liên quan đến dịch vụ, chất lượng ảnh, đơn hàng, thanh toán, giao nhận và các vấn đề khác phát sinh tại pixaid.vn.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">1. Phạm vi áp dụng</h3>
            <p className="mb-4">Chính sách áp dụng đối với các khiếu nại liên quan đến:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chất lượng ảnh kỹ thuật số.</li>
              <li>Kết quả xử lý ảnh AI.</li>
              <li>Sai kích thước hoặc tỷ lệ ảnh.</li>
              <li>Sai loại dịch vụ.</li>
              <li>Ảnh không đúng yêu cầu đã đặt.</li>
              <li>Vấn đề kiểm duyệt ảnh.</li>
              <li>Thanh toán.</li>
              <li>Hoàn tiền.</li>
              <li>Giao nhận ảnh in.</li>
              <li>Sản phẩm bị hư hỏng.</li>
              <li>Thông tin đơn hàng.</li>
              <li>Dữ liệu cá nhân và quyền riêng tư.</li>
              <li>Hành vi sử dụng dịch vụ.</li>
              <li>Các vấn đề khác liên quan đến PixaID.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">2. Nguyên tắc xử lý khiếu nại</h3>
            <p className="mb-4">PixaID tiếp nhận và xử lý khiếu nại theo các nguyên tắc:</p>

            <p className="mb-2 font-semibold text-[#1f2937]">2.1. Minh bạch</p>
            <p className="mb-4">Thông tin khiếu nại được xem xét dựa trên dữ liệu đơn hàng và tình trạng thực tế.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">2.2. Công bằng</p>
            <p className="mb-4">Mỗi khiếu nại được đánh giá theo nội dung cụ thể, không phân biệt khách hàng.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">2.3. Bảo mật</p>
            <p className="mb-4">Thông tin người khiếu nại chỉ được sử dụng trong phạm vi cần thiết để xử lý vụ việc.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">2.4. Thiện chí</p>
            <p className="mb-4">PixaID ưu tiên tìm kiếm giải pháp hợp lý nhằm bảo vệ quyền lợi khách hàng và duy trì chất lượng dịch vụ.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">2.5. Có căn cứ</p>
            <p className="mb-4">Kết quả xử lý dựa trên thông tin, bằng chứng và chính sách áp dụng, không chỉ dựa trên nhận định một phía.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">3. Các trường hợp có thể gửi khiếu nại</h3>
            <p className="mb-4">Khách hàng có thể gửi khiếu nại khi phát hiện:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Ảnh không đúng kích thước đã chọn.</li>
              <li>Ảnh bị lỗi kỹ thuật.</li>
              <li>Ảnh bị sai thông tin đơn hàng.</li>
              <li>Kết quả xử lý không đúng yêu cầu.</li>
              <li>Không nhận được ảnh sau khi thanh toán.</li>
              <li>Bị trừ tiền nhưng đơn hàng chưa cập nhật.</li>
              <li>Đơn hàng giao chậm bất thường.</li>
              <li>Sản phẩm in bị hư hỏng.</li>
              <li>Nhận sai sản phẩm.</li>
              <li>Không nhận được phản hồi hỗ trợ.</li>
              <li>Phát sinh vấn đề về dữ liệu cá nhân.</li>
              <li>Các vấn đề khác liên quan đến dịch vụ.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">4. Kênh tiếp nhận khiếu nại</h3>
            <p className="mb-4">Khách hàng có thể gửi khiếu nại thông qua:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Email hỗ trợ chính thức</p>
            <p className="mb-4"><a href="mailto:support@pixaid.vn" className="text-blue-600 hover:underline">support@pixaid.vn</a></p>

            <p className="mb-2 font-semibold text-[#1f2937]">Tiêu đề email đề xuất</p>
            <p className="mb-4">Khiếu nại dịch vụ – [Mã đơn hàng]</p>

            <p className="mb-4">Trong trường hợp cần thiết, PixaID có thể công bố thêm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Form khiếu nại trực tuyến.</li>
              <li>Khu vực hỗ trợ trên website.</li>
              <li>Kênh liên hệ chính thức khác.</li>
            </ul>
            <p className="mb-4">PixaID không khuyến khích khách hàng gửi thông tin nhạy cảm công khai trên mạng xã hội hoặc các kênh không chính thức.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">5. Thông tin cần cung cấp khi khiếu nại</h3>
            <p className="mb-4">Để được xử lý nhanh chóng, khách hàng nên cung cấp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ tên.</li>
              <li>Email hoặc số điện thoại đã sử dụng.</li>
              <li>Mã đơn hàng.</li>
              <li>Thời gian đặt hàng.</li>
              <li>Loại dịch vụ.</li>
              <li>Nội dung khiếu nại.</li>
              <li>Mô tả vấn đề cụ thể.</li>
              <li>Hình ảnh hoặc bằng chứng liên quan nếu có.</li>
              <li>Mong muốn giải quyết của khách hàng.</li>
            </ul>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Ví dụ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Yêu cầu xử lý lại ảnh.</li>
              <li>Yêu cầu in lại.</li>
              <li>Yêu cầu kiểm tra thanh toán.</li>
              <li>Yêu cầu hoàn tiền.</li>
              <li>Yêu cầu giải thích kết quả.</li>
              <li>Yêu cầu kiểm tra dữ liệu.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">6. Quy trình xử lý khiếu nại</h3>
            <p className="mb-4">PixaID áp dụng quy trình gồm các bước:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Bước 1: Tiếp nhận</p>
            <p className="mb-4">Ghi nhận nội dung khiếu nại và thông tin liên quan.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 2: Xác nhận</p>
            <p className="mb-4">Xác nhận đã nhận được khiếu nại nếu thông tin liên hệ hợp lệ.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 3: Xác minh</p>
            <p className="mb-4">Kiểm tra:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mã đơn hàng.</li>
              <li>Lịch sử xử lý.</li>
              <li>Trạng thái thanh toán.</li>
              <li>Hình ảnh kết quả.</li>
              <li>Thông tin giao nhận.</li>
              <li>Các dữ liệu liên quan.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 4: Đánh giá</p>
            <p className="mb-4">Xác định nguyên nhân có thể thuộc:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Lỗi kỹ thuật.</li>
              <li>Lỗi xử lý của PixaID.</li>
              <li>Lỗi thông tin do khách hàng.</li>
              <li>Vấn đề từ đơn vị vận chuyển.</li>
              <li>Vấn đề từ bên thứ ba.</li>
              <li>Trường hợp ngoài phạm vi trách nhiệm.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 5: Đề xuất giải pháp</p>
            <p className="mb-4">Tùy trường hợp, PixaID có thể:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Giải thích thông tin.</li>
              <li>Chỉnh sửa ảnh miễn phí.</li>
              <li>Xử lý lại đơn hàng.</li>
              <li>In lại sản phẩm.</li>
              <li>Hoàn tiền.</li>
              <li>Hỗ trợ một phần chi phí.</li>
              <li>Đề xuất phương án khác phù hợp.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 6: Thông báo kết quả</p>
            <p className="mb-4">PixaID phản hồi kết quả xử lý qua email hoặc kênh liên hệ phù hợp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">7. Thời gian phản hồi khiếu nại</h3>
            <p className="mb-4">PixaID cố gắng:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xác nhận tiếp nhận trong thời gian hợp lý.</li>
              <li>Phản hồi các khiếu nại thông thường trong vòng 03–07 ngày làm việc.</li>
              <li>Đối với vụ việc phức tạp, cần xác minh với bên thứ ba hoặc đơn vị vận chuyển, thời gian xử lý có thể kéo dài hơn.</li>
            </ul>
            <p className="mb-4">Nếu cần thêm thời gian, PixaID sẽ cố gắng thông báo cho khách hàng về tình trạng xử lý.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">8. Khiếu nại liên quan đến chất lượng ảnh</h3>
            <p className="mb-4">Đối với khiếu nại về ảnh, khách hàng nên cung cấp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mã đơn hàng.</li>
              <li>Ảnh kết quả nhận được.</li>
              <li>Loại ảnh đã đặt.</li>
              <li>Tiêu chuẩn hoặc kích thước đã chọn.</li>
              <li>Mô tả lỗi cụ thể.</li>
              <li>Nếu có, bằng chứng ảnh bị từ chối.</li>
            </ul>
            <p className="mb-4">PixaID sẽ kiểm tra để xác định vấn đề có thuộc phạm vi dịch vụ đã công bố hay không.</p>
            <p className="mb-4">Trong trường hợp phù hợp, PixaID có thể:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chỉnh sửa lại ảnh.</li>
              <li>Xử lý lại ảnh.</li>
              <li>Hỗ trợ thay thế kết quả.</li>
              <li>Hoàn tiền theo Chính sách hoàn tiền.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">9. Khiếu nại liên quan đến thanh toán</h3>
            <p className="mb-4">Nếu khách hàng gặp vấn đề như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Đã bị trừ tiền nhưng chưa có đơn hàng.</li>
              <li>Thanh toán trùng.</li>
              <li>Thanh toán sai số tiền.</li>
              <li>Giao dịch đang chờ.</li>
              <li>Không nhận được xác nhận thanh toán.</li>
            </ul>
            <p className="mb-4">Vui lòng cung cấp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mã giao dịch.</li>
              <li>Thời gian thanh toán.</li>
              <li>Số tiền.</li>
              <li>Phương thức thanh toán.</li>
              <li>Mã đơn hàng nếu có.</li>
            </ul>
            <p className="mb-4">PixaID sẽ phối hợp kiểm tra với hệ thống thanh toán khi cần thiết.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">10. Khiếu nại liên quan đến giao nhận</h3>
            <p className="mb-4">Đối với ảnh in, khách hàng có thể khiếu nại nếu:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Chưa nhận được hàng.</li>
              <li>Nhận sai sản phẩm.</li>
              <li>Sản phẩm bị hư hỏng.</li>
              <li>Sai số lượng.</li>
              <li>Sai kích thước.</li>
              <li>Giao hàng chậm bất thường.</li>
            </ul>
            <p className="mb-4">Khách hàng nên cung cấp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mã đơn hàng.</li>
              <li>Mã vận đơn nếu có.</li>
              <li>Hình ảnh sản phẩm.</li>
              <li>Hình ảnh bao bì.</li>
              <li>Thông tin thời điểm nhận hàng.</li>
              <li>Mô tả vấn đề.</li>
            </ul>
            <p className="mb-4">PixaID sẽ kiểm tra với đơn vị vận chuyển hoặc bộ phận xử lý đơn hàng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">11. Khiếu nại liên quan đến dữ liệu cá nhân</h3>
            <p className="mb-4">Nếu khách hàng nghi ngờ:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Dữ liệu bị truy cập trái phép.</li>
              <li>Ảnh bị sử dụng ngoài mục đích.</li>
              <li>Không thể yêu cầu xóa dữ liệu.</li>
              <li>Có vấn đề liên quan đến quyền riêng tư.</li>
              <li>Dữ liệu bị xử lý không đúng chính sách.</li>
            </ul>
            <p className="mb-4">Khách hàng có thể liên hệ trực tiếp: <a href="mailto:support@pixaid.vn" className="text-blue-600 hover:underline">support@pixaid.vn</a></p>
            <p className="mb-4">Các khiếu nại liên quan đến dữ liệu sẽ được chuyển đến bộ phận có trách nhiệm để kiểm tra và xử lý phù hợp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">12. Bằng chứng và xác minh</h3>
            <p className="mb-4">Để đảm bảo xử lý chính xác, PixaID có thể yêu cầu:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mã đơn hàng.</li>
              <li>Ảnh chụp màn hình.</li>
              <li>Email xác nhận.</li>
              <li>Mã giao dịch.</li>
              <li>Ảnh sản phẩm.</li>
              <li>Thông tin vận chuyển.</li>
              <li>Các tài liệu liên quan.</li>
            </ul>
            <p className="mb-4">Khách hàng không nên gửi:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mật khẩu ngân hàng.</li>
              <li>Mã OTP.</li>
              <li>Mã PIN.</li>
              <li>Mật khẩu tài khoản.</li>
              <li>Thông tin thanh toán không cần thiết.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">13. Kết quả xử lý khiếu nại</h3>
            <p className="mb-4">Sau khi xem xét, PixaID có thể đưa ra một trong các kết quả:</p>

            <p className="mb-2 font-semibold text-[#1f2937]">13.1. Khiếu nại được chấp nhận</p>
            <p className="mb-4">PixaID thực hiện giải pháp phù hợp theo chính sách.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">13.2. Khiếu nại được chấp nhận một phần</p>
            <p className="mb-4">PixaID hỗ trợ trong phạm vi trách nhiệm hoặc mức độ ảnh hưởng thực tế.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">13.3. Cần bổ sung thông tin</p>
            <p className="mb-4">PixaID yêu cầu thêm bằng chứng hoặc thông tin để xác minh.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">13.4. Khiếu nại không đủ điều kiện</p>
            <p className="mb-4">PixaID giải thích lý do dựa trên chính sách và tình trạng thực tế.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">14. Khiếu nại lại hoặc yêu cầu xem xét bổ sung</h3>
            <p className="mb-4">Nếu khách hàng không đồng ý với kết quả xử lý, khách hàng có thể gửi yêu cầu xem xét bổ sung qua email.</p>
            <p className="mb-4">Nội dung nên bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mã khiếu nại hoặc mã đơn hàng.</li>
              <li>Kết quả xử lý trước đó.</li>
              <li>Lý do không đồng ý.</li>
              <li>Thông tin hoặc bằng chứng bổ sung.</li>
              <li>Mong muốn giải quyết.</li>
            </ul>
            <p className="mb-4">PixaID sẽ xem xét lại khi có thông tin mới hoặc căn cứ hợp lý.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">15. Các trường hợp có thể từ chối xử lý</h3>
            <p className="mb-4">PixaID có thể từ chối hoặc hạn chế xử lý khiếu nại nếu:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Không có thông tin đủ để xác minh.</li>
              <li>Nội dung không liên quan đến dịch vụ.</li>
              <li>Có dấu hiệu giả mạo hoặc gian lận.</li>
              <li>Sử dụng ngôn ngữ đe dọa, xúc phạm nghiêm trọng.</li>
              <li>Gửi lặp lại nhiều lần nhưng không có thông tin mới.</li>
              <li>Yêu cầu trái pháp luật.</li>
              <li>Yêu cầu vượt ngoài phạm vi trách nhiệm của PixaID.</li>
            </ul>
            <p className="mb-4">Việc từ chối xử lý không ảnh hưởng đến quyền gửi khiếu nại hợp pháp của khách hàng theo quy định áp dụng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">16. Bảo mật thông tin khiếu nại</h3>
            <p className="mb-4">PixaID chỉ sử dụng thông tin khiếu nại trong phạm vi cần thiết để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xác minh vụ việc.</li>
              <li>Xử lý đơn hàng.</li>
              <li>Liên hệ khách hàng.</li>
              <li>Phối hợp với nhà cung cấp liên quan.</li>
              <li>Giải quyết tranh chấp.</li>
            </ul>
            <p className="mb-4">Thông tin khiếu nại được xử lý theo Chính sách bảo mật và Chính sách dữ liệu cá nhân của PixaID.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">17. Trách nhiệm của khách hàng</h3>
            <p className="mb-4">Khách hàng có trách nhiệm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Cung cấp thông tin trung thực.</li>
              <li>Không giả mạo bằng chứng.</li>
              <li>Không lợi dụng chính sách khiếu nại.</li>
              <li>Không gửi thông tin nhạy cảm công khai.</li>
              <li>Phối hợp xác minh.</li>
              <li>Tôn trọng quá trình xử lý.</li>
              <li>Không tự ý công bố thông tin cá nhân của bên khác.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">18. Thay đổi chính sách khiếu nại</h3>
            <p className="mb-4">PixaID có thể cập nhật chính sách này để phù hợp với:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thay đổi dịch vụ.</li>
              <li>Thay đổi quy trình hỗ trợ.</li>
              <li>Thay đổi phương thức liên hệ.</li>
              <li>Thay đổi quy định pháp luật.</li>
              <li>Cải thiện chất lượng chăm sóc khách hàng.</li>
            </ul>
            <p className="mb-4">Phiên bản mới nhất sẽ được công bố trên website.</p>
          </div>
        ) : currentPath === '/bao-cao' ? (
          <div className="text-[#333333] text-[15px] md:text-[16px] leading-[1.6]">
            <h2 className="text-2xl md:text-[28px] font-semibold mb-6 text-[#1f2937]">BÁO CÁO VI PHẠM</h2>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">Cập nhật lần cuối:</strong> 18/09/2026</p>
            <p className="mb-4">PixaID cam kết duy trì một môi trường sử dụng dịch vụ an toàn, minh bạch và tôn trọng quyền riêng tư, quyền sở hữu trí tuệ cũng như các quy định pháp luật có liên quan.</p>
            <p className="mb-4">Trang Báo cáo vi phạm cho phép người dùng gửi thông tin về các nội dung, hành vi hoặc hoạt động có dấu hiệu vi phạm Điều khoản sử dụng, Chính sách bảo mật, quyền sở hữu trí tuệ hoặc quy định pháp luật khi sử dụng dịch vụ PixaID.</p>
            <p className="mb-4">Chúng tôi khuyến khích người dùng báo cáo các vấn đề một cách trung thực, có căn cứ và thiện chí để PixaID có thể kiểm tra, xử lý phù hợp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">1. Những vấn đề có thể báo cáo</h3>
            <p className="mb-4">Bạn có thể gửi báo cáo nếu phát hiện:</p>

            <p className="mb-2 font-semibold text-[#1f2937]">1.1. Sử dụng dịch vụ trái phép</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Sử dụng PixaID cho mục đích bất hợp pháp.</li>
              <li>Sử dụng hệ thống để thực hiện hành vi gian lận.</li>
              <li>Sử dụng dịch vụ nhằm giả mạo giấy tờ.</li>
              <li>Sử dụng dịch vụ để lừa đảo hoặc gây thiệt hại cho người khác.</li>
              <li>Sử dụng hệ thống trái với Điều khoản sử dụng.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">1.2. Vi phạm quyền riêng tư</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tải lên hình ảnh của người khác mà không có quyền phù hợp.</li>
              <li>Sử dụng hoặc xử lý ảnh cá nhân trái phép.</li>
              <li>Chia sẻ dữ liệu cá nhân của người khác.</li>
              <li>Sử dụng hình ảnh nhằm xâm phạm đời tư.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">1.3. Vi phạm quyền sở hữu trí tuệ</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Sử dụng hình ảnh có bản quyền trái phép.</li>
              <li>Sao chép nội dung website PixaID.</li>
              <li>Sử dụng logo, thương hiệu hoặc tài sản thương hiệu trái phép.</li>
              <li>Phân phối lại sản phẩm hoặc nội dung của PixaID mà không được phép.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">1.4. Lạm dụng hệ thống</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Tự động gửi quá nhiều yêu cầu gây ảnh hưởng hệ thống.</li>
              <li>Cố gắng truy cập trái phép.</li>
              <li>Khai thác lỗ hổng bảo mật.</li>
              <li>Sử dụng bot hoặc công cụ tự động trái phép.</li>
              <li>Can thiệp vào hoạt động bình thường của website.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">1.5. Nội dung không phù hợp</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Nội dung bất hợp pháp.</li>
              <li>Nội dung xâm phạm quyền của người khác.</li>
              <li>Nội dung có dấu hiệu lừa đảo.</li>
              <li>Nội dung vi phạm chính sách nền tảng.</li>
              <li>Các nội dung khác cần được PixaID kiểm tra.</li>
            </ul>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">2. Ai có thể gửi báo cáo?</h3>
            <p className="mb-4">Bất kỳ cá nhân hoặc tổ chức nào phát hiện vấn đề liên quan đến hoạt động trên PixaID đều có thể gửi báo cáo, bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Người dùng dịch vụ.</li>
              <li>Chủ sở hữu hình ảnh hoặc nội dung.</li>
              <li>Chủ sở hữu quyền sở hữu trí tuệ.</li>
              <li>Người bị ảnh hưởng.</li>
              <li>Đối tác.</li>
              <li>Cá nhân phát hiện hành vi đáng ngờ.</li>
              <li>Cơ quan hoặc tổ chức có thẩm quyền.</li>
            </ul>
            <p className="mb-4">Bạn không nhất thiết phải là khách hàng của PixaID để gửi báo cáo.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">3. Kênh tiếp nhận báo cáo</h3>
            <p className="mb-4">Báo cáo vi phạm được tiếp nhận qua:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Email chính thức</p>
            <p className="mb-4"><a href="mailto:support@pixaid.vn" className="text-blue-600 hover:underline">support@pixaid.vn</a></p>

            <p className="mb-2 font-semibold text-[#1f2937]">Tiêu đề email đề xuất</p>
            <p className="mb-4">Báo cáo vi phạm – [Nội dung báo cáo]</p>
            
            <p className="mb-4">PixaID có thể bổ sung biểu mẫu báo cáo trực tuyến hoặc các kênh liên hệ chính thức khác trong tương lai.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">4. Thông tin cần cung cấp</h3>
            <p className="mb-4">Để PixaID có thể kiểm tra hiệu quả, báo cáo nên bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ tên người báo cáo.</li>
              <li>Email liên hệ.</li>
              <li>Nội dung hoặc hành vi bị báo cáo.</li>
              <li>Đường dẫn liên quan nếu có.</li>
              <li>Mã đơn hàng hoặc mã giao dịch nếu liên quan.</li>
              <li>Thời gian phát hiện.</li>
              <li>Mô tả chi tiết vấn đề.</li>
              <li>Bằng chứng liên quan nếu có.</li>
              <li>Mối quan hệ của người báo cáo với nội dung hoặc vụ việc.</li>
              <li>Biện pháp xử lý mà người báo cáo đề nghị, nếu có.</li>
            </ul>
            <p className="mb-4">Không gửi mật khẩu, mã OTP, thông tin ngân hàng hoặc dữ liệu nhạy cảm không cần thiết.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">5. Quy trình xử lý báo cáo</h3>
            <p className="mb-4">PixaID có thể thực hiện quy trình sau:</p>
            
            <p className="mb-2 font-semibold text-[#1f2937]">Bước 1: Tiếp nhận báo cáo</p>
            <p className="mb-4">Ghi nhận thông tin và tài liệu được cung cấp.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 2: Kiểm tra sơ bộ</p>
            <p className="mb-4">Đánh giá xem báo cáo có đủ thông tin để tiến hành xác minh hay không.</p>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 3: Xác minh</p>
            <p className="mb-4">PixaID có thể kiểm tra:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Nhật ký hệ thống.</li>
              <li>Nội dung liên quan.</li>
              <li>Thông tin đơn hàng.</li>
              <li>Hoạt động tài khoản.</li>
              <li>Bằng chứng được cung cấp.</li>
              <li>Các nguồn thông tin liên quan.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 4: Đánh giá</p>
            <p className="mb-4">Xác định liệu vấn đề có dấu hiệu vi phạm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Điều khoản sử dụng.</li>
              <li>Chính sách của PixaID.</li>
              <li>Quyền sở hữu trí tuệ.</li>
              <li>Quyền riêng tư.</li>
              <li>Quy định pháp luật.</li>
              <li>Quy định của nhà cung cấp dịch vụ liên quan.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 5: Biện pháp xử lý</p>
            <p className="mb-4">Tùy mức độ và tính chất vụ việc, PixaID có thể:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Yêu cầu bổ sung thông tin.</li>
              <li>Gỡ hoặc hạn chế nội dung.</li>
              <li>Tạm ngừng xử lý một yêu cầu.</li>
              <li>Hạn chế tài khoản.</li>
              <li>Tạm khóa tài khoản.</li>
              <li>Chấm dứt quyền sử dụng dịch vụ.</li>
              <li>Xóa dữ liệu vi phạm theo quy định áp dụng.</li>
              <li>Chuyển vụ việc đến bên có thẩm quyền khi cần thiết.</li>
            </ul>

            <p className="mb-2 font-semibold text-[#1f2937]">Bước 6: Phản hồi</p>
            <p className="mb-4">PixaID sẽ phản hồi trong phạm vi thông tin được phép cung cấp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">6. Thời gian xử lý báo cáo</h3>
            <p className="mb-4">PixaID cố gắng xác nhận việc tiếp nhận báo cáo trong thời gian hợp lý.</p>
            <p className="mb-4">Thời gian xử lý phụ thuộc vào:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mức độ nghiêm trọng.</li>
              <li>Tính đầy đủ của thông tin.</li>
              <li>Khả năng xác minh.</li>
              <li>Số lượng báo cáo.</li>
              <li>Việc cần phối hợp với bên thứ ba.</li>
              <li>Yêu cầu pháp lý.</li>
            </ul>
            <p className="mb-4">Các báo cáo phức tạp hoặc liên quan đến bảo mật, quyền riêng tư và pháp luật có thể cần thêm thời gian để xem xét.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">7. Báo cáo vi phạm quyền sở hữu trí tuệ</h3>
            <p className="mb-4">Nếu bạn cho rằng nội dung hoặc tài sản trên PixaID xâm phạm quyền sở hữu trí tuệ của mình, vui lòng cung cấp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Họ tên hoặc tên tổ chức.</li>
              <li>Thông tin liên hệ.</li>
              <li>Mô tả quyền sở hữu bị ảnh hưởng.</li>
              <li>Bằng chứng chứng minh quyền sở hữu nếu có.</li>
              <li>Đường dẫn hoặc vị trí nội dung bị báo cáo.</li>
              <li>Mô tả hành vi vi phạm.</li>
              <li>Cam kết thông tin cung cấp là chính xác.</li>
              <li>Yêu cầu xử lý cụ thể.</li>
            </ul>
            <p className="mb-4">PixaID sẽ xem xét dựa trên thông tin và căn cứ được cung cấp.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">8. Báo cáo vi phạm quyền riêng tư</h3>
            <p className="mb-4">Nếu bạn phát hiện hình ảnh hoặc dữ liệu cá nhân của mình bị sử dụng trái phép trên hệ thống, vui lòng liên hệ ngay: <a href="mailto:support@pixaid.vn" className="text-blue-600 hover:underline">support@pixaid.vn</a></p>
            <p className="mb-4">Nội dung nên bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mô tả dữ liệu liên quan.</li>
              <li>Cách bạn phát hiện vấn đề.</li>
              <li>Đường dẫn hoặc mã tham chiếu nếu có.</li>
              <li>Bằng chứng chứng minh quyền liên quan đến dữ liệu.</li>
              <li>Yêu cầu xử lý.</li>
            </ul>
            <p className="mb-4">PixaID sẽ ưu tiên xem xét các báo cáo có nguy cơ ảnh hưởng đến quyền riêng tư hoặc an toàn dữ liệu cá nhân.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">9. Báo cáo lỗ hổng bảo mật</h3>
            <p className="mb-4">Nếu bạn phát hiện lỗ hổng hoặc vấn đề bảo mật trên PixaID, vui lòng báo cáo riêng qua email: <a href="mailto:support@pixaid.vn" className="text-blue-600 hover:underline">support@pixaid.vn</a></p>
            <p className="mb-4">Khi báo cáo, nên cung cấp:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Mô tả lỗ hổng.</li>
              <li>Các bước tái hiện ở mức cần thiết.</li>
              <li>Phạm vi ảnh hưởng.</li>
              <li>Thời điểm phát hiện.</li>
              <li>Bằng chứng kỹ thuật phù hợp.</li>
              <li>Thông tin liên hệ để trao đổi.</li>
            </ul>
            <p className="mb-4"><strong className="font-semibold text-[#1f2937]">PixaID đề nghị:</strong></p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Không truy cập dữ liệu của người khác.</li>
              <li>Không tải xuống dữ liệu không thuộc quyền của bạn.</li>
              <li>Không phá hoại hệ thống.</li>
              <li>Không thực hiện kiểm thử gây gián đoạn dịch vụ.</li>
              <li>Không công khai lỗ hổng trước khi có cơ hội phối hợp xử lý.</li>
            </ul>
            <p className="mb-4">PixaID có thể liên hệ lại để xác minh và phối hợp khắc phục.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">10. Báo cáo gian lận hoặc lạm dụng</h3>
            <p className="mb-4">Các hành vi có thể được báo cáo bao gồm:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Sử dụng thanh toán trái phép.</li>
              <li>Tạo đơn hàng giả.</li>
              <li>Lợi dụng chính sách hoàn tiền.</li>
              <li>Sử dụng tài khoản giả mạo.</li>
              <li>Tự động hóa gây quá tải hệ thống.</li>
              <li>Cố gắng vượt qua cơ chế bảo vệ.</li>
              <li>Sử dụng dịch vụ cho mục đích lừa đảo.</li>
            </ul>
            <p className="mb-4">PixaID có thể áp dụng biện pháp hạn chế hoặc tạm ngừng tài khoản trong quá trình xác minh nếu cần thiết để bảo vệ hệ thống và người dùng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">11. Báo cáo khẩn cấp</h3>
            <p className="mb-4">Đối với các vấn đề có nguy cơ gây:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thiệt hại nghiêm trọng.</li>
              <li>Rò rỉ dữ liệu cá nhân.</li>
              <li>Xâm phạm quyền riêng tư nghiêm trọng.</li>
              <li>Tấn công hệ thống.</li>
              <li>Gian lận quy mô lớn.</li>
              <li>Nguy cơ ảnh hưởng đến nhiều người dùng.</li>
            </ul>
            <p className="mb-4">Vui lòng ghi rõ trong tiêu đề email: <strong className="font-semibold text-[#1f2937]">[KHẨN CẤP] Báo cáo vi phạm – PixaID</strong></p>
            <p className="mb-4">PixaID sẽ ưu tiên xem xét trong phạm vi khả năng vận hành.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">12. Tính trung thực của báo cáo</h3>
            <p className="mb-4">Người gửi báo cáo cần cung cấp thông tin trung thực và có căn cứ.</p>
            <p className="mb-4">Không được sử dụng cơ chế báo cáo để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Quấy rối người khác.</li>
              <li>Đưa ra cáo buộc sai sự thật.</li>
              <li>Cố tình gây thiệt hại cho người dùng khác.</li>
              <li>Lạm dụng quy trình xử lý.</li>
              <li>Gửi hàng loạt báo cáo không có căn cứ.</li>
            </ul>
            <p className="mb-4">PixaID có thể không xử lý hoặc hạn chế các báo cáo có dấu hiệu lạm dụng.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">13. Bảo mật thông tin người báo cáo</h3>
            <p className="mb-4">PixaID sẽ xử lý thông tin người báo cáo trong phạm vi cần thiết để:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Xác minh vụ việc.</li>
              <li>Liên hệ làm rõ thông tin.</li>
              <li>Phối hợp xử lý.</li>
              <li>Tuân thủ nghĩa vụ pháp lý.</li>
            </ul>
            <p className="mb-4">PixaID không cam kết rằng danh tính người báo cáo luôn được giữ bí mật tuyệt đối trong mọi trường hợp, đặc biệt khi việc cung cấp thông tin là cần thiết theo pháp luật hoặc yêu cầu của cơ quan có thẩm quyền.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">14. Quyết định xử lý</h3>
            <p className="mb-4">PixaID có quyền đánh giá và quyết định biện pháp xử lý phù hợp dựa trên:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Bằng chứng.</li>
              <li>Mức độ vi phạm.</li>
              <li>Lịch sử hoạt động.</li>
              <li>Tác động đến người dùng.</li>
              <li>Quy định áp dụng.</li>
              <li>Khả năng xác minh.</li>
            </ul>
            <p className="mb-4">Việc gửi báo cáo không đảm bảo rằng PixaID sẽ áp dụng một biện pháp cụ thể theo yêu cầu của người báo cáo.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">15. Thông báo kết quả</h3>
            <p className="mb-4">Tùy theo tính chất vụ việc, PixaID có thể thông báo:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Đã tiếp nhận báo cáo.</li>
              <li>Đang xác minh.</li>
              <li>Cần bổ sung thông tin.</li>
              <li>Đã thực hiện biện pháp xử lý phù hợp.</li>
              <li>Không đủ căn cứ để xử lý.</li>
              <li>Không thể cung cấp thêm thông tin vì lý do bảo mật.</li>
            </ul>
            <p className="mb-4">PixaID có thể giới hạn thông tin phản hồi để bảo vệ quyền riêng tư của các bên liên quan.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">16. Báo cáo không thuộc phạm vi này</h3>
            <p className="mb-4">Các vấn đề như:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Đơn hàng bị lỗi.</li>
              <li>Yêu cầu hoàn tiền.</li>
              <li>Thanh toán.</li>
              <li>Giao hàng.</li>
              <li>Chỉnh sửa ảnh.</li>
              <li>Hỗ trợ sử dụng dịch vụ.</li>
            </ul>
            <p className="mb-4">Nên được gửi qua Chính sách khiếu nại hoặc bộ phận hỗ trợ khách hàng thay vì biểu mẫu báo cáo vi phạm.</p>

            <h3 className="text-[18px] md:text-[20px] font-semibold mt-8 mb-3 text-[#1f2937]">17. Thay đổi chính sách</h3>
            <p className="mb-4">PixaID có thể cập nhật chính sách Báo cáo vi phạm để phù hợp với:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1.5">
              <li>Thay đổi hệ thống.</li>
              <li>Thay đổi quy trình xử lý.</li>
              <li>Thay đổi quy định pháp luật.</li>
              <li>Cải thiện an toàn nền tảng.</li>
              <li>Bổ sung kênh tiếp nhận mới.</li>
            </ul>
            <p className="mb-4">Phiên bản mới nhất sẽ được công bố trên website.</p>
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            Nội dung đang được cập nhật...
          </div>
        )}
      </div>
    </div>
  );
}
