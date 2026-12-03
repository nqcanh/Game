# Workflow: Add New Fortune Type

1. Thêm DTO / constant vào `src/shared/`.
2. Viết unit test tại `tests/domain/` rồi hiện thực logic tính toán thuần vào `src/backend/domain/<fortune-type>/`.
3. Thêm dữ liệu tĩnh (nếu có) vào `src/backend/data/`.
4. Thêm prompt template vào `src/backend/ai/prompts/<fortune-type>.prompt.ts` và nối vào `src/backend/services/`.
5. Thêm page UI tại `src/frontend/pages/` + components tại `src/frontend/components/`, rồi khai báo route mỏng ở `src/app/(public)/<fortune-type>/page.tsx`.
6. Viết mock test trong `tests/ai/` và chạy `npm run check:boundaries`.
