# Tổng kết Nâng cấp v2 — Chùa Linh & Đại học FPT (3D)

## 1. Các thay đổi đã thực hiện
1. **Giao diện sáng & ấm hơn** ([templeScene.ts](../src/scene/templeScene.ts)):
   - Đổi tường/cột sang đỏ gạch (`#b94735`) và vàng đồng ấm (`#e6ac45`), sàn đá/gỗ sáng hoa văn nhẹ (`#a88462` / `#b6926f`).
   - Tăng `AmbientLight` (`0.78`), `HemisphereLight` (`0.72`), thêm `DirectionalLight` (`1.25`) đổ bóng mềm, nâng `toneMappingExposure = 1.45` và giảm sương mù (`0.0045`).
   - Giới hạn 3 `PointLight` cho đèn lồng + `InstancedMesh` thân đèn lồng để nhẹ máy.
2. **Mở rộng không gian & Tránh che khuất cột** ([templeScene.ts](../src/scene/templeScene.ts), [main.ts](../src/main.ts)):
   - Nâng trần lên `8.4m`, mở rộng gian chùa `26×24m`, giãn khoảng cách cột (`±6.8m`).
   - Tự động làm mờ cột (`opacity -> 0.28`) khi cột nằm giữa camera và nhân vật.
3. **Hệ thống đổi đồ đa dạng 5 tab & Xem trước 360°** ([chibiCharacter.ts](../src/characters/chibiCharacter.ts), [setupModal.ts](../src/ui/setupModal.ts), [storage.ts](../src/utils/storage.ts)):
   - Tách nhân vật thành các phần độc lập: **Tóc** (5 kiểu + 8 màu), **Áo** (10 màu), **Quần** (8 màu), **Phụ kiện** (8 loại: chuỗi hạt, sash, nón lá, khăn đóng, khăn choàng, ngọc bội...), **Màu da** (8 tông).
   - 5 bộ dựng sẵn: *Áo dài*, *Áo tràng*, *Áo bà ba*, *Đồ đi lễ*, *Đồ thường ngày*; nút **Ngẫu nhiên** & **Đặt lại**; kéo xoay **360°**; lưu vào `localStorage` (`try/catch`).
4. **Ngoại cảnh Chùa Linh & Trường Đại học FPT** ([exteriorScene.ts](../src/scene/exteriorScene.ts), [main.ts](../src/main.ts), [index.html](../index.html)):
   - Mở cổng chùa đi liền mạch ra **Cổng Tam Quan** (mái ngói cong, sân gạch, bậc thềm, cây xanh `InstancedMesh`).
   - Dựng khu **Trường Đại học FPT** (*FPT University* cam-xanh-trắng, tòa nhà kính nhiều tầng, sân trường, ghế đá, 4 sinh viên FPT đi lại).
   - Thêm nút **🔭 Toàn cảnh** bay lên góc nhìn cao và **Minimap + nhãn địa điểm** (*Chùa Linh*, *Cổng Tam Quan*, *Đại học FPT*).
5. **Nhãn tên thông minh** ([chibiCharacter.ts](../src/characters/chibiCharacter.ts), [npcManager.ts](../src/characters/npcManager.ts)):
   - Thu gọn kích thước nhãn; NPC chỉ hiện đủ 2 dòng khi lại gần (`< 5.5m`), ở xa chỉ hiện tên ngắn hoặc ẩn để tránh chồng chéo.

## 2. Cách chạy & Kiểm tra
```bash
npm install
npm run build   # Kiểm tra TypeScript (tsc --noEmit) và đóng gói Vite
npm run dev     # Chạy thử tại http://localhost:5174/
```
Mở trình duyệt tại `http://localhost:5174/` để kiểm tra: ánh sáng trong chùa, 5 tab đổi đồ 360°, nút `+/−` zoom, đi qua Cổng Tam Quan sang Đại học FPT và bấm `🔭 Toàn cảnh`.
