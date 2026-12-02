import * as THREE from 'three';
import type { CircleObstacle } from '../utils/types';

export interface TempleSceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  obstacles: CircleObstacle[];
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  update(elapsed: number, cameraPos: THREE.Vector3, playerPos: THREE.Vector3, reducedMotion: boolean): void;
  resize(): void;
}

function createWarmStoneFloorTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  // Sàn gạch bóng tối màu ấm như giao diện cũ
  ctx.fillStyle = '#241311';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#3c201b';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 256; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(11, 11);
  return tex;
}

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255, 232, 160, 0.95)');
  grad.addColorStop(0.4, 'rgba(240, 165, 70, 0.45)');
  grad.addColorStop(1, 'rgba(200, 70, 50, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export function createFloatingSignSprite(title: string, subtitle?: string): THREE.Sprite {
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = subtitle ? 144 : 108;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = 'rgba(34, 16, 11, 0.85)';
  ctx.strokeStyle = '#e8b04a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(14, 12, c.width - 28, c.height - 24, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f3ead6';
  ctx.font = 'bold 36px "Times New Roman", Times, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 240, subtitle ? 52 : c.height / 2, 410);

  if (subtitle) {
    ctx.fillStyle = '#e8b04a';
    ctx.font = 'bold 23px "Times New Roman", Times, serif';
    ctx.fillText(subtitle, 240, 98, 410);
  }

  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.2, subtitle ? 0.66 : 0.5, 1);
  return sprite;
}

