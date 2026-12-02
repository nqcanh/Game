import * as THREE from 'three';

/**
 * Các thông số chính của mái chùa Việt Nam — dễ tinh chỉnh trực tiếp tại đây.
 */
export const ROOF_PARAMS = {
  overhangTier1: 2.6,
  overhangTier2: 2.0,
  curveSag: 0.42,      // Độ võng mềm ở giữa dốc mái
  cornerLift: 1.05,    // Độ vút lên ở 4 góc đầu đao
  tileColorA: '#a84b2a', // Nâu cam ngói âm dương
  tileColorB: '#87361b', // Nâu đậm xen kẽ
  ridgeColor: 0xe6ac45   // Vàng đồng đường nóc
};

/** Tạo texture ngói ống / ngói mũi hài chạy dọc dốc mái bằng Canvas 2D */
export function createTileTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = ROOF_PARAMS.tileColorA;
  ctx.fillRect(0, 0, 256, 256);

  // Các hàng ngói xen kẽ đậm nhạt
  const cols = 8;
  const rows = 8;
  const cw = 256 / cols;
  const rh = 256 / rows;

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      ctx.fillStyle = (r + col) % 2 === 0 ? ROOF_PARAMS.tileColorA : ROOF_PARAMS.tileColorB;
      ctx.fillRect(col * cw + 2, r * rh + 2, cw - 4, rh - 4);
      // Gờ ngói nổi sáng nhẹ
      ctx.fillStyle = 'rgba(255, 220, 180, 0.16)';
      ctx.fillRect(col * cw + 2, r * rh + 2, 4, rh - 4);
      // Bóng mép dưới viên ngói
      ctx.fillStyle = 'rgba(25, 10, 5, 0.28)';
      ctx.fillRect(col * cw, (r + 1) * rh - 4, cw, 4);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 5);
  return tex;
}

/**
 * Tạo geometry mái 4 dốc (mái hip) võng nhẹ ở giữa và 4 góc vút lên thành đầu đao.
 */
export function curvedRoofGeometry(
  width: number,
  depth: number,
  height: number,
  overhang: number,
  curveSag = ROOF_PARAMS.curveSag,
  cornerLift = ROOF_PARAMS.cornerLift
): THREE.BufferGeometry {
  const totalW = width + overhang * 2;
  const totalD = depth + overhang * 2;
  const segs = 28;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const halfW = totalW / 2;
  const halfD = totalD / 2;
  const ridgeHalf = Math.max(0, (totalW - totalD) / 2);

  for (let iz = 0; iz <= segs; iz++) {
    const vz = iz / segs;
    const z = (vz - 0.5) * totalD;
    const nz = Math.abs(z) / halfD;

    for (let ix = 0; ix <= segs; ix++) {
      const vx = ix / segs;
      const x = (vx - 0.5) * totalW;
      const nx = Math.abs(x) / halfW;

      const rx = Math.max(0, (Math.abs(x) - ridgeHalf) / halfD);
      const edgeFactor = Math.min(1, Math.max(rx, nz));

      // Mái 4 dốc + võng giữa + vút 4 góc đầu đao
      const baseH = height * (1 - edgeFactor);
      const sag = -curveSag * Math.sin(edgeFactor * Math.PI);
      const corner = cornerLift * Math.pow(nx * nz, 2.2);
      const y = baseH + sag + corner;

      positions.push(x, y, z);
      uvs.push(vx * 2, vz * 2);
    }
  }

  for (let iz = 0; iz < segs; iz++) {
    for (let ix = 0; ix < segs; ix++) {
      const a = iz * (segs + 1) + ix;
      const b = a + 1;
      const c = (iz + 1) * (segs + 1) + ix;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Tạo một tầng mái hoàn chỉnh: ngói, viền gỗ dày, hàng đấu củng (InstancedMesh), đường nóc vàng & kìm nóc */
export function createRoofTier(
  width: number,
  depth: number,
  height: number,
  overhang: number,
  tileMat: THREE.Material,
  woodMat: THREE.Material,
  goldMat: THREE.Material,
  withRidgeOrnaments = false
): THREE.Group {
  const tier = new THREE.Group();

  // Lớp mái ngói cong 4 dốc
  const roofMesh = new THREE.Mesh(curvedRoofGeometry(width, depth, height, overhang), tileMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  tier.add(roofMesh);

  // Lớp gỗ dày dưới mép mái giúp mái nhìn chắc khỏe
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(width + 0.4, 0.36, depth + 0.4), woodMat);
  fascia.position.y = -0.18;
  tier.add(fascia);

  // Hàng đấu củng (bracket gỗ) quanh 4 mặt dưới hiên dùng InstancedMesh
  const bracketPositions: Array<[number, number, number]> = [];
  const step = 2.4;
  for (let x = -width / 2 + 1.2; x <= width / 2 - 1.2; x += step) {
    bracketPositions.push([x, -0.35, depth / 2 + 0.25]);
    bracketPositions.push([x, -0.35, -depth / 2 - 0.25]);
  }
  for (let z = -depth / 2 + 1.2; z <= depth / 2 - 1.2; z += step) {
    bracketPositions.push([width / 2 + 0.25, -0.35, z]);
    bracketPositions.push([-width / 2 - 0.25, -0.35, z]);
  }

  if (bracketPositions.length > 0) {
    const bracketInst = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.32, 0.32, 0.55),
      woodMat,
      bracketPositions.length
    );
    const dummy = new THREE.Object3D();
    bracketPositions.forEach(([bx, by, bz], i) => {
      dummy.position.set(bx, by, bz);
      dummy.rotation.y = Math.abs(bz) > depth / 2 ? 0 : Math.PI / 2;
      dummy.updateMatrix();
      bracketInst.setMatrixAt(i, dummy.matrix);
    });
    tier.add(bracketInst);
  }

  // Đường nóc màu vàng đồng + kìm nóc 2 đầu
  if (withRidgeOrnaments) {
    const ridgeLen = Math.max(2.0, width - depth + overhang * 0.4);
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(ridgeLen, 0.26, 0.26), goldMat);
    ridge.position.y = height + 0.08;
    tier.add(ridge);

    [-ridgeLen / 2, ridgeLen / 2].forEach((rx) => {
      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.72, 8), goldMat);
      finial.position.set(rx, height + 0.42, 0);
      finial.rotation.z = rx < 0 ? 0.35 : -0.35;
      tier.add(finial);
    });

    // Chỏm lân / hồ lô vàng ở chính giữa nóc
    const centerOrn = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), goldMat);
    centerOrn.position.set(0, height + 0.32, 0);
    tier.add(centerOrn);
  }

  return tier;
}

