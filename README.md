# Xin quẻ đầu năm — Đền 3D

Ứng dụng web 3D một file HTML (`index.html`) sử dụng **Three.js**, cho phép người dùng nhập vai nhân vật dạo bước trong sân đền ban đêm, đến bàn thờ lắc ống xăm theo chủ đề, xem/lưu ảnh lá quẻ và theo dõi lịch sử quẻ theo ngày.

## Tính năng (MVP — Giai đoạn 1)
- **Tạo nhân vật (US1):** Nhập tên hiển thị trên đầu nhân vật và chọn 1 trong 4 trang phục (Áo dài đỏ son, Áo dài vàng mai, Áo tứ thân, Trang phục hiện đại).
- **Không gian đền 3D & Điều khiển (US2):** Sân đền ban đêm với cổng đền, 2 cây đèn lồng, bàn thờ có ống xăm, ánh sáng ấm và xử lý va chạm. Hỗ trợ `WASD` / phím mũi tên trên máy tính và joystick ảo trên điện thoại.
- **Tương tác xin quẻ (US3, US4):** Tự động hiện nút **"Lắc ống xăm"** khi lại gần bàn thờ (< 2m), chọn 1 trong 4 chủ đề (Tình duyên, Sự nghiệp, Tài lộc, Sức khỏe — mỗi chủ đề 5 quẻ tiếng Việt), hoạt ảnh cúi/lắc và thẻ xăm rơi ra.
- **Lá quẻ & Lưu ảnh (US5):** Hiển thị số quẻ, tên quẻ, mức độ (`Thượng cát` / `Trung cát` / `Bình`), lời giải, số may mắn, màu hợp, ghi chú *"Chỉ để giải trí"*, nút **"Xin lại"** và **"Lưu ảnh quẻ"** (PNG via Canvas 2D thuần).
- **Lịch sử quẻ (US6):** Lưu theo ngày trong `localStorage` kèm fallback an toàn khi bộ nhớ bị hạn chế.

## Cách chạy
Do `index.html` sử dụng `<script type="module">`, hãy chạy qua một web server cục bộ (không mở trực tiếp qua `file://`):

```bash
# Cách 1: Python
python -m http.server 8000

# Cách 2: Node.js
npx serve .
```

Sau đó mở trình duyệt tại `http://localhost:8000/index.html`.

## Tài liệu
- [User Story](user_story.md)
- [SRS / PRD](docs/product/xin-que-dau-nam-srs.md)
