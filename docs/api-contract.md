# API Contract

Định nghĩa kiểu request/response dùng chung tại `src/shared/types/api.ts`.

## POST /api/reading
- Route handler (`src/app/api/reading/route.ts`) uỷ quyền cho `src/backend/services/reading.service.ts`.
- Body: `{ "type": "can-xuong" | "zodiac" | "tarot" | "tu-vi" | "bat-tu" | "than-so-hoc", "input": {...}, "question"?: string, "locale"?: string, "followUpContext"?: {...} }`
  - `can-xuong`: `input = { y, m, d, hour: number | null }` (dương lịch, `hour` 0–23)
  - `zodiac`:
    - Xem cung: `input = { m, d, period: "day" | "week" | "month" }`
    - Hợp cung: `input = { mode: "compatibility", signA: string, signB: string }`
  - `tarot`: `input = { spread: "single" | "three" | "celtic", selectedIndices?: number[] }`
  - `tu-vi`: `input = { name, gender: "nam" | "nu", y, m, d, hour: number | null, topic: "tong-quan" | "su-nghiep" | "tinh-duyen" | "tai-loc", targetYear?: number }`
  - `bat-tu`: `input = { y, m, d, hour: number | null }`
  - `than-so-hoc`: `input = { y, m, d, fullName?: string, targetYear?: number }`
- Response `200`: `text/plain; charset=utf-8` stream. Header `x-computed` = `encodeURIComponent(JSON.stringify(computed))`.
- Câu hỏi bị guardrail chặn: `200` + header `x-blocked: 1`, body là lời hỗ trợ/từ chối an toàn.
- Lỗi: JSON `{ "error": "thông báo thân thiện" }` với mã `400` / `429` / `503`.

## POST /api/tts
- Route handler (`src/app/api/tts/route.ts`) uỷ quyền cho `src/backend/services/reading.service.ts`.
- (Giai đoạn mở rộng) Proxy gọi Gemini TTS từ phía server; hiện tại client dùng Web Speech API.

## GET /api/health
- Trả về `{ "status": "ok", "timestamp": string }`.
