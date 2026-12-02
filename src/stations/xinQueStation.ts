import * as THREE from 'three';
import { createFloatingSignSprite } from '../scene/templeScene';
import { FORTUNE_TOPICS } from '../data/fortunes';
import type { FortuneTopicId, ResultPayload } from '../utils/types';

export interface XinQueStation {
  id: 'xin-que';
  name: string;
  interactPos: THREE.Vector3;
  lookTarget: THREE.Vector3;
  startAnim(duration: number): void;
  updateAnim(dt: number, reducedMotion: boolean): boolean;
  computeResult(topicId: FortuneTopicId): ResultPayload;
}

export function createXinQueStation(scene: THREE.Scene): XinQueStation {
  const tubeGroup = new THREE.Group();
  tubeGroup.position.set(0.42, 1.07, -7.25);

  const bambooMat = new THREE.MeshStandardMaterial({ color: 0xb57632, roughness: 0.6 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xc8372d, roughness: 0.5 });
  const stickMat = new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.5 });

  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.5, 16), bambooMat);
  tube.position.y = 0.25;
  tubeGroup.add(tube);

  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.156, 0.156, 0.07, 16), redMat);
  band.position.y = 0.36;
  tubeGroup.add(band);

  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.52, 0.015), stickMat);
    s.position.set(Math.cos(a) * 0.06, 0.37, Math.sin(a) * 0.06);
    s.rotation.z = (Math.random() - 0.5) * 0.22;
    tubeGroup.add(s);
  }

  const risingStick = new THREE.Mesh(
    new THREE.BoxGeometry(0.032, 0.62, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xe8b04a, emissive: 0x3a2000 })
  );
  risingStick.visible = false;
  tubeGroup.add(risingStick);

  const sign = createFloatingSignSprite('Xin Quẻ', 'Bàn thờ chính');
  sign.position.set(0, 3.85, -7.2);
  scene.add(sign);
  scene.add(tubeGroup);

  let timer = 0;
  let totalDuration = 2.2;
  let active = false;

  return {
    id: 'xin-que',
    name: 'Xin quẻ',
    interactPos: new THREE.Vector3(0, 0, -5.6),
    lookTarget: new THREE.Vector3(0, 0, -7.8),
    startAnim(duration: number) {
      totalDuration = duration;
      timer = duration;
      active = true;
      risingStick.visible = true;
      risingStick.position.set(0, 0.25, 0);
    },
    updateAnim(dt: number, reducedMotion: boolean) {
      if (!active) return false;
      timer -= dt;
      const p = 1 - Math.max(0, timer / totalDuration);
      if (!reducedMotion) {
        tubeGroup.rotation.z = Math.sin(p * Math.PI * 12) * 0.18 * (1 - p * 0.5);
        tubeGroup.rotation.x = Math.cos(p * Math.PI * 10) * 0.12 * (1 - p * 0.5);
        risingStick.position.y = 0.28 + Math.min(1, p * 1.25) * 0.55;
      }
      if (timer <= 0) {
        active = false;
        tubeGroup.rotation.set(0, 0, 0);
        risingStick.visible = false;
        return true;
      }
      return false;
    },
    computeResult(topicId: FortuneTopicId): ResultPayload {
      const group = FORTUNE_TOPICS[topicId] ?? FORTUNE_TOPICS['tinh-duyen'];
      const picked = group.items[Math.floor(Math.random() * group.items.length)];
      const numText = String(picked.number).padStart(2, '0');
      return {
        stationId: 'xin-que',
        stationName: 'Xin quẻ',
        title: `Quẻ số ${numText}: ${picked.title}`,
        subtitle: `Chủ đề: ${group.label} • Mức: ${picked.level}`,
        stampText: picked.level === 'Bình' ? 'Bình' : 'Cát',
        lines: [
          { label: 'Lời giải', text: picked.meaning },
          { label: 'Số may mắn', text: picked.luckyNumber },
          { label: 'Màu hợp', text: picked.luckyColor }
        ],
        copyText: `[Chùa Linh - Xin quẻ]\nQuẻ số ${numText}: ${picked.title} (${picked.level})\nChủ đề: ${group.label}\n${picked.meaning}\nSố may mắn: ${picked.luckyNumber} | Màu hợp: ${picked.luckyColor}`
      };
    }
  };
}
