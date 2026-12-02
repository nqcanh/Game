import * as THREE from 'three';
import './styles/main.css';
import { createTempleScene } from './scene/templeScene';
import { createExteriorScene } from './scene/exteriorScene';
import { ChibiCharacter } from './characters/chibiCharacter';
import { createNpcManager } from './characters/npcManager';
import { createStationManager } from './stations/stationManager';
import { initSetupModal } from './ui/setupModal';
import { initResultPaper } from './ui/resultPaper';
import { initHistoryModal } from './ui/historyModal';
import { initHud } from './ui/hud';
import { appendHistory } from './utils/storage';
import { getAnimDuration, prefersReducedMotion } from './utils/reducedMotion';
import type { CharacterCustomization, ResultPayload, StationId } from './utils/types';

const canvasRoot = document.getElementById('canvas-root')!;
const toastEl = document.getElementById('toast')!;
const zoneBadge = document.getElementById('zone-badge')!;
const minimapCanvas = document.getElementById('minimap-canvas') as HTMLCanvasElement;
const minimapCtx = minimapCanvas.getContext('2d');

function showToast(msg: string): void {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  window.setTimeout(() => toastEl.classList.remove('show'), 2500);
}

// Khởi tạo không gian Chùa Linh + Ngoại cảnh (Cổng Tam Quan & Đại học FPT)
const temple = createTempleScene(canvasRoot);
createExteriorScene(temple.scene, temple.obstacles);
const stations = createStationManager(temple.scene, temple.obstacles);
const npcManager = createNpcManager(temple.scene, temple.obstacles);

let playerName = 'Minh An';
let started = false;
let busy = false;
let overviewMode = false;
let pendingResult: ResultPayload | null = null;
let zoomDistance = 4.6;
let previewYaw = 0;

const clampZoom = (val: number) => THREE.MathUtils.clamp(val, 2.2, 12.0);
const applyZoomFov = () => {
  const targetFov = THREE.MathUtils.clamp(38 + zoomDistance * 3.0, 42, 74);
  if (Math.abs(temple.camera.fov - targetFov) > 0.1) {
    temple.camera.fov = targetFov;
    temple.camera.updateProjectionMatrix();
  }
};

const resultPaper = initResultPaper(showToast);
const historyModal = initHistoryModal(showToast);

let player!: ChibiCharacter;

const setupModal = initSetupModal({
  onPreviewChange(cfg: CharacterCustomization) {
    player.applyCustomization(cfg);
  },
  onConfirm(cfg: CharacterCustomization) {
    playerName = cfg.name;
    player.applyCustomization(cfg);
    if (!started) {
      player.group.rotation.y = 0;
      started = true;
      hud.show();
    } else {
      showToast(`Đã cập nhật: ${cfg.name}`);
    }
  }
});

player = new ChibiCharacter(setupModal.getInitialConfig(), 'Khách hành hương');
player.group.position.set(0, 0, 8.2);
temple.scene.add(player.group);

function triggerStationAction(stationId: StationId, lookTarget: THREE.Vector3, payload: ResultPayload): void {
  busy = true;
  pendingResult = payload;
  player.faceTowards(lookTarget.x, lookTarget.z);
  hud.setNearbyStation(null, true);
  if (stationId === 'xin-que') {
    stations.xinQue.startAnim(getAnimDuration(2.2));
  } else if (stationId === 'hoang-dao') {
    stations.zodiac.startAnim(getAnimDuration(2.3));
  }
}

const hud = initHud({
  onXinQue(topic) {
    if (busy) return;
    const payload = stations.xinQue.computeResult(topic);
    triggerStationAction('xin-que', stations.xinQue.lookTarget, payload);
  },
  onCanXuong(yearIdx, month, day, hourIdx) {
    if (busy) return;
    const { totalChi, payload } = stations.canXuong.computeResult(yearIdx, month, day, hourIdx);
    busy = true;
    pendingResult = payload;
    player.faceTowards(stations.canXuong.lookTarget.x, stations.canXuong.lookTarget.z);
    hud.setNearbyStation(null, true);
    stations.canXuong.startAnim(getAnimDuration(2.4), totalChi);
  },
  onTarot() {
    if (busy) return;
    const cards = stations.tarot.drawAndStartAnim(getAnimDuration(2.6));
    const payload = stations.tarot.buildResult(cards);
    busy = true;
    pendingResult = payload;
    player.faceTowards(stations.tarot.lookTarget.x, stations.tarot.lookTarget.z);
    hud.setNearbyStation(null, true);
  },
  onZodiac(day, month) {
    if (busy) return;
    const payload = stations.zodiac.computeResult(day, month);
    triggerStationAction('hoang-dao', stations.zodiac.lookTarget, payload);
  }
});

