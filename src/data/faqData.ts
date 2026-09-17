export type FAQItem = {
  question: string;
  answer: string;
};

export type FAQCategory = {
  id: string;
  name: string;
  items: FAQItem[];
};

export const faqData: FAQCategory[] = [
  {
    id: "ve-pixaid",
    name: "Về PixaID",
    items: [
      {
        question: "PixaID là gì?",
        answer: "PixaID là nền tảng SaaS ứng dụng trí tuệ nhân tạo (AI) giúp bạn tạo ảnh thẻ chuẩn quốc tế ngay tại nhà. Hệ thống tự động xử lý tách nền, căn chỉnh khuôn mặt và tối ưu ánh sáng chỉ trong vài giây."
      },
      {
        question: "PixaID có thể tạo những loại ảnh nào?",
        answer: "PixaID hỗ trợ tạo nhiều loại ảnh thẻ khác nhau như ảnh thẻ tiêu chuẩn (3x4, 4x6), ảnh Visa, Hộ chiếu (Passport) theo chuẩn ICAO, ảnh hồ sơ xin việc và các định dạng chuyên biệt khác tùy theo quốc gia."
      },
      {
        question: "PixaID khác gì so với các ứng dụng chỉnh ảnh thông thường?",
        answer: "Thay vì yêu cầu bạn phải tự cắt ghép thủ công, PixaID sử dụng AI chuyên biệt để tự động hóa toàn bộ quy trình. Hệ thống tự nhận diện khuôn mặt, thay phông nền chuẩn và căn chỉnh tỷ lệ chính xác theo yêu cầu của các cơ quan hành chính."
      },
      {
        question: "Tôi có cần đến tiệm chụp ảnh để tạo ảnh thẻ không?",
        answer: "Không, bạn hoàn toàn có thể tự tạo ảnh thẻ chuyên nghiệp ngay tại nhà. Chỉ cần chụp một bức ảnh bằng điện thoại, tải lên PixaID và AI sẽ xử lý phần còn lại để cho ra kết quả tương đương tiệm chụp ảnh."
      }
    ]
  },
  {
    id: "tao-anh",
    name: "Tạo ảnh",
    items: [
      {
        question: "Tôi cần chuẩn bị ảnh như thế nào để tạo ảnh?",
        answer: "Bạn cần một bức ảnh chụp rõ khuôn mặt, mắt nhìn thẳng, không đeo kính râm hoặc đội mũ. Hãy chụp ở nơi có ánh sáng tốt và ưu tiên sử dụng ánh sáng tự nhiên để đạt chất lượng tốt nhất."
      },
      {
        question: "Có thể chụp ảnh bằng điện thoại không?",
        answer: "Hoàn toàn được. Hầu hết smartphone hiện nay đều có camera đủ sắc nét để chụp ảnh đầu vào. Bạn chỉ cần đảm bảo giữ chắc tay và chụp đủ sáng."
      },
      {
        question: "Ảnh selfie có sử dụng được không?",
        answer: "Có thể, nhưng chúng tôi khuyến khích bạn nhờ người khác chụp bằng camera sau hoặc dùng chân máy. Ảnh selfie thường bị biến dạng ống kính và khó giữ đúng tỷ lệ khuôn mặt so với vai."
      },
      {
        question: "PixaID có tự động xóa và thay đổi phông nền không?",
        answer: "Có. Thuật toán AI của PixaID sẽ tự động nhận diện và xóa bỏ phông nền cũ dù phức tạp đến đâu, sau đó thay thế bằng phông nền xanh hoặc trắng chuẩn quốc tế mà không bị lẹm viền."
      },
      {
        question: "PixaID có thể thay trang phục trong ảnh không?",
        answer: "Có. PixaID cung cấp tính năng thay trang phục tự động (như áo sơ mi, vest) giúp bức ảnh của bạn trở nên lịch sự và trang trọng hơn ngay cả khi bạn mặc đồ thường ngày lúc chụp."
      },
      {
        question: "Mất bao lâu để hoàn thành một ảnh?",
        answer: "Quá trình xử lý ảnh bằng AI trên PixaID diễn ra cực kỳ nhanh chóng. Thông thường, bạn sẽ nhận được kết quả hoàn chỉnh chỉ trong vòng 3 đến 5 giây sau khi tải ảnh lên."
      },
      {
        question: "Tôi có thể chỉnh sửa lại ảnh nếu chưa ưng ý không?",
        answer: "Có. Bạn hoàn toàn có thể thay đổi các tùy chọn như phông nền, trang phục hoặc kích thước và yêu cầu hệ thống tạo lại ảnh cho đến khi đạt được kết quả ưng ý nhất trước khi tải về."
      }
    ]
  },
  {
    id: "tieu-chuan",
    name: "Tiêu chuẩn",
    items: [
      {
        question: "Ảnh PixaID có đạt tiêu chuẩn ảnh thẻ không?",
        answer: "PixaID tối ưu hóa ảnh dựa trên các tiêu chuẩn quốc tế phổ biến (như ICAO đối với hộ chiếu). Tuy nhiên, yêu cầu thực tế có thể khác nhau tùy thuộc vào cơ quan, quốc gia hoặc mục đích sử dụng. Vui lòng kiểm tra lại quy định cụ thể của nơi bạn nộp hồ sơ."
      },
      {
        question: "PixaID kiểm tra những yếu tố nào trong ảnh?",
        answer: "Hệ thống AI sẽ đánh giá chất lượng ảnh dựa trên nhiều yếu tố bao gồm: độ sắc nét, hướng khuôn mặt, biểu cảm, tỷ lệ mắt, và việc có bị che khuất bởi phụ kiện hay không."
      },
      {
        question: "Ảnh có được kiểm tra kích thước và tỷ lệ khuôn mặt không?",
        answer: "Có. AI của chúng tôi sẽ tự động cắt ảnh theo đúng kích thước bạn chọn và căn chỉnh khuôn mặt vào đúng vị trí trung tâm, đảm bảo tỷ lệ giữa khuôn mặt và khung hình tuân thủ các quy định hiện hành."
      },
      {
        question: "PixaID có kiểm tra ánh sáng, phông nền và vị trí khuôn mặt không?",
        answer: "Có. Thuật toán sẽ tự động bù sáng nếu ảnh hơi tối, loại bỏ bóng đổ trên khuôn mặt và đảm bảo phông nền mới hoàn toàn đồng nhất, không có tạp cảnh."
      },
      {
        question: "Ảnh có phù hợp để làm CCCD, hộ chiếu, visa hoặc hồ sơ không?",
        answer: "Ảnh tạo bởi PixaID được thiết kế để đáp ứng các tiêu chuẩn kỹ thuật cao nhất cho hồ sơ hành chính. Dù vậy, chúng tôi không cam kết tuyệt đối mọi ảnh đều được chấp nhận, do quy định kiểm duyệt của mỗi cơ quan có thể thay đổi."
      },
      {
        question: "Nếu ảnh không đạt yêu cầu thì tôi phải làm gì?",
        answer: "Nếu hệ thống báo ảnh đầu vào không đạt chuẩn, bạn nên chụp lại một bức ảnh khác theo đúng hướng dẫn. Hãy chú ý cải thiện ánh sáng và hướng nhìn để AI có thể xử lý tốt nhất."
      },
      {
        question: "PixaID có đảm bảo ảnh được chấp nhận bởi cơ quan tiếp nhận không?",
        answer: "Chúng tôi áp dụng các tiêu chuẩn sinh trắc học khắt khe nhất để tối ưu tỷ lệ đậu. Tuy nhiên, quyền quyết định cuối cùng luôn thuộc về cơ quan tiếp nhận, vì vậy PixaID không thể đảm bảo 100% ảnh sẽ được duyệt trong mọi trường hợp."
      }
    ]
  },
  {
    id: "thanh-toan",
    name: "Thanh toán",
    items: [
      {
        question: "PixaID có miễn phí không?",
        answer: "PixaID cho phép bạn tải ảnh lên và xem trước kết quả hoàn toàn miễn phí. Bạn chỉ phải trả phí khi thực sự hài lòng và muốn tải ảnh chất lượng cao, không có watermark."
      },
      {
        question: "Giá tạo ảnh là bao nhiêu?",
        answer: "Chi phí tạo ảnh thay đổi tùy theo gói dịch vụ và loại ảnh bạn chọn. Mức giá chi tiết luôn được niêm yết minh bạch trên trang thanh toán trước khi bạn xác nhận giao dịch."
      },
      {
        question: "PixaID hỗ trợ những phương thức thanh toán nào?",
        answer: "Chúng tôi hỗ trợ đa dạng các phương thức thanh toán tiện lợi và an toàn bao gồm Thẻ tín dụng/ghi nợ quốc tế (Visa, Mastercard), ví điện tử và chuyển khoản ngân hàng nội địa (QR Code)."
      },
      {
        question: "Thanh toán nhưng không nhận được ảnh thì phải làm gì?",
        answer: "Trong trường hợp giao dịch đã trừ tiền nhưng bạn chưa nhận được file ảnh, vui lòng liên hệ ngay với bộ phận hỗ trợ khách hàng kèm theo mã đơn hàng để được xử lý và cấp lại ảnh trong thời gian sớm nhất."
      },
      {
        question: "Tôi có được hoàn tiền nếu ảnh không đạt tiêu chuẩn không?",
        answer: "PixaID có chính sách bảo vệ quyền lợi khách hàng. Nếu ảnh của bạn bị cơ quan chức năng từ chối vì lỗi kỹ thuật từ hệ thống, bạn có thể gửi yêu cầu kèm theo bằng chứng để được xem xét hoàn tiền 100%."
      }
    ]
  },
  {
    id: "nhan-anh",
    name: "Nhận ảnh",
    items: [
      {
        question: "Sau khi hoàn thành, tôi nhận ảnh bằng cách nào?",
        answer: "Ngay sau khi thanh toán thành công, ảnh của bạn sẽ được hiển thị trên màn hình để tải xuống trực tiếp. Đồng thời, một bản sao cũng sẽ được gửi qua email kèm theo link tải dự phòng."
      },
      {
        question: "Ảnh có thể tải xuống ở độ phân giải cao không?",
        answer: "Có. Tất cả ảnh xuất ra từ PixaID đều đạt chuẩn in ấn ở độ phân giải siêu cao (300 DPI), đảm bảo hình ảnh cực kỳ sắc nét khi in trên giấy ảnh chuyên dụng."
      },
      {
        question: "Tôi có thể sử dụng ảnh để hiện in tại cửa hàng không?",
        answer: "Chắc chắn rồi. PixaID cung cấp định dạng file JPG hoặc PNG tiêu chuẩn kèm theo một bản ghép sẵn (nhiều ảnh trên một tờ A4/10x15cm), rất thuận tiện để mang ra mọi tiệm ảnh để in ngay."
      },
      {
        question: "Ảnh được lưu trong bao lâu?",
        answer: "Để bảo vệ quyền riêng tư, file ảnh của bạn chỉ được lưu trữ tạm thời trên máy chủ tối đa 24 giờ. Sau khoảng thời gian này, dữ liệu sẽ tự động bị xóa vĩnh viễn khỏi hệ thống."
      },
      {
        question: "Tôi có thể tạo lại ảnh sau khi hoàn tất không?",
        answer: "Trong thời gian ảnh còn được lưu trên hệ thống (24 giờ), bạn có thể tải lại ảnh đã thanh toán bao nhiêu lần tùy ý từ lịch sử đơn hàng mà không mất thêm phí."
      }
    ]
  },
  {
    id: "bao-mat",
    name: "Bảo mật",
    items: [
      {
        question: "PixaID có lưu ảnh của tôi không?",
        answer: "Ảnh của bạn chỉ được lưu trữ trên hệ thống trong một khoảng thời gian rất ngắn (tối đa 24h) để phục vụ cho việc xử lý và tải xuống. Sau đó, hệ thống sẽ tiến hành xóa dữ liệu hoàn toàn tự động."
      },
      {
        question: "Ảnh cá nhân có được chia sẻ cho bên thứ ba không?",
        answer: "Không. Chúng tôi cam kết bảo mật tuyệt đối dữ liệu khách hàng. Ảnh và thông tin cá nhân của bạn sẽ không bao giờ được bán, chia sẻ hoặc sử dụng cho bất kỳ mục đích nào khác ngoài việc cung cấp dịch vụ."
      },
      {
        question: "PixaID bảo vệ dữ liệu và ảnh của khách hàng như thế nào?",
        answer: "Toàn bộ dữ liệu truyền tải giữa thiết bị của bạn và máy chủ PixaID đều được mã hóa bằng chuẩn TLS/SSL. Máy chủ của chúng tôi cũng áp dụng các biện pháp bảo mật nhiều lớp để chống lại mọi truy cập trái phép."
      },
      {
        question: "Tôi có thể yêu cầu xóa ảnh và dữ liệu của mình không?",
        answer: "Có. Mặc dù hệ thống sẽ tự động xóa ảnh sau 24h, bạn vẫn có quyền chủ động xóa ảnh ngay lập tức bất cứ lúc nào bằng nút 'Xóa dữ liệu' trong trang quản lý hoặc gửi yêu cầu cho chúng tôi."
      }
    ]
  },
  {
    id: "loi",
    name: "Lỗi",
    items: [
      {
        question: "Tại sao tôi không thể tải ảnh lên?",
        answer: "Vấn đề này thường do định dạng file không được hỗ trợ hoặc dung lượng ảnh quá lớn (vượt quá giới hạn cho phép). Vui lòng đảm bảo ảnh của bạn ở định dạng JPG, PNG và dung lượng dưới 20MB, đồng thời kiểm tra lại kết nối mạng."
      },
      {
        question: "Tại sao AI không nhận diện được khuôn mặt?",
        answer: "AI có thể không nhận diện được nếu ảnh quá tối, bị mờ nhòe, khuôn mặt bị che khuất một phần (bởi tóc, kính râm) hoặc có nhiều hơn một khuôn mặt trong khung hình. Hãy thử lại với một bức ảnh sáng và rõ ràng hơn."
      },
      {
        question: "Tại sao ảnh tạo ra không đúng yêu cầu?",
        answer: "Điều này có thể xảy ra nếu góc chụp ban đầu bị lệch (quá ngửa hoặc cúi), làm AI khó căn chỉnh đúng tỷ lệ. Đảm bảo ảnh gốc chụp thẳng và chất lượng tốt sẽ giúp AI hoạt động chính xác nhất."
      },
      {
        question: "Tôi phải làm gì khi hệ thống gặp lỗi?",
        answer: "Nếu gặp sự cố, bạn hãy thử tải lại trang hoặc xóa bộ nhớ cache trình duyệt. Nếu vấn đề vẫn tiếp diễn, vui lòng tạm ngừng giao dịch và chụp ảnh màn hình lại để gửi cho bộ phận hỗ trợ."
      },
      {
        question: "Tôi có thể liên hệ bộ phận hỗ trợ bằng cách nào?",
        answer: "Đội ngũ CSKH của chúng tôi luôn sẵn sàng hỗ trợ bạn. Bạn có thể liên hệ qua tính năng live chat góc dưới màn hình, gửi form báo lỗi trên website, hoặc gửi email trực tiếp tới địa chỉ support@pixaid.com."
      }
    ]
  }
];
