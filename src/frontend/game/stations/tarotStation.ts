import * as THREE from "three";
import { createFloatingSignSprite } from "../templeScene";
import type { CircleObstacle } from "../types";

export interface TarotPreviewCard {
  name: string;
  reversed?: boolean;
}

export interface TarotStation {
  id: "tarot";
  name: string;
  interactPos: THREE.Vector3;
  lookTarget: THREE.Vector3;
  obstacle: CircleObstacle;
  startAnim(duration: number, cards?: TarotPreviewCard[]): void;
  updateAnim(dt: number, reducedMotion: boolean): boolean;
}

function createTarotFrontTexture(label: string, reversed = false): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#f3ead6";
  ctx.fillRect(0, 0, 256, 384);

  ctx.strokeStyle = "#c8372d";
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, 228, 356);

  ctx.strokeStyle = "#e8b04a";
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 208, 336);

  ctx.fillStyle = "#1a0c09";
  ctx.font = 'bold 34px "Times New Roman", Times, serif';
  ctx.textAlign = "center";
  ctx.fillText(reversed ? "↻ Ngược" : "↑ Xuôi", 128, 86);

  ctx.strokeStyle = "#c8372d";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(128, 125);
  ctx.lineTo(175, 192);
  ctx.lineTo(128, 259);
  ctx.lineTo(81, 192);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = "#c8372d";
  ctx.font = 'bold 24px "Times New Roman", Times, serif';
  ctx.fillText(label.split("(")[0].trim(), 128, 318, 190);

  return new THREE.CanvasTexture(c);
}

function createTarotBackTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#5c1410";
  ctx.fillRect(0, 0, 256, 384);
  ctx.strokeStyle = "#e8b04a";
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
      [sideMat, sideMat, backMat, frontMat, sideMat, sideMat],
    );
    mesh.position.set(cx, 1.1, 0);
    mesh.rotation.y = Math.PI / 2;
    group.add(mesh);
    cardMeshes.push(mesh);
    frontMats.push(frontMat);
  });

  const sign = createFloatingSignSprite("Bói Tarot", "78 lá Ẩn chính & phụ");
  sign.position.set(0, 2.55, 0);
  group.add(sign);

  scene.add(group);

  let timer = 0;
  let totalDuration = 1.6;
  let active = false;

  return {
    id: "tarot",
    name: "Bói Tarot",
    interactPos: new THREE.Vector3(5.8, 0, -2.2),
    lookTarget: pos.clone(),
    obstacle: { x: pos.x, z: pos.z, radius: 1.25 },
    startAnim(duration: number, cards?: TarotPreviewCard[]) {
      const defaults: TarotPreviewCard[] = [
        { name: "Quá khứ" },
        { name: "Hiện tại" },
        { name: "Tương lai" },
      ];
      const list = cards && cards.length > 0 ? cards : defaults;
      cardMeshes.forEach((m, i) => {
        const card = list[i % list.length];
        frontMats[i].map?.dispose();
        frontMats[i].map = createTarotFrontTexture(card.name, card.reversed);
        frontMats[i].needsUpdate = true;
        m.rotation.x = 0;
        m.position.y = 1.1;
      });
      totalDuration = duration;
      timer = duration;
      active = true;
    },
    updateAnim(dt: number, reducedMotion: boolean) {
      if (!active) return false;
      timer -= dt;
      const p = 1 - Math.max(0, timer / totalDuration);

      cardMeshes.forEach((m, i) => {
        const start = i * 0.22;
        const localP = THREE.MathUtils.clamp((p - start) / 0.45, 0, 1);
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
  };
}
