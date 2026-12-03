# 00 - Architecture Rules

Dự án tách bạch rõ 4 tầng trong Next.js App Router:

- `src/app/`: Lớp định tuyến mỏng của Next.js App Router.
  - `src/app/(public)/`, `src/app/history/`: Chỉ render page components từ `src/frontend/pages/`. Cấm import `src/backend/`.
  - `src/app/api/`: Route Handlers mỏng, nhận request và uỷ quyền cho `src/backend/services/`. Cấm import `src/frontend/`.
- `src/frontend/`: Toàn bộ tầng giao diện & client-side.
  - `pages/`, `components/`, `hooks/`, `services/` (`api-client.ts` gọi `/api/*`), `tts/` (Web Speech API, sentence splitter, speech queue), `lib/`.
  - Cấm import `src/backend/` hoặc truy cập biến môi trường bí mật.
- `src/backend/`: Toàn bộ tầng xử lý phía server.
  - `domain/`: Logic tính toán thuần túy (Tử Vi, Cân Xương, Tarot, Cung Hoàng Đạo, Bát Tự, Thần Số Học, Âm Dương Lịch). Không import AI SDK, `next/*` hay `fetch`.
  - `data/`: Dữ liệu tĩnh phục vụ tính toán domain.
  - `ai/`: Gemini client, prompts, guardrails, stream parser.
  - `services/`: Nghiệp vụ ghép `domain/` + `ai/` + `guardrails` cho các API route.
  - `lib/`: Tiện ích server (`env.ts`, rate-limit, crypto, safe logger).
  - Cấm import `src/frontend/` hoặc `react`.
- `src/shared/`: Hợp đồng dữ liệu dùng chung (`types/`, `constants/`), thuần TypeScript, không phụ thuộc FE hay BE.
