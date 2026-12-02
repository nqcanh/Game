import * as THREE from 'three';
import { createFloatingSignSprite } from './templeScene';
import { buildGateRoof } from './roofBuilder';
import type { CircleObstacle } from '../utils/types';

function createBrickPlazaTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#c48668';
  ctx.fillRect(0, 0, 256, 256);

  const step = 64;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      ctx.fillStyle = ((x + y) / step) % 2 === 0 ? '#cb8e70' : '#ba7a5d';
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
    }
  }
  ctx.strokeStyle = '#8e5a42';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 256; i += step) {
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
  tex.repeat.set(8, 4);
  return tex;
}

function createFptSignTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 192;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 768, 192);

  ctx.fillStyle = '#f37021';
  ctx.fillRect(0, 0, 256, 22);
  ctx.fillStyle = '#005aab';
  ctx.fillRect(256, 0, 256, 22);
  ctx.fillStyle = '#0db14b';
  ctx.fillRect(512, 0, 256, 22);

  ctx.fillStyle = '#f37021';
  ctx.font = 'bold 68px "Times New Roman", Times, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FPT University', 384, 108);

  return new THREE.CanvasTexture(c);
}

export function createExteriorScene(scene: THREE.Scene, obstacles: CircleObstacle[]): void {
  // Mặt đất cỏ xanh dịu quanh chùa & trường
  const grassGround = new THREE.Mesh(
    new THREE.PlaneGeometry(66, 34),
    new THREE.MeshStandardMaterial({ color: 0x628c4b, roughness: 0.9 })
  );
  grassGround.rotation.x = -Math.PI / 2;
  grassGround.position.set(12, -0.02, 26);
  grassGround.receiveShadow = true;
  scene.add(grassGround);

  // Sân chùa lát gạch ô vuông (x: -13..13, z: 12.2..22.2)
  const brickPlaza = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 10.5),
    new THREE.MeshStandardMaterial({ map: createBrickPlazaTexture(), roughness: 0.82 })
  );
  brickPlaza.rotation.x = -Math.PI / 2;
  brickPlaza.position.set(0, 0.0, 17.4);
  brickPlaza.receiveShadow = true;
  scene.add(brickPlaza);

  // Lối đi lát đá ở giữa sân dẫn ra Cổng Tam Quan
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc9bfb0, roughness: 0.78 });
  const walkway = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 10.5), stoneMat);
  walkway.rotation.x = -Math.PI / 2;
  walkway.position.set(0, 0.012, 18.2);
  walkway.receiveShadow = true;
  scene.add(walkway);

  // Lư hương đá lớn ở giữa sân (0, 0, 18.2)
  const incenseGroup = new THREE.Group();
  incenseGroup.position.set(0, 0, 18.2);
  const incBase = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.0, 0.4, 16), stoneMat);
  incBase.position.y = 0.2;
  incenseGroup.add(incBase);
  const incStem = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.55, 14), stoneMat);
  incStem.position.y = 0.65;
  incenseGroup.add(incStem);
  const incBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.52, 0.62, 16), stoneMat);
  incBowl.position.y = 1.22;
  incBowl.castShadow = true;
  incenseGroup.add(incBowl);
  const incRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.74, 0.06, 8, 20),
    new THREE.MeshStandardMaterial({ color: 0xe6ac45, roughness: 0.35, metalness: 0.5 })
  );
  incRim.rotation.x = Math.PI / 2;
  incRim.position.y = 1.52;
  incenseGroup.add(incRim);
  scene.add(incenseGroup);
  obstacles.push({ x: 0, z: 18.2, radius: 1.0 });

  // Tường rào thấp quanh sân chùa (hai bên & mặt trước nối vào Cổng Tam Quan tại z = 22.2)
  const fenceCreamMat = new THREE.MeshStandardMaterial({ color: 0xefe2c8, roughness: 0.78 });
  const fenceCapMat = new THREE.MeshStandardMaterial({ color: 0x9c3b24, roughness: 0.65 });
  const addFence = (x: number, z: number, w: number, d: number) => {
    const f = new THREE.Mesh(new THREE.BoxGeometry(w, 1.15, d), fenceCreamMat);
    f.position.set(x, 0.575, z);
    f.castShadow = true;
    scene.add(f);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, 0.18, d + 0.12), fenceCapMat);
    cap.position.set(x, 1.22, z);
    scene.add(cap);
  };
  addFence(-13.2, 17.2, 0.45, 10.2);
  addFence(13.2, 17.2, 0.45, 10.2);
  addFence(-9.4, 22.2, 7.6, 0.45);
  addFence(9.4, 22.2, 7.6, 0.45);
  for (let fx = -13.0; fx <= -5.8; fx += 1.4) obstacles.push({ x: fx, z: 22.2, radius: 0.55 });
  for (let fx = 5.8; fx <= 13.0; fx += 1.4) obstacles.push({ x: fx, z: 22.2, radius: 0.55 });
  for (let fz = 12.5; fz <= 22.0; fz += 1.5) {
    obstacles.push({ x: -13.2, z: fz, radius: 0.55 });
    obstacles.push({ x: 13.2, z: fz, radius: 0.55 });
  }

  // Cổng Tam Quan mái cong Việt Nam ở z = 22.2
  const redMat = new THREE.MeshStandardMaterial({ color: 0x9c241b, roughness: 0.65 });
  [-5.2, -2.5, 2.5, 5.2].forEach((gx) => {
    const colBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.3, 12), stoneMat);
    colBase.position.set(gx, 0.15, 22.2);
    scene.add(colBase);

    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 4.3, 14), redMat);
    col.position.set(gx, 2.3, 22.2);
    col.castShadow = true;
    scene.add(col);
    obstacles.push({ x: gx, z: 22.2, radius: 0.52 });
  });

  const gateRoof = buildGateRoof(11.4, 2.5, 4.4);
  gateRoof.position.z = 22.2;
  scene.add(gateRoof);

  // Đường phố nối Cổng Tam Quan sang Trường Đại học FPT
  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(38, 4.8),
    new THREE.MeshStandardMaterial({ color: 0x7a7d85, roughness: 0.85 })
  );
  road.rotation.x = -Math.PI / 2;
  road.position.set(12, 0.01, 25.2);
  road.receiveShadow = true;
  scene.add(road);

  // =========================================================================
  // TRƯỜNG ĐẠI HỌC FPT (bên phải sân ngoài: x = 16..36, z = 14..34)
  // =========================================================================
  const fptPlaza = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 14),
    new THREE.MeshStandardMaterial({ color: 0xd9dde2, roughness: 0.72 })
  );
  fptPlaza.rotation.x = -Math.PI / 2;
  fptPlaza.position.set(24, 0.015, 22.5);
  fptPlaza.receiveShadow = true;
  scene.add(fptPlaza);

  const fptGroup = new THREE.Group();
  fptGroup.position.set(26.5, 0, 30.0);

  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.55 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x3b82b6, roughness: 0.18, metalness: 0.45 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf37021, roughness: 0.4 });

  const mainBuilding = new THREE.Mesh(new THREE.BoxGeometry(15, 10.5, 6.5), concreteMat);
  mainBuilding.position.y = 5.25;
  mainBuilding.castShadow = true;
  mainBuilding.receiveShadow = true;
  fptGroup.add(mainBuilding);

  for (let floorY = 2.0; floorY <= 8.5; floorY += 2.6) {
    const glassBand = new THREE.Mesh(new THREE.BoxGeometry(14.2, 1.5, 6.65), glassMat);
    glassBand.position.y = floorY;
    fptGroup.add(glassBand);

    const orangeStripe = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.28, 6.75), orangeMat);
    orangeStripe.position.y = floorY + 0.95;
    fptGroup.add(orangeStripe);
  }

  const fptSign = new THREE.Mesh(
    new THREE.PlaneGeometry(8.2, 2.0),
    new THREE.MeshBasicMaterial({ map: createFptSignTexture() })
  );
  fptSign.position.set(0, 8.6, -3.38);
  fptSign.rotation.y = Math.PI;
  fptGroup.add(fptSign);

  scene.add(fptGroup);
  for (let bx = 20.0; bx <= 33.0; bx += 2.5) {
    obstacles.push({ x: bx, z: 27.6, radius: 1.6 });
  }

  // Ghế đá sân trường FPT
  const benchMat = new THREE.MeshStandardMaterial({ color: 0xc8ccd1, roughness: 0.7 });
  [
    [17.5, 18.5],
    [24.5, 18.5],
    [30.5, 18.5]
  ].forEach(([bx, bz]) => {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.55, 0.65), benchMat);
    bench.position.set(bx, 0.28, bz);
    bench.castShadow = true;
    scene.add(bench);
    obstacles.push({ x: bx, z: bz, radius: 0.85 });
  });

  // Cây xanh tán tròn mềm (cây đa / cây bàng / cây phượng) dùng InstancedMesh
  const treeCoords: Array<[number, number]> = [
    [-10.2, 16.0], [-10.2, 20.4],
    [10.2, 16.0],  [10.2, 20.4],
    [15.8, 29.0],  [34.2, 20.5],
    [34.2, 28.0],  [19.0, 15.0]
  ];
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6e472b, roughness: 0.85 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3b8c47, roughness: 0.75 });
  const trunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.24, 0.34, 2.4, 8), trunkMat, treeCoords.length);
  const canopyInst = new THREE.InstancedMesh(new THREE.SphereGeometry(1.45, 12, 10), leafMat, treeCoords.length * 3);
  const dummy = new THREE.Object3D();

  treeCoords.forEach(([tx, tz], i) => {
    dummy.position.set(tx, 1.2, tz);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);

    // Tán tròn 3 cụm mềm mại
    const offsets: Array<[number, number, number, number]> = [
      [0, 3.2, 0, 1.05],
      [-0.65, 2.75, 0.4, 0.78],
      [0.65, 2.8, -0.35, 0.8]
    ];
    offsets.forEach(([ox, oy, oz, sc], j) => {
      dummy.position.set(tx + ox, oy, tz + oz);
      dummy.scale.set(sc, sc * 0.82, sc);
      dummy.updateMatrix();
      canopyInst.setMatrixAt(i * 3 + j, dummy.matrix);
    });

    obstacles.push({ x: tx, z: tz, radius: 0.75 });
  });
  scene.add(trunkInst);
  scene.add(canopyInst);

  // Biển địa điểm nổi
  const chuaSign = createFloatingSignSprite('Chùa Linh', 'Mái chồng diêm 2 tầng');
  chuaSign.position.set(0, 12.0, 0.5);
  scene.add(chuaSign);

  const gateSign = createFloatingSignSprite('Cổng Tam Quan', 'Sân chùa & Lư hương');
  gateSign.position.set(0, 8.2, 22.2);
  scene.add(gateSign);

  const fptWorldSign = createFloatingSignSprite('Đại học FPT', 'FPT University');
  fptWorldSign.position.set(25.5, 12.0, 25.0);
  scene.add(fptWorldSign);
}
