import * as THREE from 'three';

// Reusable movie-style Cinematic Camera Director
// Shot types: 'establishing' | 'closeup' | 'ots' | 'tracking' | 'document'
export class CinematicDirector {
  constructor(camera) {
    this.camera = camera;
    this.active = false;
    this.shotType = 'establishing';
    this.shotTime = 0;
    this.timeScale = 1.0;
    this.slowMoTimer = 0;
    this.desiredPos = new THREE.Vector3();
    this.desiredLook = new THREE.Vector3();
    this.desiredFov = 46;
  }

  startShot(shotType, slowMoDuration = 0) {
    this.active = true;
    this.shotType = shotType;
    this.shotTime = 0;
    if (slowMoDuration > 0) {
      this.slowMoTimer = slowMoDuration;
      this.timeScale = 0.44;
    }
  }

  pickShotForLine(lineIndex, hasDoc = false) {
    if (hasDoc && lineIndex === 0) return 'document';
    const cycle = ['establishing', 'closeup', 'ots', 'closeup', 'tracking'];
    return cycle[lineIndex % cycle.length];
  }

  stop() {
    this.active = false;
    this.timeScale = 1.0;
    this.slowMoTimer = 0;
  }

  update(dt, cast, activeSpeaker, bike, roadSample) {
    if (this.slowMoTimer > 0) {
      this.slowMoTimer -= dt;
      if (this.slowMoTimer <= 0) this.timeScale = 1.0;
    }
    if (!this.active) return false;
    this.shotTime += dt;

    const arjun = cast?.actors?.get(cast.activePair[0]);
    const partner = cast?.actors?.get(cast.activePair[1]);
    const speakerRig = activeSpeaker === 'arjun' ? arjun : partner || arjun;
    const otherRig = speakerRig === arjun ? partner || arjun : arjun;

    const sHead = new THREE.Vector3();
    const oHead = new THREE.Vector3();
    if (speakerRig) speakerRig.headTarget.getWorldPosition(sHead);
    if (otherRig) otherRig.headTarget.getWorldPosition(oHead);

    const drift = Math.sin(this.shotTime * 0.45) * 0.28;

    if (this.shotType === 'establishing') {
      const p = bike.root.position.clone()
        .addScaledVector(roadSample.tangent, -8.5 + this.shotTime * 0.6)
        .addScaledVector(roadSample.right, -5.2);
      p.y = bike.root.position.y + 4.4;
      this.desiredPos.copy(p);
      this.desiredLook.copy(bike.root.position).addScaledVector(roadSample.tangent, 12.0);
      this.desiredLook.y += 1.2;
      this.desiredFov = 54;
    } else if (this.shotType === 'document' && speakerRig) {
      // Medium-wide cinematic frame capturing held document + speaker's face & shoulders!
      const faceDir = new THREE.Vector3(0, 0, 1).applyQuaternion(speakerRig.root.quaternion);
      this.desiredPos.copy(sHead).addScaledVector(faceDir, 2.35).add(new THREE.Vector3(0, 0.25, 0));
      this.desiredLook.copy(sHead).add(new THREE.Vector3(0, -0.18, 0));
      this.desiredFov = 42;
    } else if (this.shotType === 'ots' && speakerRig && otherRig) {
      // Over-the-shoulder shot from behind listener looking toward speaker
      const dir = new THREE.Vector3().subVectors(oHead, sHead).normalize();
      const perp = new THREE.Vector3(-dir.z, 0, dir.x);
      this.desiredPos.copy(oHead).addScaledVector(dir, 0.95).addScaledVector(perp, 0.48);
      this.desiredPos.y += 0.1;
      this.desiredLook.copy(sHead);
      this.desiredFov = 40;
    } else if (this.shotType === 'closeup' && speakerRig) {
      // Intimate slow-dolly close-up on speaking character's face & lip-sync!
      const faceDir = new THREE.Vector3(0, 0, 1).applyQuaternion(speakerRig.root.quaternion);
      this.desiredPos.copy(sHead).addScaledVector(faceDir, 1.38 - Math.min(0.28, this.shotTime * 0.08));
      this.desiredPos.y += 0.05 + drift * 0.08;
      this.desiredLook.copy(sHead).add(new THREE.Vector3(0, -0.04, 0));
      this.desiredFov = 34;
    } else {
      // Smooth low sweeping side-tracking shot along the motorcycle & rider
      this.desiredPos.copy(bike.root.position)
        .addScaledVector(roadSample.right, -3.6)
        .addScaledVector(roadSample.tangent, -1.5 + Math.sin(this.shotTime * 0.5) * 2.2);
      this.desiredPos.y = bike.root.position.y + 1.45;
      this.desiredLook.copy(bike.root.position).add(new THREE.Vector3(0, 1.0, 0));
      this.desiredFov = 46;
    }

    const lerpRate = this.shotTime < 0.08 ? 1.0 : Math.min(1, dt * 4.5);
    this.camera.position.lerp(this.desiredPos, lerpRate);
    this.camera.lookAt(this.desiredLook);
    this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, this.desiredFov, lerpRate);
    this.camera.updateProjectionMatrix();
    return true;
  }
}
