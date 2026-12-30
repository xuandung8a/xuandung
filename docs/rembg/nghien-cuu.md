# Đánh giá rembg cho PixaID — ghi chú nghiên cứu (30/11/2026)

Trạng thái: **mới nghiên cứu tài liệu và kiểm tra mã nguồn. Chưa cài đặt, chưa chạy mô hình nào, chưa có số đo chất lượng hay hiệu suất.**

## 1. Kiến trúc hiện tại

- PixaID là ứng dụng một trang (React, Vite). Không có máy chủ xử lý ảnh.
- Tách nền chạy trên trình duyệt: `@imgly/background-removal` (isnet_fp16, giấy phép AGPL-3.0) trong `aiCutout()` ở `src/features/upload/imageTools.ts`, sau đó tinh chỉnh bằng MediaPipe (`cutoutRefine.ts`).
- Điểm cắm API sau này: chỉ cần thay `aiCutout()`; các bước phía sau nhận canvas đã tách nền.
- Ảnh đầu vào bị thu nhỏ cạnh dài còn 1600 px (`wizard.tsx`, `bitmapToCanvas(bmp, 1600)`). Việc này liên quan yêu cầu 7, không phụ thuộc rembg.
- Nhiều chỗ trên giao diện cam kết ảnh không gửi lên máy chủ (FAQ, bảng giá, bước kiểm tra và xử lý). Đưa ảnh lên VPS thì phải sửa cam kết, hộp đồng ý và chính sách dữ liệu.

## 2. rembg

- Bản mới nhất 2.0.88, giấy phép MIT, Python 3.11 trở lên. Cài CPU: `rembg[cpu]`.
- **Mô hình mặc định là `bria-rmbg`**, README ghi dùng thương mại phải có thỏa thuận trả phí với BRIA. Mã tích hợp phải chỉ định mô hình, không gọi `remove()` trống.
- Mặt nạ được tính ở 320×320 (U2Net) hoặc 1024×1024 (ISNet, BiRefNet) rồi phóng về đúng kích thước ảnh gốc (đã xoay theo EXIF). Kích thước giữ nguyên, nhưng chi tiết viền bị giới hạn bởi độ phân giải của mô hình.
- Có sẵn máy chủ HTTP (`rembg s`) nhận cả URL ảnh; README không nêu xác thực hay giới hạn tải lên. Chưa đọc mã máy chủ.

| Mô hình | Tệp | Dung lượng | Đầu vào |
|---|---|---|---|
| u2net | u2net.onnx | 176,0 MB | 320 |
| u2net_human_seg | u2net_human_seg.onnx | 176,0 MB | 320 |
| isnet-general-use | isnet-general-use.onnx | 178,6 MB | 1024 |
| birefnet-general-lite | BiRefNet-general-bb_swin_v1_tiny-epoch_232.onnx | 224,0 MB | 1024 |
| birefnet-general | BiRefNet-general-epoch_244.onnx | 972,7 MB | 1024 |
| birefnet-portrait | BiRefNet-portrait-epoch_150.onnx | 972,7 MB | 1024 |

Nguồn tải: `https://github.com/danielgatis/rembg/releases/download/v0.0.0/<tên tệp>`

## 3. Giấy phép (đánh giá sơ bộ, không phải tư vấn pháp lý)

| Mô hình | Giấy phép công bố | Dữ liệu huấn luyện và điều khoản | Rủi ro thương mại |
|---|---|---|---|
| birefnet-portrait | MIT (thẻ mô hình) | P3M-10k: thỏa thuận ghi bộ dữ liệu theo MIT, ảnh thuộc chủ sở hữu gốc. TR-humans: thẻ ghi Apache-2.0 | Thấp nhất trong nhóm |
| birefnet-general, general-lite | MIT | Thẻ mô hình ghi huấn luyện trên DIS-TR (thuộc DIS5K); bản general còn dùng thêm P3M | Trung bình đến cao |
| u2net | Kho mã Apache-2.0, trọng số không ghi riêng | DUTS: chú thích "All rights reserved" | Trung bình, chưa rõ |
| isnet-general-use | Kho mã Apache-2.0, trọng số không ghi riêng | DIS5K: chỉ cho nghiên cứu, giáo dục phi thương mại; dùng thương mại phải được tác giả cho phép | Cao |
| u2net_human_seg | Như u2net | Supervisely Persons: phi thương mại (đọc trên trang sao chép datasetninja) | Cao |
| bria-rmbg | Cần thỏa thuận trả phí | — | Không dùng |

Tác giả BiRefNet trả lời rằng theo quan điểm của họ thì dùng trọng số theo MIT được, đồng thời khuyên hỏi thêm chủ các bộ dữ liệu nếu muốn chắc chắn. Đó là ý kiến của tác giả mô hình, không phải cấp phép từ chủ dữ liệu.

Chưa đọc: tệp LICENSE trong từng kho, trang giấy phép gốc của Supervisely.

Nguồn:
- https://github.com/danielgatis/rembg
- https://github.com/xuebinqin/DIS và https://raw.githubusercontent.com/xuebinqin/DIS/main/DIS5K-Dataset-Terms-of-Use.pdf
- https://github.com/xuebinqin/U-2-Net và https://saliencydetection.net/duts/
- https://datasetninja.com/supervisely-persons
- https://huggingface.co/ZhengPeng7/BiRefNet-portrait và https://huggingface.co/ZhengPeng7/BiRefNet/discussions/23
- https://jizhizili.github.io/files/p3m_dataset_agreement/P3M-10k_Dataset_Release_Agreement.pdf
- https://huggingface.co/datasets/schirrmacher/humans

## 4. Máy thử

Intel i7-8650U (4 nhân, 8 luồng), RAM 7,9 GB (lúc kiểm tra còn trống khoảng 1,3 GB), ổ C còn 3,6 GB, ổ D còn 24,9 GB. Chưa có Python. Số đo trên máy này không thay được số đo trên VPS.

Chưa tìm được số liệu RAM tin cậy cho BiRefNet chạy ONNX trên CPU. Tác giả chỉ nói bản đầy đủ tốn khá nhiều RAM ([issue 101](https://github.com/ZhengPeng7/BiRefNet/issues/101)).

## 5. Phương án thử nghiệm đề xuất (chờ duyệt)

1. Cài `uv`, Python 3.12, rembg và mô hình vào `D:\pixaid-rembg`, không đổi PATH hệ thống.
2. Script đo: thời gian nạp, thời gian xử lý, đỉnh RAM cho từng mô hình, mỗi mô hình chạy trong một tiến trình riêng.
3. So sánh trên ảnh thật do chủ dự án cung cấp: bảng ảnh ghép nền trắng, phóng to tóc, tai, cổ, vai, cổ áo. Nếu có ảnh chụp trước phông trơn thì tạo mặt nạ chuẩn để đo sai số.
4. API thử nghiệm riêng trong `services/rembg-api/` (FastAPI): chỉ nhận tệp tải lên, **trả mặt nạ** đúng kích thước ảnh gốc để trình duyệt áp lên ảnh gốc (khuôn mặt giữ nguyên từng điểm ảnh), có khóa truy cập, giới hạn dung lượng, chỉ nghe 127.0.0.1.
5. Không nối vào ứng dụng, không triển khai.
