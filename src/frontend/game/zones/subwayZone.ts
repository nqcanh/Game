import * as THREE from "three";
import { createFloatingSignSprite } from "../templeScene";
import { getTrainState } from "./subwaySchedule";
import type { CircleObstacle } from "../types";
import type { ZoneBuildResult, ZoneInteractable } from "./types";

export function buildSubwayZone(): ZoneBuildResult {
  const group = new THREE.Group();
  const obstacles: CircleObstacle[] = [];
  const occludables: THREE.Object3D[] = [];
  const colliders: THREE.Object3D[] = [];
  const interactables: ZoneInteractable[] = [];

  // Underground platform floor
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x262b36, roughness: 0.78 });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(36, 0.4, 22), floorMat);
  floor.position.set(0, -0.2, 2);
  floor.receiveShadow = true;
  group.add(floor);

  // Yellow tactile safety strip along track edge
  const stripMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.55 });
  const strip = new THREE.Mesh(new THREE.BoxGeometry(34, 0.04, 0.45), stripMat);
  strip.position.set(0, 0.02, -4.6);
  group.add(strip);

  // Track bed & rails
  const trackBed = new THREE.Mesh(
    new THREE.BoxGeometry(64, 0.25, 6.5),
    new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.95 }),
  );
  trackBed.position.set(0, -0.45, -8.2);
  group.add(trackBed);

  const railMat = new THREE.MeshStandardMaterial({ color: 0x8f98a8, metalness: 0.7, roughness: 0.35 });
  for (const rz of [-9.2, -7.2]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(64, 0.1, 0.12), railMat);
    rail.position.set(0, -0.28, rz);
    group.add(rail);
  }

  // Back & side tiled walls
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x1d222c, roughness: 0.8 });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(44, 6.5, 0.6), wallMat);
  backWall.position.set(0, 3.0, -11.5);
  group.add(backWall);

  const southWall = new THREE.Mesh(new THREE.BoxGeometry(36, 6.5, 0.6), wallMat);
  southWall.position.set(0, 3.0, 13.0);
  group.add(southWall);
  colliders.push(southWall);

  // Occludable station pillars
  const pillarMatBase = new THREE.MeshStandardMaterial({ color: 0x3b4454, roughness: 0.65 });
  for (const px of [-12, -4, 4, 12]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.8, 0.95), pillarMatBase.clone());
    pillar.position.set(px, 2.9, 1.5);
    pillar.castShadow = true;
    group.add(pillar);
    occludables.push(pillar);
    obstacles.push({ x: px, z: 1.5, radius: 0.75 });
  }

  // Lighting
  const ambient = new THREE.AmbientLight(0x9ab0d9, 0.85);
  group.add(ambient);
  for (const lx of [-10, 0, 10]) {
    const pt = new THREE.PointLight(0xffe4b5, 2.6, 22);
    pt.position.set(lx, 4.8, 1.5);
    group.add(pt);
  }

  // Station signs
  const mainSign = createFloatingSignSprite("🚇 THE HIDDEN SUBWAY", "Di Sản ⇄ Ga Ngầm ⇄ Trung Tâm");
  mainSign.position.set(0, 4.2, -3.5);
  mainSign.scale.set(5.2, 1.5, 1);
  group.add(mainSign);

  // Escalator / Exit back to Heritage
  const exitArch = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 3.4, 1.2),
    new THREE.MeshStandardMaterial({ color: 0xc8372d, roughness: 0.5 }),
  );
  exitArch.position.set(-14, 1.7, 9.5);
  group.add(exitArch);
  const exitSign = createFloatingSignSprite("🏮 Lối lên Khu Di Sản", "Chùa Linh & Quảng trường");
  exitSign.position.set(-14, 4.2, 9.5);
  group.add(exitSign);

  interactables.push({
    id: "subway-to-heritage-stairs",
    label: "🏮 Lên cầu thang về Khu Di Sản",
    kind: "subway-portal",
    x: -14,
    z: 8.2,
    radius: 2.2,
    targetZone: "heritage",
  });

  // Lore Conductor NPC
  const npcMesh = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.32, 0.75, 6, 12),
    new THREE.MeshStandardMaterial({ color: 0x1d3557, roughness: 0.6 }),
  );
  npcMesh.position.set(8, 0.7, 5.5);
  group.add(npcMesh);
  const npcSign = createFloatingSignSprite("🎫 Trưởng Ga Bí Ẩn", "Nhấn để nghe chuyện ga ngầm");
  npcSign.position.set(8, 2.4, 5.5);
  group.add(npcSign);
  obstacles.push({ x: 8, z: 5.5, radius: 0.65 });
  interactables.push({
    id: "subway-lore-npc",
    label: "🎫 Nói chuyện với Trưởng Ga",
    kind: "lore-npc",
    x: 8,
    z: 5.5,
    radius: 2.0,
  });

  // Animated Subway Train (3 cars)
  const trainGroup = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x2b4c7e, metalness: 0.35, roughness: 0.4 });
  const stripeTrainMat = new THREE.MeshStandardMaterial({ color: 0xf37021, roughness: 0.45 });
  const winMat = new THREE.MeshStandardMaterial({ color: 0xffe8a3, emissive: 0xffd166, emissiveIntensity: 0.6 });

  for (let i = -1; i <= 1; i++) {
    const car = new THREE.Mesh(new THREE.BoxGeometry(8.2, 2.7, 2.6), bodyMat);
    car.position.set(i * 8.8, 1.35, -7.8);
    car.castShadow = true;
    trainGroup.add(car);

    const accent = new THREE.Mesh(new THREE.BoxGeometry(8.25, 0.28, 2.64), stripeTrainMat);
    accent.position.set(i * 8.8, 0.7, -7.8);
    trainGroup.add(accent);

    const win = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.75, 2.66), winMat);
    win.position.set(i * 8.8, 1.7, -7.8);
    trainGroup.add(win);
  }
  group.add(trainGroup);

  interactables.push({
    id: "board-subway-train",
    label: "🚆 Lên Tàu Điện Ngầm",
    kind: "subway-train",
    x: 0,
    z: -4.2,
    radius: 3.4,
  });

  return {
    id: "subway",
    group,
    obstacles,
    occludables,
    colliders,
    bounds: { minX: -16.5, maxX: 16.5, minZ: -4.2, maxZ: 11.5 },
    spawnPoint: { x: -11, z: 7.5 },
    interactables,
    update(_elapsed, _dt, reducedMotion) {
      const state = getTrainState(Date.now());
      if (state.phase === "arriving") {
        const ease = 1 - Math.pow(1 - state.progress, 3);
        trainGroup.position.x = THREE.MathUtils.lerp(-42, 0, reducedMotion ? 1 : ease);
        trainGroup.visible = true;
      } else if (state.phase === "boarding") {
        trainGroup.position.x = 0;
        trainGroup.visible = true;
      } else if (state.phase === "departing") {
        const ease = Math.pow(state.progress, 2);
        trainGroup.position.x = THREE.MathUtils.lerp(0, 42, reducedMotion ? 1 : ease);
        trainGroup.visible = true;
      } else {
        trainGroup.visible = false;
      }
    },
    dispose() {
      group.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
    },
  };
}
