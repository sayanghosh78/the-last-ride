import * as THREE from 'three';
import { createAnimatedCharacter } from './CharacterRig.js';

// Smooth Walk-To-Motorcycle, Dismount, Walking, Helmet Pickup & Realistic Start Sequence
// Zero teleportation: Arjun physically walks, climbs on/off, starts engine, and walks freely!

export class MountSystem {
  constructor(scene) {
    this.scene = scene;
    this.mode = 'riding'; // 'riding' | 'dismounting' | 'walking' | 'mounting' | 'starting'
    this.timer = 0;
    this.walkPhase = 0;
    this.walker = createAnimatedCharacter('arjun');
    this.walker.root.visible = false;
    this.scene.add(this.walker.root);
    this.startPos = new THREE.Vector3();
    this.targetPos = new THREE.Vector3();
  }

  isRiding() {
    return this.mode === 'riding';
  }

  isWalking() {
    return this.mode === 'walking';
  }

  isTransitioning() {
    return this.mode === 'dismounting' || this.mode === 'mounting' || this.mode === 'starting';
  }

  canMount(bikePos) {
    return this.mode === 'walking' && this.walker.root.position.distanceTo(bikePos) < 4.4;
  }

  beginDismount(bike, foley, onDone) {
    if (this.mode !== 'riding') return;
    this.mode = 'dismounting';
    this.timer = 0;
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(bike.root.quaternion);
    this.targetPos.copy(bike.root.position).addScaledVector(right, -1.05);
    this.walker.root.position.copy(bike.root.position).addScaledVector(right, -0.35);
    this.walker.root.rotation.copy(bike.root.rotation);
    this.walker.root.visible = true;
    if (foley) foley.playHelmetPickup();
    this._onDone = onDone;
  }

  beginMount(bike, foley, audio, onDone) {
    if (this.mode !== 'walking') return;
    this.mode = 'mounting';
    this.timer = 0;
    this.startPos.copy(this.walker.root.position);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(bike.root.quaternion);
    this.targetPos.copy(bike.root.position).addScaledVector(right, -0.95);
    this._foley = foley;
    this._audio = audio;
    this._onDone = onDone;
  }

  update(dt, time, input, bike, roadSample) {
    if (this.mode === 'riding') {
      this.walker.root.visible = false;
      return { prompt: null, walkerPos: null };
    }

    if (this.mode === 'dismounting') {
      this.timer += dt;
      const t = Math.min(1, this.timer / 1.0);
      this.walker.root.position.lerp(this.targetPos, Math.min(1, dt * 5.5));
      this.walker.body.rotation.z = Math.sin(t * Math.PI) * 0.16;
      this.walker.update(dt, time, false, 0, false, null);
      if (t >= 1) {
        this.mode = 'walking';
        this.walker.body.rotation.z = 0;
        if (this._onDone) this._onDone('walking');
      }
      return { prompt: 'Getting off motorcycle…', walkerPos: this.walker.root.position };
    }

    if (this.mode === 'walking') {
      const moveX = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      const moveZ = (input.forward ? 1 : 0) - (input.brake ? 1 : 0);
      const moving = Math.abs(moveX) > 0 || Math.abs(moveZ) > 0;

      if (moving) {
        const moveVec = new THREE.Vector3()
          .addScaledVector(roadSample.tangent, moveZ)
          .addScaledVector(roadSample.right, moveX)
          .normalize();
        const spd = input.boost ? 5.6 : 3.2;
        this.walker.root.position.addScaledVector(moveVec, spd * dt);
        // Clamp gentle walking offset safely near the parked motorcycle & road slope
        const dx = this.walker.root.position.x - bike.root.position.x;
        const dz = this.walker.root.position.z - bike.root.position.z;
        const slopeApprox = (roadSample.slope || 0) * (-dz * roadSample.tangent.z - dx * roadSample.tangent.x);
        this.walker.root.position.y = bike.root.position.y + slopeApprox * 0.5;
        const targetYaw = Math.atan2(moveVec.x, moveVec.z);
        this.walker.root.rotation.y = targetYaw;

        this.walkPhase += dt * (input.boost ? 11.5 : 7.5);
        this.walker.leftArm.rotation.x = Math.sin(this.walkPhase) * 0.45;
        this.walker.rightArm.rotation.x = -Math.sin(this.walkPhase) * 0.45;
        this.walker.body.position.y = 0.86 + Math.abs(Math.sin(this.walkPhase)) * 0.032;
      } else {
        this.walker.update(dt, time, false, 0, false, null);
      }

      const nearBike = this.canMount(bike.root.position);
      return {
        prompt: nearBike ? '[F] Mount Motorcycle & Start Engine' : 'Walk around · Return to bike & press F',
        walkerPos: this.walker.root.position,
      };
    }

    if (this.mode === 'mounting') {
      this.timer += dt;
      const t = Math.min(1, this.timer / 1.15);
      this.walker.root.position.lerpVectors(this.startPos, this.targetPos, t);
      this.walkPhase += dt * 7.0;
      this.walker.leftArm.rotation.x = Math.sin(this.walkPhase) * 0.35;
      this.walker.rightArm.rotation.x = -Math.sin(this.walkPhase) * 0.35;
      if (t >= 1) {
        this.mode = 'starting';
        this.timer = 0;
        this.walker.root.visible = false;
        if (this._foley) this._foley.playHelmetPickup();
        if (this._audio) this._audio.playIgnition();
      }
      return { prompt: 'Walking to motorcycle…', walkerPos: this.walker.root.position };
    }

    if (this.mode === 'starting') {
      this.timer += dt;
      // Engine ignition vibration + dashboard power-on settle
      bike.leanGroup.position.y = Math.sin(time * 42) * 0.008 * (1 - Math.min(1, this.timer));
      if (this.timer >= 1.15) {
        this.mode = 'riding';
        if (bike.setHeadlight) bike.setHeadlight(true);
        if (this._onDone) this._onDone('riding');
      }
      return { prompt: 'Starting engine · Settling idle RPM…', walkerPos: null };
    }

    return { prompt: null, walkerPos: null };
  }
}
