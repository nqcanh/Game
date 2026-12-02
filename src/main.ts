import * as THREE from 'three';
import './styles/main.css';
import { createTempleScene } from './scene/templeScene';
import { ChibiCharacter } from './characters/chibiCharacter';
import { createNpcManager } from './characters/npcManager';
import { createStationManager } from './stations/stationManager';
import { initSetupModal } from './ui/setupModal';
import { initResultPaper } from './ui/resultPaper';
import { initHistoryModal } from './ui/historyModal';
import { initHud } from './ui/hud';
import { appendHistory } from './utils/storage';
import { getAnimDuration, prefersReducedMotion } from './utils/reducedMotion';
import type { OutfitId, ResultPayload, StationId } from './utils/types';

const canvasRoot = document.getElementById('canvas-root')!;
const toastEl = document.getElementById('toast')!;

function showToast(msg: string): void {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  window.setTimeout(() => toastEl.classList.remove('show'), 2500);
}

const temple = createTempleScene(canvasRoot);
const stations = createStationManager(temple.scene, temple.obstacles);
const npcManager = createNpcManager(temple.scene, temple.obstacles);

let playerName = 'Minh An';
let started = false;
let busy = false;
let pendingResult: ResultPayload | null = null;
let zoomDistance = 4.6;

const clampZoom = (val: number) => THREE.MathUtils.clamp(val, 2.2, 11.0);
const applyZoomFov = () => {
  const targetFov = THREE.MathUtils.clamp(38 + zoomDistance * 3.2, 42, 74);
  if (Math.abs(temple.camera.fov - targetFov) > 0.1) {
    temple.camera.fov = targetFov;
    temple.camera.updateProjectionMatrix();
  }
};

const player = new ChibiCharacter(playerName, 'ao-dai-do');
player.group.position.set(0, 0, 7.2);
temple.scene.add(player.group);

const resultPaper = initResultPaper(showToast);
const historyModal = initHistoryModal(showToast);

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

const setupModal = initSetupModal({
  onOutfitPreview(outfit: OutfitId) {
    player.setOutfit(outfit);
  },
  onNamePreview(name: string) {
    player.setName(name || 'Hành hương');
  },
  onEnterTemple(name: string, outfit: OutfitId) {
    playerName = name;
    player.setName(name);
    player.setOutfit(outfit);
    if (!started) {
      player.group.rotation.y = 0;
      started = true;
      hud.show();
    } else {
      showToast(`Đã cập nhật: ${name}`);
    }
  }
});

document.getElementById('open-setup-btn')!.addEventListener('click', () => {
  setupModal.showForEdit();
});

document.getElementById('zoom-in-btn')!.addEventListener('click', () => {
  zoomDistance = clampZoom(zoomDistance - 1.0);
  applyZoomFov();
});

document.getElementById('zoom-out-btn')!.addEventListener('click', () => {
  zoomDistance = clampZoom(zoomDistance + 1.0);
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

// Keyboard state
const keys = new Set<string>();
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
    keys.add(k);
    if (started && !resultPaper.isOpen() && !historyModal.isOpen()) {
      e.preventDefault();
    }
  }
});
window.addEventListener('keyup', (e) => {
  keys.delete(e.key.toLowerCase());
});

window.addEventListener('resize', () => temple.resize());

const clock = new THREE.Clock();

function animate(): void {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();
  const reduced = prefersReducedMotion();

  temple.update(elapsed, reduced);
  npcManager.update(elapsed, reduced);

  if (!started) {
    // Showcase character behind setup modal
    if (!reduced) {
      player.group.rotation.y = Math.sin(elapsed * 0.7) * 0.45;
    }
    temple.camera.position.set(1.1, 1.85, 10.1);
    temple.camera.lookAt(-0.4, 1.25, 7.2);
  } else {
    const modalOpen = resultPaper.isOpen() || historyModal.isOpen() || setupModal.isOpen();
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

    // Third-person camera follow with zoom (clamped inside temple)
    const camHeight = THREE.MathUtils.clamp(1.5 + zoomDistance * 0.38, 2.0, 5.5);
    const targetCam = new THREE.Vector3(
      THREE.MathUtils.clamp(player.group.position.x * 0.72, -7.2, 7.2),
      camHeight,
      THREE.MathUtils.clamp(player.group.position.z + zoomDistance, -8.0, 10.3)
    );
    temple.camera.position.lerp(targetCam, reduced ? 1 : 0.12);
    temple.camera.lookAt(player.group.position.x, 1.35, player.group.position.z - 1.5);
  }

  temple.renderer.render(temple.scene, temple.camera);
}

animate();