// Nút Đổi đồ / Tên, Toàn cảnh, Zoom +/-
document.getElementById('open-setup-btn')!.addEventListener('click', () => {
  setupModal.showForEdit();
});

const overviewBtn = document.getElementById('overview-btn') as HTMLButtonElement;
overviewBtn.addEventListener('click', () => {
  overviewMode = !overviewMode;
  overviewBtn.setAttribute('aria-pressed', overviewMode ? 'true' : 'false');
  overviewBtn.textContent = overviewMode ? '🚶 Theo nhân vật' : '🔭 Toàn cảnh';
});

document.getElementById('zoom-in-btn')!.addEventListener('click', () => {
  zoomDistance = clampZoom(zoomDistance - 1.1);
  applyZoomFov();
});

document.getElementById('zoom-out-btn')!.addEventListener('click', () => {
  zoomDistance = clampZoom(zoomDistance + 1.1);
  applyZoomFov();
});

window.addEventListener(
  'wheel',
  (e) => {
    if (!started || resultPaper.isOpen() || historyModal.isOpen() || setupModal.isOpen()) return;
    e.preventDefault();
    zoomDistance = clampZoom(zoomDistance + e.deltaY * 0.004);
    applyZoomFov();
  },
  { passive: false }
);

// Kéo xoay 360 độ khi đang mở bảng đổi đồ
let dragSetup = false;
let dragLastX = 0;
canvasRoot.addEventListener('pointerdown', (e) => {
  if (setupModal.isOpen()) {
    dragSetup = true;
    dragLastX = e.clientX;
  }
});
window.addEventListener('pointermove', (e) => {
  if (dragSetup && setupModal.isOpen()) {
    previewYaw += (e.clientX - dragLastX) * 0.014;
    dragLastX = e.clientX;
  }
});
window.addEventListener('pointerup', () => {
  dragSetup = false;
});

// Chụm 2 ngón để zoom trên điện thoại
let lastPinchDist = 0;
window.addEventListener('touchstart', (e) => {
  if (e.touches.length === 2) {
    lastPinchDist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
  }
});
window.addEventListener(
  'touchmove',
  (e) => {
    if (!started || e.touches.length !== 2) return;
    e.preventDefault();
    const dist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
    if (lastPinchDist > 0) {
      zoomDistance = clampZoom(zoomDistance - (dist - lastPinchDist) * 0.02);
      applyZoomFov();
    }
    lastPinchDist = dist;
  },
  { passive: false }
);

// Bàn phím
const keys = new Set<string>();
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
    keys.add(k);
    if (started && !resultPaper.isOpen() && !historyModal.isOpen() && !setupModal.isOpen()) {
      e.preventDefault();
    }
  }
});
window.addEventListener('keyup', (e) => {
  keys.delete(e.key.toLowerCase());
});

window.addEventListener('resize', () => temple.resize());

// Vẽ minimap & cập nhật nhãn địa điểm (chỉ hiện minimap khi ra ngoài sân/FPT để giữ trong chùa gọn thoáng)
const minimapBox = document.getElementById('minimap-box')!;
function updateMinimap(px: number, pz: number): void {
  minimapBox.style.display = pz > 12.2 || overviewMode ? 'block' : 'none';
  if (pz <= 12.2) {
    zoneBadge.textContent = '📍 Chùa Linh';
  } else if (px < 12.0 && pz <= 21.5) {
    zoneBadge.textContent = '📍 Cổng Tam Quan';
  } else {
    zoneBadge.textContent = '📍 Đại học FPT';
  }

  if (!minimapCtx) return;
  const w = minimapCanvas.width;
  const h = minimapCanvas.height;
  minimapCtx.clearRect(0, 0, w, h);

  // Chuyển tọa độ thế giới (x: -13..36, z: -11..35) sang canvas
  const mapX = (wx: number) => ((wx + 13) / 49) * w;
  const mapY = (wz: number) => ((wz + 11) / 46) * h;

  // Vùng Chùa Linh
  minimapCtx.fillStyle = '#8f3023';
  minimapCtx.fillRect(mapX(-13), mapY(-11), mapX(13) - mapX(-13), mapY(12.2) - mapY(-11));

  // Vùng Sân Cổng Tam Quan
  minimapCtx.fillStyle = '#b57254';
  minimapCtx.fillRect(mapX(-9), mapY(12.2), mapX(9) - mapX(-9), mapY(21.5) - mapY(12.2));

  // Vùng Đại học FPT
  minimapCtx.fillStyle = '#f37021';
  minimapCtx.fillRect(mapX(14), mapY(16), mapX(34) - mapX(14), mapY(33) - mapY(16));

  // Chữ chú thích nhỏ
  minimapCtx.fillStyle = '#f3ead6';
  minimapCtx.font = 'bold 10px "Times New Roman", serif';
  minimapCtx.fillText('Chùa', mapX(-4), mapY(0));
  minimapCtx.fillText('FPT', mapX(21), mapY(25));

  // Vị trí người chơi
  minimapCtx.fillStyle = '#ffe484';
  minimapCtx.beginPath();
  minimapCtx.arc(mapX(px), mapY(pz), 4.5, 0, Math.PI * 2);
  minimapCtx.fill();
  minimapCtx.strokeStyle = '#1a0c09';
  minimapCtx.lineWidth = 1.5;
  minimapCtx.stroke();
}

