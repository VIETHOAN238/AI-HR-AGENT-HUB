# AI HR AGENT HUB

Dự án mô phỏng hệ thống quản trị nhân sự AI HR Agent Hub với giao diện văn phòng 3D gồm 5 tầng và 15 phòng ban.

## Cấu trúc thư mục

- `index.html`: Trang chính của website.
- `css/style.css`: Toàn bộ CSS được tách từ file HTML.
- `js/script.js`: JavaScript điều khiển giao diện và mô phỏng.
- `assets/models/`: Nơi lưu mô hình 3D hoặc tài nguyên bổ sung.
- `images/`: Nơi lưu hình ảnh của dự án.

## Chạy thử trên máy tính

Có thể mở `index.html` bằng trình duyệt. Khuyến nghị dùng VS Code với tiện ích Live Server.

## Đưa lên GitHub Pages

1. Tải toàn bộ nội dung thư mục này lên repository GitHub.
2. Vào **Settings → Pages**.
3. Chọn **Deploy from a branch**.
4. Chọn branch `main`, thư mục `/ (root)`, rồi nhấn **Save**.

## Lưu ý

- Tailwind CSS, Three.js, OrbitControls và Google Fonts hiện được tải từ CDN, vì vậy trình duyệt cần có Internet.
- Chức năng trò chuyện Gemini trong mã hiện có biến `apiKey` để trống. Vì lý do bảo mật, không nên đặt khóa API bí mật trực tiếp trong JavaScript công khai trên GitHub. Muốn bật chức năng AI thật, cần cấu hình backend/server riêng để giữ khóa API an toàn.
- Các thư mục `assets/models/` và `images/` hiện được tạo sẵn để bạn bổ sung tài nguyên sau; file HTML gốc không tham chiếu tới file cục bộ nào trong hai thư mục này.
