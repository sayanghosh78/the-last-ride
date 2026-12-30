import * as THREE from 'three';

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export class MountainRoad {
  constructor(chapter, textures) {
    this.chapter = chapter;
    this.textures = textures;
    this.length = chapter.length;
    this.halfWidth = chapter.roadWidth * 0.5;
    this.surface = chapter.surface;
    this.slopeDir = chapter.slopeDir || 1;
    this.group = new THREE.Group();

    this._buildSpline(chapter.seed);
    this._buildZonesAndConditions();
    this._buildSamples(1200);
    this._buildMesh();
    this._buildRoadConditionPatches();
    this._buildParapetsAndWalls();
  }

  _buildZonesAndConditions() {
    const locId = this.chapter.locationId || 'shimla';
    if (locId === 'shimla') {
      this.townZones = [
        { id: 'RIDGE', name: 'Shimla Mall Road', startS: 340, endS: 1320, chaiStopS: 1350 },
        { id: 'KUFRI', name: 'Kufri Market', startS: 4050, endS: 4920, chaiStopS: 4950 },
      ];
      this.conditionZones = [
        { startS: 0, endS: 340, cond: 'good', label: 'Shimla Approach' },
        { startS: 340, endS: 1320, cond: 'town', label: 'Shimla Mall Road' },
        { startS: 1320, endS: 2200, cond: 'good', label: 'Pine Ridge Highway' },
        { startS: 2200, endS: 3000, cond: 'rough', label: 'Jakhoo Rough Bends' },
        { startS: 3000, endS: 3650, cond: 'broken', label: 'Broken Hill Section' },
        { startS: 3650, endS: 4050, cond: 'good', label: 'Smooth Descent' },
        { startS: 4050, endS: 4920, cond: 'town', label: 'Kufri Market' },
        { startS: 4920, endS: 6200, cond: 'good', label: 'Kufri Fast Highway' },
        { startS: 6200, endS: 7100, cond: 'rough', label: 'Patchy Ridge Climb' },
        { startS: 7100, endS: 99999, cond: 'good', label: 'Shimla Summit View' },
      ];
      return;
    }

    if (locId === 'ladakh') {
      this.townZones = [];
      this.conditionZones = [
        { startS: 0, endS: 2600, cond: 'good', label: 'Leh Fast Highway' },
        { startS: 2600, endS: 3800, cond: 'rough', label: 'Gravel Pass Section' },
        { startS: 3800, endS: 6200, cond: 'good', label: 'High Altitude Tarmac' },
        { startS: 6200, endS: 7200, cond: 'broken', label: 'Khardung La Broken Ascent' },
        { startS: 7200, endS: 99999, cond: 'good', label: 'Summit Ridge' },
      ];
      return;
    }

    if (locId === 'manali') {
      this.townZones = [
        { id: 'MANALI', name: 'Old Manali', startS: 380, endS: 1280, chaiStopS: 1310 },
        { id: 'SOLANG', name: 'Solang Bazaar', startS: 4100, endS: 4950, chaiStopS: 4980 },
      ];
      this.conditionZones = [
        { startS: 0, endS: 380, cond: 'snow', label: 'Snow Highway' },
        { startS: 380, endS: 1280, cond: 'town', label: 'Old Manali (Snow Town)' },
        { startS: 1280, endS: 2500, cond: 'snow', label: 'Fresh Snow Stretch' },
        { startS: 2500, endS: 3500, cond: 'broken', label: 'Icy Landslide Pass' },
        { startS: 3500, endS: 4100, cond: 'snow', label: 'Solang Valley Road' },
        { startS: 4100, endS: 4950, cond: 'town', label: 'Solang Bazaar' },
        { startS: 4950, endS: 6400, cond: 'snow', label: 'Rohtang Snow Climb' },
        { startS: 6400, endS: 7300, cond: 'rough', label: 'Slush & Gravel Bend' },
        { startS: 7300, endS: 99999, cond: 'snow', label: 'Rohtang Pass Top' },
      ];
      return;
    }

    this.townZones = [
      { id: 'GHOOM', name: 'Ghoom Bazaar', startS: 340, endS: 1380, chaiStopS: 1410 },
      { id: 'DARJEELING', name: 'Darjeeling Town', startS: 4100, endS: 5180, chaiStopS: 5210 },
    ];
    this.conditionZones = [
      { startS: 0,    endS: 340,  cond: 'good',   label: 'Smooth Highway' },
      { startS: 340,  endS: 1380, cond: 'town',   label: 'Ghoom Bazaar (Town)' },
      { startS: 1380, endS: 2050, cond: 'good',   label: 'Smooth Highway' },
      { startS: 2050, endS: 2850, cond: 'rough',  label: 'Rough Hill Road' },
      { startS: 2850, endS: 3500, cond: 'broken', label: 'Broken Landslide Road' },
      { startS: 3500, endS: 4100, cond: 'good',   label: 'Repaired Tarmac' },
      { startS: 4100, endS: 5180, cond: 'town',   label: 'Darjeeling Town' },
      { startS: 5180, endS: 5900, cond: 'good',   label: 'Mall Approach' },
      { startS: 5900, endS: 6650, cond: 'rough',  label: 'Patchy Ridge Road' },
      { startS: 6650, endS: 7400, cond: 'broken', label: 'Damaged Steep Climb' },
      { startS: 7400, endS: 99999,cond: 'good',   label: 'Tiger Hill Road' },
    ];
  }

  getTownZone(s) {
    return this.townZones.find((z) => s >= z.startS && s <= z.endS) || null;
  }

  getRoadCondition(s) {
    const z = this.conditionZones.find((c) => s >= c.startS && s <= c.endS);
    return z || { cond: 'good', label: 'Smooth Highway' };
  }

  getAltitudeMeters(s) {
    const smp = this.sampleAtDistance(s);
    const t = smp.u;
    const minY = this._minY ?? -40;
    const maxY = this._maxY ?? 220;
    const aMin = this.chapter.altMin ?? 1380;
    const aMax = this.chapter.altMax ?? 2590;
    const norm = THREE.MathUtils.clamp((smp.pos.y - minY) / Math.max(1, maxY - minY), 0, 1);
    return Math.round(aMin + norm * (aMax - aMin) + t * 18);
  }

  _buildSpline(seed) {
    const rand = seededRand(seed);
    const pts = [];
    const segs = 68;
    const step = this.length / segs;

    let x = 0;
    let y = 0;
    let z = 60;
    let heading = 0;
    let minY = 0;
    let maxY = 0;

    for (let i = 0; i <= segs; i++) {
      pts.push(new THREE.Vector3(x, y, z));
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;

      if (i < 4 || i > segs - 4) {
        heading *= 0.55;
      } else {
        const t = i / segs;
        const switchback = Math.sin(i * 0.52 + seed * 0.09) * 0.24;
        const twist = (rand() - 0.5) * 0.16;
        const amp = t > 0.7 ? 0.92 : 0.72;
        heading = THREE.MathUtils.clamp(heading + switchback + twist, -amp, amp);
      }
      x += Math.sin(heading) * step;
      z -= Math.cos(heading) * step;

      // Dramatic Darjeeling altitude profile: steep climbs, deep valley drops, flat town plateaus!
      const t = i / segs;
      let grade = 2.0;
      if (t < 0.06) grade = 6.8;                     // Initial steep climb
      else if (t < 0.17) grade = 1.2;                // Ghoom Bazaar town plateau
      else if (t < 0.30) grade = -7.2;               // Dramatic plunge into misty valley!
      else if (t < 0.41) grade = 8.4;                // High rough/broken ridge ascent!
      else if (t < 0.49) grade = -3.8;               // Dip into approach valley
      else if (t < 0.62) grade = 1.1;                // Darjeeling Town plateau
      else if (t < 0.74) grade = -6.5;               // Steep descent toward lower tea estate
      else grade = 9.4;                              // Epic climb to Tiger Hill summit!
      y += grade + Math.sin(t * Math.PI * 12) * 1.4;
    }

    this._minY = minY;
    this._maxY = maxY;
    this.curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
    this.arcLength = this.curve.getLength();
  }

  _buildRoadConditionPatches() {
    const rand = seededRand(this.chapter.seed + 551);
    const patchMatRough = new THREE.MeshStandardMaterial({ color: '#4d473d', roughness: 0.98 });
    const patchMatMud = new THREE.MeshStandardMaterial({ color: '#3b2e21', roughness: 0.68 });
    const patchMatSnow = new THREE.MeshStandardMaterial({ color: '#e6eff6', roughness: 0.52, metalness: 0.06 });
    const geo = new THREE.CircleGeometry(1.0, 9);

    for (const cz of this.conditionZones) {
      if (cz.cond !== 'rough' && cz.cond !== 'broken' && cz.cond !== 'snow') continue;
      const step = cz.cond === 'broken' ? 14 : cz.cond === 'snow' ? 16 : 26;
      const endS = Math.min(this.arcLength - 20, cz.endS);
      for (let s = cz.startS; s < endS; s += step + rand() * 8) {
        const smp = this.sampleAtDistance(s);
        const lat = cz.cond === 'snow'
          ? (rand() < 0.5 ? -1 : 1) * (this.halfWidth * (0.45 + rand() * 0.42))
          : (rand() - 0.5) * (this.halfWidth * 1.45);
        const pt = smp.pos.clone().addScaledVector(smp.right, lat);
        const pMat = cz.cond === 'snow' ? patchMatSnow : (cz.cond === 'broken' && rand() < 0.65 ? patchMatMud : patchMatRough);
        const patch = new THREE.Mesh(geo, pMat);
        patch.position.set(pt.x, pt.y + 0.045, pt.z);
        patch.rotation.x = -Math.PI * 0.5;
        patch.rotation.z = rand() * Math.PI * 2;
        const sc = cz.cond === 'broken' ? 0.9 + rand() * 1.4 : cz.cond === 'snow' ? 1.1 + rand() * 1.8 : 0.6 + rand() * 0.9;
        patch.scale.set(sc * 1.3, sc * 0.85, 1);
        this.group.add(patch);
      }
    }
  }

  _buildSamples(count) {
    this.sampleCount = count;
    this.samples = [];
    const worldUp = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i <= count; i++) {
      const u = i / count;
      const pos = this.curve.getPointAt(u);
      const tangent = this.curve.getTangentAt(u).normalize();
      const right = new THREE.Vector3().crossVectors(tangent, worldUp).normalize();
      const up = new THREE.Vector3().crossVectors(right, tangent).normalize();
      const s = u * this.arcLength;
      this.samples.push({ u, s, pos, tangent, right, up, curvature: 0, bank: 0 });
    }

    for (let i = 2; i < count - 2; i++) {
      const t0 = this.samples[i - 2].tangent;
      const t1 = this.samples[i + 2].tangent;
      const crossY = t0.x * t1.z - t0.z * t1.x;
      const curv = THREE.MathUtils.clamp(crossY * 14, -1, 1);
      this.samples[i].curvature = curv;
      this.samples[i].bank = this.surface === 'trail' ? curv * 0.11 : curv * 0.032;
    }
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 1; i < count; i++) {
        this.samples[i].bank =
          (this.samples[i - 1].bank + this.samples[i].bank * 2 + this.samples[i + 1].bank) * 0.25;
      }
    }
  }

  sampleAtDistance(s) {
    const clamped = THREE.MathUtils.clamp(s, 0, this.arcLength - 0.01);
    const f = (clamped / this.arcLength) * this.sampleCount;
    const i0 = Math.floor(f);
    const i1 = Math.min(this.sampleCount, i0 + 1);
    const alpha = f - i0;
    const a = this.samples[i0];
    const b = this.samples[i1];

    const pos = a.pos.clone().lerp(b.pos, alpha);
    const tangent = a.tangent.clone().lerp(b.tangent, alpha).normalize();
    const right = a.right.clone().lerp(b.right, alpha).normalize();
    const up = a.up.clone().lerp(b.up, alpha).normalize();
    const bank = THREE.MathUtils.lerp(a.bank, b.bank, alpha);
    const curvature = THREE.MathUtils.lerp(a.curvature, b.curvature, alpha);
    const slope = tangent.y;
    const heading = Math.atan2(-tangent.x, -tangent.z);

    return { pos, tangent, right, up, bank, curvature, slope, heading, s: clamped, u: clamped / this.arcLength };
  }

  // Exact terrain height offset relative to road centerline — shared by Terrain, Vegetation, Houses & Landmarks!
  terrainOffsetY(s, lat) {
    const hw = this.halfWidth;
    const isTrail = this.surface === 'trail';
    const smoothstep = (edge0, edge1, x) => {
      const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
      return t * t * (3 - 2 * t);
    };

    if (lat < -hw) {
      const dist = Math.abs(lat + hw);
      const fade = smoothstep(0.0, 16.0, dist);
      const ridgeWave = Math.sin(s * 0.022 + dist * 0.05) * 3.8 * fade;
      const terrace = isTrail ? Math.sin(dist * 0.52) * 0.55 * fade : 0;
      return -(dist * (isTrail ? 0.34 : 0.44) + Math.pow(dist * 0.052, 1.3) * 1.9) + ridgeWave - terrace - 0.14;
    }
    if (lat > hw) {
      const dist = lat - hw;
      const fade = smoothstep(0.0, 16.0, dist);
      const terrace = Math.sin(dist * 0.58) * 0.62 * fade;
      const hillNoise = Math.cos(s * 0.028 + dist * 0.04) * 3.2 * fade;
      return dist * (isTrail ? 0.28 : 0.42) + terrace + hillNoise - 0.14;
    }
    return -0.25;
  }

  worldTerrainPoint(s, lat) {
    const smp = this.sampleAtDistance(s);
    const pt = smp.pos.clone().addScaledVector(smp.right, lat);
    pt.y += Math.sin(smp.bank) * lat + this.terrainOffsetY(s, lat);
    return pt;
  }

  _buildMesh() {
    const segs = 820;
    const hw = this.halfWidth;
    const shoulder = 1.45;
    const positions = [];
    const uvs = [];
    const indices = [];

    const texSet = this.surface === 'trail' ? this.textures.trail : this.textures.asphalt;
    const vScale = this.surface === 'trail' ? 0.14 : 0.1;

    for (let i = 0; i <= segs; i++) {
      const s = (i / segs) * this.arcLength;
      const smp = this.sampleAtDistance(s);
      const v = s * vScale;

      const leftOff = -(hw + shoulder * 0.5);
      const rightOff = hw + shoulder * 0.5;
      const bankL = Math.sin(smp.bank) * leftOff;
      const bankR = Math.sin(smp.bank) * rightOff;

      const p0 = smp.pos.clone().addScaledVector(smp.right, leftOff);
      p0.y += bankL - 0.08;
      const p1 = smp.pos.clone().addScaledVector(smp.right, -hw * 0.18);
      p1.y += 0.03;
      const p2 = smp.pos.clone().addScaledVector(smp.right, hw * 0.18);
      p2.y += 0.03;
      const p3 = smp.pos.clone().addScaledVector(smp.right, rightOff);
      p3.y += bankR - 0.08;

      for (const [pt, u] of [
        [p0, 0],
        [p1, 0.44],
        [p2, 0.56],
        [p3, 1],
      ]) {
        positions.push(pt.x, pt.y, pt.z);
        uvs.push(u, v);
      }

      if (i < segs) {
        const base = i * 4;
        for (let c = 0; c < 3; c++) {
          indices.push(base + c, base + c + 1, base + c + 4);
          indices.push(base + c + 1, base + c + 5, base + c + 4);
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      map: texSet.map,
      bumpMap: texSet.bumpMap,
      bumpScale: this.surface === 'trail' ? 0.12 : 0.045,
      roughnessMap: texSet.roughnessMap,
      roughness: this.surface === 'trail' ? 0.88 : 0.56,
      metalness: this.surface === 'trail' ? 0.02 : 0.08,
      envMapIntensity: 0.9,
    });
    this.roadMat = mat;

    const roadMesh = new THREE.Mesh(geo, mat);
    roadMesh.receiveShadow = true;
    this.group.add(roadMesh);
  }

  setWetness(rain = 0) {
    if (!this.roadMat || this.surface === 'trail') return;
    const w = THREE.MathUtils.clamp(rain, 0, 1);
    this.roadMat.roughness = 0.64 - w * 0.36;
    this.roadMat.metalness = 0.06 + w * 0.16;
    this.roadMat.envMapIntensity = 0.72 + w * 0.78;
  }

  _buildParapetsAndWalls() {
    const hw = this.halfWidth;
    const isTrail = this.surface === 'trail';

    // Right side (mountain hillside) mossy slate retaining wall tucked cleanly along road edge
    if (!isTrail) {
      const segs = 360;
      const wPos = [];
      const wUv = [];
      const wIdx = [];

      for (let i = 0; i <= segs; i++) {
        const s = (i / segs) * this.arcLength;
        const smp = this.sampleAtDistance(s);
        const basePt = smp.pos.clone().addScaledVector(smp.right, hw + 0.72);
        basePt.y += Math.sin(smp.bank) * (hw + 0.72) - 0.55;
        const topPt = basePt.clone().addScaledVector(smp.right, 0.7);
        topPt.y += 2.35;
        wPos.push(basePt.x, basePt.y, basePt.z, topPt.x, topPt.y, topPt.z);
        const u = s * 0.14;
        wUv.push(u, 0, u, 1);
        if (i < segs) {
          const b = i * 2;
          wIdx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
        }
      }
      const wallGeo = new THREE.BufferGeometry();
      wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wPos, 3));
      wallGeo.setAttribute('uv', new THREE.Float32BufferAttribute(wUv, 2));
      wallGeo.setIndex(wIdx);
      wallGeo.computeVertexNormals();

      const wallMat = new THREE.MeshStandardMaterial({
        map: this.textures.stoneWall.map,
        bumpMap: this.textures.stoneWall.bumpMap,
        bumpScale: 0.15,
        roughness: 0.92,
      });
      const wall = new THREE.Mesh(wallGeo, wallMat);
      wall.receiveShadow = true;
      this.group.add(wall);
    }

    // Left side (valley edge) Darjeeling painted stone parapet blocks OR wooden trail posts
    const count = isTrail ? 180 : 340;
    const postGeo = isTrail
      ? new THREE.CylinderGeometry(0.08, 0.1, 1.15, 6)
      : new THREE.BoxGeometry(0.68, 0.86, 0.84);
    const postMat = isTrail
      ? new THREE.MeshStandardMaterial({ color: '#5c4028', roughness: 0.92 })
      : new THREE.MeshStandardMaterial({ color: '#e2dfd6', roughness: 0.82 });
    const capGeo = isTrail ? null : new THREE.BoxGeometry(0.72, 0.16, 0.88);
    const capMat = isTrail ? null : new THREE.MeshStandardMaterial({ color: '#a82c26', roughness: 0.72 });

    const inst = new THREE.InstancedMesh(postGeo, postMat, count);
    inst.castShadow = true;
    inst.receiveShadow = true;
    const capInst = capGeo ? new THREE.InstancedMesh(capGeo, capMat, count) : null;
    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      const s = ((i + 0.5) / count) * this.arcLength;
      const smp = this.sampleAtDistance(s);
      const offset = -(hw + (isTrail ? 0.55 : 0.68));
      const p = smp.pos.clone().addScaledVector(smp.right, offset);
      p.y += Math.sin(smp.bank) * offset + (isTrail ? 0.42 : 0.28);

      dummy.position.copy(p);
      dummy.rotation.set(0, Math.atan2(-smp.tangent.x, -smp.tangent.z), 0);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);

      if (capInst) {
        dummy.position.y += 0.48;
        dummy.updateMatrix();
        capInst.setMatrixAt(i, dummy.matrix);
      }
    }
    this.group.add(inst);
    if (capInst) this.group.add(capInst);

    // Subtle yellow curve marker bollards strictly seated on road edge
    if (!isTrail) {
      const refCount = 140;
      const refGeo = new THREE.BoxGeometry(0.12, 0.88, 0.06);
      const refMat = new THREE.MeshStandardMaterial({
        color: '#f2b705',
        emissive: '#a16a00',
        emissiveIntensity: 0.42,
        roughness: 0.3,
      });
      const refInst = new THREE.InstancedMesh(refGeo, refMat, refCount);
      for (let i = 0; i < refCount; i++) {
        const s = ((i + 0.3) / refCount) * this.arcLength;
        const smp = this.sampleAtDistance(s);
        const side = smp.curvature > 0 ? -1 : 1;
        const lat = side * (hw + 0.58);
        const p = smp.pos.clone().addScaledVector(smp.right, lat);
        p.y += Math.sin(smp.bank) * lat + 0.44;
        dummy.position.copy(p);
        dummy.rotation.set(0, Math.atan2(-smp.tangent.x, -smp.tangent.z), 0);
        dummy.updateMatrix();
        refInst.setMatrixAt(i, dummy.matrix);
      }
      this.group.add(refInst);
    }
  }
}
