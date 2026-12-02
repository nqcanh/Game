# User Story — Xin quẻ đầu năm (3D)

## Epic
Khách hàng nhập vai nhân vật 3D, đi dạo trong không gian đền và xin quẻ.

---

## US1: Tạo nhân vật
**Là** khách hàng, **tôi muốn** chọn tên và hình dạng nhân vật (áo dài, áo tứ thân, trang phục hiện đại), **để** tôi cảm thấy mình đang nhập vai.

- Chọn được ít nhất 4 nhân vật hoặc trang phục.
- Nhập được tên hiển thị trên đầu nhân vật.
- Bấm **"Vào đền"** để bắt đầu.

---

## US2: Di chuyển trong không gian 3D
**Là** khách hàng, **tôi muốn** điều khiển nhân vật đi lại trong sân đền, **để** tôi tự khám phá và tìm đến nơi xin quẻ.

- **Máy tính:** di chuyển bằng phím `WASD` hoặc phím mũi tên.
- **Điện thoại:** có joystick ảo trên màn hình.
- Camera đi theo sau nhân vật, nhân vật không đi xuyên tường hoặc vật cản.

---

## US3: Đến gần ống xăm và xin quẻ
**Là** khách hàng, **tôi muốn** đi đến bàn ống xăm và tương tác, **để** tôi có cảm giác thật khi xin quẻ.

- Khi lại gần ống xăm (khoảng cách dưới 2 mét trong cảnh), hiện nút **"Lắc ống xăm"**.
- Có hoạt ảnh nhân vật quỳ hoặc cúi và lắc, ống rung, một thẻ xăm rơi ra.
- Mỗi lần xin có số quẻ ngẫu nhiên.

---

## US4: Chọn chủ đề cầu xin
**Là** khách hàng, **tôi muốn** chọn chủ đề (tình duyên, sự nghiệp, tài lộc, sức khỏe) trước khi lắc, **để** lời quẻ đúng điều tôi quan tâm.

- Mỗi chủ đề có ít nhất 3 quẻ với mức **Thượng cát**, **Trung cát**, **Bình**.

---

## US5: Đọc lời quẻ
**Là** khách hàng, **tôi muốn** xem lá quẻ gồm tiêu đề, mức độ và lời giải, **để** tôi hiểu ý nghĩa.

- Hiển thị: số quẻ, tên quẻ, mức độ, lời giải, số may mắn và màu may mắn.
- Có nút **"Xin lại"** và nút lưu hoặc chia sẻ ảnh lá quẻ.
- Có dòng ghi chú **"Chỉ để giải trí"**.

---

## US6: Lịch sử quẻ
**Là** khách hàng, **tôi muốn** xem lại các quẻ đã xin, **để** tôi nhớ lại lời nhắn.

- Lưu danh sách quẻ theo ngày.

---

## US7: Gặp khách khác (tùy chọn, giai đoạn 2)
**Là** khách hàng, **tôi muốn** thấy nhân vật của người khác trong đền, **để** không gian có không khí lễ hội.

- Hiển thị tên và nhân vật của những người đang online.
- Có thể chat nhanh bằng biểu tượng cảm xúc.

---

## Prompt mẫu để dán vào công cụ AI

```text
Bạn là lập trình viên web 3D. Hãy xây dựng một app web (một file HTML, dùng Three.js)
tên "Xin quẻ đầu năm" theo các yêu cầu sau.

Mục tiêu: Khách hàng nhập vai một nhân vật 3D, đi lại trong sân đền
và đến bàn ống xăm để xin quẻ.

Chức năng bắt buộc:
1. Màn hình tạo nhân vật: nhập tên, chọn 1 trong 4 trang phục (khác màu/hình khối đơn giản).
2. Cảnh 3D sân đền: nền đất, cổng đền, 2 cây đèn lồng, bàn thờ có ống xăm,
   ánh sáng ấm ban đêm, có vật cản để nhân vật không đi xuyên.
3. Di chuyển: WASD/phím mũi tên trên máy tính; joystick ảo trên điện thoại.
   Camera góc nhìn thứ ba đi theo nhân vật. Tên hiển thị trên đầu nhân vật.
4. Khi nhân vật đến gần ống xăm, hiện nút "Lắc ống xăm".
5. Chọn chủ đề: Tình duyên, Sự nghiệp, Tài lộc, Sức khỏe.
6. Hoạt ảnh lắc: ống rung, một thẻ xăm bay ra, sau đó hiện lá quẻ.
7. Lá quẻ gồm: số quẻ, tên quẻ, mức độ (Thượng cát/Trung cát/Bình),
   lời giải 2-3 câu, số may mắn, màu hợp. Nút "Xin lại" và "Lưu ảnh quẻ".
8. Lịch sử quẻ đã xin (lưu trong bộ nhớ trình duyệt, kèm xử lý khi không dùng được).
9. Ghi chú "Chỉ để giải trí".

Nội dung: viết sẵn tiếng Việt, 4 chủ đề x ít nhất 5 quẻ, giọng nhẹ nhàng,
tích cực, không đưa lời khuyên y tế, tài chính hay pháp lý cụ thể.

Yêu cầu kỹ thuật và giao diện:
- Giao diện tiếng Việt, chạy tốt trên điện thoại và máy tính, không vỡ bố cục.
- Tôn trọng chế độ giảm chuyển động (prefers-reduced-motion).
- Nút có focus nhìn thấy được; chữ đủ tương phản.
- Palette: tím đen, vàng đèn lồng, đỏ son, giấy kem.
- Không dùng thư viện ngoài Three.js.

Cách làm: nêu ngắn gọn giả định của bạn, rồi viết code hoàn chỉnh
và hướng dẫn chạy. Giai đoạn 2 (chưa làm bây giờ): nhiều người chơi online.
```
