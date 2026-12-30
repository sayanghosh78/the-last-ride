import * as THREE from 'three';

export class VFXSystem {
  constructor(scene, textures, mood) {
    this.scene = scene;
    this.textures = textures;
    this.mood = mood;
    this.particles = [];
    this.pool = [];
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.exhaustMat = new THREE.SpriteMaterial({
      map: textures.glowSprite,
      color: '#dfe3e8',
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    this.sprayMat = new THREE.SpriteMaterial({
      map: textures.glowSprite,
      color: mood.id === 'mist' ? '#c5d4d6' : '#857a6c',
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    });
    this.steamMat = new THREE.SpriteMaterial({
      map: textures.glowSprite,
      color: '#f5f2eb',
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });

    this._buildRain();
    this._buildSnow();
    this._buildAmbientMotes(mood);
  }

  updateMood(mood) {
    this.mood = mood;
    if (this.rainLines) {
      this.rainLines.visible = (mood.rain || 0) > 0.04;
      this.rainLines.material.opacity = (mood.rain || 0) * 0.38;
    }
    if (this.snowPoints) {
      this.snowPoints.visible = (mood.snow || 0) > 0.04;
      this.snowPoints.material.opacity = Math.min(0.92, (mood.snow || 0) * 0.86);
    }
    if (this.motes) {
      this.motes.visible = (mood.snow || 0) < 0.1;
      this.motes.material.color.set(
        mood.id === 'golden' || mood.id === 'dusk' ? '#ffcf8f' : mood.id === 'dawn' ? '#ffd9b0' : '#dce8e6'
      );
      this.motes.material.opacity = mood.id === 'golden' || mood.id === 'dusk' ? 0.36 : 0.14;
    }
  }

  _buildSnow() {
    const count = 900;
    const positions = new Float32Array(count * 3);
    const drifts = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 64;
      positions[i * 3 + 1] = Math.random() * 28 - 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 64;
      drifts[i] = Math.random() * Math.PI * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      map: this.textures.glowSprite,
      color: '#f2f7fc',
      size: 0.34,
      transparent: true,
      opacity: (this.mood.snow || 0) * 0.86,
      depthWrite: false,
    });
    this.snowDrifts = drifts;
    this.snowPoints = new THREE.Points(geo, mat);
    this.snowPoints.visible = (this.mood.snow || 0) > 0.04;
    this.group.add(this.snowPoints);
  }

