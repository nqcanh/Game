import * as THREE from 'three';
import { createFloatingSignSprite } from '../scene/templeScene';
import { MAJOR_ARCANA, type TarotCardData } from '../data/tarot';
import type { CircleObstacle, ResultPayload } from '../utils/types';

export interface TarotStation {
  id: 'tarot';
  name: string;
  interactPos: THREE.Vector3;
  lookTarget: THREE.Vector3;
  obstacle: CircleObstacle;
  drawAndStartAnim(duration: number): TarotCardData[];
  updateAnim(dt: number, reducedMotion: boolean): boolean;
  buildResult(cards: TarotCardData[]): ResultPayload;
}

function createTarotFrontTexture(card: TarotCardData): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f3ead6';
  ctx.fillRect(0, 0, 256, 384);

  ctx.strokeStyle = '#c8372d';
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, 228, 356);

  ctx.strokeStyle = '#e8b04a';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 208, 336);

  ctx.fillStyle = '#1a0c09';
  ctx.font = 'bold 42px "Times New Roman", Times, serif';
  ctx.textAlign = 'center';
  ctx.fillText(card.roman, 128, 92);

  // Decorative diamond
  ctx.strokeStyle = '#c8372d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(128, 125);
  ctx.lineTo(175, 192);
  ctx.lineTo(128, 259);
  ctx.lineTo(81, 192);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = '#c8372d';
  ctx.font = 'bold 26px "Times New Roman", Times, serif';
  ctx.fillText(card.name, 128, 318, 190);

  return new THREE.CanvasTexture(c);
}

function createTarotBackTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#5c1410';
  ctx.fillRect(0, 0, 256, 384);
  ctx.strokeStyle = '#e8b04a';
  ctx.lineWidth = 8;
  ctx.strokeRect(16, 16, 224, 352);

  ctx.beginPath();
  ctx.arc(128, 192, 46, 0, Math.PI * 2);
  ctx.stroke();
  return new THREE.CanvasTexture(c);
}

export function createTarotStation(scene: THREE.Scene): TarotStation {
  const pos = new THREE.Vector3(7.4, 0, -2.2);
  const group = new THREE.Group();
  group.position.copy(pos);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x4d2015, roughness: 0.7 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xc8372d, roughness: 0.6 });

  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.14, 1.25), redMat);
  tableTop.position.y = 1.0;
  tableTop.castShadow = true;
  group.add(tableTop);

  const tableBase = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.92, 1.0), woodMat);
  tableBase.position.y = 0.46;
  group.add(tableBase);

  const backTex = createTarotBackTexture();
  const cardMeshes: THREE.Mesh[] = [];
  const frontMats: THREE.MeshStandardMaterial[] = [];

  [-0.56, 0, 0.56].forEach((cx) => {
    const frontMat = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.5 });
    const backMat = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.5 });
    const sideMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a });

    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.02, 0.64),
      [sideMat, sideMat, backMat, frontMat, sideMat, sideMat]
    );
    mesh.position.set(cx, 1.1, 0);
    mesh.rotation.y = Math.PI / 2;
    group.add(mesh);
    cardMeshes.push(mesh);
    frontMats.push(frontMat);
  });

  const sign = createFloatingSignSprite('Bói Tarot', 'Ẩn chính (3 lá)');
  sign.position.set(0, 2.55, 0);
  group.add(sign);

  scene.add(group);

  let timer = 0;
  let totalDuration = 2.4;
  let active = false;

  return {
    id: 'tarot',
    name: 'Bói Tarot',
    interactPos: new THREE.Vector3(5.8, 0, -2.2),
    lookTarget: pos.clone(),
    obstacle: { x: pos.x, z: pos.z, radius: 1.25 },
    drawAndStartAnim(duration: number): TarotCardData[] {
      const pool = [...MAJOR_ARCANA];
      const drawn: TarotCardData[] = [];
      for (let i = 0; i < 3; i++) {
        const idx = Math.floor(Math.random() * pool.length);
        drawn.push(pool.splice(idx, 1)[0]);
      }

      drawn.forEach((card, i) => {
        frontMats[i].map?.dispose();
        frontMats[i].map = createTarotFrontTexture(card);
        frontMats[i].needsUpdate = true;
        cardMeshes[i].rotation.x = 0;
        cardMeshes[i].position.y = 1.1;
      });

      totalDuration = duration;
      timer = duration;
      active = true;
      return drawn;
    },
    updateAnim(dt: number, reducedMotion: boolean) {
      if (!active) return false;
      timer -= dt;
      const p = 1 - Math.max(0, timer / totalDuration);

      cardMeshes.forEach((m, i) => {
        const start = i * 0.25;
        const localP = THREE.MathUtils.clamp((p - start) / 0.4, 0, 1);
        if (reducedMotion) {
          m.rotation.x = Math.PI;
          m.position.y = 1.12;
        } else {
          m.rotation.x = localP * Math.PI;
          m.position.y = 1.1 + Math.sin(localP * Math.PI) * 0.22;
        }
      });

      if (timer <= 0) {
        active = false;
        cardMeshes.forEach((m) => {
          m.rotation.x = Math.PI;
          m.position.y = 1.12;
        });
        return true;
      }
      return false;
    },
    buildResult(cards: TarotCardData[]): ResultPayload {
      const positions = ['Quá khứ', 'Hiện tại', 'Tương lai'];
      return {
        stationId: 'tarot',
        stationName: 'Bói Tarot',
        title: 'Trải bài 3 lá Ẩn chính',
        subtitle: 'Thông điệp tích cực (lá xuôi)',
        stampText: 'Bài',
        lines: cards.map((c, idx) => ({
          label: `${positions[idx]}: ${c.roman}. ${c.name}`,
          text: c.meaning
        })),
        copyText: `[Chùa Linh - Bói Tarot]\n` + cards.map((c, idx) => `${positions[idx]} - ${c.roman}. ${c.name}: ${c.meaning}`).join('\n')
      };
    }
  };
}
