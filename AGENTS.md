# AGENTS.md — Luật chung cho Antigravity (đọc đầu tiên)

## Tổng quan dự án
- Tên dự án: `fortune-app` (Next.js App Router + TypeScript, tách tầng `src/frontend/` và `src/backend/`).
- Đọc `.agent/rules/` và `docs/` trước khi code. Không sửa `src/backend/domain/` nếu chưa có test.

## Nguyên tắc cốt lõi
1. **Tách bạch Frontend & Backend**:
   - `src/frontend/` chỉ giao tiếp với `src/backend/` thông qua HTTP (`/api/*`) và dùng chung contract ở `src/shared/`. Không import trực tiếp `src/backend/` từ `src/frontend/`.
   - `src/app/` chỉ là lớp điều tuyến mỏng (pages render `@/frontend/pages`, API routes uỷ quyền cho `@/backend/services/`).
2. **Tách bạch Domain & AI**: Mọi tính toán thuần (`src/backend/domain/`) KHÔNG được gọi AI, Next.js hoặc network.
3. **An toàn nội dung**: Tuân thủ `.agent/rules/03-safety-disclaimer.md`, `.agent/rules/01-business-rules.md` và `src/backend/ai/guardrails.ts`.
4. **Quy chuẩn code & test**: Xem `.agent/rules/02-coding-standards.md` và `.agent/workflows/`. Chạy `npm run check:boundaries` để kiểm tra ranh giới FE/BE/Domain.
5. **Thứ tự triển khai**: `backend/domain/ + test → backend/services + API route + Gemini → frontend/ UI → frontend/tts/`.
