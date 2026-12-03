# 02 - Coding Standards

- TypeScript strict mode (`tsconfig.json`).
- Sử dụng path alias chuẩn: `@/frontend/*`, `@/backend/*`, `@/shared/*`.
- Tách biệt hoàn toàn logic domain (`src/backend/domain/`), orchestration (`src/backend/services/`), route handlers (`src/app/api/`), và React UI (`src/frontend/`).
- Đặt tên file rõ ràng, nhất quán theo module.
- Chạy `npm run check:boundaries` sau khi thêm import xuyên tầng để đảm bảo không vi phạm ranh giới FE/BE/Domain.
