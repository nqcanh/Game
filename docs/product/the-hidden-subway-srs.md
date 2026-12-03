# PRD / SRS: The Hidden Subway Game

**Date:** 2026-12-03  
**Project:** `the-hidden-subway-game`  
**Tracker:** https://github.com/users/nqcanh/projects/10  
**Architecture Spec:** [2026-12-03-the-hidden-subway-game-design.md](file:///d:/AI_THUC_CHIEN_2_12_2026/Game/Game/docs/superpowers/specs/2026-12-03-the-hidden-subway-game-design.md)

---

## 1. Problem & Target User

- **Target User:** Players exploring a Vietnamese-inspired 3D web roleplay world on desktop and mobile browsers.
- **Current Pain Points:**
  1. Repository name (`Game` / `fortune-app`) and `README.md` are outdated (still referencing Vite instead of Next.js 15).
  2. Chibi character arms look unnatural (single center-pivoted capsules with no hands).
  3. Fixed-Z camera is blocked by temple pillars/models and movement feels stiff.
  4. Exterior is a small single-player courtyard with no city progression, jobs, shops, or multiplayer.
- **Success Metrics:**
  - `100%` of quality gates (`typecheck`, `lint`, `test`, `check:boundaries`, `build`) pass.
  - Players can customize Chibi, walk smoothly with 360° occlusion-free camera, ride The Hidden Subway between 3 zones, earn/spend Coins, and see/chat with other online players on the live Vercel deployment.

---

## 2. User Stories (MVP)

### Story 1: Repository Rebrand & Accurate README (`docs`, `chore`)
**Story:** As a developer, I want the repo renamed to `The Hidden Subway Game` and `README.md` rewritten so documentation matches the Next.js 15 + Three.js + Supabase + Vercel stack.  
**Acceptance Criteria:**
- [ ] GitHub repo renamed and `package.json` + app metadata updated to `The Hidden Subway Game`.
- [ ] `README.md` documents architecture, env vars, scripts, and Vercel deployment.
**Priority:** P0

### Story 2: Articulated Chibi Rig, Emotes & Chat Bubbles (`feature-request`)
**Story:** As a player, I want my Chibi character to have natural articulated arms/hands, emotes, and overhead chat bubbles so roleplay feels expressive.  
**Acceptance Criteria:**
- [ ] Shoulder-pivot arms with sleeves, forearms, and hands replace center-pivoted capsules.
- [ ] Players can trigger `Wave`, `Cheer`, `Sit`, `Dance` emotes and see overhead chat bubbles.
**Priority:** P0

### Story 3: 360° Orbit Camera & Smooth Movement (`feature-request`)
**Story:** As a player, I want to rotate the camera freely without pillars/roofs blocking my view and move relative to my camera direction.  
**Acceptance Criteria:**
- [ ] Mouse drag / touch swipe orbits camera 360°; scroll/pinch zooms.
- [ ] Raycast pull-in and `occludable` mesh fade prevent pillars/walls from blocking the player.
- [ ] WASD and virtual joystick move relative to camera yaw with smooth obstacle sliding.
**Priority:** P0

### Story 4: Roleplay Player HUD (`feature-request`)
**Story:** As a player, I want a clean roleplay HUD showing my profile, job, coin wallet, inventory, read-only subway map, emotes, and chat.  
**Acceptance Criteria:**
- [ ] Modular HUD renders on desktop & mobile without blocking movement controls.
- [ ] Read-only Subway Map shows districts and routes without instant teleporting.
**Priority:** P0

### Story 5: Multi-Zone City & The Hidden Subway (`feature-request`)
**Story:** As a player, I want to physically walk into The Hidden Subway and ride the train from the Heritage District to Downtown to do jobs and shop.  
**Acceptance Criteria:**
- [ ] Zone 1 (`heritage`), Zone 2 (`subway`), and Zone 3 (`downtown`) load/dispose cleanly via `ZoneManager`.
- [ ] Players must board the clock-synchronized train in Zone 2 to travel between districts.
- [ ] Existing 5 AI fortune stations in Chùa Linh remain intact and separate from Coins.
**Priority:** P0

### Story 6: Multiplayer Presence, Chat & Persistent Economy (`feature-request`)
**Story:** As a player, I want to see other players moving/chatting in real time and keep my coins, jobs, and purchased items across sessions.  
**Acceptance Criteria:**
- [ ] Supabase Anonymous Auth + `/api/player` & `/api/economy` enforce server-side coin/cooldown/shop validation.
- [ ] Supabase Realtime syncs sharded zone rooms (max 20 players) + `city:global` chat, with offline fallback.
**Priority:** P0

### Story 7: Live Supabase & Vercel Deployment (`ci`, `chore`)
**Story:** As a product owner, I want the database migrated on live Supabase and the app deployed to Vercel so anyone can play online.  
**Acceptance Criteria:**
- [ ] Supabase Postgres migration applied, Anonymous Auth & Realtime enabled.
- [ ] Vercel production deployment live with all required environment variables.
**Priority:** P0
