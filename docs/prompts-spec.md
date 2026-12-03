# Prompts Specification

Quy ước viết system prompt và user prompt cho các loại hình luận giải trong `src/backend/ai/prompts/`.

## Cấu trúc Prompt 3 phần (BR-10)
1. **System Prompt** (`base.system.ts`): Persona ấm áp, gợi mở, không dùng Markdown/emoji để TTS đọc mượt (BR-12, BR-24), không thêm dữ liệu ngoài JSON đã tính (BR-11), cấm nội dung bị chặn (BR-13, BR-14), kết thúc bằng lời nhắc giải trí/tham khảo (BR-19).
2. **Dữ liệu đã tính (JSON)**: Kết quả thuần từ `src/backend/domain/` (BR-01).
3. **Câu hỏi người dùng**: Chuỗi tối đa 300 ký tự đã qua kiểm tra `src/backend/ai/guardrails.ts` (BR-13, BR-15).
