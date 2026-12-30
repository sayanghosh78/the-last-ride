import * as THREE from 'three';
import { BIKE_CATALOG } from './RideConfig.js';

export class BikePhysics {
  constructor(bikeType = 'jawa') {
    this.bikeType = bikeType;
    this.reset(0, 0);
  }

  _spec() {
    return BIKE_CATALOG.find((b) => b.id === this.bikeType) || BIKE_CATALOG[0];
  }

  setBikeType(bikeType) {
    this.bikeType = bikeType;
    if (this.speed > this.maxSpeed()) {
      this.speed = this.maxSpeed();
    }
  }

  maxSpeed() {
    return this._spec().maxSpeed;
  }

  reset(s = 4, lat = 0) {
    this.s = s;
    this.lat = lat;
    this.speed = 0;
    this.latVel = 0;
    this.lean = 0;
    this.pitch = 0;
    this.steer = 0;
    this.rpm = 0.14;
    this.gear = 1;
    this.manualGear = false;
    this.throttle = 0;
    this.braking = false;
    this.boosting = false;
    this.stamina = 1.0;
    this.hitCooldown = 0;
    this.bumpShake = 0;
    this.offroad = false;

    // Advanced suspension & airborne mechanics
    this.suspOffset = 0;
    this.suspVel = 0;
    this.jumpHeight = 0;
    this.jumpVel = 0;
    this.slipTimer = 0;
    this.wobbleTimer = 0;
    this.wobblePhase = 0;
    this.wobbleAmp = 0;
  }

  // Realistic impulse response when colliding with rocks, logs, barricades, or goats!
  applyImpact({ speedScale = 0.7, deflectLatVel = 0, shake = 0.7, suspKick = -3.0, jumpVel = 0, pitchKick = -0.14, wobbleSec = 0.55, wobbleAmp = 0.16, slipSec = 0 } = {}) {
    this.speed = Math.max(0, this.speed * speedScale);
    if (deflectLatVel !== 0) {
      this.latVel = THREE.MathUtils.clamp(this.latVel * 0.2 + deflectLatVel, -12, 12);
    }
    this.bumpShake = Math.max(this.bumpShake, shake);
    this.suspVel += suspKick;
    if (jumpVel > 0 && this.jumpHeight < 0.15) {
      this.jumpVel = Math.max(this.jumpVel, jumpVel);
    }
    this.pitch = THREE.MathUtils.clamp(this.pitch + pitchKick, -0.26, 0.26);
    if (wobbleSec > this.wobbleTimer) {
      this.wobbleTimer = wobbleSec;
      this.wobbleAmp = wobbleAmp;
    }
    if (slipSec > this.slipTimer) this.slipTimer = slipSec;
  }

  shiftGear(delta) {
    const maxG = this.bikeType === 'jawa' ? 6 : 12;
    this.manualGear = true;
    this.gear = THREE.MathUtils.clamp(this.gear + delta, 1, maxG);
  }

  triggerJump(impulse = 4.2) {
    if (this.jumpHeight < 0.08) {
      this.jumpVel = impulse;
      this.suspVel += 2.2;
    }
  }

