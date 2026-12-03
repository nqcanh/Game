import * as THREE from "three";
import { createFloatingSignSprite } from "../templeScene";
import type { CircleObstacle } from "../types";
import type { ZoneBuildResult, ZoneInteractable } from "./types";

export function buildDowntownZone(): ZoneBuildResult {
  const group = new THREE.Group();
  const obstacles: CircleObstacle[] = [];
  const occludables: THREE.Object3D[] = [];
  const colliders: THREE.Object3D[] = [];
  const interactables: ZoneInteractable[] = [];

  // City asphalt & sidewalk plaza
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 56),
    new THREE.MeshStandardMaterial({ color: 0x2c303a, roughness: 0.9 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);

  const plaza = new THREE.Mesh(
    new THREE.BoxGeometry(28, 0.12, 24),
    new THREE.MeshStandardMaterial({ color: 0x4b515e, roughness: 0.8 }),
  );
  plaza.position.set(0, 0.06, 0);
  plaza.receiveShadow = true;
  group.add(plaza);

  // Lighting
  const ambient = new THREE.AmbientLight(0xd8e2f0, 0.95);
  group.add(ambient);
  const sun = new THREE.DirectionalLight(0xfff1d6, 1.4);
  sun.position.set(16, 28, 14);
  group.add(sun);

  // Procedural Downtown Buildings
  const buildingSpecs = [
    { x: -18, z: -14, w: 8, h: 16, d: 8, color: 0x355070 },
    { x: -7, z: -17, w: 9, h: 20, d: 7, color: 0x2b4162 },
    { x: 6, z: -17, w: 10, h: 14, d: 7, color: 0x4a4e69 },
    { x: 18, z: -13, w: 8, h: 18, d: 8, color: 0x3d5a80 },
    { x: -19, z: 6, w: 7, h: 12, d: 9, color: 0x5c4d7d },
    { x: 19, z: 8, w: 7, h: 15, d: 9, color: 0x2a6f97 },
  ];

  for (const b of buildingSpecs) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(b.w, b.h, b.d),
      new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.65 }),
    );
    mesh.position.set(b.x, b.h / 2, b.z);
    mesh.castShadow = true;
    group.add(mesh);
    occludables.push(mesh);
    colliders.push(mesh);
    obstacles.push({ x: b.x, z: b.z, radius: Math.max(b.w, b.d) * 0.55 });
  }

  // Subway Return Portal
  const subwayPortal = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 3.2, 1.4),
    new THREE.MeshStandardMaterial({ color: 0x1d3557, roughness: 0.45 }),
  );
  subwayPortal.position.set(0, 1.6, 16);
  group.add(subwayPortal);
  const subwaySign = createFloatingSignSprite("🚇 Xuống Ga Tàu Ngầm Ẩn", "Quay lại Ga Ngầm / Khu Di Sản");
  subwaySign.position.set(0, 4.1, 16);
  group.add(subwaySign);
  interactables.push({
    id: "downtown-to-subway",
    label: "🚇 Xuống Ga Tàu Điện Ngầm",
    kind: "subway-portal",
    x: 0,
    z: 14.2,
    radius: 2.3,
    targetZone: "subway",
  });

  // Job Kiosk (Delivery & Barista)
  const jobBooth = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 2.6, 2.2),
    new THREE.MeshStandardMaterial({ color: 0xf37021, roughness: 0.5 }),
  );
  jobBooth.position.set(-10, 1.3, 2);
  group.add(jobBooth);
  obstacles.push({ x: -10, z: 2, radius: 1.8 });
  const jobSign = createFloatingSignSprite("💼 Trạm Việc Làm Thành Phố", "Nhận việc Giao hàng / Barista (+Xu)");
  jobSign.position.set(-10, 3.6, 2);
  group.add(jobSign);
  interactables.push({
    id: "downtown-job-kiosk",
    label: "💼 Mở Trạm Việc Làm",
    kind: "job-kiosk",
    x: -10,
    z: 2,
    radius: 2.8,
  });

  // City Shop
  const shopBooth = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 2.8, 2.2),
    new THREE.MeshStandardMaterial({ color: 0x2e7d4f, roughness: 0.5 }),
  );
  shopBooth.position.set(10, 1.4, 2);
  group.add(shopBooth);
  obstacles.push({ x: 10, z: 2, radius: 1.9 });
  const shopSign = createFloatingSignSprite("🛍️ Cửa Hàng Thành Phố", "Mua phụ kiện 3D & vật phẩm");
  shopSign.position.set(10, 3.7, 2);
  group.add(shopSign);
  interactables.push({
    id: "downtown-city-shop",
    label: "🛍️ Mở Cửa Hàng Thành Phố",
    kind: "city-shop",
    x: 10,
    z: 2,
    radius: 2.8,
  });

  return {
    id: "downtown",
    group,
    obstacles,
    occludables,
    colliders,
    bounds: { minX: -24, maxX: 24, minZ: -20, maxZ: 20 },
    spawnPoint: { x: 0, z: 11.5 },
    interactables,
    update() {
      // Static plaza lights & buildings; remote players & HUD update separately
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
