# Chùa Linh — Trải nghiệm hành hương 3D

Ứng dụng web 3D nhập vai xây dựng bằng **Vite + TypeScript + Three.js**, cho phép khách hành hương điều khiển nhân vật Chibi dạo bước trong gian chùa và trải nghiệm các gian **Xin quẻ**, **Cân xương**, **Bói Tarot**, **Cung hoàng đạo** (cùng gian **Tử vi — Giai đoạn 2** đã chuẩn bị sẵn).

## Cách chạy

```bash
npm install
npm run dev
```

Build bản production:

```bash
npm run build
```

## Cấu trúc thư mục

```text
src/
├── scene/          # Không gian nội thất chùa 3D, ánh sáng ACES, đèn lồng, bàn thờ chính
├── characters/     # Nhân vật Chibi (LatheGeometry), 4 trang phục, bảng tên 2 dòng
├── stations/       # 5 gian tương tác & hoạt ảnh (Xin quẻ, Cân xương, Tarot, Hoàng đạo, Tử vi)
├── data/           # Dữ liệu quẻ xăm, bảng cân xương, 22 lá Tarot, 12 cung hoàng đạo
├── ui/             # Màn hình tạo nhân vật, HUD kính mờ + joystick, tờ kết quả, lịch sử
├── utils/          # localStorage (try/catch), clipboard (try/catch), reduced-motion, types
├── styles/         # CSS bảng màu (#1a0c09, #c8372d, #e8b04a, #f3ead6), Georgia serif
└── main.ts         # Điểm khởi chạy vòng lặp render & điều phối luồng người dùng
```

## Hướng dẫn mở rộng dữ liệu

- **Thêm quẻ mới:** Mở `src/data/fortunes.ts`, thêm phần tử vào mảng `items` của chủ đề tương ứng (`tinh-duyen`, `su-nghiep`, `tai-loc`, `suc-khoe`) với `number` (1–99), `title`, `level` (`Thượng cát` | `Trung cát` | `Bình`), `meaning`, `luckyNumber`, `luckyColor`.
- **Đổi bảng Cân xương:** Mở `src/data/can-xuong.ts`, chỉnh sửa các mảng trọng lượng `YEAR_CAN_CHI_WEIGHTS`, `MONTH_WEIGHTS_CHI`, `DAY_WEIGHTS_CHI`, `HOUR_WEIGHTS` (tất cả lưu bằng số nguyên đơn vị *chỉ*, 1 lượng = 10 chỉ) hoặc thay đổi 5 mức luận giải trong `getCanXuongInterpretation`.

## Tài liệu
- [SRS / PRD Chùa Linh](docs/product/chua-linh-srs.md)
- [Tổng kết thực hiện](docs/IMPLEMENTATION_SUMMARY.md)
