import * as THREE from "three";
import { createFloatingSignSprite } from "../templeScene";
import type { CircleObstacle } from "../types";

export interface CanXuongStation {
  id: "can-xuong";
  name: string;
  interactPos: THREE.Vector3;
  lookTarget: THREE.Vector3;
  obstacle: CircleObstacle;
  startAnim(duration: number, totalChi?: number): void;
  updateAnim(dt: number, reducedMotion: boolean): boolean;
}

export function createCanXuongStation(scene: THREE.Scene): CanXuongStation {
  const pos = new THREE.Vector3(-7.4, 0, -2.2);
  const group = new THREE.Group();
  group.position.copy(pos);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x4d2015, roughness: 0.7 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xc8372d, roughness: 0.6 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.3, metalness: 0.65 });

  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 1.15), redMat);
  tableTop.position.y = 1.0;
  tableTop.castShadow = true;
  group.add(tableTop);

  const tableBase = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.92, 0.95), woodMat);
  tableBase.position.y = 0.46;
  group.add(tableBase);

  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.12, 0.9, 12), goldMat);
  stand.position.set(0, 1.5, 0);
  group.add(stand);

  const beam = new THREE.Group();
  beam.position.set(0, 1.92, 0);

  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.2, 10), goldMat);
  bar.rotation.z = Math.PI / 2;
  beam.add(bar);

  [-0.55, 0.55].forEach((px) => {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.35, 6), goldMat);
    cord.position.set(px, -0.18, 0);
    beam.add(cord);

    const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.05, 14), goldMat);
    pan.position.set(px, -0.36, 0);
    beam.add(pan);
  });

  group.add(beam);

  const sign = createFloatingSignSprite("Cân Xương", "Viên Thiên Cang");
  sign.position.set(0, 2.75, 0);
  group.add(sign);

  scene.add(group);

  let timer = 0;
  let totalDuration = 1.6;
  let targetTilt = 0;
  let active = false;

  return {
    id: "can-xuong",
    name: "Cân xương",
    interactPos: new THREE.Vector3(-5.8, 0, -2.2),
    lookTarget: pos.clone(),
    obstacle: { x: pos.x, z: pos.z, radius: 1.2 },
    startAnim(duration: number, totalChi = 42) {
      totalDuration = duration;
      timer = duration;
      active = true;
      targetTilt = THREE.MathUtils.clamp((totalChi - 42) / 90, -0.28, 0.28);
    },
    updateAnim(dt: number, reducedMotion: boolean) {
      if (!active) return false;
      timer -= dt;
      const p = 1 - Math.max(0, timer / totalDuration);
      if (!reducedMotion) {
        const swing = Math.sin(p * Math.PI * 6) * 0.24 * (1 - p);
        beam.rotation.z = swing + targetTilt * p;
      } else {
        beam.rotation.z = targetTilt;
      }
      if (timer <= 0) {
        active = false;
        beam.rotation.z = targetTilt;
        return true;
      }
      return false;
    },
  };
}
