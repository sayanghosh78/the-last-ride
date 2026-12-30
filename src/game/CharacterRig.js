import * as THREE from 'three';

const LOOKS = {
  arjun:     { jacket: '#41392c', pants: '#222833', skin: '#ba845c', hair: '#1c1816', accent: '#c43e31' },
  samir:     { jacket: '#395c3f', pants: '#242b33', skin: '#c48d66', hair: '#1e1916', accent: '#e0b052' },
  maya:      { jacket: '#7d3b46', pants: '#242836', skin: '#c99774', hair: '#1b1614', accent: '#e8c49a' },
  rohan:     { jacket: '#574231', pants: '#23272f', skin: '#b37d56', hair: '#595550', accent: '#e0b052' },
  inspector: { jacket: '#6e6042', pants: '#4d4430', skin: '#b07952', hair: '#2e2b29', accent: '#c9a438' },
  tenzing:   { jacket: '#4a3d52', pants: '#27252b', skin: '#b88662', hair: '#c8c4be', accent: '#b83c32' },
  teaSeller: { jacket: '#8f4b2c', pants: '#2c2926', skin: '#ba845c', hair: '#3b3532', accent: '#e8c170' },
  shopkeeper:{ jacket: '#4f5c45', pants: '#2e2d29', skin: '#b88560', hair: '#b8b2a8', accent: '#d9a441' },
  worker:    { jacket: '#3b634a', pants: '#242c29', skin: '#b5805a', hair: '#2c2926', accent: '#d4b276' },
  mechanic:  { jacket: '#45515e', pants: '#21262c', skin: '#b07d57', hair: '#8c8882', accent: '#c97a3a' },
};

export function createAnimatedCharacter(speakerKey) {
  const look = LOOKS[speakerKey] || LOOKS.arjun;
  const root = new THREE.Group();

  const jacketMat = new THREE.MeshStandardMaterial({ color: look.jacket, roughness: 0.84 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: look.pants, roughness: 0.9 });
  const skinMat = new THREE.MeshStandardMaterial({ color: look.skin, roughness: 0.68 });
  const hairMat = new THREE.MeshStandardMaterial({ color: look.hair, roughness: 0.82 });
  const accentMat = new THREE.MeshStandardMaterial({ color: look.accent, roughness: 0.78 });
  const mouthMat = new THREE.MeshStandardMaterial({ color: '#451d1b', roughness: 0.6 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#141312' });
  const paperMat = new THREE.MeshStandardMaterial({ color: '#f2e4c4', emissive: '#e0b052', emissiveIntensity: 0.15, roughness: 0.7 });

  // Legs connected cleanly via pelvis hip block so ZERO torso-leg gap!
  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.22), pantsMat);
  pelvis.position.set(0, 0.80, 0);
  root.add(pelvis);

  const leftLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.66, 6, 10), pantsMat);
  leftLeg.position.set(-0.105, 0.44, 0);
  leftLeg.castShadow = true;
  const rightLeg = leftLeg.clone();
  rightLeg.position.x = 0.105;
  root.add(leftLeg, rightLeg);

  // Upper body breathing pivot
  const body = new THREE.Group();
  body.position.set(0, 0.86, 0);
  root.add(body);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.34, 8, 14), jacketMat);
  torso.scale.set(1.16, 1.0, 0.74);
  torso.position.y = 0.24;
  torso.castShadow = true;
  body.add(torso);

  // Scarf / collar accent
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 8, 14), accentMat);
  scarf.rotation.x = Math.PI * 0.5;
  scarf.position.set(0, 0.52, 0);
  body.add(scarf);

  // Head pivot (turns smoothly toward speaking partner!)
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.66, 0);
  body.add(headPivot);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 18, 14), skinMat);
  head.scale.set(0.92, 1.06, 0.96);
  head.castShadow = true;
  headPivot.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.136, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.43),
    hairMat
  );
  hair.position.set(0, 0.032, -0.012);
  headPivot.add(hair);

  // Eyes (with blink scale animation!)
  const eyes = [];
  for (const sx of [-0.046, 0.046]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), eyeMat);
    eye.position.set(sx, 0.018, 0.122);
    headPivot.add(eye);
    eyes.push(eye);
  }

  // Animated lip-sync mouth mesh!
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.014, 0.015), mouthMat);
  mouth.position.set(0, -0.048, 0.124);
  headPivot.add(mouth);

  // Inspector cap for Devendra
  if (speakerKey === 'inspector') {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.135, 0.07, 14), jacketMat);
    cap.position.set(0, 0.1, 0);
    headPivot.add(cap);
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.015, 0.09), accentMat);
    brim.position.set(0, 0.068, 0.11);
    headPivot.add(brim);
  }

  // Articulated Left & Right Arms for expressive conversational gestures
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.18, 0.42, 0);
  const rightArm = new THREE.Group();
  rightArm.position.set(0.18, 0.42, 0);

  for (const [arm, side] of [[leftArm, -1], [rightArm, 1]]) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), jacketMat);
    arm.add(cap);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.42, 6, 8), jacketMat);
    sleeve.position.y = -0.22;
    sleeve.castShadow = true;
    arm.add(sleeve);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 8), skinMat);
    hand.position.y = -0.46;
    arm.add(hand);
    arm.rotation.z = side * 0.1;
    body.add(arm);
  }

  // Holdable document prop (visible during letter/photo/note scenes!)
  const docProp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.012), paperMat);
  docProp.position.set(0, -0.46, 0.1);
  docProp.rotation.x = -0.5;
  docProp.visible = false;
  rightArm.add(docProp);

  // Camera framing anchors attached cleanly to character rig
  const headTarget = new THREE.Object3D();
  headTarget.position.set(0, 1.54, 0);
  root.add(headTarget);

  const blinkPhase = Math.random() * 4;

  return {
    key: speakerKey,
    root,
    body,
    headPivot,
    headTarget,
    mouth,
    eyes,
    leftArm,
    rightArm,
    docProp,
    update(dt, time, isSpeaking, lipLevel, holdingDoc = false, lookTargetWorld = null) {
      // Natural idle breathing & slight body weight shift
      body.position.y = 0.86 + Math.sin(time * 1.9 + blinkPhase) * 0.012;
      body.rotation.z = Math.sin(time * 0.9 + blinkPhase) * 0.018;

      // Turn head toward speaker/camera subtly
      if (lookTargetWorld) {
        const localLook = lookTargetWorld.clone();
        root.worldToLocal(localLook);
        const yaw = THREE.MathUtils.clamp(Math.atan2(localLook.x, localLook.z), -0.65, 0.65);
        headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, yaw, Math.min(1, dt * 6));
      } else {
        headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, Math.sin(time * 0.6 + blinkPhase) * 0.08, dt * 3);
      }

      // Expressive subtle nod while talking
      headPivot.rotation.x = isSpeaking
        ? Math.sin(time * 4.2) * 0.055 - 0.04
        : Math.sin(time * 1.3 + blinkPhase) * 0.02;

      // Real-time lip-sync mouth movement driven by VoiceSystem amplitude!
      const openAmt = isSpeaking ? Math.max(0.15, lipLevel) : 0;
      mouth.scale.y = 1.0 + openAmt * 2.6;
      mouth.scale.x = 1.0 + openAmt * 0.22;

      // Occasional natural eye blink
      const blinkCycle = (time + blinkPhase) % 4.4;
      const blinkScale = blinkCycle > 4.24 ? 0.14 : 1.0;
      for (const e of eyes) e.scale.y = blinkScale;

      // Conversational hand gestures when speaking or holding a document
      docProp.visible = holdingDoc;
      if (holdingDoc) {
        rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, -1.05, Math.min(1, dt * 6));
        leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, -0.35, Math.min(1, dt * 5));
      } else if (isSpeaking) {
        rightArm.rotation.x = THREE.MathUtils.lerp(
          rightArm.rotation.x,
          -0.65 + Math.sin(time * 3.8) * 0.24,
          Math.min(1, dt * 7)
        );
        leftArm.rotation.x = THREE.MathUtils.lerp(
          leftArm.rotation.x,
          -0.42 + Math.cos(time * 3.2) * 0.18,
          Math.min(1, dt * 7)
        );
      } else {
        rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, Math.sin(time * 1.1) * 0.04, dt * 4);
        leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, -Math.sin(time * 1.1) * 0.04, dt * 4);
      }
    },
  };
}