  _buildRain() {
    // Sleek slanted rain streaks (LineSegments) instead of square dots!
    const count = 480;
    const positions = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 44;
      const y = Math.random() * 26;
      const z = (Math.random() - 0.5) * 44;
      const idx = i * 6;
      positions[idx] = x;
      positions[idx + 1] = y;
      positions[idx + 2] = z;
      positions[idx + 3] = x - 0.08;
      positions[idx + 4] = y - 1.15;
      positions[idx + 5] = z;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: '#dce9ed',
      transparent: true,
      opacity: this.mood.rain * 0.38,
      depthWrite: false,
    });
    this.rainLines = new THREE.LineSegments(geo, mat);
    this.rainLines.visible = this.mood.rain > 0.04;
    this.group.add(this.rainLines);
  }

  _buildAmbientMotes(mood) {
    const count = mood.id === 'golden' ? 140 : 70;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 58;
      positions[i * 3 + 1] = Math.random() * 14 + 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 58;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      map: this.textures.glowSprite,
      color: mood.id === 'golden' ? '#ffcf8f' : mood.id === 'dawn' ? '#ffd9b0' : '#dce8e6',
      size: mood.id === 'golden' ? 0.28 : 0.16,
      transparent: true,
      opacity: mood.id === 'golden' ? 0.36 : 0.14,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.motes = new THREE.Points(geo, mat);
    this.group.add(this.motes);
  }

  _spawn(pos, vel, size, life, matTemplate) {
    let sp = this.pool.pop();
    if (!sp) {
      sp = new THREE.Sprite(matTemplate.clone());
      this.group.add(sp);
    } else {
      sp.material.color.copy(matTemplate.color);
      sp.material.opacity = matTemplate.opacity;
      sp.visible = true;
    }
    sp.position.copy(pos);
    sp.scale.setScalar(size);
    this.particles.push({ sp, vel, age: 0, life, startSize: size });
  }

  update(dt, time, bike, physState, landmarks, cameraPos) {
    // 1. Twin-exhaust vapor puffs for motorcycles
    if (bike.type !== 'mtb' && bike.exhaustAnchors?.length && Math.random() < 0.35 + physState.throttle * 0.45) {
      for (const anchor of bike.exhaustAnchors) {
        const wp = new THREE.Vector3();
        anchor.getWorldPosition(wp);
        const vel = new THREE.Vector3(
          (Math.random() - 0.5) * 0.5,
          0.35 + Math.random() * 0.55,
          (Math.random() - 0.5) * 0.5
        );
        this._spawn(wp, vel, 0.2 + physState.rpm * 0.12, 0.48, this.exhaustMat);
      }
    }

    // 2. Tire spray / dirt roost when riding fast (especially wet Happy Valley trail!)
    if (physState.speed > 5 && (this.mood.rain > 0 || physState.offroad || physState.speed > 14)) {
      if (Math.random() < (this.mood.rain > 0 ? 0.72 : 0.42)) {
        const wp = new THREE.Vector3();
        bike.rearTireAnchor.getWorldPosition(wp);
        const vel = new THREE.Vector3((Math.random() - 0.5) * 1.4, 0.8 + Math.random() * 1.1, (Math.random() - 0.5) * 1.4);
        this._spawn(wp, vel, 0.26 + physState.speed * 0.012, 0.45, this.sprayMat);
      }
    }

    // 3. DHR Toy Train steam plume around Batasia Loop
    if (landmarks.trainState && Math.random() < 0.45) {
      const sp = new THREE.Vector3();
      landmarks.trainState.steamPoint.getWorldPosition(sp);
      const vel = new THREE.Vector3((Math.random() - 0.5) * 1.4, 3.6 + Math.random() * 1.8, (Math.random() - 0.5) * 1.4);
      this._spawn(sp, vel, 1.35, 2.2, this.steamMat);
    }

    // Advance particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.life) {
        p.sp.visible = false;
        this.pool.push(p.sp);
        this.particles.splice(i, 1);
        continue;
      }
      const t = p.age / p.life;
      p.sp.position.addScaledVector(p.vel, dt);
      p.sp.scale.setScalar(p.startSize * (1 + t * 2.4));
      p.sp.material.opacity = (1 - t) * 0.36;
    }

    // Follow camera with slanted rain streaks & soft floating motes
    if (this.rainLines && this.rainLines.visible) {
      this.rainLines.position.set(cameraPos.x, cameraPos.y - 4, cameraPos.z);
      const arr = this.rainLines.geometry.attributes.position.array;
      for (let i = 0; i < arr.length; i += 6) {
        arr[i + 1] -= dt * 32;
        arr[i + 4] -= dt * 32;
        if (arr[i + 1] < -5) {
          const x = (Math.random() - 0.5) * 44;
          const y = 21 + Math.random() * 6;
          const z = (Math.random() - 0.5) * 44;
          arr[i] = x;
          arr[i + 1] = y;
          arr[i + 2] = z;
          arr[i + 3] = x - 0.08;
          arr[i + 4] = y - 1.15;
          arr[i + 5] = z;
        }
      }
      this.rainLines.geometry.attributes.position.needsUpdate = true;
    }

    if (this.snowPoints && this.snowPoints.visible) {
      this.snowPoints.position.set(cameraPos.x, cameraPos.y - 4, cameraPos.z);
      const arr = this.snowPoints.geometry.attributes.position.array;
      const drifts = this.snowDrifts;
      for (let i = 0; i < arr.length; i += 3) {
        const dIdx = i / 3;
        arr[i] += Math.sin(time * 0.9 + drifts[dIdx]) * dt * 1.4;
        arr[i + 1] -= dt * (3.2 + (dIdx % 5) * 0.45);
        arr[i + 2] += Math.cos(time * 0.7 + drifts[dIdx]) * dt * 0.9;
        if (arr[i + 1] < -6) {
          arr[i] = (Math.random() - 0.5) * 64;
          arr[i + 1] = 22 + Math.random() * 8;
          arr[i + 2] = (Math.random() - 0.5) * 64;
        }
      }
      this.snowPoints.geometry.attributes.position.needsUpdate = true;
    }

    if (this.motes) {
      this.motes.position.set(
        cameraPos.x,
        cameraPos.y - 3 + Math.sin(time * 0.4) * 0.3,
        cameraPos.z
      );
    }
  }
}
