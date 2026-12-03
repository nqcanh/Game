# Workflow: Write Tests

1. Unit test cho thuật toán thuần (`src/backend/domain/`) đặt tại `tests/domain/` với bộ case có đáp án chuẩn.
2. Prompt & guardrails test (`src/backend/ai/`) đặt tại `tests/ai/` sử dụng mock response.
3. End-to-end test đặt tại `tests/e2e/`.
4. Kiểm tra ranh giới kiến trúc bằng `npm run check:boundaries`.