export class CinematicCast {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.visible = false;
    this.actors = new Map(); // speakerKey -> character rig
    this.scene.add(this.group);
    this.activePair = ['arjun', 'samir'];
  }

  _ensureActor(key) {
    if (!this.actors.has(key)) {
      const rig = createAnimatedCharacter(key);
      this.actors.set(key, rig);
      this.group.add(rig.root);
    }
    return this.actors.get(key);
  }

  stageConversation(roadSample, partnerKey = 'samir', holdingDoc = false) {
    const arjun = this._ensureActor('arjun');
    const partner = this._ensureActor(partnerKey && partnerKey !== 'narrator' && partnerKey !== 'arjun' ? partnerKey : 'samir');

    for (const [k, rig] of this.actors.entries()) {
      rig.root.visible = (k === 'arjun' || k === partner.key);
    }

    // Place both actors naturally beside the motorcycle on the road shoulder facing each other!
    const base = roadSample.pos.clone().addScaledVector(roadSample.right, -1.6).addScaledVector(roadSample.tangent, 2.2);
    arjun.root.position.copy(base).addScaledVector(roadSample.right, -0.75);
    partner.root.position.copy(base).addScaledVector(roadSample.right, 1.05).addScaledVector(roadSample.tangent, 0.7);

    arjun.root.lookAt(partner.root.position.x, arjun.root.position.y, partner.root.position.z);
    partner.root.lookAt(arjun.root.position.x, partner.root.position.y, arjun.root.position.z);

    this.activePair = [arjun.key, partner.key];
    this.holdingDoc = holdingDoc;
    this.group.visible = true;
    return { arjun, partner };
  }

  hide() {
    this.group.visible = false;
  }

  update(dt, time, activeSpeaker, lipLevel) {
    if (!this.group.visible) return;
    const arjun = this.actors.get(this.activePair[0]);
    const partner = this.actors.get(this.activePair[1]);
    if (!arjun || !partner) return;

    const aTarget = new THREE.Vector3();
    const pTarget = new THREE.Vector3();
    arjun.headTarget.getWorldPosition(aTarget);
    partner.headTarget.getWorldPosition(pTarget);

    arjun.update(dt, time, activeSpeaker === 'arjun', lipLevel, this.holdingDoc, pTarget);
    partner.update(dt, time, activeSpeaker === partner.key, lipLevel, false, aTarget);
  }
}
