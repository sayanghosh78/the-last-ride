import * as THREE from 'three';

const MODES = ['chase', 'fpv', 'side', 'closeup', 'front'];
const MODE_LABELS = {
  chase: '3rd-Person Chase Cam',
  fpv: '1st-Person Cockpit (Hands on Bars)',
  side: 'Side Tracking Cinema Cam',
  closeup: 'Motorcycle Close-Up Cam',
  front: 'Front-Facing Cinema Cam',
};

export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.mode = 'chase';
    this.sensitivity = 1.0;
    this.smoothPos = new THREE.Vector3();
    this.smoothLook = new THREE.Vector3();
    this.orbitAngle = 0.65;
    this.initialized = false;
    this.titleSnapped = false;
    this._tmpVec = new THREE.Vector3();
  }

  setSensitivity(s) {
    this.sensitivity = THREE.MathUtils.clamp(s, 0.4, 2.0);
  }

  toggleMode() {
    const idx = (MODES.indexOf(this.mode) + 1) % MODES.length;
    this.mode = MODES[idx];
    return this.mode;
  }

  getModeLabel() {
    return MODE_LABELS[this.mode] || this.mode;
  }

  getDistanceTo(targetPos) {
    return this.camera.position.distanceTo(targetPos);
  }

  update(dt, time, bike, physState, gameState, autoRideT = 0) {
    const lerpSpeed = Math.min(1, dt * (5.5 * this.sensitivity));

    if (gameState === 'autoride') {
      // Smooth 3-beat cinema intro camera: hero front-3/4 start -> low side tracking -> chase handover!
      const smp = physState.sample;
      const bikePos = bike.root.position;
      let desiredPos;
      let desiredLook;
      let targetFov = 54;

      if (autoRideT < 0.25) {
        // Hero angle showing bike ignition, headlamp beam & rider leaning forward
        desiredPos = bikePos.clone().addScaledVector(smp.tangent, 3.3).addScaledVector(smp.right, -2.1);
        desiredPos.y = bikePos.y + 1.15;
        desiredLook = bikePos.clone().addScaledVector(smp.tangent, 0.2);
        desiredLook.y = bikePos.y + 0.92;
        targetFov = 48;
      } else if (autoRideT < 0.65) {
        // Low side-tracking cinema shot riding alongside the motorcycle
        desiredPos = bikePos.clone().addScaledVector(smp.right, -3.4).addScaledVector(smp.tangent, -1.2);
        desiredPos.y = bikePos.y + 1.28;
        desiredLook = bikePos.clone().addScaledVector(smp.tangent, 2.8);
        desiredLook.y = bikePos.y + 0.96;
        targetFov = 54;
      } else {
        // Smooth glide directly behind rider into chase cam position for zero-snap handover
        const dist = bike.type === 'jawa' ? 4.8 + physState.speed * 0.045 : 4.2 + physState.speed * 0.035;
        desiredPos = bikePos.clone().addScaledVector(smp.tangent, -dist);
        desiredPos.y = Math.max(desiredPos.y + 2.15, bikePos.y + 2.25);
        desiredLook = bikePos.clone().addScaledVector(smp.tangent, 12.5);
        desiredLook.y = bikePos.y + 1.25;
        targetFov = 58 + (physState.speed / 32) * 15;
      }

      if (!this.initialized) {
        this.smoothPos.copy(desiredPos);
        this.smoothLook.copy(desiredLook);
        this.initialized = true;
      } else {
        const autoLerp = Math.min(1, dt * (autoRideT < 0.25 ? 4.0 : 3.2));
        this.smoothPos.lerp(desiredPos, autoLerp);
        this.smoothLook.lerp(desiredLook, Math.min(1, autoLerp * 1.25));
      }
      this.camera.position.copy(this.smoothPos);
      this.camera.lookAt(this.smoothLook);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, Math.min(1, dt * 3.5));
      this.camera.updateProjectionMatrix();
      return;
    }

    if (gameState === 'title') {
      const sway = Math.sin(time * 0.2) * 0.35;
      const smp = physState.sample;
      const bikePos = bike.root.position;
      const camPos = bikePos
        .clone()
        .addScaledVector(smp.tangent, -5.0)
        .addScaledVector(smp.right, -1.0 + sway);
      camPos.y = bikePos.y + 2.1;

      const look = bikePos
        .clone()
        .addScaledVector(smp.tangent, 22.0)
        .addScaledVector(smp.right, -2.2);
      look.y = bikePos.y + 3.0;

      if (!this.titleSnapped) {
        this.camera.position.copy(camPos);
        this.titleSnapped = true;
      } else {
        this.camera.position.lerp(camPos, Math.min(1, dt * 3.0));
      }
      this.camera.lookAt(look);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, 54, Math.min(1, dt * 3));
      this.camera.updateProjectionMatrix();
      this.initialized = false;
      return;
    }
    this.titleSnapped = false;

    if (gameState === 'epilogue') {
      this.orbitAngle += dt * 0.16;
      const target = this._tmpVec.copy(bike.root.position);
      target.y += 1.1;
      const camPos = new THREE.Vector3(
        target.x + Math.sin(this.orbitAngle) * 6.8,
        target.y + 2.3,
        target.z + Math.cos(this.orbitAngle) * 6.8
      );
      this.camera.position.lerp(camPos, Math.min(1, dt * 3));
      this.camera.lookAt(target);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, 50, Math.min(1, dt * 4));
      this.camera.updateProjectionMatrix();
      this.initialized = false;
      return;
    }

    const shake = (physState.bumpShake * 0.11) + (physState.speed > 20 ? 0.012 : 0);
    const sx = (Math.random() - 0.5) * shake;
    const sy = (Math.random() - 0.5) * shake;
    const smp = physState.sample;

    if (this.mode === 'fpv') {
      // Realistic rider-eye cockpit view: frames gauges, switchgear & leather gloves cleanly
      // while gazing forward up the Himalayan road & curving into corners!
      const eye = new THREE.Vector3();
      bike.fpvAnchor.getWorldPosition(eye);
      eye.x += sx * 0.35;
      eye.y += sy * 0.35;

      const isJawa = bike.type !== 'mtb';
      const spdNorm = THREE.MathUtils.clamp(physState.speed / (isJawa ? 46 : 28), 0, 1.15);
      const lookDown = THREE.MathUtils.lerp(1.45, 0.85, spdNorm);
      const look = eye
        .clone()
        .addScaledVector(smp.tangent, 16.0)
        .addScaledVector(smp.right, -physState.lean * 4.5);
      look.y -= lookDown;

      this.camera.position.copy(eye);
      this.camera.lookAt(look);
      // Natural rider head lean roll into mountain hairpins!
      const targetHeadRoll = THREE.MathUtils.clamp(-physState.lean * 0.24, -0.14, 0.14);
      this._fpvRoll = THREE.MathUtils.lerp(this._fpvRoll || 0, targetHeadRoll, Math.min(1, dt * 7.5));
      this.camera.rotateZ(this._fpvRoll);

      const targetFov = 72 + spdNorm * 14 + (physState.boosting ? 4.5 : 0);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, Math.min(1, dt * 5));
      this.camera.updateProjectionMatrix();
      return;
    }

    let desiredPos;
    let desiredLook;
    let targetFov = 58;

    if (this.mode === 'side') {
      desiredPos = bike.root.position.clone().addScaledVector(smp.right, -3.9).addScaledVector(smp.tangent, -0.4);
      desiredPos.y = bike.root.position.y + 1.35 + sy;
      desiredLook = bike.root.position.clone().addScaledVector(smp.tangent, 1.5);
      desiredLook.y += 0.85;
      targetFov = 50;
    } else if (this.mode === 'closeup') {
      desiredPos = bike.root.position.clone().addScaledVector(smp.right, -1.95).addScaledVector(smp.tangent, -2.35);
      desiredPos.y = bike.root.position.y + 1.1 + sy;
      desiredLook = bike.root.position.clone().addScaledVector(smp.tangent, 0.8);
      desiredLook.y += 0.72;
      targetFov = 46;
    } else if (this.mode === 'front') {
      desiredPos = bike.root.position.clone().addScaledVector(smp.tangent, 4.4).addScaledVector(smp.right, -0.85);
      desiredPos.y = bike.root.position.y + 1.45 + sy;
      desiredLook = bike.root.position.clone();
      desiredLook.y += 0.92;
      targetFov = 52;
    } else {
      // Upgraded AAA-style 3rd-person motorcycle chase camera:
      // heroic lower-angle framing, curve lean counter-shift, speed pullback & dynamic FOV rush!
      const isJawa = bike.type === 'jawa';
      const spdNorm = THREE.MathUtils.clamp(physState.speed / (isJawa ? 46 : 28), 0, 1.15);
      const dist = isJawa ? 3.85 + spdNorm * 1.55 : 3.45 + spdNorm * 1.15;
      const height = isJawa ? 1.72 + spdNorm * 0.22 : 1.62 + spdNorm * 0.18;
      const lookAhead = 14.0 + spdNorm * 10.0;

      desiredPos = bike.root.position
        .clone()
        .addScaledVector(smp.tangent, -dist)
        .addScaledVector(smp.right, -physState.lean * 1.12);
      desiredPos.y = Math.max(desiredPos.y + height + sy, bike.root.position.y + 1.62);
      desiredPos.x += sx * 0.7;

      desiredLook = bike.root.position
        .clone()
        .addScaledVector(smp.tangent, lookAhead)
        .addScaledVector(smp.right, -physState.lean * 0.52);
      desiredLook.y += 1.38;
      targetFov = 56 + spdNorm * 17 + (physState.boosting ? 5.5 : 0);
    }

    if (!this.initialized) {
      this.smoothPos.copy(desiredPos);
      this.smoothLook.copy(desiredLook);
      this.initialized = true;
    } else {
      this.smoothPos.lerp(desiredPos, lerpSpeed);
      this.smoothLook.lerp(desiredLook, Math.min(1, lerpSpeed * 1.3));
    }

    this.camera.position.copy(this.smoothPos);
    this.camera.lookAt(this.smoothLook);
    // Subtle dynamic camera roll banking into corners in 3rd-person chase mode
    if (this.mode === 'chase') {
      const targetBank = THREE.MathUtils.clamp(-physState.lean * 0.085, -0.06, 0.06);
      this._curRoll = THREE.MathUtils.lerp(this._curRoll || 0, targetBank, Math.min(1, dt * 6.5));
      this.camera.rotateZ(this._curRoll);
    } else {
      this._curRoll = 0;
    }
    this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, Math.min(1, dt * 4.5));
    this.camera.updateProjectionMatrix();
  }
}