  update(dt, input, road, rainAmount = 0) {
    const spec = this._spec();
    const isJawa = spec.hasEngine;
    const smp = road.sampleAtDistance(this.s);
    const roadCond = road.getRoadCondition ? road.getRoadCondition(this.s).cond : 'good';

    this.throttle = input.forward ? 1 : 0;
    this.braking = !!input.brake;
    this.boosting = !!input.boost && this.throttle > 0 && this.stamina > 0.04;

    if (this.boosting) {
      this.stamina = Math.max(0, this.stamina - dt * 0.22);
    } else {
      this.stamina = Math.min(1, this.stamina + dt * (isJawa ? 0.16 : 0.24));
    }

    // Condition physics: town cruises up to 80 km/h (22.22 m/s), snow uses bike snowGrip, rough/broken bounce!
    const townCap = Math.min(1.0, 22.22 / Math.max(1, spec.maxSpeed));
    const condSpeedCap =
      roadCond === 'town' ? townCap :
      roadCond === 'broken' ? 0.65 :
      roadCond === 'rough' ? 0.85 :
      roadCond === 'snow' ? (0.76 + (spec.snowGrip - 0.7) * 0.45) : 1.0;
    const condGrip =
      roadCond === 'broken' ? 0.62 :
      roadCond === 'rough' ? 0.82 :
      roadCond === 'snow' ? spec.snowGrip :
      roadCond === 'town' ? 0.94 : 1.0;

    // Noticeable mountain climb drag & steep descent acceleration
    const gravityAssist = -smp.slope * (isJawa ? 11.5 : 17.0);
    const maxSpd = this.maxSpeed() * condSpeedCap * (this.boosting && roadCond !== 'town' ? (isJawa ? 1.18 : 1.24) : 1.0);
    const accelForce = this.boosting && roadCond !== 'town' ? spec.boostAccel : spec.accel;

    let accel = gravityAssist;

    if (this.throttle > 0) {
      const ratio = THREE.MathUtils.clamp(this.speed / maxSpd, 0, 1);
      accel += accelForce * (1 - ratio * 0.62);
    } else {
      accel -= this.speed * (isJawa ? 0.32 : 0.18) + (isJawa ? 1.05 : 0.42);
    }

    // Weather & road-condition braking grip
    const gripFactor = (rainAmount > 0.35 || this.slipTimer > 0 ? 0.72 : 1.0) * condGrip;
    if (this.braking && this.jumpHeight < 0.05) {
      accel -= (isJawa ? 22.0 : 17.0) * gripFactor;
    }

    // Realistic suspension bumps on rough/broken mountain stretches
    if (this.speed > 2 && this.jumpHeight < 0.05) {
      if (roadCond === 'broken') {
        const jolt = Math.sin(this.s * 1.9) * Math.cos(this.s * 0.73);
        this.bumpShake = Math.max(this.bumpShake, Math.min(0.85, (this.speed / 20) * Math.abs(jolt) * 0.95));
        this.suspVel += jolt * dt * 20;
      } else if (roadCond === 'rough') {
        const vib = Math.sin(this.s * 2.6);
        this.bumpShake = Math.max(this.bumpShake, Math.min(0.38, (this.speed / 26) * Math.abs(vib) * 0.45));
        this.suspVel += vib * dt * 7;
      } else if (roadCond === 'town') {
        this.bumpShake = Math.max(this.bumpShake, 0.04 * (this.speed / 12));
      }
    }

    const limitLat = road.halfWidth - 0.65;
    this.offroad = Math.abs(this.lat) > road.halfWidth - 0.3;
    if (this.offroad && this.jumpHeight < 0.05) {
      accel -= this.speed * 0.65;
      this.bumpShake = Math.max(this.bumpShake, Math.min(1, this.speed * 0.04));
      this.suspVel -= Math.sin(this.s * 3.1) * dt * 12;
    }

    this.speed = THREE.MathUtils.clamp(this.speed + accel * dt, 0, maxSpd);
    if (input.brake && this.speed < 0.2) this.speed = 0;

    // Steering with wet-road drift / slip feel
    const steerInput = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    this.steer = THREE.MathUtils.lerp(this.steer, -steerInput, Math.min(1, dt * 11));

    const speedTurnFactor = THREE.MathUtils.clamp(this.speed / 5.5, 0.28, 1.0);
    const lateralSpeed = (isJawa ? 10.2 : 11.8) * speedTurnFactor;
    const targetLatVel = steerInput * lateralSpeed;

    const centForce = smp.curvature * this.speed * this.speed * (isJawa ? 0.0085 : 0.011);
    const steerResponsiveness = (rainAmount > 0.35 || this.slipTimer > 0 ? 4.4 : 8.2) * Math.max(0.65, condGrip);
    this.latVel = THREE.MathUtils.lerp(this.latVel, targetLatVel - centForce, Math.min(1, dt * steerResponsiveness));
    this.lat += this.latVel * dt;

    if (Math.abs(this.lat) > limitLat) {
      this.lat = Math.sign(this.lat) * limitLat;
      this.latVel *= -0.25;
      this.speed *= 0.9;
      this.bumpShake = 0.65;
      this.suspVel -= 2.4;
    }

    this.s = Math.min(road.arcLength - 6, this.s + this.speed * dt);

    // Airborne jump arc + landing compression thud
    if (this.jumpHeight > 0 || this.jumpVel > 0) {
      this.jumpVel -= 18.0 * dt;
      this.jumpHeight += this.jumpVel * dt;
      if (this.jumpHeight <= 0) {
        this.jumpHeight = 0;
        this.suspVel = Math.max(-5.5, this.jumpVel * 0.55);
        this.bumpShake = Math.max(this.bumpShake, 0.45);
        this.jumpVel = 0;
      }
    }

    // Spring-damper suspension physics reacting to bumps, throttle squat & brake dive!
    const roadRipple =
      this.jumpHeight === 0 && this.speed > 2
        ? Math.sin(this.s * 0.65) * 0.008 + Math.cos(this.s * 1.45) * 0.005
        : 0;
    const targetSusp = roadRipple + (this.braking ? -0.025 : this.throttle > 0 ? 0.012 : 0);
    const k = 110;
    const damp = 14;
    this.suspVel += (k * (targetSusp - this.suspOffset) - damp * this.suspVel) * dt;
    this.suspOffset = THREE.MathUtils.clamp(this.suspOffset + this.suspVel * dt, -0.09, 0.08);

    const targetLean = THREE.MathUtils.clamp(
      -steerInput * (isJawa ? 0.44 : 0.52) * THREE.MathUtils.clamp(this.speed / 9, 0.15, 1.0) -
        smp.curvature * 0.12,
      -0.58,
      0.58
    );
    this.lean = THREE.MathUtils.lerp(this.lean, targetLean, Math.min(1, dt * 8.5));

    // Wheelie/squat lift on boost & nose dive on braking!
    const targetPitch =
      this.jumpHeight > 0.05
        ? Math.min(0.18, this.jumpVel * 0.03)
        : this.braking
        ? -0.105
        : this.throttle > 0
        ? (this.boosting ? (isJawa ? 0.115 : 0.09) : 0.045)
        : 0;
    this.pitch = THREE.MathUtils.lerp(this.pitch, targetPitch, Math.min(1, dt * 8.5));

    this.bumpShake = Math.max(0, this.bumpShake - dt * 2.8);
    this.hitCooldown = Math.max(0, this.hitCooldown - dt);
    this.slipTimer = Math.max(0, this.slipTimer - dt);

    // Dying-out handlebar tank-slapper wobble after solid obstacle impacts!
    if (this.wobbleTimer > 0) {
      this.wobbleTimer = Math.max(0, this.wobbleTimer - dt);
      this.wobblePhase += dt * 26;
      const decay = Math.min(1, this.wobbleTimer * 1.8);
      const wob = Math.sin(this.wobblePhase) * this.wobbleAmp * decay;
      this.steer = THREE.MathUtils.clamp(this.steer + wob * 1.6, -1, 1);
      this.lean = THREE.MathUtils.clamp(this.lean + wob * 0.55, -0.62, 0.62);
    }

    const speedKmh = this.speed * 3.6;
    if (isJawa) {
      const thresholds = [0, 30, 58, 86, 116, 146, 205];
      if (!this.manualGear) {
        let g = 1;
        for (let i = 1; i <= 5; i++) {
          if (speedKmh > thresholds[i]) g = i + 1;
        }
        this.gear = g;
      }
      const gMin = thresholds[this.gear - 1] || 0;
      const gMax = thresholds[this.gear] || 205;
      const baseRpm = 0.14 + THREE.MathUtils.clamp((speedKmh - gMin) / Math.max(12, gMax - gMin), 0, 1) * 0.72;
      const targetRpm = this.throttle > 0 ? Math.min(1, baseRpm + 0.14) : Math.max(0.13, baseRpm - 0.12);
      this.rpm = THREE.MathUtils.lerp(this.rpm, targetRpm, Math.min(1, dt * 7));
    } else {
      if (!this.manualGear) {
        this.gear = Math.min(12, Math.max(1, Math.ceil(speedKmh / 5.5)));
      }
      this.rpm = THREE.MathUtils.clamp(this.speed / this.maxSpeed(), 0, 1);
    }

    return {
      s: this.s,
      lat: this.lat,
      speed: this.speed,
      speedKmh,
      lean: this.lean,
      pitch: this.pitch,
      steer: this.steer,
      gear: this.gear,
      rpm: this.rpm,
      throttle: this.throttle,
      braking: this.braking,
      boosting: this.boosting,
      stamina: this.stamina,
      bumpShake: this.bumpShake,
      suspOffset: this.suspOffset,
      jumpHeight: this.jumpHeight,
      slipping: this.slipTimer > 0,
      sample: road.sampleAtDistance(this.s),
    };
  }
}
