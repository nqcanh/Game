import * as THREE from 'three';
import { ChibiCharacter } from './chibiCharacter';
import type { CircleObstacle, OutfitId } from '../utils/types';

interface NpcEntry {
  character: ChibiCharacter;
  phaseOffset: number;
}

export interface NpcManager {
  update(elapsed: number, reducedMotion: boolean): void;
}

export function createNpcManager(scene: THREE.Scene, obstacles: CircleObstacle[]): NpcManager {
  const npcs: NpcEntry[] = [];

  const spawnNpc = (
    name: string,
    role: string,
    outfit: OutfitId,
    x: number,
    z: number,
    lookX: number,
    lookZ: number,
    phaseOffset: number
  ) => {
    const npc = new ChibiCharacter(name, outfit, role);
    npc.group.position.set(x, 0, z);
    npc.faceTowards(lookX, lookZ);
    scene.add(npc.group);
    obstacles.push({ x, z, radius: 0.55 });
    npcs.push({ character: npc, phaseOffset });
  };

  // 4 Thầy bói NPC đứng tại 4 gian đang hoạt động
  spawnNpc('Thầy Minh Tâm', 'Thầy Xăm', 'ao-vang-dau-troc', -1.8, -6.9, 0, -5.0, 0.2);
  spawnNpc('Thầy Thiên Cơ', 'Thầy Cân Xương', 'ao-lam', -8.6, -2.2, -5.8, -2.2, 1.1);
  spawnNpc('Cô Nguyệt Cát', 'Cô Tarot', 'ao-dai-do', 8.6, -2.2, 5.8, -2.2, 2.0);
  spawnNpc('Thầy Tinh Tú', 'Chiêm Tinh Gia', 'ao-lam', -8.6, 4.2, -5.8, 4.2, 2.9);

  // 4 Khách hành hương NPC đứng trước các gian hàng
  spawnNpc('Lan Anh', 'Khách hành hương', 'ao-dai-do', -1.9, -4.5, 0, -7.2, 0.7);
  spawnNpc('Quốc Bảo', 'Khách hành hương', 'ao-ba-ba-xanh', -4.8, -0.7, -7.4, -2.2, 1.6);
  spawnNpc('Thảo Vy', 'Khách hành hương', 'ao-dai-do', 4.9, -3.5, 7.4, -2.2, 2.5);
  spawnNpc('Minh Khôi', 'Khách hành hương', 'ao-ba-ba-xanh', -4.8, 5.4, -7.4, 4.2, 3.4);

  return {
    update(elapsed: number, reducedMotion: boolean) {
      if (reducedMotion) return;
      for (const item of npcs) {
        item.character.group.position.y = Math.sin(elapsed * 2.1 + item.phaseOffset) * 0.025;
      }
    }
  };
}
