import * as THREE from 'three';

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export class DarjeelingWorld {
  constructor(scene, road, mood, textures, locationConfig = null) {
    this.scene = scene;
    this.road = road;
    this.mood = mood;
    this.textures = textures;
    this.loc = locationConfig;
    this.pal = locationConfig?.terrainPalette || null;
    this.group = new THREE.Group();
    this.cloudSprites = [];

    this._buildSky(mood);
    this._buildLights(mood);
    this._buildTerrain(road);
    this._buildKanchenjunga(road, mood);
    this._buildVegetation(road);
    this._buildCloudSea(road, mood);

    this.scene.add(this.group);
    this.scene.fog = new THREE.FogExp2(new THREE.Color(mood.fogColor), mood.fogDensity);
  }

  _buildSky(mood) {
    const geo = new THREE.SphereGeometry(2400, 64, 48);
    this.skyUniforms = {
      uZenith: { value: new THREE.Color(mood.zenithColor) },
      uHorizon: { value: new THREE.Color(mood.horizonColor) },
      uSunColor: { value: new THREE.Color(mood.sunGlow) },
      uSunDir: { value: new THREE.Vector3(...mood.sunDir).normalize() },
      uTime: { value: 0 },
      uNight: { value: mood.night || 0 },
    };
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: this.skyUniforms,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uTime;
        uniform float uNight;
        varying vec3 vWorldPos;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * vnoise(p);
            p = m * p * 2.04;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y * 1.15 + 0.06, 0.0, 1.0);
          vec3 col = mix(uHorizon, uZenith, pow(h, 0.62));

          float band = smoothstep(0.24, -0.05, dir.y);
          col = mix(col, uHorizon * 1.06, band * 0.44);

          // Photographic drifting Himalayan cirrus/cumulus clouds lit by the sun
          if (dir.y > 0.02) {
            vec2 cuv = dir.xz / (dir.y + 0.24) * 1.35 + vec2(uTime * 0.008, uTime * 0.003);
            float cl = fbm(cuv);
            float clMask = smoothstep(0.46, 0.78, cl) * smoothstep(0.02, 0.18, dir.y) * smoothstep(0.95, 0.35, dir.y);
            float sunDotC = max(dot(dir, normalize(uSunDir)), 0.0);
            vec3 cloudCol = mix(uHorizon * 1.08 + vec3(0.14), uSunColor * 1.18, pow(sunDotC, 3.0) * 0.72 + 0.12);
            col = mix(col, cloudCol, clMask * 0.52);
          }

          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          float wideHalo = pow(sunDot, 5.0) * (uNight > 0.5 ? 0.14 : 0.32);
          float innerHalo = pow(sunDot, 42.0) * (uNight > 0.5 ? 0.3 : 0.52);
          float core = smoothstep(0.9978, 0.9996, sunDot) * 1.25;
          col += uSunColor * (wideHalo + innerHalo + core);

          // Crisp twinkling Himalayan night stars when Night mode is active!
          if (uNight > 0.1 && dir.y > 0.06) {
            vec2 sg = dir.xz / (dir.y + 0.35) * 110.0;
            float star = hash21(floor(sg));
            float tw = 0.65 + 0.35 * sin(uTime * 2.5 + star * 90.0);
            if (star > 0.992) {
              col += vec3(0.92, 0.95, 1.0) * smoothstep(0.06, 0.25, dir.y) * uNight * tw * 1.1;
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.skyMesh = new THREE.Mesh(geo, mat);
    this.group.add(this.skyMesh);
  }

  _buildLights(mood) {
    this.hemi = new THREE.HemisphereLight(mood.hemiSky, mood.hemiGround, mood.hemiIntensity * 1.18);
    this.group.add(this.hemi);

    this.ambient = new THREE.AmbientLight(mood.ambientColor, mood.ambientIntensity * 1.15);
    this.group.add(this.ambient);

    this.sun = new THREE.DirectionalLight(mood.sunColor, mood.sunIntensity);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.near = 10;
    this.sun.shadow.camera.far = 260;
    const d = 80;
    this.sun.shadow.camera.left = -d;
    this.sun.shadow.camera.right = d;
    this.sun.shadow.camera.top = d;
    this.sun.shadow.camera.bottom = -d;
    // Eliminate shadow acne striping on steep Darjeeling slopes!
    this.sun.shadow.bias = -0.0042;
    this.sun.shadow.normalBias = 0.32;
    this.sun.shadow.radius = 2.5;
    this.sunDirVec = new THREE.Vector3(...mood.sunDir).normalize();
    this.sun.position.copy(this.sunDirVec).multiplyScalar(120);
    this.group.add(this.sun);
    this.group.add(this.sun.target);

    // Subtle cool sky rim-light from opposite azimuth so bikes & rider never crush to black!
    this.rim = new THREE.DirectionalLight('#b7d0f2', 0.85);
    this.rim.position.set(-this.sunDirVec.x * 80, 45, -this.sunDirVec.z * 80);
    this.group.add(this.rim);
  }

  updateSunFollow(targetPos) {
    this.skyMesh.position.copy(targetPos);
    this.sun.position.copy(targetPos).addScaledVector(this.sunDirVec, 110);
    this.sun.target.position.copy(targetPos);
    if (this.kanchenjungaGroup) {
      // Keep distant Kanchenjunga massif majestically anchored along the forward horizon
      this.kanchenjungaGroup.position.set(targetPos.x - 140, targetPos.y - 32, targetPos.z - 940);
    }
  }

  _buildTerrain(road) {
    const segs = 460;
    const hw = road.halfWidth;
    const isTrail = road.surface === 'trail';

    // Build LEFT valley slope & RIGHT terraced hillside as TWO separate meshes
    // so NOTHING can EVER cross over the roadbed!
    const isSnow = this.loc?.id === 'manali';
    const isLadakh = this.loc?.id === 'ladakh';
    const mat = new THREE.MeshStandardMaterial({
      map: isSnow || isLadakh ? null : this.textures.teaGarden.map,
      bumpMap: isSnow || isLadakh ? null : this.textures.teaGarden.bumpMap,
      bumpScale: isSnow || isLadakh ? 0.04 : 0.09,
      roughness: isSnow ? 0.82 : 0.92,
      metalness: isSnow ? 0.04 : 0.0,
      vertexColors: true,
      color: this.pal ? this.pal.base : (isTrail ? '#c6d6b0' : '#bfd0ac'),
      side: THREE.DoubleSide,
    });

    const buildSide = (offsets) => {
      const cols = offsets.length;
      const positions = [];
      const uvs = [];
      const colors = [];
      const indices = [];
      const cEdge = new THREE.Color(this.pal?.edge || '#5f5440');
      const cTea = new THREE.Color(this.pal?.mid || (isTrail ? '#4f7a38' : '#3f6934'));
      const cPine = new THREE.Color(this.pal?.high || '#223b26');
      const cHigh = new THREE.Color(this.pal?.far || '#34483f');
      const cTmp = new THREE.Color();

      for (let i = 0; i <= segs; i++) {
        const s = (i / segs) * road.arcLength;
        for (let j = 0; j < cols; j++) {
          const lat = offsets[j];
          const absLat = Math.abs(lat);
          const pt = road.worldTerrainPoint(s, lat);
          positions.push(pt.x, pt.y, pt.z);
          uvs.push(absLat * 0.06, s * 0.028);

          // Natural elevation/distance biome shading (no flat striped green sheet!)
          const n = 0.88 + 0.24 * Math.sin(s * 0.045 + absLat * 0.09);
          if (absLat < hw + 2.5) {
            cTmp.copy(cEdge).lerp(cTea, 0.35);
          } else if (absLat < 34) {
            cTmp.copy(cTea).lerp(cPine, Math.min(1, (absLat - 8) / 28));
          } else {
            cTmp.copy(cPine).lerp(cHigh, Math.min(1, (absLat - 34) / 140));
          }
          cTmp.multiplyScalar(n);
          colors.push(cTmp.r, cTmp.g, cTmp.b);
        }
        if (i < segs) {
          const r = i * cols;
          for (let j = 0; j < cols - 1; j++) {
            indices.push(r + j, r + j + 1, r + j + cols);
            indices.push(r + j + 1, r + j + cols + 1, r + j + cols);
          }
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.receiveShadow = true;
      return mesh;
    };

    const leftOffsets = [-190, -120, -68, -36, -18, -9, -(hw + 0.45)];
    const rightOffsets = [hw + 0.45, 9, 18, 36, 68, 120, 190];

    this.group.add(buildSide(leftOffsets));
    this.group.add(buildSide(rightOffsets));

    // Distant blue-green layered mountain ridges framing the Darjeeling valley
    const ridgeGeo = new THREE.BufferGeometry();
    const rPos = [];
    const rIdx = [];
    const rCol = [];
    const rand = seededRand(road.chapter.seed + 77);
    const ringCount = 2;
    const radSteps = 72;
    const midPos = road.sampleAtDistance(road.arcLength * 0.5).pos;

    for (let ring = 0; ring < ringCount; ring++) {
      const dist = 560 + ring * 360;
      const baseH = ring === 0 ? -55 : -30;
      const peakAmp = ring === 0 ? 145 : 230;
      for (let i = 0; i <= radSteps; i++) {
        const ang = (i / radSteps) * Math.PI * 2;
        const x = midPos.x + Math.sin(ang) * dist;
        const z = midPos.z + Math.cos(ang) * dist;
        const h =
          baseH +
          (Math.sin(ang * 5 + ring) * 0.5 + 0.5) * peakAmp +
          (Math.cos(ang * 13 + ring * 2) * 0.3 + 0.3) * peakAmp * 0.42 +
          rand() * 20;
        rPos.push(x, baseH - 180, z, x, h, z);
        const cBot = ring === 0 ? new THREE.Color(this.pal?.ridgeBot || '#213634') : new THREE.Color('#2e3e52');
        const cTop = ring === 0 ? new THREE.Color(this.pal?.ridgeTop || '#3e5a49') : new THREE.Color('#5a6d82');
        rCol.push(cBot.r, cBot.g, cBot.b, cTop.r, cTop.g, cTop.b);
        if (i < radSteps) {
          const b = (ring * (radSteps + 1) + i) * 2;
          rIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
        }
      }
    }
    ridgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(rPos, 3));
    ridgeGeo.setAttribute('color', new THREE.Float32BufferAttribute(rCol, 3));
    ridgeGeo.setIndex(rIdx);
    ridgeGeo.computeVertexNormals();
    const ridgeMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 1.0,
      side: THREE.DoubleSide,
    });
    this.group.add(new THREE.Mesh(ridgeGeo, ridgeMat));
  }

  _buildKanchenjunga(road, mood) {
    const group = new THREE.Group();
    const center = road.sampleAtDistance(road.arcLength * 0.85).pos;
    group.position.set(center.x - 160, center.y - 38, center.z - 960);

    const peaks = [
      { x: -560, h: 320, r: 300 },
      { x: -275, h: 435, r: 325 },
      { x: 0, h: 540, r: 380 },
      { x: 270, h: 415, r: 305 },
      { x: 540, h: 305, r: 285 },
    ];

    const rockMat = new THREE.MeshStandardMaterial({
      color: this.pal?.peakRock || '#2d3a52',
      roughness: 0.94,
      flatShading: true,
      fog: true,
    });
    const snowMat = new THREE.MeshStandardMaterial({
      color: this.pal?.peakSnow || '#d4dde6',
      emissive: mood.sunGlow,
      emissiveIntensity: 0.03,
      roughness: 0.72,
      flatShading: true,
      fog: true,
    });

    peaks.forEach((pk, idx) => {
      const baseGeo = new THREE.ConeGeometry(pk.r, pk.h, 14);
      const base = new THREE.Mesh(baseGeo, rockMat);
      base.position.set(pk.x, pk.h * 0.42, (idx % 2) * -65);
      base.rotation.y = idx * 0.7;
      base.scale.set(1.25, 1, 0.82);
      group.add(base);

      const capGeo = new THREE.ConeGeometry(pk.r * 0.62, pk.h * 0.57, 14);
      const cap = new THREE.Mesh(capGeo, snowMat);
      cap.position.set(pk.x, pk.h * 0.71, (idx % 2) * -65);
      cap.rotation.y = idx * 0.7;
      cap.scale.set(1.26, 1, 0.84);
      group.add(cap);
    });

    this.kanchenjungaGroup = group;
    this.snowMat = snowMat;
    this.group.add(group);
  }

  applyMood(mood) {
    this.mood = mood;
    this.skyUniforms.uZenith.value.set(mood.zenithColor);
    this.skyUniforms.uHorizon.value.set(mood.horizonColor);
    this.skyUniforms.uSunColor.value.set(mood.sunGlow);
    if (this.skyUniforms.uNight) this.skyUniforms.uNight.value = mood.night || 0;
    this.sunDirVec.set(...mood.sunDir).normalize();
    this.skyUniforms.uSunDir.value.copy(this.sunDirVec);

    this.sun.color.set(mood.sunColor);
    this.sun.intensity = mood.sunIntensity;
    this.ambient.color.set(mood.ambientColor);
    this.ambient.intensity = mood.ambientIntensity * 1.12;
    this.hemi.color.set(mood.hemiSky);
    this.hemi.groundColor.set(mood.hemiGround);
    this.hemi.intensity = mood.hemiIntensity * 1.15;

    if (this.scene.fog) {
      this.scene.fog.color.set(mood.fogColor);
      this.scene.fog.density = mood.fogDensity;
    }
    if (this.snowMat) {
      this.snowMat.color.set('#d4dde6').lerp(new THREE.Color(mood.snowTint), 0.35);
      this.snowMat.emissive.set(mood.sunGlow);
      // Keep below UnrealBloomPass threshold (0.9) so snow facets never clip flat white!
      this.snowMat.emissiveIntensity = mood.id === 'golden' ? 0.08 : mood.id === 'dusk' ? 0.09 : mood.id === 'dawn' ? 0.04 : 0.015;
    }
    if (this.cloudMat) {
      this.cloudMat.color.set(mood.cloudColor);
      this.cloudMat.opacity = mood.rain > 0.3 ? 0.44 : 0.28;
    }
  }

  _buildVegetation(road) {
    const rand = seededRand(road.chapter.seed + 303);
    const isTrail = road.surface === 'trail';

    const treeCount = isTrail ? 680 : 620;
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.34, 8.2, 8);
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#3e2c1d', roughness: 0.96 });
    // 3-tier lush Darjeeling Cryptomeria (Dhupi) pine silhouette with per-tree natural color tints!
    const leafGeo1 = new THREE.ConeGeometry(2.85, 5.4, 9);
    const leafGeo2 = new THREE.ConeGeometry(2.2, 4.9, 9);
    const leafGeo3 = new THREE.ConeGeometry(1.45, 4.2, 9);
    const leafMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.84,
      flatShading: true,
    });

    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
    const crowns1 = new THREE.InstancedMesh(leafGeo1, leafMat, treeCount);
    const crowns2 = new THREE.InstancedMesh(leafGeo2, leafMat, treeCount);
    const crowns3 = new THREE.InstancedMesh(leafGeo3, leafMat, treeCount);
    crowns1.castShadow = true;
    crowns2.castShadow = true;
    crowns3.castShadow = true;

    const palette = (this.pal?.treeColors || ['#193722', '#1f4328', '#274f2d', '#2c5832', '#1c3c29']).map((c) => new THREE.Color(c));
    const dummy = new THREE.Object3D();
    for (let i = 0; i < treeCount; i++) {
      const s = 15 + rand() * (road.arcLength - 35);
      const side = rand() < 0.38 ? -1 : 1;
      const lat =
        side < 0
          ? -(road.halfWidth + 8.5 + rand() * 52)
          : road.halfWidth + (isTrail ? 5.2 : 8.5) + rand() * 48;
      // EXACT ground height from shared terrainOffsetY — zero floating trunks!
      const p = road.worldTerrainPoint(s, lat);

      const scale = 0.72 + rand() * 1.02;
      const yaw = rand() * Math.PI * 2;
      // Seat trunk -1.4m deep into sloped hillside
      dummy.position.set(p.x, p.y + 2.4 * scale - 0.8, p.z);
      dummy.rotation.set(0, yaw, 0);
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      trunks.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.x, p.y + 5.7 * scale, p.z);
      dummy.updateMatrix();
      crowns1.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.x, p.y + 8.3 * scale, p.z);
      dummy.rotation.set(0, yaw + 0.55, 0);
      dummy.updateMatrix();
      crowns2.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.x, p.y + 10.6 * scale, p.z);
      dummy.rotation.set(0, yaw + 1.1, 0);
      dummy.updateMatrix();
      crowns3.setMatrixAt(i, dummy.matrix);

      const tint = palette[Math.floor(rand() * palette.length)];
      crowns1.setColorAt(i, tint);
      crowns2.setColorAt(i, tint.clone().multiplyScalar(1.12));
      crowns3.setColorAt(i, tint.clone().multiplyScalar(1.22));
    }

    this.group.add(trunks, crowns1, crowns2, crowns3);

    // Emerald Darjeeling Tea Bushes strictly planted on exact terrain surface
    const bushCount = isTrail ? 680 : 420;
    const bushGeo = new THREE.BoxGeometry(2.6, 1.35, 1.25);
    const bushMat = new THREE.MeshStandardMaterial({
      color: this.pal?.bushColor || (isTrail ? '#3d7029' : '#356129'),
      roughness: 0.92,
      flatShading: true,
    });
    const bushes = new THREE.InstancedMesh(bushGeo, bushMat, bushCount);
    bushes.receiveShadow = true;

    for (let i = 0; i < bushCount; i++) {
      const s = 12 + rand() * (road.arcLength - 28);
      const side = rand() < 0.5 ? -1 : 1;
      const lat =
        side < 0
          ? -(road.halfWidth + 2.8 + rand() * 26)
          : road.halfWidth + (isTrail ? 2.1 : 5.4) + rand() * 22;
      const p = road.worldTerrainPoint(s, lat);
      const smp = road.sampleAtDistance(s);
      const sc = 0.72 + rand() * 0.65;
      // Embedded slightly into hillside so zero underside gap
      dummy.position.set(p.x, p.y + 0.15, p.z);
      dummy.rotation.set(0, Math.atan2(-smp.tangent.x, -smp.tangent.z), 0);
      dummy.scale.set(sc, 0.8 + rand() * 0.35, sc * 1.1);
      dummy.updateMatrix();
      bushes.setMatrixAt(i, dummy.matrix);
    }
    this.group.add(bushes);
  }

  _buildCloudSea(road, mood) {
    const rand = seededRand(901);
    const mat = new THREE.SpriteMaterial({
      map: this.textures.glowSprite,
      color: mood.cloudColor,
      transparent: true,
      opacity: mood.id === 'mist' ? 0.42 : 0.28,
      depthWrite: false,
    });
    this.cloudMat = mat;

    for (let i = 0; i < 60; i++) {
      const s = rand() * road.arcLength;
      const smp = road.sampleAtDistance(s);
      const lat = -(32 + rand() * 190);
      const sp = new THREE.Sprite(mat);
      const p = smp.pos.clone().addScaledVector(smp.right, lat);
      p.y -= 18 + rand() * 34;
      sp.position.copy(p);
      const sz = 65 + rand() * 115;
      sp.scale.set(sz * 1.8, sz * 0.72, 1);
      sp.userData = { baseX: p.x, speed: 1.5 + rand() * 2.5, phase: rand() * Math.PI * 2 };
      this.group.add(sp);
      this.cloudSprites.push(sp);
    }
  }

  update(dt, time) {
    if (this.skyUniforms?.uTime) {
      this.skyUniforms.uTime.value = time;
    }
    for (const sp of this.cloudSprites) {
      sp.position.x = sp.userData.baseX + Math.sin(time * 0.08 + sp.userData.phase) * 14;
    }
  }
}
