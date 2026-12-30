import * as THREE from 'three';
import { createJawa42Bobber } from './Bikes.js';

// Companion Motorcycle Riding System
// Samir & Maya follow Arjun smoothly on their own custom motorcycles during story missions!
// They maintain safe formation distance, lean through bends, stop naturally at destinations,
// and NEVER teleport right next to the player during normal riding.

export class CompanionRiders {
  constructor(scene, textures) {
    this.scene = scene;
    this.textures = textures;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.companions = {
      samir: {
        key: 'samir',
        bike: createJawa42Bobber(textures, {
          id: 'samir_green',
          hex: '#2f6142',
          accent: '#e0b052',
          seat: '#4a2e1a',
          rim: '#1f2328',
        }),
        s: 0,
        lat: -1.8,
        speed: 0,
        lean: 0,
        active: false,
        followDist: 7.5,
        laneOffset: -2.0,
      },
      maya: {
        key: 'maya',
        bike: createJawa42Bobber(textures, {
          id: 'maya_teal',
          hex: '#316a7a',
          accent: '#e8c49a',
          seat: '#3e2518',
          rim: '#232629',
        }),
        s: 0,
        lat: 2.1,
        speed: 0,
        lean: 0,
        active: false,
        followDist: 9.8,
        laneOffset: 2.1,
      },
    };

    for (const c of Object.values(this.companions)) {
      c.bike.root.visible = false;
      this.group.add(c.bike.root);
    }
  }

  setActiveCompanions(keys = [], playerS = 112, road) {
    for (const [k, comp] of Object.entries(this.companions)) {
      const shouldBeActive = keys.includes(k);
      if (shouldBeActive && !comp.active) {
        // Place cleanly slightly behind player's sightline so they ride smoothly into formation!
        comp.s = Math.max(20, playerS - comp.followDist - 12);
        comp.lat = comp.laneOffset;
        comp.speed = 6;
        comp.bike.root.visible = true;
        const smp = road.sampleAtDistance(comp.s);
        comp.bike.root.position.copy(smp.pos).addScaledVector(smp.right, comp.lat);
      } else if (!shouldBeActive && comp.active) {
        comp.bike.root.visible = false;
      }
      comp.active = shouldBeActive;
    }
  }

  update(dt, time, road, playerPhys) {
    for (const comp of Object.values(this.companions)) {
      if (!comp.active) continue;

      const desiredS = Math.max(20, playerPhys.s - comp.followDist);
      const gap = desiredS - comp.s;

      // Smooth adaptive catch-up / gentle braking so friends keep realistic safe spacing
      let targetSpeed = playerPhys.speed + THREE.MathUtils.clamp(gap * 1.15, -8, 12);
      if (playerPhys.speed < 0.8 && Math.abs(gap) < 3.5) {
        targetSpeed = 0;
      }
      targetSpeed = THREE.MathUtils.clamp(targetSpeed, 0, 38);

      comp.speed = THREE.MathUtils.lerp(comp.speed, targetSpeed, Math.min(1, dt * 3.8));
      comp.s = Math.min(road.arcLength - 18, comp.s + comp.speed * dt);
      comp.lat = THREE.MathUtils.lerp(comp.lat, comp.laneOffset, Math.min(1, dt * 2.5));

      const smp = road.sampleAtDistance(comp.s);
      const pos = smp.pos.clone().addScaledVector(smp.right, comp.lat);
      pos.y += Math.sin(smp.bank) * comp.lat;
      comp.bike.root.position.copy(pos);

      const yaw = Math.atan2(-smp.tangent.x, -smp.tangent.z);
      const slopePitch = Math.asin(THREE.MathUtils.clamp(smp.slope, -0.45, 0.45));
      comp.bike.root.rotation.order = 'YXZ';
      comp.bike.root.rotation.set(slopePitch, yaw, smp.bank);

      comp.lean = THREE.MathUtils.lerp(comp.lean, -smp.curvature * 0.35, Math.min(1, dt * 5));
      comp.bike.updateVisuals(
        {
          speed: comp.speed,
          speedKmh: comp.speed * 3.6,
          rpm: Math.min(1, 0.14 + comp.speed / 30),
          gear: Math.max(1, Math.min(6, Math.ceil((comp.speed * 3.6) / 20))),
          throttle: comp.speed > 1 ? 0.7 : 0,
          braking: comp.speed > targetSpeed + 2,
          lean: comp.lean,
          pitch: 0,
          steer: smp.curvature * 0.4,
          cameraMode: 'chase',
          suspOffset: Math.sin(comp.s * 0.7) * 0.006,
          jumpHeight: 0,
        },
        dt,
        time
      );
    }
  }
}