/** Dựng bộ mái chùa Việt Nam 2 tầng chồng diêm + thân gác giữa 2 tầng mái */
export function buildTempleRoof(width: number, depth: number, baseY: number): THREE.Group {
  const roofGroup = new THREE.Group();
  roofGroup.position.y = baseY;

  const tileMat = new THREE.MeshStandardMaterial({
    map: createTileTexture(),
    roughness: 0.65,
    side: THREE.DoubleSide
  });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c2c18, roughness: 0.75 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0x9c241b, roughness: 0.65 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: ROOF_PARAMS.ridgeColor,
    roughness: 0.32,
    metalness: 0.6
  });

  // Tầng mái 1 (dưới, hiên vươn 2.6 đơn vị)
  const tier1 = createRoofTier(width, depth, 2.3, ROOF_PARAMS.overhangTier1, tileMat, woodMat, goldMat, false);
  roofGroup.add(tier1);

  // Thân gác nhỏ giữa 2 tầng mái (tường đỏ + cửa sổ tròn vàng)
  const gacW = width * 0.56;
  const gacD = depth * 0.52;
  const gacH = 2.1;
  const gac = new THREE.Mesh(new THREE.BoxGeometry(gacW, gacH, gacD), redMat);
  gac.position.y = 1.85;
  gac.castShadow = true;
  roofGroup.add(gac);

  // Cửa sổ tròn trang trí trên thân gác
  [-gacW * 0.25, 0, gacW * 0.25].forEach((wx) => {
    const win = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.14, 16), goldMat);
    win.rotation.x = Math.PI / 2;
    win.position.set(wx, 2.1, gacD / 2 + 0.02);
    roofGroup.add(win);
  });

  // Tầng mái 2 (trên, chồng diêm, có đường nóc vàng & kìm nóc)
  const tier2 = createRoofTier(gacW, gacD, 2.2, ROOF_PARAMS.overhangTier2, tileMat, woodMat, goldMat, true);
  tier2.position.y = 2.95;
  roofGroup.add(tier2);

  return roofGroup;
}

/** Dựng mái cong cho Cổng Tam Quan (nhỏ hơn, cùng kiểu ngói & đầu đao) */
export function buildGateRoof(width: number, depth: number, baseY: number): THREE.Group {
  const group = new THREE.Group();
  group.position.y = baseY;

  const tileMat = new THREE.MeshStandardMaterial({
    map: createTileTexture(),
    roughness: 0.65,
    side: THREE.DoubleSide
  });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c2c18, roughness: 0.75 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: ROOF_PARAMS.ridgeColor,
    roughness: 0.32,
    metalness: 0.6
  });

  const tier1 = createRoofTier(width, depth, 1.5, 1.4, tileMat, woodMat, goldMat, false);
  group.add(tier1);

  const tier2 = createRoofTier(width * 0.6, depth * 0.7, 1.35, 1.1, tileMat, woodMat, goldMat, true);
  tier2.position.y = 1.35;
  group.add(tier2);

  return group;
}
