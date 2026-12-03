# The Hidden Subway Game

Ứng dụng web game nhập vai thành phố 3D nhiều người chơi xây dựng trên **Next.js 15 + React 19 + Three.js + Supabase + Google Gemini AI**, triển khai trên **Vercel**.

Người chơi tạo nhân vật Chibi 3D, khám phá **Khu Di Sản (Chùa Linh & Quảng trường)** với các quầy huyền học AI, bước xuống **Ga Tàu Điện Ngầm Ẩn (The Hidden Subway)** để di chuyển sang **Khu Phố Trung Tâm (Downtown)** làm nhiệm vụ, kiếm Xu, mua sắm phụ kiện và trò chuyện cùng người chơi khác theo thời gian thực.

---

## Tính năng chính

- **Thành phố đa khu vực (Multi-Zone 3D):**
  - **Heritage District:** Chùa Linh 3D (Xin quẻ, Tử vi, Bát tự, Cân xương, Tarot, Cung hoàng đạo, Thần số học tích hợp Gemini AI & giọng đọc TTS), Quảng trường & lối xuống ga tàu ngầm.
  - **The Hidden Subway:** Ga ngầm với tàu chạy đồng bộ theo thời gian thực để di chuyển giữa các khu vực.
  - **Downtown District:** Phố trung tâm với trạm nhận việc (Delivery / Barista), cửa hàng phụ kiện 3D & vật phẩm.
- **Nhân vật & Điều khiển 3D:**
  - Tùy biến Chibi (tóc, áo, quần, phụ kiện 3D, màu da), biểu cảm (Wave, Cheer, Sit, Dance) và bong bóng chat trên đầu.
  - Camera xoay 360° chống che khuất tầm nhìn (raycast + làm mờ cột/mái chắn ngang) và di chuyển theo hướng camera trên cả PC (WASD) lẫn Mobile (Joystick).
- **Nhập vai & Nhiều người chơi (Multiplayer):**
  - Đồng bộ vị trí, trạng thái, emote và chat (Khu vực / Toàn thành phố) qua **Supabase Realtime**.
  - Lưu hồ sơ, ví Xu, túi đồ và nhật ký công việc qua **Supabase Postgres** + Anonymous Auth (tự động chuyển sang chế độ Offline nếu chưa cấu hình Supabase).

---

## Công nghệ sử dụng

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Three.js
- **Backend & AI:** Next.js Route Handlers, Google Gemini (`@google/genai`), Web Speech / Gemini TTS
- **Multiplayer & Database:** Supabase (Realtime Presence/Broadcast, Anonymous Auth, Postgres + RLS)
- **Testing & Quality:** Vitest, ESLint, `tsc --noEmit`, Architecture Boundary Checker
- **Hosting:** Vercel

---

## Cấu trúc thư mục

```text
src/
├── app/                # Next.js App Router pages & API routes (/api/reading, /api/tts, /api/player, /api/economy)
├── backend/
│   ├── ai/             # Gemini client, guardrails, prompts
│   ├── data/           # Dữ liệu quẻ xăm, cân xương, tử vi
│   ├── domain/         # Logic thuần (bát tự, cân xương, tử vi, tarot, thần số học, lịch âm)
│   ├── lib/            # Env config, rate limiter, Supabase server client
│   └── services/       # Reading service, Economy service
├── frontend/
│   ├── components/     # UI game, HUD nhập vai, modal kết quả & lịch sử
│   ├── game/           # Three.js scenes, Chibi rig, camera controller, zones, NPC & remote players
│   ├── hooks/          # useReadingStream, useSpeech
│   ├── services/       # API client, Supabase Realtime client
│   └── tts/            # Speech queue & providers
└── shared/             # Constants & DTO types dùng chung
```

---

## Cài đặt & Chạy local

1. Cài dependencies:
   ```bash
   npm install
   ```
2. Tạo file `.env.local` từ `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
   Điền `GEMINI_API_KEY` (và `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` nếu bật multiplayer & lưu trữ đám mây).
3. Chạy môi trường dev:
   ```bash
   npm run dev
   ```

---

## Scripts kiểm tra chất lượng

```bash
npm run typecheck         # Kiểm tra TypeScript
npm run lint              # Kiểm tra ESLint
npm run test              # Chạy unit tests với Vitest
npm run check:boundaries  # Kiểm tra ranh giới import frontend/backend/shared
npm run build             # Build production Next.js
```

---

## Tài liệu

- [Design Spec — The Hidden Subway Game](docs/superpowers/specs/2026-12-03-the-hidden-subway-game-design.md)
- [SRS / PRD — The Hidden Subway Game](docs/product/the-hidden-subway-srs.md)
- [Implementation Plan](docs/superpowers/plans/2026-12-03-the-hidden-subway-game.md)
https://game-jgl3.vercel.app