const clock = new THREE.Clock();

function animate(): void {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();
  const reduced = prefersReducedMotion();

  temple.update(elapsed, temple.camera.position, player.group.position, reduced);
  npcManager.update(elapsed, player.group.position, reduced);

  if (setupModal.isOpen()) {
    // Xem trước nhân vật xoay 360° (kéo chuột hoặc tự xoay nhẹ)
    if (!dragSetup && !reduced) {
      previewYaw += dt * 0.55;
    }
    player.group.rotation.y = previewYaw;
    const px = player.group.position.x;
    const pz = player.group.position.z;
    temple.camera.position.set(px + 1.1, 1.8, pz + 3.0);
    temple.camera.lookAt(px - 0.35, 1.25, pz);
  } else {
    const modalOpen = resultPaper.isOpen() || historyModal.isOpen();
    if (!modalOpen && !busy) {
      const joy = hud.getJoystick();
      let dx = joy.x;
      let dz = joy.y;
      if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
      if (keys.has('d') || keys.has('arrowright')) dx += 1;
      if (keys.has('w') || keys.has('arrowup')) dz -= 1;
      if (keys.has('s') || keys.has('arrowdown')) dz += 1;

      player.moveWithCollision(dx, dz, dt, temple.obstacles, temple.bounds, reduced);

      const near = stations.getNearestStation(player.group.position);
      hud.setNearbyStation(near ? { id: near.id, name: near.name } : null, false);
    }

    const finishedStation = stations.updateAnimations(dt, reduced);
    if (finishedStation && pendingResult) {
      const resultToShow = pendingResult;
      pendingResult = null;
      busy = false;

      appendHistory({
        id: String(Date.now()),
        timestamp: Date.now(),
        dateText: new Date().toLocaleString('vi-VN', {
          day: '2-digit',
          month: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        }),
        stationId: resultToShow.stationId,
        stationName: resultToShow.stationName,
        playerName,
        summary: resultToShow.title,
        stampText: resultToShow.stampText,
        copyText: resultToShow.copyText
      });
      historyModal.refreshCount();
      resultPaper.show(resultToShow);
    }

    updateMinimap(player.group.position.x, player.group.position.z);

    if (overviewMode) {
      // Góc nhìn toàn cảnh từ trên cao thấy cả mái Chùa Linh, Cổng Tam Quan & Đại học FPT
      const highCam = new THREE.Vector3(10, 22, 42);
      temple.camera.position.lerp(highCam, reduced ? 1 : 0.08);
      temple.camera.lookAt(8, 3.0, 10);
    } else {
      const isOutside = player.group.position.z > 12.2;
      const maxHeight = isOutside ? 11.0 : 5.2;
      const camHeight = THREE.MathUtils.clamp(1.6 + zoomDistance * 0.45, 2.0, maxHeight);
      const camX = isOutside
        ? player.group.position.x
        : THREE.MathUtils.clamp(player.group.position.x * 0.78, -9.8, 9.8);
      const camZ = isOutside
        ? player.group.position.z + zoomDistance * 1.15
        : THREE.MathUtils.clamp(player.group.position.z + zoomDistance, -9.0, 14.5);

      const targetCam = new THREE.Vector3(camX, camHeight, camZ);
      temple.camera.position.lerp(targetCam, reduced ? 1 : 0.12);
      temple.camera.lookAt(player.group.position.x, 1.35, player.group.position.z - 1.5);
    }
  }

  temple.renderer.render(temple.scene, temple.camera);
}

animate();
