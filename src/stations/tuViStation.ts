import * as THREE from 'three';
import { createFloatingSignSprite } from '../scene/templeScene';
import type { CircleObstacle, TuViChartModule } from '../utils/types';

export interface TuViStation {
  id: 'tu-vi';
  name: string;
  interactPos: THREE.Vector3;
  lookTarget: THREE.Vector3;
  obstacle: CircleObstacle;
  /** Cắm module lập lá số Tử vi 12 cung ở Giai đoạn 2 */
  chartModule: TuViChartModule | null;
}

export function createTuViStation(scene: THREE.Scene): TuViStation {
  const pos = new THREE.Vector3(7.4, 0, 4.2);
  const group = new THREE.Group();
  group.position.copy(pos);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b1b12, roughness: 0.75 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.4, metalness: 0.5 });

  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.0, 1.1), woodMat);
  pedestal.position.y = 0.5;
  group.add(pedestal);

  const scroll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.9, 14),
    new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.6 })
  );
  scroll.rotation.z = Math.PI / 2;
  scroll.position.y = 1.12;
  group.add(scroll);

  const lockRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 18), goldMat);
  lockRing.position.set(0, 1.12, 0);
  group.add(lockRing);

  const sign = createFloatingSignSprite('Tử vi - Giai đoạn 2', 'Đang hoàn thiện');
  sign.position.set(0, 2.55, 0);
  group.add(sign);

  scene.add(group);

  return {
    id: 'tu-vi',
    name: 'Tử vi - Giai đoạn 2',
    interactPos: new THREE.Vector3(5.8, 0, 4.2),
    lookTarget: pos.clone(),
    obstacle: { x: pos.x, z: pos.z, radius: 1.1 },
    chartModule: null
  };
}
