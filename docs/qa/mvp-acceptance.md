# Bảng Nghiệm Thu MVP — Chùa Linh (3D)

**Ngày:** 2026-12-02
**Phiên bản:** MVP Mở rộng (Static Web + NPC + Zoom + Đổi đồ/Tên)

| STT | Hạng mục nghiệm thu | Kết quả | Ghi chú |
|---|---|---|---|
| 1 | `npm run build` (`tsc --noEmit && vite build`) không lỗi | ✅ PASS | Đóng gói `dist/` sạch, 0 lỗi TypeScript |
| 2 | Màn hình tạo nhân vật: nhập tên (≤16 ký tự), 4 trang phục, đổi màu/tóc 3D trực tiếp | ⏳ Manual | Kiểm tra trực quan trên trình duyệt |
| 3 | Nút `👤 Đổi đồ / Tên` trên HUD mở lại bảng chỉnh sửa giữa chừng, giữ nguyên vị trí | ⏳ Manual | Đã tích hợp trong `main.ts` & `setupModal.ts` |
| 4 | 4 Thầy bói NPC tại 4 gian + 4 Khách hành hương NPC đứng trước gian (có va chạm) | ⏳ Manual | Khởi tạo trong `npcManager.ts` |
| 5 | Thu nhỏ / Phóng to góc nhìn (cuộn chuột, chụm 2 ngón, nút `+` / `-` trên HUD) | ⏳ Manual | Giới hạn `2.5` – `8.5` đơn vị trong chùa |
| 6 | 4 gian hoạt động (Xin quẻ, Cân xương, Tarot, Cung hoàng đạo) + gian Tử vi (Giai đoạn 2) | ⏳ Manual | Hoạt ảnh 2–3s, tờ kết quả viền đôi + con dấu đỏ |
| 7 | Lưu lịch sử (`localStorage` + `try/catch`) kèm tên người xem & Chép kết quả (`try/catch`) | ⏳ Manual | Hiển thị `playerName` trong `historyModal.ts` |
| 8 | Giao diện linh đình, tông `#1a0c09`, `#c8372d`, `#e8b04a`, `#f3ead6`, responsive 360px+ | ⏳ Manual | Viền đôi, ánh sáng vàng, câu đối & hạt hương |
