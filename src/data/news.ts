export interface Article {
  id: number;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
}

export const articles: Article[] = [
  {
    id: 1,
    slug: 'pixaid-chinh-thuc-ra-mat',
    title: 'PixaID chính thức ra mắt',
    date: '18 Tháng 08, 2026',
    excerpt: 'Một cách tiếp cận mới cho việc tạo và kiểm tra ảnh hồ sơ trực tuyến, đơn giản hơn, nhanh hơn và thuận tiện hơn.',
    image: '/pixaid_launch_new.jpg',
    category: 'Giới thiệu',
    content: `
      <p>Hôm nay, chúng tôi tự hào công bố sự ra mắt chính thức của <strong>PixaID</strong> - giải pháp công nghệ tiên phong trong lĩnh vực xử lý và thẩm định ảnh thẻ, ảnh hồ sơ trực tuyến dành cho doanh nghiệp và người dùng cá nhân.</p>
      
      <h3>Vấn đề của những bức ảnh thẻ truyền thống</h3>
      <p>Trong thời đại số hóa mạnh mẽ, việc mở tài khoản ngân hàng (eKYC), nộp hồ sơ xin việc, đăng ký visa hay các thủ tục hành chính trực tuyến đang trở thành tiêu chuẩn. Tuy nhiên, một trở ngại lớn vẫn tồn tại: <strong>Chất lượng của bức ảnh hồ sơ.</strong></p>
      <p>Hàng triệu hồ sơ bị từ chối mỗi năm chỉ vì những lỗi cơ bản trong bức ảnh chân dung: ánh sáng không đều, sai phông nền, tỷ lệ khuôn mặt không đúng chuẩn, hoặc độ phân giải quá thấp. Quá trình gửi đi, bị từ chối, chụp lại và gửi lại gây mất thời gian khổng lồ cho cả người nộp và tổ chức tiếp nhận.</p>

      <h3>PixaID giải quyết bài toán này như thế nào?</h3>
      <p>Chúng tôi xây dựng PixaID không chỉ như một công cụ chỉnh sửa ảnh thông thường. Đây là một hệ thống <strong>kiểm tra độ tuân thủ (compliance check)</strong> được hỗ trợ bởi công nghệ AI tinh vi, giúp tự động nhận diện và phân tích hàng chục thông số của một bức ảnh chân dung trong tích tắc.</p>
      <ul>
        <li><strong>Tách nền hoàn hảo:</strong> Xóa phông nền phức tạp và thay thế bằng các phông nền tiêu chuẩn (trắng, xanh dương) theo đúng yêu cầu của từng loại hồ sơ.</li>
        <li><strong>Tự động căn chỉnh tỷ lệ:</strong> AI sẽ nhận diện khuôn mặt và tự động crop ảnh sao cho tỷ lệ khuôn mặt chiếm đúng % diện tích bức ảnh theo quy định của ICAO hoặc quy định nội bộ doanh nghiệp.</li>
        <li><strong>Cải thiện chất lượng (Enhancement):</strong> Cân bằng sáng, giảm nhiễu, làm nét các chi tiết quan trọng mà không làm sai lệch đặc điểm nhận dạng cốt lõi của người dùng.</li>
      </ul>

      <h3>Tầm nhìn của chúng tôi</h3>
      <p>Khác biệt của chúng tôi không đến từ một đội ngũ đông đảo, mà đến từ sự tập trung cao độ và trách nhiệm tuyệt đối. Mọi thuật toán AI, mọi đường nét giao diện đều được chúng tôi trực tiếp tinh chỉnh và giám sát. Sứ mệnh của PixaID không chỉ là tạo ra sản phẩm tốt, mà là giải quyết đúng vấn đề, mang lại chất lượng tuyệt đối cho từng bức ảnh và sự an tâm tối đa cho người dùng.</p>
      <p>Chào mừng bạn đến với kỷ nguyên mới của ảnh hồ sơ trực tuyến. Chào mừng đến với PixaID.</p>
    `
  },
  {
    id: 2,
    slug: 'anh-the-chuan-khong-chi-la-anh-dep',
    title: 'Ảnh thẻ chuẩn không chỉ là ảnh đẹp',
    date: '12 Tháng 08, 2026',
    excerpt: 'Tìm hiểu những yếu tố phía sau một bức ảnh hồ sơ đạt yêu cầu và vì sao một bức ảnh đẹp chưa chắc đã được chấp nhận.',
    image: '/pixaid_standards_new.jpg',
    category: 'Kiến thức',
    content: `
      <p>Khi chuẩn bị hồ sơ xin việc, hộ chiếu hay nộp tài liệu vào hệ thống eKYC, nhiều người thường có xu hướng chọn những bức ảnh mà họ cho là "đẹp nhất" của mình: một góc mặt nghiêng "thần thánh", nụ cười tươi tắn, hay một bức ảnh được qua các app làm mịn da. Tuy nhiên, <strong>"đẹp" và "chuẩn" là hai khái niệm hoàn toàn khác biệt</strong> trong hệ thống thẩm định ảnh tự động.</p>
      
      <h3>Sự khác biệt cốt lõi</h3>
      <p>Một bức ảnh "đẹp" theo tiêu chuẩn mạng xã hội thường có sự can thiệp của ánh sáng nghệ thuật (tạo bóng khối trên khuôn mặt), bộ lọc màu (filters) và góc chụp nghiêng để tôn đường nét. Ngược lại, một bức ảnh "chuẩn" được thiết kế để máy móc hoặc nhân viên an ninh có thể <strong>xác định danh tính của bạn một cách chính xác nhất</strong>.</p>

      <h3>3 Lỗi phổ biến nhất khiến ảnh bị từ chối</h3>
      <ol>
        <li><strong>Bóng đổ trên khuôn mặt hoặc nền:</strong> Đây là nguyên nhân số một. Ánh sáng không hắt đều từ phía trước sẽ tạo ra bóng mờ dưới cằm, sống mũi hoặc trên phông nền phía sau, gây nhiễu loạn cho hệ thống phân tích nét mặt (Facial Landmark Detection).</li>
        <li><strong>Biểu cảm khuôn mặt:</strong> Nụ cười hở răng có thể làm sai lệch cấu trúc môi và má, khiến thuật toán đánh giá sai sự tương đồng với ảnh trong cơ sở dữ liệu. Biểu cảm trung tính (Neutral expression) luôn là yêu cầu bắt buộc.</li>
        <li><strong>Khoảng cách từ mắt đến mép ảnh (Head size ratio):</strong> Rất nhiều người crop (cắt) ảnh sai tỷ lệ, khiến khuôn mặt quá nhỏ hoặc quá to so với toàn bộ bức ảnh. ICAO quy định chiều dài khuôn mặt (từ cằm đến đỉnh đầu) phải chiếm khoảng 70-80% chiều cao bức ảnh.</li>
      </ol>

      <h3>Ứng dụng AI trong việc chuẩn hóa ảnh</h3>
      <p>Sự khắt khe của các tiêu chuẩn này khiến việc tự chụp ảnh tại nhà bằng điện thoại trở nên rủi ro. Tuy nhiên, sự phát triển của công nghệ Computer Vision đã thay đổi điều đó. Thay vì chỉ bắt lỗi, các công cụ hiện đại như PixaID có khả năng <strong>chủ động can thiệp</strong> để sửa các lỗi tỷ lệ, phông nền hoặc ánh sáng, biến một bức ảnh "chụp vội" thành một bức ảnh tuân thủ nghiêm ngặt mọi tiêu chuẩn pháp lý.</p>
      <p>Việc hiểu rõ sự khác biệt giữa tính thẩm mỹ và tính tuân thủ sẽ giúp bạn tiết kiệm đáng kể thời gian trong các quy trình hành chính tương lai.</p>
    `
  },
  {
    id: 3,
    slug: 'pixaid-hoat-dong-nhu-the-nao',
    title: 'PixaID hoạt động như thế nào?',
    date: '05 Tháng 08, 2026',
    excerpt: 'Từ một bức ảnh chụp tại nhà đến ảnh hồ sơ được xử lý và kiểm tra theo các yêu cầu phù hợp. Khám phá luồng xử lý bên dưới của chúng tôi.',
    image: '/pixaid_pipeline_new.jpg',
    category: 'Công nghệ',
    content: `
      <p>Để biến một bức ảnh chân dung thông thường chụp bằng điện thoại thành một bức ảnh thẻ chuẩn mực, PixaID sử dụng một quy trình xử lý đa tầng (multi-stage pipeline) kết hợp giữa các thuật toán Computer Vision cổ điển và mạng nơ-ron sâu (Deep Neural Networks).</p>
      
      <h3>Giai đoạn 1: Phân tích và Nhận diện (Detection & Analysis)</h3>
      <p>Ngay khi bức ảnh được tải lên, hệ thống không ngay lập tức thay đổi nó. Bước đầu tiên là quá trình "đọc hiểu" bức ảnh. Mô hình AI của chúng tôi sẽ quét để tìm ra 68 điểm đặc trưng (facial landmarks) trên khuôn mặt bạn: từ đuôi mắt, sống mũi, đến khóe miệng và đường viền hàm. Dựa vào các điểm này, hệ thống sẽ đo lường góc nghiêng của đầu (Yaw, Pitch, Roll) để đảm bảo bạn đang nhìn thẳng trực diện vào camera.</p>

      <h3>Giai đoạn 2: Tách nền độ chính xác cao (High-precision Matting)</h3>
      <p>Các công cụ tách nền thông thường thường gặp khó khăn với những chi tiết phức tạp như tóc lòa xòa, vùng viền cổ áo trắng trên phông nền sáng, hoặc môi trường thiếu sáng. PixaID áp dụng thuật toán Alpha Matting thế hệ mới, phân tách mượt mà tiền cảnh và hậu cảnh đến từng điểm ảnh (pixel), đảm bảo mép cắt hoàn hảo tự nhiên khi ghép vào phông nền thẻ chuẩn (Xanh lam hoặc Trắng).</p>

      <h3>Giai đoạn 3: Căn chỉnh Tỷ lệ chuẩn (Smart Crop)</h3>
      <p>Khác biệt lớn nhất của PixaID nằm ở thuật toán Smart Crop. Thay vì cắt ảnh ở khu vực trung tâm một cách mù quáng, hệ thống tính toán chính xác khoảng cách giữa hai đồng tử mắt và đỉnh đầu để áp dụng tỷ lệ vàng của ảnh thẻ/hộ chiếu. Chúng tôi tự động nội suy (nếu cần thiết) hoặc điều chỉnh vùng nhìn (field of view) để tỷ lệ khuôn mặt khớp chính xác tuyệt đối với bộ quy chuẩn ISO/IEC 19794-5.</p>

      <h3>Giai đoạn 4: Hậu kỳ tự nhiên (Natural Retouching & Compliance Check)</h3>
      <p>Bước cuối cùng là tối ưu hóa dải sáng (dynamic range). Hệ thống sẽ cân bằng lại white-balance để màu da tự nhiên, xóa bỏ các vùng đổ bóng gay gắt trên mặt và giảm nhiễu hạt ISO. Tuy nhiên, khác với các ứng dụng làm đẹp ảo, mọi sự can thiệp tại PixaID bị giới hạn nghiêm ngặt bởi <strong>Giao thức Bảo vệ Nhận dạng</strong> - đảm bảo không làm thay đổi các đặc điểm sinh trắc học quan trọng nhất dùng để xác thực định danh (eKYC).</p>
      
      <p>Toàn bộ 4 giai đoạn trên diễn ra hoàn toàn tự động, trực tiếp trên đám mây với độ trễ chưa tới 2 giây, trả lại cho bạn một kết quả chuyên nghiệp và hoàn hảo.</p>
    `
  }
];
