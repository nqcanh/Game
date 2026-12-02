import * as THREE from 'three';
import { createFloatingSignSprite } from '../scene/templeScene';
import { ZODIAC_SIGNS, getZodiacByDate } from '../data/zodiac';
import type { CircleObstacle, ResultPayload } from '../utils/types';

export interface ZodiacStation {
  id: 'hoang-dao';
  name: string;
  interactPos: THREE.Vector3;
  lookTarget: THREE.Vector3;
  obstacle: CircleObstacle;
  startAnim(duration: number): void;
  updateAnim(dt: number, reducedMotion: boolean): boolean;
  computeResult(day: number, month: number): ResultPayload;
}

function createZodiacSphereTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#1a0c09');
  grad.addColorStop(0.5, '#3b1b24');
  grad.addColorStop(1, '#1a0c09');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Equator gold band
  ctx.strokeStyle = '#e8b04a';
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 196, 1024, 120);

  ctx.fillStyle = '#e8b04a';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ZODIAC_SIGNS.forEach((sign, i) => {
    const x = ((i + 0.5) / 12) * 1024;
    ctx.fillText(sign.symbol, x, 256);
  });

  return new THREE.CanvasTexture(c);
}

export function createZodiacStation(scene: THREE.Scene): ZodiacStation {
  const pos = new THREE.Vector3(-7.4, 0, 4.2);
  const group = new THREE.Group();
  group.position.copy(pos);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x4d2015, roughness: 0.7 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.3, metalness: 0.65 });

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 1.0, 16), woodMat);
  pedestal.position.y = 0.5;
  pedestal.castShadow = true;
  group.add(pedestal);

  const ringBase = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.05, 10, 24), goldMat);
  ringBase.rotation.x = Math.PI / 2;
  ringBase.position.y = 1.02;
  group.add(ringBase);

  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 28, 20),
    new THREE.MeshStandardMaterial({ map: createZodiacSphereTexture(), roughness: 0.35, metalness: 0.2 })
  );
  sphere.position.y = 1.6;
  group.add(sphere);

  const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.025, 8, 32), goldMat);
  orbitRing.position.y = 1.6;
  orbitRing.rotation.set(0.45, 0.2, 0.2);
  group.add(orbitRing);

  const sign = createFloatingSignSprite('Cung Hoàng Đạo', '12 chòm sao');
  sign.position.set(0, 2.75, 0);
  group.add(sign);

  scene.add(group);

  let timer = 0;
  let totalDuration = 2.2;
  let active = false;

  return {
    id: 'hoang-dao',
    name: 'Cung hoàng đạo',
    interactPos: new THREE.Vector3(-5.8, 0, 4.2),
    lookTarget: pos.clone(),
    obstacle: { x: pos.x, z: pos.z, radius: 1.1 },
    startAnim(duration: number) {
      totalDuration = duration;
      timer = duration;
      active = true;
    },
    updateAnim(dt: number, reducedMotion: boolean) {
      if (!active) {
        if (!reducedMotion) sphere.rotation.y += dt * 0.25;
        return false;
      }
      timer -= dt;
      const p = 1 - Math.max(0, timer / totalDuration);
      if (!reducedMotion) {
        // Fast spin slowing down smoothly
        const speed = (1 - p) * (1 - p) * 14 + 0.5;
        sphere.rotation.y += dt * speed;
        orbitRing.rotation.z += dt * speed * 0.5;
      }
      if (timer <= 0) {
        active = false;
        return true;
      }
      return false;
    },
    computeResult(day: number, month: number): ResultPayload {
      const signObj = getZodiacByDate(day, month);
      return {
        stationId: 'hoang-dao',
        stationName: 'Cung hoàng đạo',
        title: `${signObj.symbol} ${signObj.name}`,
        subtitle: `Ngày ${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')} (${signObj.dateRange}) • Hành: ${signObj.element}`,
        stampText: signObj.symbol,
        lines: [
          { label: 'Tổng quan tính cách', text: signObj.overview },
          { label: 'Lời nhắn ngắn', text: signObj.message }
        ],
        copyText: `[Chùa Linh - Cung hoàng đạo]\n${signObj.symbol} ${signObj.name} (Hành ${signObj.element})\nTính cách: ${signObj.overview}\nLời nhắn: ${signObj.message}`
      };
    }
  };
}
