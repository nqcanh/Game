import * as THREE from "three";
import { createFloatingSignSprite } from "../templeScene";
import type { CircleObstacle } from "../types";

export interface TuViStation {
  id: "tu-vi";
  name: string;
  interactPos: THREE.Vector3;
  lookTarget: THREE.Vector3;
  obstacle: CircleObstacle;
  startAnim(duration: number): void;
  updateAnim(dt: number, reducedMotion: boolean): boolean;
}

export function createTuViStation(scene: THREE.Scene): TuViStation {
  const pos = new THREE.Vector3(7.4, 0, 4.2);
  const group = new THREE.Group();
  group.position.copy(pos);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b1b12, roughness: 0.75 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xc8372d, roughness: 0.55 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.35, metalness: 0.6 });

  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 1.15), woodMat);
  pedestal.position.y = 0.5;
  pedestal.castShadow = true;
  group.add(pedestal);

  const tableTrim = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.12, 1.22), redMat);
  tableTrim.position.y = 1.02;
  group.add(tableTrim);

  const scroll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.95, 16),
    new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.55 }),
  );
  scroll.rotation.z = Math.PI / 2;
  scroll.position.y = 1.24;
  group.add(scroll);

  const baguaRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 10, 24), goldMat);
  baguaRing.position.set(0, 1.55, 0);
  group.add(baguaRing);

  const sign = createFloatingSignSprite("Tử Vi & Bát Tự", "12 Cung & Tứ Trụ");
  sign.position.set(0, 2.65, 0);
  group.add(sign);

  scene.add(group);

  let timer = 0;
  let totalDuration = 1.6;
  let active = false;

  return {
    id: "tu-vi",
    name: "Tử vi 12 cung & Bát tự",
    interactPos: new THREE.Vector3(5.8, 0, 4.2),
    lookTarget: pos.clone(),
    obstacle: { x: pos.x, z: pos.z, radius: 1.15 },
    startAnim(duration: number) {
      totalDuration = duration;
      timer = duration;
      active = true;
    },
    updateAnim(dt: number, reducedMotion: boolean) {
      if (!active) {
        if (!reducedMotion) baguaRing.rotation.y += dt * 0.6;
        return false;
      }
      timer -= dt;
      const p = 1 - Math.max(0, timer / totalDuration);
      if (!reducedMotion) {
        baguaRing.rotation.y += dt * (4 + (1 - p) * 10);
        scroll.position.y = 1.24 + Math.sin(p * Math.PI) * 0.24;
      }
      if (timer <= 0) {
        active = false;
        scroll.position.y = 1.24;
        return true;
      }
      return false;
    },
  };
}
