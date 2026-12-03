# 01 - Business Rules (25 BR)

## Luồng xử lý chính
```
Form nhập → /api/reading → domain/ tính kết quả → build prompt
→ Gemini (stream) → SSE → Client hiển thị từng chữ
→ sentence-splitter → speech-queue → TTS đọc từng câu
```

## Nhóm A: Dữ liệu & tính toán
- **BR-01**: Mọi kết quả số liệu (trọng lượng xương, lá số, cung hoàng đạo, lá bài) phải do code trong `domain/` tính, AI không được tự tính.
- **BR-02**: Ngày sinh nhập theo dương lịch, hệ thống tự quy đổi sang âm lịch và Can Chi.
- **BR-03**: Giờ sinh chia 12 canh giờ. Nếu không biết giờ sinh, vẫn cho xem nhưng ghi rõ độ chính xác bị giảm.
- **BR-04**: Cân xương dùng bảng trọng lượng chuẩn (năm, tháng, ngày, giờ) lưu ở `data/`, có test với các trường hợp đã biết đáp án.
- **BR-05**: Tử vi phải hiển thị lá số 12 cung trước khi hiện lời luận giải.
- **BR-06**: Tarot xáo bài bằng nguồn ngẫu nhiên mật mã (`crypto.getRandomValues`), mỗi lá có thể xuôi hoặc ngược.
- **BR-07**: Một lần trải bài không được lặp lá bài.
- **BR-08**: Cung hoàng đạo xác định theo ngày sinh dương lịch, xử lý đúng ngày giáp ranh cung.
- **BR-09**: Cùng một đầu vào (ngày giờ sinh, loại bói) phải cho cùng kết quả tính toán. Riêng tarot là ngẫu nhiên theo mỗi lượt rút.

## Nhóm B: AI & prompt
- **BR-10**: Prompt gồm 3 phần: system (persona và giới hạn), dữ liệu đã tính (JSON), câu hỏi người dùng.
- **BR-11**: AI chỉ diễn giải dữ liệu được cung cấp, không thêm sao, lá bài hay số liệu ngoài dữ liệu đó.
- **BR-12**: Giọng văn: ấm áp, tích cực, mang tính gợi mở, tránh phán quyết tuyệt đối ("chắc chắn sẽ…").
- **BR-13**: Cấm AI dự đoán cái chết, bệnh nặng cụ thể, kết quả kiện tụng, đầu tư, hay số lô đề.
- **BR-14**: Câu hỏi về sức khỏe, tài chính, pháp lý phải kèm lời nhắc tham khảo chuyên gia.
- **BR-15**: Câu hỏi có dấu hiệu tự hại hoặc khủng hoảng tâm lý: ngừng bói, hiển thị lời hỗ trợ và thông tin đường dây trợ giúp.
- **BR-16**: Phản hồi mặc định tiếng Việt, có thể đổi sang ngôn ngữ khác theo cài đặt.
- **BR-17**: Gemini lỗi hoặc quá thời gian: thử lại tối đa 2 lần rồi hiển thị thông báo thân thiện, không để lộ lỗi kỹ thuật.

## Nhóm C: Bảo mật & pháp lý
- **BR-18**: `GEMINI_API_KEY` chỉ dùng phía server. Client không bao giờ gọi trực tiếp Gemini.
- **BR-19**: Mọi trang kết quả phải có disclaimer: "Nội dung mang tính giải trí và tham khảo".
- **BR-20**: Giới hạn tần suất: khách tối đa N lượt/ngày theo IP, người dùng đăng nhập có hạn mức cao hơn.
- **BR-21**: Dữ liệu ngày giờ sinh là dữ liệu cá nhân: mã hóa khi lưu, cho phép xóa toàn bộ lịch sử bất cứ lúc nào.
- **BR-22**: Không ghi log nội dung câu hỏi nhạy cảm ở dạng văn bản thô.

## Nhóm D: Hiển thị & TTS
- **BR-23**: Text hiển thị theo luồng (stream), tốc độ hiển thị đồng bộ tương đối với tốc độ đọc.
- **BR-24**: TTS đọc theo từng câu hoàn chỉnh, không đọc ký tự Markdown, emoji hay ký hiệu kỹ thuật.
- **BR-25**: Người dùng luôn có nút Dừng/Tiếp tục, chỉnh tốc độ và tắt tiếng. Không tự phát âm thanh trước khi có thao tác từ người dùng (do trình duyệt chặn autoplay).
