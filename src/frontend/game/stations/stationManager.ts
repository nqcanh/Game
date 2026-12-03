import * as THREE from "three";
import type { CircleObstacle, StationId } from "../types";
import { createCanXuongStation, type CanXuongStation } from "./canXuongStation";
import { createTarotStation, type TarotStation } from "./tarotStation";
import { createTuViStation, type TuViStation } from "./tuViStation";
import { createXinQueStation, type XinQueStation } from "./xinQueStation";
import { createZodiacStation, type ZodiacStation } from "./zodiacStation";

export interface StationEntry {
  id: StationId;
  name: string;
  interactPos: THREE.Vector3;
  lookTarget: THREE.Vector3;
}

export interface StationManager {
  xinQue: XinQueStation;
  canXuong: CanXuongStation;
  tarot: TarotStation;
  zodiac: ZodiacStation;
  tuVi: TuViStation;
  entries: StationEntry[];
  getStationById(id: StationId): StationEntry | undefined;
  getNearestStation(playerPos: THREE.Vector3): (StationEntry & { distance: number }) | null;
  updateAnimations(dt: number, reducedMotion: boolean): StationId | null;
}

export function createStationManager(scene: THREE.Scene, obstacles: CircleObstacle[]): StationManager {
  const xinQue = createXinQueStation(scene);
  const canXuong = createCanXuongStation(scene);
  const tarot = createTarotStation(scene);
  const zodiac = createZodiacStation(scene);
  const tuVi = createTuViStation(scene);

  obstacles.push(canXuong.obstacle, tarot.obstacle, zodiac.obstacle, tuVi.obstacle);

  const entries: StationEntry[] = [
    { id: xinQue.id, name: xinQue.name, interactPos: xinQue.interactPos, lookTarget: xinQue.lookTarget },
    { id: tuVi.id, name: tuVi.name, interactPos: tuVi.interactPos, lookTarget: tuVi.lookTarget },
    { id: canXuong.id, name: canXuong.name, interactPos: canXuong.interactPos, lookTarget: canXuong.lookTarget },
    { id: tarot.id, name: tarot.name, interactPos: tarot.interactPos, lookTarget: tarot.lookTarget },
    { id: zodiac.id, name: zodiac.name, interactPos: zodiac.interactPos, lookTarget: zodiac.lookTarget },
  ];

  return {
    xinQue,
    canXuong,
    tarot,
    zodiac,
    tuVi,
    entries,
    getStationById(id: StationId) {
      return entries.find((e) => e.id === id);
    },
    getNearestStation(playerPos: THREE.Vector3) {
      let best: (StationEntry & { distance: number }) | null = null;
      for (const s of entries) {
        const d = playerPos.distanceTo(s.interactPos);
        if (d < 3.0 && (!best || d < best.distance)) {
          best = { ...s, distance: d };
        }
      }
      return best;
    },
    updateAnimations(dt: number, reducedMotion: boolean): StationId | null {
      if (xinQue.updateAnim(dt, reducedMotion)) return "xin-que";
      if (canXuong.updateAnim(dt, reducedMotion)) return "can-xuong";
      if (tarot.updateAnim(dt, reducedMotion)) return "tarot";
      if (zodiac.updateAnim(dt, reducedMotion)) return "hoang-dao";
      if (tuVi.updateAnim(dt, reducedMotion)) return "tu-vi";
      return null;
    },
  };
}
