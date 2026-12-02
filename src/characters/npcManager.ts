import * as THREE from 'three';
import { ChibiCharacter, OUTFIT_PRESETS } from './chibiCharacter';
import type { CharacterCustomization, CircleObstacle } from '../utils/types';

interface NpcEntry {
  character: ChibiCharacter;
  phaseOffset: number;
  baseX: number;
  baseZ: number;
  patrolRadius: number;
}

export interface NpcManager {
  update(elapsed: number, playerPos: THREE.Vector3, reducedMotion: boolean): void;
}

export function createNpcManager(scene: THREE.Scene, obstacles: CircleObstacle[]): NpcManager {
  const npcs: NpcEntry[] = [];

  const spawnNpc = (
    name: string,
    role: string,
    presetIndex: number,
    x: number,
    z: number,
    lookX: number,
    lookZ: number,
    phaseOffset: number,
    patrolRadius = 0
  ) => {
    const preset = OUTFIT_PRESETS[presetIndex % OUTFIT_PRESETS.length].config;
    const cfg: CharacterCustomization = { name, ...preset };
    const npc = new ChibiCharacter(cfg, role);
    npc.group.position.set(x, 0, z);
    npc.faceTowards(lookX, lookZ);
    npc.setLabelMode('short');
    scene.add(npc.group);
    if (patrolRadius === 0) {
      obstacles.push({ x, z, radius: 0.55 });
    }
    npcs.push({ character: npc, phaseOffset, baseX: x, baseZ: z, patrolRadius });
  };

  // 4 Thầy bói NPC đứng tại 4 gian trong chùa
  spawnNpc('Thầy Minh Tâm', 'Thầy Xăm', 1, -2.0, -7.0, 0, -5.0, 0.2);
  spawnNpc('Thầy Thiên Cơ', 'Thầy Cân Xương', 3, -8.8, -2.2, -5.8, -2.2, 1.1);
  spawnNpc('Cô Nguyệt Cát', 'Cô Tarot', 0, 8.8, -2.2, 5.8, -2.2, 2.0);
  spawnNpc('Thầy Tinh Tú', 'Chiêm Tinh Gia', 3, -8.8, 4.2, -5.8, 4.2, 2.9);

  // 4 Khách hành hương NPC đứng trước các gian hàng
  spawnNpc('Lan Anh', 'Khách hành hương', 0, -2.1, -4.6, 0, -7.2, 0.7);
  spawnNpc('Quốc Bảo', 'Khách hành hương', 2, -5.0, -0.7, -7.4, -2.2, 1.6);
  spawnNpc('Thảo Vy', 'Khách hành hương', 0, 5.0, -3.5, 7.4, -2.2, 2.5);
  spawnNpc('Minh Khôi', 'Khách hành hương', 2, -5.0, 5.5, -7.4, 4.2, 3.4);

  // 4 Sinh viên Đại học FPT đi lại ngoài sân trường
  spawnNpc('Hoàng Nam', 'Sinh viên FPT', 4, 15.0, 21.0, 18.0, 24.0, 0.5, 1.6);
  spawnNpc('Ngọc Hân', 'Sinh viên FPT', 4, 21.5, 22.5, 19.0, 20.0, 1.8, 1.4);
  spawnNpc('Tuấn Kiệt', 'Sinh viên FPT', 4, 12.0, 25.0, 16.0, 25.0, 2.7, 1.5);
  spawnNpc('Bảo Trâm', 'Sinh viên FPT', 4, 24.0, 19.5, 20.0, 22.0, 3.6, 1.2);

  return {
    update(elapsed: number, playerPos: THREE.Vector3, reducedMotion: boolean) {
      for (const item of npcs) {
        // Nhãn thông minh: lại gần (< 5.5m) mới hiện đầy đủ 2 dòng, ở xa chỉ hiện tên ngắn hoặc ẩn để tránh chồng chéo
        const dist = playerPos.distanceTo(item.character.group.position);
        if (dist < 5.5) {
          item.character.setLabelMode('full');
        } else if (dist < 13.0) {
          item.character.setLabelMode('short');
        } else {
          item.character.setLabelMode('hidden');
        }

        if (reducedMotion) continue;

        if (item.patrolRadius > 0) {
          const angle = elapsed * 0.45 + item.phaseOffset;
          const nx = item.baseX + Math.cos(angle) * item.patrolRadius;
          const nz = item.baseZ + Math.sin(angle) * item.patrolRadius;
          item.character.faceTowards(nx, nz);
          item.character.group.position.set(nx, Math.abs(Math.sin(elapsed * 5)) * 0.04, nz);
        } else {
          item.character.group.position.y = Math.sin(elapsed * 2.1 + item.phaseOffset) * 0.025;
        }
      }
    }
  };
}
