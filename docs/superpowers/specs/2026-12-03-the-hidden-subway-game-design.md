# Design Spec: The Hidden Subway Game

**Date:** 2026-12-03  
**Status:** Ready for User Approval  
**Target Repository:** `the-hidden-subway-game` (renamed from `Game` / `fortune-app`)

---

## 1. Intent & Why

Transform the existing "Chùa Linh" 3D temple & fortune-telling prototype (`Next.js 15 + React 19 + Three.js + Gemini AI`) into **The Hidden Subway Game** — a full-featured, multiplayer 3D city roleplay experience deployed on **Vercel**.

The existing app already has a working 3D Chibi character creator, temple interior with 5 AI-powered fortune stations, and a small exterior plaza. However:
1. The repository name (`Game` / `fortune-app`) and `README.md` (still describing an old Vite setup) no longer reflect the product or actual codebase.
2. The 3D Chibi character's arms look awkward (single capsule rotating around its center, no shoulder pivot or hands), movement feels stiff, and the fixed-angle camera gets blocked by pillars and tall 3D models.
3. The exterior is currently a small static courtyard rather than a living roleplay city with multiple players.

This design turns the existing temple & plaza into the **Heritage District** of a larger city, connected via **The Hidden Subway** to modern roleplay districts, fixes character/camera/movement ergonomics, adds a full roleplay HUD, and enables real-time multiplayer + persistent progression on Vercel via Supabase.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Rebrand & Document:** Rename project metadata to `The Hidden Subway Game` (`the-hidden-subway-game`), rewrite `README.md` to accurately document the Next.js 15 + Three.js + Supabase + Gemini AI + Vercel architecture, and provide clear instructions/commands for renaming the GitHub repository.
- **Character & Controls Overhaul:**
  - Rebuild Chibi arm rig (shoulder pivot group, sleeve, forearm, skin-toned hand, natural idle/walk/emote animations) and add overhead chat bubbles + emote triggers.
  - Replace the fixed-Z camera with a 360° orbit follow camera featuring raycast occlusion handling (pull-in / fade-out of blocking pillars, roofs, and walls) and camera-relative WASD + virtual joystick movement with smooth obstacle sliding.
- **Roleplay Player HUD:** Redesign the in-game UI to include player profile/job badge, coin wallet, inventory/backpack drawer, interactive city/subway map, multiplayer chat box, and emote bar, while keeping mobile touch ergonomics intact.
- **Multi-Zone City & Hidden Subway:** Expand the world into modular Three.js zones connected by **The Hidden Subway** stations:
  1. **Heritage District** (existing Chùa Linh + FPT Plaza + Hidden Subway Entrance)
  2. **The Hidden Subway Hub** (underground platform, animated train arrival/boarding, ticket/route board, secret lore/NPCs)
  3. **Downtown District** (shops, café/office/delivery roleplay jobs, quest board, hangout plaza)
- **Multiplayer & Persistence:** Real-time player presence, movement interpolation, emotes, and zone/global chat via **Supabase Realtime**; persistent player profile, customization, wallet, inventory, and job progress via **Supabase Postgres**.
- **Vercel Deployment:** Production-ready build, environment variable configuration, and deployment on Vercel.

### Non-Goals
- Full physics-based vehicle driving or combat/PvP mechanics in v1.
- Custom 3D `.glb` asset pipeline from external DCC tools (keep procedural Three.js geometry consistent with the current codebase for fast loading and zero external CDN dependencies).
- Voice chat (WebRTC) in v1 (text chat + existing Gemini TTS for fortune readings only).

