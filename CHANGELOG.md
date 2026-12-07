# Changelog

Ghi theo [Keep a Changelog](https://keepachangelog.com/vi/1.1.0/). Phiên bản theo [SemVer](https://semver.org/lang/vi/).

## [0.2.0] - 2026-12-07

### Thêm

- Lộ trình co giãn: số ngày học tính từ ngày bắt đầu tới ngày thi, tối thiểu 30. Từ Ngày 31 là vòng tăng cường 7 ngày lặp lại tới ngày thi.
- Nút dời ngày thi thêm 7 hoặc 14 ngày trên trang Hôm nay khi ngày thi đã qua, hoặc còn 7 ngày mà chưa đủ 650. Cài đặt có thêm nút dời 7, 14, 30 ngày.
- Từ khóa trong lời giải được tô vàng dạ quang.
- Test Vitest cho quy đổi điểm, Leitner, ngày tháng, lộ trình co giãn và chấm bài.
- ESLint, Prettier và lệnh `npm run check`. CI chạy lint, kiểm tra định dạng và test trước khi build.

### Thay đổi

- Bảng màu mới. Thanh bên màu xanh đậm, khối Hôm nay màu xanh mực in, vàng dạ quang cho mục đang chọn. Listening màu xanh, Reading màu cam, câu sai màu đỏ.
- Trang Hôm nay có dải chấm tiến độ từng ngày, mốc thi thử tô cam.
- Biểu đồ có vùng mục tiêu 650, chú thích màu và vạch bắt đầu vòng tăng cường.
- Nội dung mỗi ngày được tải thành một file riêng thay vì gộp vào bundle chính.
- JetBrains Mono chỉ dùng cho phiên âm và đồng hồ, số liệu dùng chữ số đều của Be Vietnam Pro.

### Sửa

- Lộ trình không còn dừng ở Ngày 30 khi ngày thi xa hơn.

## [0.1.0] - 2026-12-06

### Thêm

- Bản đầu tiên: trang Hôm nay, Lộ trình, Ngày học, Làm bài với phiếu OMR, Sổ lỗi, Từ vựng Leitner, Phiếu ETS, Tài liệu và Cài đặt.
- Ngày 1: test chẩn đoán 60 câu đủ 7 part, bài học từ loại, 15 câu luyện Part 5 và 20 từ vựng văn phòng.
- Deploy tự động lên GitHub Pages.

[0.2.0]: https://github.com/NinhAnhTu/toeic650go/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/NinhAnhTu/toeic650go/releases/tag/v0.1.0
