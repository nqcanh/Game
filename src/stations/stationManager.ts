import * as THREE from 'three';
import { createXinQueStation, type XinQueStation } from './xinQueStation';
import { createCanXuongStation, type CanXuongStation } from './canXuongStation';
import { createTarotStation, type TarotStation } from './tarotStation';
import { createZodiacStation, type ZodiacStation } from './zodiacStation';
import { createTuViStation, type TuViStation } from './tuViStation';
import type { CircleObstacle, StationId } from '../utils/types';

export interface StationManager {
  xinQue: XinQueStation;
  canXuong: CanXuongStation;
  tarot: TarotStation;
  zodiac: ZodiacStation;
  tuVi: TuViStation;
  getNearestStation(playerPos: THREE.Vector3): { id: StationId; name: string; distance: number; lookTarget: THREE.Vector3 } | null;
  updateAnimations(dt: number, reducedMotion: boolean): StationId | null;
}

export function createStationManager(scene: THREE.Scene, obstacles: CircleObstacle[]): StationManager {
  const xinQue = createXinQueStation(scene);
  const canXuong = createCanXuongStation(scene);
  const tarot = createTarotStation(scene);
  const zodiac = createZodiacStation(scene);
  const tuVi = createTuViStation(scene);

  obstacles.push(canXuong.obstacle, tarot.obstacle, zodiac.obstacle, tuVi.obstacle);

  const entries = [
    { id: xinQue.id, name: xinQue.name, interactPos: xinQue.interactPos, lookTarget: xinQue.lookTarget },
    { id: canXuong.id, name: canXuong.name, interactPos: canXuong.interactPos, lookTarget: canXuong.lookTarget },
    { id: tarot.id, name: tarot.name, interactPos: tarot.interactPos, lookTarget: tarot.lookTarget },
    { id: zodiac.id, name: zodiac.name, interactPos: zodiac.interactPos, lookTarget: zodiac.lookTarget },
    { id: tuVi.id, name: tuVi.name, interactPos: tuVi.interactPos, lookTarget: tuVi.lookTarget }
  ];

  return {
    xinQue,
    canXuong,
    tarot,
    zodiac,
    tuVi,
    getNearestStation(playerPos: THREE.Vector3) {
      let best: { id: StationId; name: string; distance: number; lookTarget: THREE.Vector3 } | null = null;
      for (const s of entries) {
        const d = playerPos.distanceTo(s.interactPos);
        if (d < 3.0 && (!best || d < best.distance)) {
          best = { id: s.id, name: s.name, distance: d, lookTarget: s.lookTarget };
        }
      }
      return best;
    },
    updateAnimations(dt: number, reducedMotion: boolean): StationId | null {
      if (xinQue.updateAnim(dt, reducedMotion)) return 'xin-que';
      if (canXuong.updateAnim(dt, reducedMotion)) return 'can-xuong';
      if (tarot.updateAnim(dt, reducedMotion)) return 'tarot';
      if (zodiac.updateAnim(dt, reducedMotion)) return 'hoang-dao';
      return null;
    }
  };
}