### Anti-Goals
- **Do not** cram all city districts into one giant monolithic Three.js scene (causes mobile/browser FPS drops and long load times).
- **Do not** attempt to host a long-lived WebSocket server inside Next.js API routes on Vercel (incompatible with Vercel's serverless execution model).
- **Do not** break existing AI fortune-telling routes (`/tarot`, `/tu-vi`, `/can-xuong`, `/cung-hoang-dao`, `/bat-tu`, `/than-so-hoc`, `/history`, `/api/reading`, `/api/tts`).

---

## 3. Constraints

- **Deployment Platform:** Vercel (serverless Next.js 15 App Router). All real-time state must use an external managed realtime service (Supabase Realtime).
- **Existing Stack:** Next.js 15 (`^15.0.0`), React 19 (`^19.0.0`), TypeScript (`^5.6.0`), Three.js (`^0.160.1`), `@google/genai` (`^1.0.0`), Vitest (`^2.0.0`).
- **Architecture Boundaries:** Respect `scripts/check-boundaries.mjs` separating `src/frontend`, `src/backend`, `src/shared`, and `src/app`.
- **Accessibility & Performance:** Respect `prefers-reduced-motion`, clean up Three.js geometries/materials/listeners on zone transitions, and maintain smooth 60fps on desktop and mid-range mobile devices.

---

## 4. Approaches Considered

### Approach 1 (Selected): Next.js on Vercel + Supabase (Realtime & Postgres) + Multi-Zone City
- **How it works:** Next.js handles UI, Three.js client, and AI API routes on Vercel. **Supabase Realtime** (Presence + Broadcast channels per zone) synchronizes player positions, animations, emotes, and chat. **Supabase Postgres** (via `@supabase/supabase-js`) stores player profiles, coins, inventory, and job state. The 3D world is split into load-on-demand **Zones** connected by Hidden Subway travel.
- **Trade-offs:** Requires provisioning a Supabase project (free tier available, native Vercel integration), but avoids operating any separate WebSocket server and gives persistent RPG state out of the box.

### Approach 2 (Rejected): Next.js on Vercel + PartyKit / Standalone WebSocket Server
- **How it works:** Separate WebSocket server (PartyKit or Node/Socket.io on Railway/Render) for real-time sync, with Next.js on Vercel.
- **Trade-offs:** Great for twitch/physics-heavy multiplayer games, but adds a second deployment/ops surface and still requires a separate database for persistent wallets/inventories.

### Approach 3 (Rejected): Single Monolithic Scene + Vercel API Polling
- **How it works:** Everything in one Three.js scene and HTTP polling for multiplayer.
- **Trade-offs:** High FPS degradation as city grows and unacceptable latency/function invocation cost for multiplayer movement.

---

## 5. System Design

### 5.1 Repository Rename & README Rewrite
- Update `package.json` `"name"` to `"the-hidden-subway-game"`, update `src/app/layout.tsx` metadata (`title`, `description`) and UI branding to **The Hidden Subway Game**.
- Rewrite `Game/README.md` to accurately cover:
  - Product overview (*The Hidden Subway Game* — 3D City Roleplay + Hidden Subway + Heritage Temple & AI Fortune Telling)
  - Tech stack (Next.js 15, React 19, Three.js, Supabase Realtime/Postgres, Google Gemini AI, Vercel)
  - Project structure (`src/app`, `src/backend`, `src/frontend`, `src/shared`)
  - Local setup (`.env.local` with `GEMINI_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`), scripts (`dev`, `build`, `test`, `typecheck`, `check:boundaries`), and Vercel deployment steps.
- Provide exact `gh repo rename` / `git remote set-url` steps for the user to rename `nqcanh/Game` on GitHub.

### 5.2 3D Character Overhaul (`chibiCharacter.ts`)
- **Arm Rig Fix:** Replace single-mesh `leftArm` / `rightArm` capsules with articulated `THREE.Group` shoulder pivots (`leftArmPivot`, `rightArmPivot`) positioned at shoulder height (`y ≈ 0.80`, `x = ±0.26`):
  - Upper sleeve (`shirtMat`) + forearm (`skinMat` or sleeve cuff) + rounded hand (`SphereGeometry` with `skinMat`).
  - Natural resting downward angle (`~0.18 rad` outward) and proper shoulder-pivot swing during walk, idle breathing, wave/cheer/sit emotes.
- **Overhead Chat Bubble & Status:** Floating canvas sprite above the player/remote-player nameplate showing recent chat messages (auto-fading after ~5s) and optional job badge.
- **Remote Player Pool:** Lightweight `RemotePlayerManager` rendering other online players' Chibi avatars with smooth position/rotation interpolation (`lerp`) and walk/idle/emote state sync.

### 5.3 Camera & Movement Overhaul (`TempleGameClient.tsx` / `cameraController.ts`)
- **360° Orbit Camera:** Mouse drag (right-click or pointer drag on canvas) / touch swipe rotates `cameraYaw` and `cameraPitch` (clamped safely above ground and below ceiling). Scroll wheel / pinch zooms smoothly.
- **Camera Occlusion Handling:**
  - **Raycast pull-in:** Cast a ray from player head target to desired camera position against tagged structural meshes (`walls`, `pillars`, `buildings`); if hit, pull camera just in front of the hit point smoothly.
  - **Fade-out fallback:** Tag temple pillars and overhead roofs as `occludable` so any mesh intersecting the camera-to-player line softly fades opacity (`transparent: true, opacity: 0.25`) instead of blocking the player.
- **Camera-Relative Movement:** Compute forward/right vectors from `cameraYaw` projected onto the XZ plane so `W/A/S/D` and the mobile joystick always move the character relative to where the player is looking, with circle-obstacle sliding (`resolveCollisions`) so the player glides along walls/pillars instead of getting stuck.

### 5.4 Roleplay Player HUD (`src/frontend/components/game/`)
Refactor the monolithic UI in `TempleGameClient.tsx` into clean, modular HUD components:
- **Top-Left Player Card:** Avatar summary, player name, current job title, **Coin Wallet** balance, and quick button to open Character Wardrobe.
- **Top-Right Utility Bar:** **Subway / City Map** toggle, **Backpack / Inventory** toggle, **Fortune History**, **Overview Camera**, and online player count pill.
- **Bottom-Left / Center-Bottom:** Context interaction prompt (`[E]` / tap button when near stations, NPCs, subway gates, job kiosks, or shops) + **Emote Bar** (Wave, Cheer, Sit, Dance).
- **Bottom-Right (Desktop) / Collapsible Drawer (Mobile):** **Multiplayer Chat Box** (Zone chat + System/Roleplay notifications) alongside the virtual joystick on touch devices.

### 5.5 Multi-Zone City & The Hidden Subway (`src/frontend/game/zones/`)
Introduce a `ZoneManager` + `ZoneDefinition` interface (`id`, `name`, `bounds`, `spawnPoints`, `obstacles`, `occludables`, `interactables`, `buildScene()`, `dispose()`).

**Travel Rule (Physical Subway Only):** Players must physically walk into **The Hidden Subway** entrance and board the train to travel between districts (the HUD map is a **read-only navigation & route guide**, not an instant fast-travel teleporter).

1. **Zone 1 — Heritage District (`heritage`):**
   - Existing Chùa Linh interior (5 AI fortune stations preserved and **kept completely separate** from the Coin economy) + FPT Plaza + Soccer Field.
   - Add a **Hidden Subway Entrance** (underground stairs/portal arch with glowing signage near the plaza edge) to enter Zone 2.
2. **Zone 2 — The Hidden Subway (`subway`):**
   - Underground station platform with tiled walls, pillars (tagged `occludable`), benches, neon/vintage route signs, ticket turnstiles, and an animated **Subway Train** running on a **deterministic clock-synchronized arrival/boarding/departure cycle** so all players in the station see the same train arrive and board together.
   - Hidden lore NPCs & secret rumor kiosk.
3. **Zone 3 — Downtown District (`downtown`):**
   - Modern city street/plaza with procedural buildings, streetlights, park/cafe seating, and roleplay interactables:
     - **Job Kiosk / Delivery & Barista Tasks:** Accept server-tracked city tasks (e.g., deliver a package/coffee between NPCs or zones with cooldowns) to earn Coins.
     - **City Shop:** Spend Coins on exclusive Chibi 3D wearable accessories (e.g., subway cap, backpack, barista apron — synced to remote players), style/color unlocks, and collectible/consumable items stored in Inventory.
     - **Subway Station Exit** back to The Hidden Subway.

### 5.6 Multiplayer & Persistence (`src/backend/` + `src/frontend/services/`)
- **Authentication & Server Authority (Builder Call):**
  - Use **Supabase Anonymous Auth** (JWT-backed guest sessions via `@supabase/supabase-js`, upgradable to full account login later) linked to `auth.users`.
  - `/api/player` and `/api/economy` verify the Supabase JWT and enforce **server-authoritative** job cooldowns, reward minting, and shop purchases via Supabase Postgres + RLS.
- **Multiplayer Sharding & Chat (Builder Call):**
  - Client-side `SupabaseRealtimeService` joins sharded zone rooms (`zone:<zoneId>:room-<n>`, capped at **20 players per room** with auto-assignment) using **Supabase Realtime Presence** (`id`, `name`, `customization`, `equippedAccessories`, `job`, `zone`) and **Broadcast** (`move` throttled to ~10–12 Hz with client-side interpolation, `emote`, `chat`).
  - Subscribe to a lightweight cross-zone `city:global` broadcast channel alongside zone chat so players can switch between **Zone** and **Global** chat tabs in the HUD.
- **Graceful Offline Fallback:** If Supabase env vars are absent in a local dev environment, the game falls back cleanly to single-player `localStorage` mode with an "Offline Mode" indicator.

### 5.7 Live Infrastructure & Vercel Deployment
- **Live Provisioning:** Connect to a live **Supabase** project (apply SQL migrations for `players`, `inventory_items`, `job_logs`, and RLS policies; enable Anonymous Auth + Realtime) and deploy directly to **Vercel** (link repo, configure `GEMINI_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and verify production URL).
- **Quality Gates:** Verify `npm run typecheck`, `npm run lint`, `npm run test`, `npm run check:boundaries`, and `npm run build` pass before production deployment.

---

## 6. What's Left to the Builder

- Exact 3D coordinates, color palettes, and procedural mesh dimensions for the Subway and Downtown districts.
- Exact Supabase SQL migration schema details (RLS policies, indexes) and throttling intervals for `move` broadcast packets.
- Splitting `TempleGameClient.tsx` cleanly into smaller React components and Three.js modules without breaking existing tests.