export function createTempleScene(container: HTMLElement): TempleSceneContext {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2; // Tông ấm sâu như giao diện cũ

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const interiorBg = new THREE.Color(0x1a0c09);
  const exteriorBg = new THREE.Color(0x8ec5ea);
  const interiorFog = new THREE.Color(0x28110c);
  const exteriorFog = new THREE.Color(0xd8c3aa);

  scene.background = interiorBg.clone();
  const fog = new THREE.FogExp2(0x28110c, 0.016);
  scene.fog = fog;

  const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 140);
  camera.position.set(0, 3.6, 11.5);

  const obstacles: CircleObstacle[] = [];
  // Biên di chuyển mở rộng: bao gồm Chùa Linh, Sân Tam Quan và Đại học FPT
  const bounds = { minX: -12.0, maxX: 35.0, minZ: -10.5, maxZ: 34.0 };

  // Ánh sáng ấm sâu bên trong + ánh sáng mặt trời cho sân ngoài
  scene.add(new THREE.AmbientLight(0x5c2b20, 0.92));
  scene.add(new THREE.HemisphereLight(0xffcf86, 0x26100c, 0.65));

  const sunLight = new THREE.DirectionalLight(0xfff0d6, 0.95);
  sunLight.position.set(16, 26, 22);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 1024;
  sunLight.shadow.mapSize.height = 1024;
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 75;
  sunLight.shadow.camera.left = -25;
  sunLight.shadow.camera.right = 40;
  sunLight.shadow.camera.top = 40;
  sunLight.shadow.camera.bottom = -20;
  scene.add(sunLight);

  // Sàn gian chùa rộng 26x24 (z: -11.5 .. 12.5)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 24),
    new THREE.MeshStandardMaterial({
      map: createWarmStoneFloorTexture(),
      roughness: 0.24,
      metalness: 0.14
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, 0.5);
  floor.receiveShadow = true;
  scene.add(floor);

  // Thảm đỏ dẫn lên bàn thờ chính
  const carpet = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 18.5),
    new THREE.MeshStandardMaterial({ color: 0x8f1d16, roughness: 0.85 })
  );
  carpet.rotation.x = -Math.PI / 2;
  carpet.position.set(0, 0.015, 1.8);
  carpet.receiveShadow = true;
  scene.add(carpet);

  // Tông màu đỏ son & vàng kim ấm như giao diện cũ
  const brickRedMat = new THREE.MeshStandardMaterial({ color: 0x9c241b, roughness: 0.72 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.3, metalness: 0.65 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b1b12, roughness: 0.8 });

  const addWall = (x: number, z: number, w: number, d: number) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 8.2, d), brickRedMat);
    wall.position.set(x, 4.1, z);
    wall.receiveShadow = true;
    scene.add(wall);

    const trimTop = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.28, d + 0.1), goldMat);
    trimTop.position.set(x, 8.05, z);
    scene.add(trimTop);

    const trimBase = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.32, d + 0.1), goldMat);
    trimBase.position.set(x, 0.16, z);
    scene.add(trimBase);
  };

  // Tường bao gian chùa (mở cổng trước ở x: -3.2 .. 3.2 tại z = 12.2 để đi ra ngoài)
  addWall(0, -11.5, 26, 0.5);   // Tường hậu
  addWall(-13.0, 0.5, 0.5, 24); // Tường trái
  addWall(13.0, 0.5, 0.5, 24);  // Tường phải
  addWall(-8.1, 12.2, 9.8, 0.5); // Tường trước trái
  addWall(8.1, 12.2, 9.8, 0.5);  // Tường trước phải

  // Vật cản tường trước (trừ lối đi cổng chùa x ∈ [-3.1, 3.1])
  for (let wx = -12.5; wx <= -3.5; wx += 1.5) obstacles.push({ x: wx, z: 12.2, radius: 0.7 });
  for (let wx = 3.5; wx <= 12.5; wx += 1.5) obstacles.push({ x: wx, z: 12.2, radius: 0.7 });
  for (let wz = -11.0; wz <= 12.0; wz += 1.6) {
    obstacles.push({ x: -12.7, z: wz, radius: 0.65 });
    obstacles.push({ x: 12.7, z: wz, radius: 0.65 });
  }

  // Trần gỗ nâng cao (y = 8.4) + xà ngang gỗ
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(26, 24), woodMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 8.4, 0.5);
  scene.add(ceiling);

  for (let z = -9; z <= 11; z += 4) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(25.6, 0.42, 0.42), woodMat);
    beam.position.set(0, 8.15, z);
    scene.add(beam);
  }

  // Cột sơn đỏ gạch có vòng vàng — giãn khoảng cách (±6.8) và hỗ trợ làm mờ khi che camera
  const pillarCoords: Array<[number, number]> = [
    [-6.8, -6.5], [6.8, -6.5],
    [-6.8, 0.5],  [6.8, 0.5],
    [-6.8, 7.5],  [6.8, 7.5]
  ];
  const fadeablePillars: Array<{ mesh: THREE.Mesh; x: number; z: number; mat: THREE.MeshStandardMaterial }> = [];
  const ringInst = new THREE.InstancedMesh(new THREE.TorusGeometry(0.45, 0.065, 10, 22), goldMat, pillarCoords.length * 3);
  const dummy = new THREE.Object3D();
  let ringIdx = 0;

  for (const [px, pz] of pillarCoords) {
    const pMat = new THREE.MeshStandardMaterial({ color: 0x9c241b, roughness: 0.72, transparent: true, opacity: 1 });
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 8.2, 16), pMat);
    pillar.position.set(px, 4.1, pz);
    pillar.castShadow = true;
    scene.add(pillar);
    fadeablePillars.push({ mesh: pillar, x: px, z: pz, mat: pMat });

    for (const ry of [0.38, 4.0, 7.6]) {
      dummy.position.set(px, ry, pz);
      dummy.rotation.set(Math.PI / 2, 0, 0);
      dummy.updateMatrix();
      ringInst.setMatrixAt(ringIdx++, dummy.matrix);
    }
    obstacles.push({ x: px, z: pz, radius: 0.68 });
  }
  scene.add(ringInst);

  // Câu đối đỏ viền vàng trên 4 cột trong
  [
    { x: -6.35, z: -6.5, rotY: Math.PI / 2 },
    { x: 6.35, z: -6.5, rotY: -Math.PI / 2 },
    { x: -6.35, z: 0.5, rotY: Math.PI / 2 },
    { x: 6.35, z: 0.5, rotY: -Math.PI / 2 }
  ].forEach((b) => {
    const banner = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.6, 0.05), brickRedMat);
    banner.position.set(b.x, 4.0, b.z);
    banner.rotation.y = b.rotY;
    scene.add(banner);

    const border = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.64, 0.02), goldMat);
    border.position.set(b.x, 4.0, b.z);
    border.rotation.y = b.rotY;
    scene.add(border);
  });

  // Đèn lồng treo nhiều độ cao (dùng InstancedMesh cho thân đèn + giới hạn 3 PointLight ấm để nhẹ máy)
  const glowTex = createGlowSpriteTexture();
  const lanternCoords: Array<[number, number, number]> = [
    [-3.6, 5.8, -5.0], [3.6, 5.8, -5.0],
    [-4.2, 5.2, 1.5],  [4.2, 5.2, 1.5],
    [-3.6, 6.2, 8.2],  [3.6, 6.2, 8.2],
    [0, 6.6, -1.5]
  ];
  const lanternBodyMat = new THREE.MeshStandardMaterial({
    color: 0xd94232,
    emissive: 0xff8c2b,
    emissiveIntensity: 0.9,
    roughness: 0.4
  });
  const lanternInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.36, 14, 12), lanternBodyMat, lanternCoords.length);
  lanternCoords.forEach(([lx, ly, lz], i) => {
    dummy.position.set(lx, ly, lz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1.25, 1);
    dummy.updateMatrix();
    lanternInst.setMatrixAt(i, dummy.matrix);

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xffc66d,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false
      })
    );
    glow.position.set(lx, ly, lz);
    glow.scale.set(2.8, 2.8, 1);
    scene.add(glow);
  });
  scene.add(lanternInst);

  // Giới hạn 3 PointLight ấm có distance lớn để chiếu sáng đều cả gian mà không nặng máy
  [
    [0, 6.4, -2.0],
    [-5.0, 5.6, 3.0],
    [5.0, 5.6, 3.0]
  ].forEach(([lx, ly, lz]) => {
    const pt = new THREE.PointLight(0xffb85c, 5.5, 22, 1.3);
    pt.position.set(lx, ly, lz);
    scene.add(pt);
  });

  // Bụi sáng vàng nhẹ trong không khí linh thiêng
  const emberCount = 85;
  const emberGeo = new THREE.BufferGeometry();
  const emberPos = new Float32Array(emberCount * 3);
  for (let i = 0; i < emberCount; i++) {
    emberPos[i * 3] = (Math.random() - 0.5) * 22;
    emberPos[i * 3 + 1] = 0.5 + Math.random() * 6.5;
    emberPos[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  const emberPoints = new THREE.Points(
    emberGeo,
    new THREE.PointsMaterial({ color: 0xffe49e, size: 0.08, transparent: true, opacity: 0.75 })
  );
  scene.add(emberPoints);

  // Bàn thờ chính ở phía trong cùng (z = -8.6)
  const altarGroup = new THREE.Group();
  altarGroup.position.set(0, 0, -8.6);

  const backdrop = new THREE.Mesh(new THREE.BoxGeometry(6.4, 5.2, 0.22), brickRedMat);
  backdrop.position.set(0, 2.8, -1.4);
  altarGroup.add(backdrop);

  [-2.4, 2.4].forEach((ax) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 4.8, 12), goldMat);
    col.position.set(ax, 2.4, -0.8);
    altarGroup.add(col);
  });
  const altarRoof = new THREE.Mesh(new THREE.ConeGeometry(3.8, 1.2, 4), goldMat);
  altarRoof.rotation.y = Math.PI / 4;
  altarRoof.scale.set(1.3, 1, 0.5);
  altarRoof.position.set(0, 5.1, -0.8);
  altarGroup.add(altarRoof);

  const tier1 = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.05, 1.7), brickRedMat);
  tier1.position.set(0, 0.52, 0);
  tier1.castShadow = true;
  tier1.receiveShadow = true;
  altarGroup.add(tier1);

  const tier1Gold = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.12, 1.8), goldMat);
  tier1Gold.position.set(0, 1.06, 0);
  altarGroup.add(tier1Gold);

  const tier2 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.55, 0.95), brickRedMat);
  tier2.position.set(0, 1.35, -0.35);
  altarGroup.add(tier2);

  // Tượng vàng
  const statueGroup = new THREE.Group();
  statueGroup.position.set(0, 1.62, -0.45);
  const lotus = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.68, 0.24, 16), goldMat);
  lotus.position.y = 0.12;
  statueGroup.add(lotus);
  const sBody = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.98, 16), goldMat);
  sBody.position.y = 0.65;
  statueGroup.add(sBody);
  const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), goldMat);
  sHead.position.y = 1.28;
  statueGroup.add(sHead);
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.46, 0.58, 24),
    new THREE.MeshBasicMaterial({ color: 0xffe484, side: THREE.DoubleSide })
  );
  halo.position.set(0, 1.24, -0.15);
  statueGroup.add(halo);
  altarGroup.add(statueGroup);

  // Hoa tím & trắng, trái cây, nến
  [-1.85, 1.85].forEach((fx) => {
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.38, 12), goldMat);
    vase.position.set(fx, 1.26, 0.22);
    altarGroup.add(vase);
    [0x9b59b6, 0xf3ead6, 0x8e44ad].forEach((col, i) => {
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), new THREE.MeshStandardMaterial({ color: col }));
      fl.position.set(fx + (i - 1) * 0.09, 1.54 + (i % 2) * 0.08, 0.22);
      altarGroup.add(fl);
    });
  });

  [-1.0, 1.0].forEach((px) => {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.18, 0.08, 14), goldMat);
    plate.position.set(px, 1.15, 0.45);
    altarGroup.add(plate);
    [0xe67e22, 0xc8372d, 0x2ecc71].forEach((col, idx) => {
      const fr = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), new THREE.MeshStandardMaterial({ color: col }));
      fr.position.set(px + (idx - 1) * 0.09, 1.24, 0.45);
      altarGroup.add(fr);
    });
  });

  const candleLights: THREE.PointLight[] = [];
  [-1.35, 1.35].forEach((cx) => {
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.34, 10), brickRedMat);
    candle.position.set(cx, 1.26, 0.52);
    altarGroup.add(candle);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffd266 }));
    flame.position.set(cx, 1.46, 0.52);
    altarGroup.add(flame);
    const light = new THREE.PointLight(0xffb84d, 3.6, 12);
    light.position.set(cx, 1.65, 0.6);
    altarGroup.add(light);
    candleLights.push(light);
  });

  scene.add(altarGroup);
  obstacles.push({ x: 0, z: -8.6, radius: 2.4 });

  return {
    scene,
    camera,
    renderer,
    obstacles,
    bounds,
    update(elapsed: number, cameraPos: THREE.Vector3, playerPos: THREE.Vector3, reducedMotion: boolean) {
      // Chuyển mượt nền trời & sương mù: trong chùa ấm sâu (#1a0c09), ra ngoài sân/FPT sáng rõ
      const outsideFactor = THREE.MathUtils.clamp((playerPos.z - 11.5) / 3.0, 0, 1);
      (scene.background as THREE.Color).copy(interiorBg).lerp(exteriorBg, outsideFactor);
      fog.color.copy(interiorFog).lerp(exteriorFog, outsideFactor);
      fog.density = THREE.MathUtils.lerp(0.016, 0.004, outsideFactor);
      // Làm mờ cột nếu nằm giữa camera và nhân vật
      const camToPlayer = new THREE.Vector2(playerPos.x - cameraPos.x, playerPos.z - cameraPos.z);
      const segLenSq = camToPlayer.lengthSq();
      for (const p of fadeablePillars) {
        let occluded = false;
        if (segLenSq > 0.01) {
          const t = THREE.MathUtils.clamp(
            ((p.x - cameraPos.x) * camToPlayer.x + (p.z - cameraPos.z) * camToPlayer.y) / segLenSq,
            0,
            1
          );
          const projX = cameraPos.x + t * camToPlayer.x;
          const projZ = cameraPos.z + t * camToPlayer.y;
          if (Math.hypot(p.x - projX, p.z - projZ) < 1.35) {
            occluded = true;
          }
        }
        const targetOpacity = occluded ? 0.28 : 1.0;
        p.mat.opacity = THREE.MathUtils.lerp(p.mat.opacity, targetOpacity, 0.15);
      }

      if (!reducedMotion) {
        candleLights.forEach((cl, i) => {
          cl.intensity = 3.4 + Math.sin(elapsed * 9.5 + i * 2.1) * 0.4;
        });
        const posAttr = emberPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < emberCount; i++) {
          let y = posAttr.getY(i) + 0.008;
          if (y > 7.0) y = 0.5;
          posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;
      }
    },
    resize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
  };
}
