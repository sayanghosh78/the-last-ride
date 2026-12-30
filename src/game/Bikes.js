import * as THREE from 'three';

function buildSpokedWheel(radius, tireTube, rimColor, tireMat, discRadius = 0.16, spokeCount = 18) {
  const wheel = new THREE.Group();

  const tireGeo = new THREE.TorusGeometry(radius - tireTube * 0.84, tireTube, 18, 40);
  const tire = new THREE.Mesh(tireGeo, tireMat);
  tire.rotation.y = Math.PI * 0.5;
  tire.castShadow = true;
  wheel.add(tire);

  const rimMat = new THREE.MeshStandardMaterial({
    color: rimColor,
    metalness: 0.86,
    roughness: 0.22,
  });
  const rimGeo = new THREE.TorusGeometry(radius - tireTube * 1.54, tireTube * 0.34, 12, 34);
  const rim = new THREE.Mesh(rimGeo, rimMat);
  rim.rotation.y = Math.PI * 0.5;
  wheel.add(rim);

  const hubMat = new THREE.MeshStandardMaterial({ color: '#22262c', metalness: 0.82, roughness: 0.3 });
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.135, 16), hubMat);
  hub.rotation.z = Math.PI * 0.5;
  wheel.add(hub);

  const spokeMat = new THREE.MeshStandardMaterial({ color: '#b4bcc4', metalness: 0.92, roughness: 0.2 });
  const spokeLen = (radius - tireTube * 1.58) * 2;
  const spokeGeo = new THREE.CylinderGeometry(0.005, 0.005, spokeLen, 5);
  for (let i = 0; i < spokeCount / 2; i++) {
    const sp = new THREE.Mesh(spokeGeo, spokeMat);
    sp.rotation.x = (i / (spokeCount / 2)) * Math.PI;
    sp.position.x = i % 2 === 0 ? 0.019 : -0.019;
    wheel.add(sp);
  }

  // Drilled steel brake rotor
  const discMat = new THREE.MeshStandardMaterial({ color: '#c4cbd2', metalness: 0.96, roughness: 0.24 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(discRadius, discRadius, 0.012, 26), discMat);
  disc.rotation.z = Math.PI * 0.5;
  disc.position.x = -0.072;
  wheel.add(disc);

  return wheel;
}

function buildSculptedTank(paintMat, accentMat) {
  // Smooth LatheGeometry teardrop Jawa 42 Bobber fuel tank
  const pts = [
    new THREE.Vector2(0.001, -0.34),
    new THREE.Vector2(0.11, -0.29),
    new THREE.Vector2(0.18, -0.18),
    new THREE.Vector2(0.215, -0.03),
    new THREE.Vector2(0.195, 0.12),
    new THREE.Vector2(0.13, 0.25),
    new THREE.Vector2(0.065, 0.33),
    new THREE.Vector2(0.001, 0.35),
  ];
  const geo = new THREE.LatheGeometry(pts, 28);
  geo.rotateX(Math.PI * 0.5);
  geo.scale(1.04, 0.72, 1.0);
  const tank = new THREE.Mesh(geo, paintMat);
  tank.castShadow = true;
  tank.receiveShadow = true;

  const group = new THREE.Group();
  group.add(tank);

  // Center brushed trim stripe + rubber knee grip pads + chrome side badges
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.016, 0.56), accentMat);
  stripe.position.set(0, 0.155, -0.02);
  group.add(stripe);

  const padMat = new THREE.MeshStandardMaterial({ color: '#1b1d20', roughness: 0.92 });
  for (const s of [-1, 1]) {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.085, 0.21), padMat);
    pad.position.set(s * 0.195, -0.01, 0.09);
    pad.rotation.y = s * -0.14;
    group.add(pad);

    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.012, 16), accentMat);
    badge.rotation.z = Math.PI * 0.5;
    badge.position.set(s * 0.21, 0.02, -0.09);
    group.add(badge);
  }

  return group;
}

function buildPlateTexture(text = 'WB 74\nJ 4208') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f2f0e6';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#1b1d20';
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 244, 116);
  ctx.fillStyle = '#1b1d20';
  ctx.font = 'bold 42px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = text.split('\n');
  ctx.fillText(lines[0], 128, 42);
  ctx.fillText(lines[1] || '', 128, 88);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// First-person sculpted gloved hands + forearms gripping the handlebar ergonomically
// with wrist throttle-twist, smooth lever-squeeze fingers, switchgear pods & breathing!
function buildFPVHands(isMTB = false) {
  const group = new THREE.Group();
  const sleeveMat = new THREE.MeshStandardMaterial({
    color: isMTB ? '#2a5250' : '#3a3228',
    roughness: 0.88,
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: isMTB ? '#182022' : '#231b14',
    roughness: 0.72,
  });
  const gloveMat = new THREE.MeshPhysicalMaterial({
    color: isMTB ? '#1f2327' : '#3a2214',
    roughness: 0.56,
    clearcoat: 0.18,
  });
  const knuckleMat = new THREE.MeshStandardMaterial({
    color: isMTB ? '#c95b2a' : '#1b120c',
    roughness: 0.42,
    metalness: 0.18,
  });
  const stitchMat = new THREE.MeshStandardMaterial({
    color: '#c9a672',
    roughness: 0.82,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: '#d9a854',
    metalness: 0.9,
    roughness: 0.22,
  });
  const switchBodyMat = new THREE.MeshStandardMaterial({
    color: '#181c20',
    roughness: 0.55,
    metalness: 0.35,
  });

  const fingerGroups = [];
  const handGroups = [];
  const forearmGroups = [];

  for (const s of [-1, 1]) {
    const gripPos = isMTB
      ? new THREE.Vector3(s * 0.31, 0.11, -0.07)
      : new THREE.Vector3(s * 0.32, 0.14, 0.02);
    const elbowOffset = isMTB
      ? new THREE.Vector3(s * 0.48, -0.09, 0.34)
      : new THREE.Vector3(s * 0.49, -0.1, 0.37);

    // Handlebar switchgear pod directly inboard of each grip (classic kill switch / horn!)
    if (!isMTB) {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.056, 0.058), switchBodyMat);
      pod.position.set(s * 0.235, 0.142, 0.02);
      group.add(pod);
      const btn = new THREE.Mesh(
        new THREE.BoxGeometry(0.018, 0.016, 0.022),
        new THREE.MeshBasicMaterial({ color: s === 1 ? '#d94232' : '#e0a938' })
      );
      btn.position.set(s * 0.235, 0.168, 0.04);
      group.add(btn);
    }

    // Dynamic forearm pivot anchored smoothly behind the wrist
    const wrist = gripPos.clone().add(new THREE.Vector3(s * 0.02, -0.012, 0.072));
    const dir = wrist.clone().sub(elbowOffset);
    const len = dir.length();
    const armPivot = new THREE.Group();
    const forearm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.044, Math.max(0.18, len - 0.08), 8, 14),
      sleeveMat
    );
    forearm.position.copy(elbowOffset).addScaledVector(dir, 0.5);
    forearm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    armPivot.add(forearm);

    // Tapered leather jacket cuff + stitched welt band
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.046, 0.055, 16), cuffMat);
    cuff.position.copy(wrist).addScaledVector(dir.clone().normalize(), -0.028);
    cuff.quaternion.copy(forearm.quaternion);
    armPivot.add(cuff);

    const welt = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.004, 6, 16), stitchMat);
    welt.position.copy(wrist).addScaledVector(dir.clone().normalize(), -0.004);
    welt.quaternion.copy(forearm.quaternion);
    welt.rotateX(Math.PI * 0.5);
    armPivot.add(welt);

    // Detailed wristwatch on left wrist (visible in FPV!)
    if (s === -1) {
      const watch = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 18), brassMat);
      watch.position.copy(wrist).add(new THREE.Vector3(-0.006, 0.036, 0.018));
      watch.rotation.z = 0.22;
      armPivot.add(watch);
      const face = new THREE.Mesh(
        new THREE.CircleGeometry(0.0175, 18),
        new THREE.MeshBasicMaterial({ color: '#14191e' })
      );
      face.position.copy(watch.position).add(new THREE.Vector3(0, 0.007, 0));
      face.rotation.x = -Math.PI * 0.5;
      armPivot.add(face);
      const handTick = new THREE.Mesh(
        new THREE.BoxGeometry(0.002, 0.002, 0.012),
        new THREE.MeshBasicMaterial({ color: '#f0b864' })
      );
      handTick.position.copy(face.position).add(new THREE.Vector3(0.002, 0.001, -0.003));
      handTick.rotation.y = 0.6;
      armPivot.add(handTick);
    }

    group.add(armPivot);
    forearmGroups.push(armPivot);

    // Sculpted gloved hand pivot aligned RIGHT ON the handlebar grip centerline (for realistic twist!)
    const hand = new THREE.Group();
    hand.position.copy(gripPos);
    hand.rotation.y = s * -0.1; // Slight ergonomic inward wrist angle

    // Contoured rounded palm back (replaces flat blocky box!)
    const palm = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.056, 8, 14), gloveMat);
    palm.rotation.z = Math.PI * 0.5;
    palm.scale.set(0.86, 1.0, 1.32);
    palm.position.set(0, 0.02, 0.028);
    hand.add(palm);

    // Molded carbon/leather knuckle guard ridge
    const knuckleBar = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.068, 6, 12), knuckleMat);
    knuckleBar.rotation.z = Math.PI * 0.5;
    knuckleBar.position.set(0, 0.038, 0.003);
    hand.add(knuckleBar);

    // Stitched leather wrist strap tab
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.01, 0.022), stitchMat);
    strap.position.set(0, 0.026, 0.06);
    hand.add(strap);

    // Thumb curled naturally inward UNDER the handlebar grip
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.0115, 0.042, 6, 10), gloveMat);
    thumb.position.set(-s * 0.048, -0.002, 0.004);
    thumb.rotation.set(0.28, 0, s * 1.05);
    hand.add(thumb);

    // 4 sculpted articulated fingers curling smoothly AROUND the front of the grip & lever
    const fingers = new THREE.Group();
    fingers.position.set(0, 0.022, -0.016);
    const lengths = [0.048, 0.055, 0.052, 0.043];
    for (let f = 0; f < 4; f++) {
      const fx = (-0.035 + f * 0.0235) * (s === 1 ? 1 : -1);
      const fin = new THREE.Mesh(new THREE.CapsuleGeometry(0.0102, lengths[f], 6, 10), gloveMat);
      fin.position.set(fx, -0.018, -0.018);
      fin.rotation.x = 1.08;
      fingers.add(fin);
    }
    hand.add(fingers);
    fingerGroups.push(fingers);
    handGroups.push(hand);
    group.add(hand);
  }

  group.visible = false;
  return { group, fingerGroups, handGroups, forearmGroups };
}

function buildRider(isMTB = false) {
  const rider = new THREE.Group();

  const jacketMat = new THREE.MeshStandardMaterial({
    color: isMTB ? '#2f5e5b' : '#41392c',
    roughness: 0.82,
  });
  const collarMat = new THREE.MeshStandardMaterial({ color: '#241e18', roughness: 0.78 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: '#222833', roughness: 0.9 });
  const skinMat = new THREE.MeshStandardMaterial({ color: '#b57f58', roughness: 0.68 });
  const bootMat = new THREE.MeshStandardMaterial({ color: '#2b1c13', roughness: 0.65 });
  const packMat = new THREE.MeshStandardMaterial({ color: '#6b4c30', roughness: 0.86 });
  const strapMat = new THREE.MeshStandardMaterial({ color: '#3b291a', roughness: 0.88 });
  const gloveMat = new THREE.MeshStandardMaterial({ color: isMTB ? '#222529' : '#3d2415', roughness: 0.65 });

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, isMTB ? 0.99 : 0.77, isMTB ? 0.16 : 0.22);
  torsoPivot.rotation.x = isMTB ? -0.52 : -0.22;

  // Rounded chest + shoulders + collar
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.3, 8, 14), jacketMat);
  torso.scale.set(1.18, 1.0, 0.72);
  torso.position.y = 0.26;
  torso.castShadow = true;
  torsoPivot.add(torso);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.024, 8, 16), collarMat);
  collar.rotation.x = Math.PI * 0.5;
  collar.position.set(0, 0.49, -0.01);
  torsoPivot.add(collar);

  // Backpack + shoulder straps + wax-sealed envelope from Dada
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.14), packMat);
  pack.position.set(0, 0.29, 0.16);
  pack.castShadow = true;
  torsoPivot.add(pack);
  for (const s of [-1, 1]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.36, 0.24), strapMat);
    strap.position.set(s * 0.11, 0.31, 0.04);
    torsoPivot.add(strap);
  }

  const envelope = new THREE.Mesh(
    new THREE.BoxGeometry(0.125, 0.085, 0.022),
    new THREE.MeshStandardMaterial({ color: '#eeddb8', roughness: 0.72 })
  );
  envelope.position.set(0.05, 0.42, 0.24);
  envelope.rotation.z = -0.18;
  torsoPivot.add(envelope);

  const waxSeal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.019, 0.019, 0.01, 12),
    new THREE.MeshStandardMaterial({ color: '#bf2222', emissive: '#6e0e0e', emissiveIntensity: 0.6 })
  );
  waxSeal.rotation.x = Math.PI * 0.5;
  waxSeal.position.set(0.05, 0.42, 0.254);
  torsoPivot.add(waxSeal);

  // Neck & detailed Helmet
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.06, 0.08, 12), skinMat);
  neck.position.set(0, 0.52, -0.02);
  torsoPivot.add(neck);

  const helmetMat = new THREE.MeshPhysicalMaterial({
    color: isMTB ? '#d95b26' : '#232830',
    metalness: isMTB ? 0.25 : 0.45,
    roughness: isMTB ? 0.3 : 0.24,
    clearcoat: 0.78,
    clearcoatRoughness: 0.14,
  });
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.146, 22, 18), helmetMat);
  helmet.position.set(0, 0.65, -0.03);
  helmet.scale.set(0.95, 1.03, 1.12);
  helmet.castShadow = true;
  torsoPivot.add(helmet);

  // Racing stripe accent on helmet
  const hStripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.035, 0.02, 0.26),
    new THREE.MeshStandardMaterial({ color: '#e8b366', roughness: 0.3 })
  );
  hStripe.position.set(0, 0.79, -0.03);
  torsoPivot.add(hStripe);

  if (isMTB) {
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.024, 0.15), helmetMat);
    brim.position.set(0, 0.69, -0.18);
    brim.rotation.x = 0.24;
    torsoPivot.add(brim);
  } else {
    const visorMat = new THREE.MeshPhysicalMaterial({
      color: '#d89d4a',
      metalness: 0.9,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 0.92,
    });
    const visor = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 12, -Math.PI * 0.34, Math.PI * 0.68, Math.PI * 0.32, Math.PI * 0.36),
      visorMat
    );
    visor.position.set(0, 0.65, -0.048);
    visor.rotation.y = Math.PI;
    torsoPivot.add(visor);
  }

  // Flowing crimson Himalayan wool scarf
  const scarfMat = new THREE.MeshStandardMaterial({ color: '#c43e31', roughness: 0.92, side: THREE.DoubleSide });
  const scarf = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.62, 2, 8), scarfMat);
  scarf.position.set(0.06, 0.45, 0.25);
  scarf.rotation.x = Math.PI * 0.42;
  torsoPivot.add(scarf);

  // Articulated shoulders -> upper arm -> forearm -> gloved hand
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), jacketMat);
    shoulder.position.set(side * 0.19, 0.42, -0.01);
    torsoPivot.add(shoulder);

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.22, 6, 8), jacketMat);
    upper.position.set(side * 0.24, 0.36, -0.11);
    upper.rotation.set(1.05, 0, side * -0.22);
    torsoPivot.add(upper);

    const lower = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.22, 6, 8), jacketMat);
    lower.position.set(side * 0.29, 0.32, -0.29);
    lower.rotation.set(1.38, 0, side * -0.08);
    torsoPivot.add(lower);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 10), gloveMat);
    hand.position.set(side * (isMTB ? 0.31 : 0.33), 0.32, isMTB ? -0.45 : -0.42);
    torsoPivot.add(hand);
  }

  rider.add(torsoPivot);

  // Contoured legs + knee pads + laced boots
  const leftLeg = new THREE.Group();
  const rightLeg = new THREE.Group();
  for (const [side, lg] of [[-1, leftLeg], [1, rightLeg]]) {
    lg.position.set(side * 0.145, isMTB ? 0.88 : 0.72, isMTB ? 0.12 : 0.18);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.28, 6, 10), pantsMat);
    thigh.position.set(side * 0.045, -0.12, -0.14);
    thigh.rotation.x = 0.86;
    lg.add(thigh);

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), collarMat);
    knee.position.set(side * 0.058, -0.22, -0.27);
    lg.add(knee);

    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.28, 6, 10), pantsMat);
    shin.position.set(side * 0.06, -0.36, -0.24);
    shin.rotation.x = -0.3;
    lg.add(shin);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.085, 0.22), bootMat);
    boot.position.set(side * 0.06, -0.51, -0.22);
    lg.add(boot);
    rider.add(lg);
  }

  return { rider, torsoPivot, scarf, leftLeg, rightLeg };
}

function makeDigitalSpeedoTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return {
    canvas: c,
    ctx,
    tex,
    draw(speedKmh, gear, rpmRatio, label = 'KM/H') {
      ctx.fillStyle = '#0d1318';
      ctx.fillRect(0, 0, 256, 256);

      ctx.strokeStyle = '#2d3a46';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(128, 128, 102, Math.PI * 0.78, Math.PI * 2.22);
      ctx.stroke();

      ctx.strokeStyle = rpmRatio > 0.82 ? '#ff5138' : '#e8b664';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(128, 128, 102, Math.PI * 0.78, Math.PI * (0.78 + rpmRatio * 1.44));
      ctx.stroke();

      ctx.fillStyle = '#f2f5f8';
      ctx.font = 'bold 74px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(Math.round(speedKmh)), 128, 126);

      ctx.fillStyle = '#9aa8b8';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(label, 128, 174);

      ctx.fillStyle = '#f0a653';
      ctx.font = 'bold 26px monospace';
      ctx.fillText(gear === 0 ? 'N' : `G${gear}`, 128, 214);
      tex.needsUpdate = true;
    },
  };
}

export function createJawa42Bobber(textures, livery) {
  const root = new THREE.Group();
  const leanGroup = new THREE.Group();
  root.add(leanGroup);

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: livery.hex,
    metalness: 0.7,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });
  const accentMat = new THREE.MeshStandardMaterial({ color: livery.accent, metalness: 0.78, roughness: 0.22 });
  const frameMat = new THREE.MeshStandardMaterial({ color: '#1b1e23', metalness: 0.56, roughness: 0.42 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#dce2e8', metalness: 0.98, roughness: 0.12 });
  const exhaustDarkMat = new THREE.MeshStandardMaterial({ color: '#2b2f35', metalness: 0.82, roughness: 0.32 });
  const seatMat = new THREE.MeshStandardMaterial({ color: livery.seat, roughness: 0.72, metalness: 0.06 });
  const amberMat = new THREE.MeshStandardMaterial({ color: '#ffaa22', emissive: '#e07a00', emissiveIntensity: 0.7 });
  const tireMat = new THREE.MeshStandardMaterial({
    color: '#191b1f',
    bumpMap: textures.tireTread,
    bumpScale: 0.03,
    roughness: 0.92,
  });

  const rearRadius = 0.34;
  const frontRadius = 0.35;
  const rearWheel = buildSpokedWheel(rearRadius, 0.095, livery.rim, tireMat, 0.155, 18);
  rearWheel.position.set(0, rearRadius, 0.74);
  leanGroup.add(rearWheel);

  const addTube = (p1, p2, r = 0.026, mat = frameMat, parent = leanGroup) => {
    const a = new THREE.Vector3(...p1);
    const b = new THREE.Vector3(...p2);
    const len = a.distanceTo(b);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat);
    mesh.position.copy(a).addScaledVector(b.clone().sub(a), 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    mesh.castShadow = true;
    parent.add(mesh);
  };

  addTube([0, 0.78, -0.45], [0, 0.64, 0.2], 0.032);
  addTube([0, 0.78, -0.45], [0, 0.28, -0.26], 0.028);
  addTube([0, 0.28, -0.26], [0, 0.26, 0.24], 0.028);
  for (const s of [-1, 1]) {
    addTube([s * 0.12, 0.34, 0.24], [s * 0.145, rearRadius, 0.74], 0.023);
    addTube([s * 0.1, 0.58, 0.26], [s * 0.145, rearRadius + 0.02, 0.74], 0.02);
  }

  // Sculpted Lathe teardrop tank
  const tank = buildSculptedTank(paintMat, accentMat);
  tank.position.set(0, 0.81, -0.09);
  tank.rotation.x = 0.16;
  leanGroup.add(tank);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.026, 16), chromeMat);
  cap.position.set(0, 0.965, -0.14);
  leanGroup.add(cap);

  // Floating quilted solo bobber seat + twin exposed coil springs
  const seatPan = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.034, 0.38), frameMat);
  seatPan.position.set(0, 0.67, 0.3);
  seatPan.rotation.x = -0.12;
  leanGroup.add(seatPan);
  const seatCushion = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.056, 0.35), seatMat);
  seatCushion.position.set(0, 0.708, 0.3);
  seatCushion.rotation.x = -0.12;
  seatCushion.castShadow = true;
  leanGroup.add(seatCushion);
  for (const s of [-1, 1]) {
    const spring = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.09, 10), chromeMat);
    spring.position.set(s * 0.1, 0.62, 0.38);
    leanGroup.add(spring);
  }

  // Chopped bobber rear fender + LED bar + license plate (WB 74 Darjeeling!) + amber blinkers
  const rearFender = new THREE.Mesh(
    new THREE.TorusGeometry(rearRadius + 0.035, 0.08, 10, 26, Math.PI * 0.68),
    paintMat
  );
  rearFender.rotation.set(0, Math.PI * 0.5, 0.58);
  rearFender.position.set(0, rearRadius, 0.74);
  rearFender.scale.set(1.0, 1.0, 1.38);
  rearFender.castShadow = true;
  leanGroup.add(rearFender);

  const tailLightMat = new THREE.MeshStandardMaterial({
    color: '#ff2b2b',
    emissive: '#ff1f1f',
    emissiveIntensity: 1.4,
    roughness: 0.2,
  });
  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.028, 0.032), tailLightMat);
  tailBar.position.set(0, 0.61, 1.01);
  tailBar.rotation.x = -0.45;
  leanGroup.add(tailBar);

  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.09, 0.015),
    new THREE.MeshBasicMaterial({ map: buildPlateTexture('WB 74\nJ 4208') })
  );
  plate.position.set(0, 0.5, 1.05);
  plate.rotation.x = -0.3;
  leanGroup.add(plate);

  for (const s of [-1, 1]) {
    const blinker = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), amberMat);
    blinker.position.set(s * 0.14, 0.58, 0.99);
    leanGroup.add(blinker);
  }

  // Detailed 334cc engine block + finned head + bronze accents + radiator
  const engineBlock = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.36), frameMat);
  engineBlock.position.set(0, 0.44, -0.02);
  engineBlock.castShadow = true;
  leanGroup.add(engineBlock);
  const cylHead = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.122, 0.24, 12), exhaustDarkMat);
  cylHead.position.set(0, 0.58, -0.08);
  cylHead.rotation.x = -0.18;
  leanGroup.add(cylHead);
  for (let f = 0; f < 6; f++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.011, 0.2), chromeMat);
    fin.position.set(0, 0.5 + f * 0.03, -0.08);
    leanGroup.add(fin);
  }
  const rad = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.045), exhaustDarkMat);
  rad.position.set(0, 0.48, -0.34);
  rad.rotation.x = -0.25;
  leanGroup.add(rad);

  // Twin slash-cut Jawa exhaust pipes with dark beveled bores
  const exhaustAnchors = [];
  for (const s of [-1, 1]) {
    addTube([s * 0.09, 0.56, -0.16], [s * 0.17, 0.32, -0.22], 0.026, chromeMat);
    addTube([s * 0.17, 0.32, -0.22], [s * 0.21, 0.25, 0.28], 0.029, chromeMat);
    const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.64, 14), exhaustDarkMat);
    muffler.rotation.x = Math.PI * 0.47;
    muffler.position.set(s * 0.22, 0.28, 0.57);
    muffler.castShadow = true;
    leanGroup.add(muffler);
    const bore = new THREE.Mesh(
      new THREE.CircleGeometry(0.034, 12),
      new THREE.MeshBasicMaterial({ color: '#0b0c0d' })
    );
    bore.position.set(s * 0.22, 0.31, 0.892);
    leanGroup.add(bore);
    const tip = new THREE.Object3D();
    tip.position.set(s * 0.22, 0.31, 0.9);
    leanGroup.add(tip);
    exhaustAnchors.push(tip);
  }

  // Front steering assembly (raked forks, rubber gaiters, wheel, caliper, headlamp, bar-end mirrors, FPV hands!)
  const steerGroup = new THREE.Group();
  steerGroup.position.set(0, 0.79, -0.45);
  leanGroup.add(steerGroup);

  const forkTilt = -0.46;
  const forkHolder = new THREE.Group();
  forkHolder.rotation.x = forkTilt;
  steerGroup.add(forkHolder);

  for (const s of [-1, 1]) {
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.029, 0.029, 0.46, 12), frameMat);
    upper.position.set(s * 0.125, -0.18, 0);
    forkHolder.add(upper);
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.38, 12), chromeMat);
    lower.position.set(s * 0.125, -0.42, 0);
    forkHolder.add(lower);
    // Rubber fork gaiter rings
    for (let g = 0; g < 4; g++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.008, 6, 12), frameMat);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(s * 0.125, -0.26 - g * 0.028, 0);
      forkHolder.add(ring);
    }
  }
  const tripleClamp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.042, 0.115), frameMat);
  tripleClamp.position.set(0, 0.04, 0);
  forkHolder.add(tripleClamp);

  const frontWheel = buildSpokedWheel(frontRadius, 0.08, livery.rim, tireMat, 0.17, 18);
  frontWheel.position.set(0, -0.62, 0.02);
  forkHolder.add(frontWheel);

  // Brake caliper
  const caliper = new THREE.Mesh(
    new THREE.BoxGeometry(0.055, 0.09, 0.065),
    new THREE.MeshStandardMaterial({ color: '#c94c24', metalness: 0.72, roughness: 0.28 })
  );
  caliper.position.set(-0.09, -0.58, -0.11);
  forkHolder.add(caliper);

  const frontFender = new THREE.Mesh(
    new THREE.TorusGeometry(frontRadius + 0.032, 0.07, 8, 22, Math.PI * 0.44),
    paintMat
  );
  frontFender.rotation.set(0, Math.PI * 0.5, 1.0);
  frontFender.position.set(0, -0.62, 0.02);
  forkHolder.add(frontFender);

  // Round LED headlamp + real SpotLight
  const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.092, 0.125, 22), frameMat);
  lampHousing.rotation.x = Math.PI * 0.5;
  lampHousing.position.set(0, 0.06, -0.18);
  forkHolder.add(lampHousing);

  const lampLens = new THREE.Mesh(
    new THREE.CircleGeometry(0.098, 22),
    new THREE.MeshStandardMaterial({
      color: '#fff6e0',
      emissive: '#ffe7b3',
      emissiveIntensity: 2.3,
      roughness: 0.12,
    })
  );
  lampLens.position.set(0, 0.06, -0.246);
  lampLens.rotation.y = Math.PI;
  forkHolder.add(lampLens);

  const headlight = new THREE.SpotLight('#ffefd1', 15, 62, Math.PI * 0.23, 0.55, 1.25);
  headlight.position.set(0, 0.06, -0.25);
  const hlTarget = new THREE.Object3D();
  hlTarget.position.set(0, -2.5, -24);
  forkHolder.add(hlTarget);
  headlight.target = hlTarget;
  forkHolder.add(headlight);

  // Flat cruiser handlebar + bar-end round mirrors + animated brake/clutch levers
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.78, 12), frameMat);
  bar.rotation.z = Math.PI * 0.5;
  bar.position.set(0, 0.14, 0.02);
  steerGroup.add(bar);

  const levers = [];
  for (const s of [-1, 1]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.14, 10), seatMat);
    grip.rotation.z = Math.PI * 0.5;
    grip.position.set(s * 0.34, 0.14, 0.02);
    steerGroup.add(grip);

    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.013, 0.019), chromeMat);
    lever.position.set(s * 0.28, 0.136, -0.045);
    steerGroup.add(lever);
    levers.push(lever);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 6), frameMat);
    stem.position.set(s * 0.41, 0.09, 0.02);
    stem.rotation.z = s * 0.42;
    steerGroup.add(stem);

    const mirrorRim = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.014, 18), frameMat);
    mirrorRim.rotation.x = Math.PI * 0.5;
    mirrorRim.position.set(s * 0.43, 0.04, 0.03);
    steerGroup.add(mirrorRim);

    const mirrorGlass = new THREE.Mesh(
      new THREE.CircleGeometry(0.049, 18),
      new THREE.MeshStandardMaterial({ color: '#9ab4cc', metalness: 1.0, roughness: 0.06 })
    );
    mirrorGlass.position.set(s * 0.43, 0.04, 0.038);
    steerGroup.add(mirrorGlass);
  }

  // Offset round LCD Speedometer pod
  const speedo = makeDigitalSpeedoTexture();
  speedo.draw(0, 1, 0.12);
  const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.062, 0.042, 22), frameMat);
  pod.rotation.x = Math.PI * 0.32;
  pod.position.set(0.08, 0.17, -0.09);
  steerGroup.add(pod);
  const dial = new THREE.Mesh(
    new THREE.CircleGeometry(0.058, 22),
    new THREE.MeshBasicMaterial({ map: speedo.tex })
  );
  dial.rotation.x = -Math.PI * 0.18;
  dial.position.set(0.08, 0.185, -0.071);
  steerGroup.add(dial);

  // Brushed handlebar risers & center clamp with chrome bolts for rich FPV cockpit detail!
  for (const s of [-1, 1]) {
    const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.021, 0.09, 12), chromeMat);
    riser.position.set(s * 0.065, 0.095, 0.015);
    steerGroup.add(riser);
  }
  const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.028, 0.056), frameMat);
  clamp.position.set(0, 0.142, 0.018);
  steerGroup.add(clamp);

  // FIRST-PERSON HANDS GRABBING STEERING!
  const fpvHands = buildFPVHands(false);
  steerGroup.add(fpvHands.group);

  // 3rd-person rider
  const { rider, torsoPivot, scarf } = buildRider(false);
  leanGroup.add(rider);

  const rearTireAnchor = new THREE.Object3D();
  rearTireAnchor.position.set(0, 0.08, 1.05);
  leanGroup.add(rearTireAnchor);

  // Realistic rider-eye anchor framing tank, speedometer, switchgear & leather gloves cleanly
  const fpvAnchor = new THREE.Object3D();
  fpvAnchor.position.set(0, 1.15, 0.16);
  leanGroup.add(fpvAnchor);

  let headlightOn = true;
  let smoothBrakeFinger = 0;
  let smoothThrottleRoll = 0;

  return {
    type: 'jawa',
    root,
    leanGroup,
    steerGroup,
    frontWheel,
    rearWheel,
    rider,
    torsoPivot,
    scarf,
    headlight,
    tailLightMat,
    exhaustAnchors,
    rearTireAnchor,
    fpvAnchor,
    setHeadlight(on) {
      headlightOn = on;
      headlight.intensity = on ? 15 : 0;
      lampLens.material.emissiveIntensity = on ? 2.3 : 0.2;
    },
    isHeadlightOn() {
      return headlightOn;
    },
    setLivery(nextLivery) {
      paintMat.color.set(nextLivery.hex);
      accentMat.color.set(nextLivery.accent);
      seatMat.color.set(nextLivery.seat);
    },
    updateVisuals(state, dt, time) {
      frontWheel.rotation.x -= (state.speed * dt) / frontRadius;
      rearWheel.rotation.x -= (state.speed * dt) / rearRadius;
      leanGroup.rotation.z = state.lean;
      leanGroup.rotation.x = state.pitch;
      steerGroup.rotation.y = state.steer * 0.48;

      // Real suspension compression + idle thumper vibration
      const vibe = Math.sin(time * (18 + state.rpm * 48)) * (0.002 + state.rpm * 0.0025);
      leanGroup.position.y = (state.suspOffset || 0) + (state.jumpHeight || 0) + vibe;
      forkHolder.position.y = -(state.suspOffset || 0) * 0.45;

      // Smooth brake/clutch lever squeeze + realistic RIGHT WRIST throttle twist + arm bump absorption!
      smoothBrakeFinger = THREE.MathUtils.lerp(smoothBrakeFinger, state.braking ? 0.42 : 0, Math.min(1, dt * 14));
      smoothThrottleRoll = THREE.MathUtils.lerp(smoothThrottleRoll, state.throttle * 0.28, Math.min(1, dt * 10));
      for (let i = 0; i < levers.length; i++) {
        levers[i].position.z = THREE.MathUtils.lerp(levers[i].position.z, state.braking ? -0.022 : -0.045, Math.min(1, dt * 16));
      }
      for (let i = 0; i < fpvHands.fingerGroups.length; i++) {
        fpvHands.fingerGroups[i].rotation.x = smoothBrakeFinger;
      }
      if (fpvHands.handGroups?.[1]) {
        // Right hand rolls backward smoothly as you twist the throttle!
        fpvHands.handGroups[1].rotation.x = smoothThrottleRoll;
      }
      if (fpvHands.forearmGroups?.length) {
        const breath = Math.sin(time * 2.2) * 0.004;
        const bumpAbsorb = (state.suspOffset || 0) * -0.18;
        fpvHands.forearmGroups[0].position.y = breath + bumpAbsorb;
        fpvHands.forearmGroups[1].position.y = breath + bumpAbsorb + smoothThrottleRoll * 0.012;
      }

      torsoPivot.rotation.z = state.lean * 0.32;
      scarf.rotation.z = Math.sin(time * (8 + state.speed * 0.45)) * (0.16 + state.speed * 0.008);
      scarf.rotation.x = Math.PI * 0.42 - Math.min(0.45, state.speed * 0.015);
      tailLightMat.emissiveIntensity = state.braking ? 5.2 : 1.3;

      if (Math.random() < 0.4) {
        speedo.draw(state.speedKmh, state.gear, state.rpm, 'KM/H');
      }

      const isFPV = state.cameraMode === 'fpv';
      rider.visible = !isFPV && !state.hideRider;
      fpvHands.group.visible = isFPV;
    },
  };
}

export function createHimalayan450(textures, livery) {
  // Rugged Adventure Tourer: tall tinted windscreen, adventure beak fender, handguards,
  // aluminum side panniers, luggage rack, upright stance & off-road snow grip!
  const advLiv = {
    ...livery,
    hex: livery.id === 'copper' ? '#2c3d35' : livery.id === 'white' ? '#dcdbd2' : '#8a3522',
    accent: '#e0b052',
    seat: '#2a241f',
  };
  const bike = createJawa42Bobber(textures, advLiv);
  bike.type = 'himalayan';
  bike.leanGroup.scale.set(1.06, 1.09, 1.05);

  const metalMat = new THREE.MeshStandardMaterial({ color: '#b4bcc2', metalness: 0.88, roughness: 0.28 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#1d2126', roughness: 0.52, metalness: 0.45 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#d8e8f2',
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    metalness: 0.1,
    clearcoat: 1.0,
    side: THREE.DoubleSide,
  });

  // Tall clear adventure windscreen mounted on steerGroup
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 0.024), glassMat);
  screen.position.set(0, 0.32, -0.18);
  screen.rotation.x = -0.34;
  bike.steerGroup.add(screen);

  // Handguards flanking levers
  for (const s of [-1, 1]) {
    const hg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.085, 0.055), darkMat);
    hg.position.set(s * 0.34, 0.14, -0.055);
    bike.steerGroup.add(hg);
  }

  // Front adventure rally beak
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.42, 4), darkMat);
  beak.rotation.x = -Math.PI * 0.46;
  beak.scale.set(1.2, 1, 0.45);
  beak.position.set(0, -0.06, -0.34);
  bike.steerGroup.add(beak);

  // Dual brushed aluminum expedition panniers on rear sides + top rack
  for (const s of [-1, 1]) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.34, 0.46), metalMat);
    box.position.set(s * 0.28, 0.62, 0.72);
    box.castShadow = true;
    bike.leanGroup.add(box);
  }
  const rack = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.035, 0.32), darkMat);
  rack.position.set(0, 0.78, 0.94);
  bike.leanGroup.add(rack);

  // Skid plate under engine
  const skid = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.42), metalMat);
  skid.position.set(0, 0.24, -0.06);
  bike.leanGroup.add(skid);

  return bike;
}

export function createInterceptor650(textures, livery) {
  // Sleek 648cc Parallel-Twin Café Racer: gleaming twin chrome megaphone exhausts,
  // café tail cowl, brushed tank accents, twin analog-style chrome dials & aggressive tuck!
  const twinLiv = {
    ...livery,
    hex: livery.id === 'copper' ? '#c95c24' : livery.id === 'white' ? '#e5e2d8' : '#9c1c28',
    accent: '#dce2e8',
    seat: '#2e1d15',
  };
  const bike = createJawa42Bobber(textures, twinLiv);
  bike.type = 'interceptor';
  bike.leanGroup.scale.set(1.04, 1.0, 1.08);
  bike.torsoPivot.rotation.x = -0.38; // Sportier café-racer rider lean!

  const chromeMat = new THREE.MeshStandardMaterial({ color: '#e6ecf2', metalness: 0.98, roughness: 0.09 });
  const cowlMat = new THREE.MeshPhysicalMaterial({
    color: twinLiv.hex,
    metalness: 0.72,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });

  // High-swept dual chrome megaphone exhausts
  for (const s of [-1, 1]) {
    const mega = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.032, 0.78, 16), chromeMat);
    mega.rotation.x = Math.PI * 0.43;
    mega.position.set(s * 0.22, 0.44, 0.62);
    mega.castShadow = true;
    bike.leanGroup.add(mega);
  }

  // Café-racer rounded rear seat hump cowl
  const cowl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), cowlMat);
  cowl.scale.set(1.0, 0.75, 1.45);
  cowl.position.set(0, 0.72, 0.62);
  bike.leanGroup.add(cowl);

  // Twin chrome instrument pods
  const dialPod = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.052, 0.04, 18), chromeMat);
  dialPod.rotation.x = Math.PI * 0.32;
  dialPod.position.set(-0.08, 0.17, -0.09);
  bike.steerGroup.add(dialPod);

  return bike;
}

export function createTrailMTB(textures) {
  const root = new THREE.Group();
  const leanGroup = new THREE.Group();
  root.add(leanGroup);

  const frameMat = new THREE.MeshPhysicalMaterial({
    color: '#2e6f56',
    metalness: 0.48,
    roughness: 0.26,
    clearcoat: 0.78,
  });
  const blackMat = new THREE.MeshStandardMaterial({ color: '#1b1d20', metalness: 0.5, roughness: 0.44 });
  const stanchionMat = new THREE.MeshStandardMaterial({ color: '#d09b3b', metalness: 0.92, roughness: 0.16 });
  const anodizedMat = new THREE.MeshStandardMaterial({ color: '#d9482c', metalness: 0.8, roughness: 0.22 });
  const tireMat = new THREE.MeshStandardMaterial({
    color: '#181a1c',
    bumpMap: textures.tireTread,
    bumpScale: 0.045,
    roughness: 0.94,
  });

  const addTube = (p1, p2, r = 0.02, mat = frameMat, parent = leanGroup) => {
    const a = new THREE.Vector3(...p1);
    const b = new THREE.Vector3(...p2);
    const len = a.distanceTo(b);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat);
    mesh.position.copy(a).addScaledVector(b.clone().sub(a), 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    mesh.castShadow = true;
    parent.add(mesh);
  };

  const wheelR = 0.37;
  const rearWheel = buildSpokedWheel(wheelR, 0.05, '#232629', tireMat, 0.115, 22);
  rearWheel.position.set(0, wheelR, 0.62);
  leanGroup.add(rearWheel);

  // Hydroformed frame + linkage + rear shock + water bottle
  addTube([0, 0.86, -0.34], [0, 0.66, 0.16], 0.025);
  addTube([0, 0.76, -0.36], [0, 0.38, 0.11], 0.03);
  addTube([0, 0.38, 0.11], [0, 0.84, 0.22], 0.021);
  for (const s of [-1, 1]) {
    addTube([s * 0.045, 0.38, 0.12], [s * 0.072, wheelR, 0.62], 0.014);
    addTube([s * 0.045, 0.62, 0.2], [s * 0.072, wheelR, 0.62], 0.012);
  }
  // Chainline
  addTube([0.055, 0.44, 0.11], [0.055, 0.42, 0.62], 0.005, blackMat);
  addTube([0.055, 0.32, 0.11], [0.055, 0.31, 0.62], 0.005, blackMat);

  const bottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.034, 0.17, 12),
    new THREE.MeshStandardMaterial({ color: '#d8e3e6', roughness: 0.4 })
  );
  bottle.position.set(0, 0.56, -0.09);
  bottle.rotation.x = 0.75;
  leanGroup.add(bottle);

  const shock = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.027, 0.22, 12), anodizedMat);
  shock.position.set(0, 0.62, -0.02);
  shock.rotation.x = 1.2;
  leanGroup.add(shock);

  addTube([0, 0.82, 0.22], [0, 0.96, 0.26], 0.016, blackMat);
  const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.036, 0.27), blackMat);
  saddle.position.set(0, 0.98, 0.25);
  leanGroup.add(saddle);

  // Crankset + pedals
  const crankGroup = new THREE.Group();
  crankGroup.position.set(0, 0.38, 0.11);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.01, 20), blackMat);
  ring.rotation.z = Math.PI * 0.5;
  ring.position.x = 0.055;
  crankGroup.add(ring);
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.18, 0.028), blackMat);
    arm.position.set(s * 0.08, s * 0.085, 0);
    crankGroup.add(arm);
    const pedal = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.02, 0.092), anodizedMat);
    pedal.position.set(s * 0.13, s * 0.16, 0);
    crankGroup.add(pedal);
  }
  leanGroup.add(crankGroup);

  // Steering + Kashima fork + GPS trail computer + FPV hands!
  const steerGroup = new THREE.Group();
  steerGroup.position.set(0, 0.86, -0.35);
  leanGroup.add(steerGroup);

  const forkTilt = -0.52;
  const forkHolder = new THREE.Group();
  forkHolder.rotation.x = forkTilt;
  steerGroup.add(forkHolder);

  for (const s of [-1, 1]) {
    const stanchion = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.34, 10), stanchionMat);
    stanchion.position.set(s * 0.072, -0.15, 0);
    forkHolder.add(stanchion);
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.023, 0.38, 10), blackMat);
    lower.position.set(s * 0.072, -0.41, 0);
    forkHolder.add(lower);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.016, 10), anodizedMat);
    cap.position.set(s * 0.072, 0.03, 0);
    forkHolder.add(cap);
  }
  const crown = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.034, 0.056), blackMat);
  crown.position.set(0, 0.02, 0);
  forkHolder.add(crown);

  const frontWheel = buildSpokedWheel(wheelR, 0.05, '#232629', tireMat, 0.115, 22);
  frontWheel.position.set(0, -0.58, 0.02);
  forkHolder.add(frontWheel);

  const stem = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.04, 0.08), anodizedMat);
  stem.position.set(0, 0.08, -0.04);
  steerGroup.add(stem);

  // Live compact trail GPS computer angled cleanly toward rider in 1st-person view!
  const gps = makeDigitalSpeedoTexture();
  gps.draw(0, 1, 0.1, 'MTB');
  const gpsBody = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.022, 0.098), blackMat);
  gpsBody.position.set(0, 0.155, -0.09);
  gpsBody.rotation.x = 0.65;
  steerGroup.add(gpsBody);
  const gpsScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.076, 0.084),
    new THREE.MeshBasicMaterial({ map: gps.tex })
  );
  gpsScreen.position.set(0, 0.164, -0.08);
  gpsScreen.rotation.x = -Math.PI * 0.5 + 0.65;
  steerGroup.add(gpsScreen);

  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.78, 10), blackMat);
  bar.rotation.z = Math.PI * 0.5;
  bar.position.set(0, 0.11, -0.07);
  steerGroup.add(bar);

  for (const s of [-1, 1]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.135, 10), anodizedMat);
    grip.rotation.z = Math.PI * 0.5;
    grip.position.set(s * 0.33, 0.11, -0.07);
    steerGroup.add(grip);
  }
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.023, 14, 12), stanchionMat);
  bell.position.set(-0.22, 0.136, -0.07);
  steerGroup.add(bell);

  const headlight = new THREE.SpotLight('#e8f4ff', 10, 48, Math.PI * 0.24, 0.55, 1.3);
  headlight.position.set(0, 0.13, -0.12);
  const hlTarget = new THREE.Object3D();
  hlTarget.position.set(0, -2.2, -22);
  steerGroup.add(hlTarget);
  headlight.target = hlTarget;
  steerGroup.add(headlight);

  const tailLightMat = new THREE.MeshStandardMaterial({
    color: '#ff2b2b',
    emissive: '#ff1f1f',
    emissiveIntensity: 1.0,
  });
  const blinky = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.028, 0.02), tailLightMat);
  blinky.position.set(0, 0.94, 0.3);
  leanGroup.add(blinky);

  // FIRST-PERSON HANDS GRABBING MTB STEERING!
  const fpvHands = buildFPVHands(true);
  steerGroup.add(fpvHands.group);

  const { rider, torsoPivot, scarf, leftLeg, rightLeg } = buildRider(true);
  leanGroup.add(rider);

  const rearTireAnchor = new THREE.Object3D();
  rearTireAnchor.position.set(0, 0.08, 0.92);
  leanGroup.add(rearTireAnchor);

  const fpvAnchor = new THREE.Object3D();
  fpvAnchor.position.set(0, 1.29, 0.23);
  leanGroup.add(fpvAnchor);

  let pedalPhase = 0;
  let headlightOn = true;

  return {
    type: 'mtb',
    root,
    leanGroup,
    steerGroup,
    frontWheel,
    rearWheel,
    rider,
    torsoPivot,
    scarf,
    headlight,
    tailLightMat,
    exhaustAnchors: [],
    rearTireAnchor,
    fpvAnchor,
    setHeadlight(on) {
      headlightOn = on;
      headlight.intensity = on ? 10 : 0;
    },
    isHeadlightOn() {
      return headlightOn;
    },
    setLivery() {},
    updateVisuals(state, dt, time) {
      frontWheel.rotation.x -= (state.speed * dt) / wheelR;
      rearWheel.rotation.x -= (state.speed * dt) / wheelR;
      leanGroup.rotation.z = state.lean * 1.15;
      leanGroup.rotation.x = state.pitch * 1.15;
      leanGroup.position.y = (state.suspOffset || 0) + (state.jumpHeight || 0);
      forkHolder.position.y = -(state.suspOffset || 0) * 0.55;
      steerGroup.rotation.y = state.steer * 0.52;

      if (state.throttle > 0.1 && state.speed > 0.6) {
        pedalPhase += dt * (4.5 + state.speed * 0.42);
      }
      crankGroup.rotation.x = pedalPhase;
      leftLeg.position.y = 0.88 + Math.sin(pedalPhase) * 0.06;
      rightLeg.position.y = 0.88 - Math.sin(pedalPhase) * 0.06;

      for (const fg of fpvHands.fingerGroups) {
        fg.rotation.x = state.braking ? 0.32 : 0;
      }

      torsoPivot.rotation.z = state.lean * 0.45;
      torsoPivot.rotation.x = -0.52 - state.throttle * 0.12;
      scarf.rotation.z = Math.sin(time * (7 + state.speed * 0.4)) * (0.14 + state.speed * 0.008);
      tailLightMat.emissiveIntensity = state.braking ? 3.8 : 0.8;

      if (Math.random() < 0.35) {
        gps.draw(state.speedKmh, state.gear, state.rpm, 'KM/H');
      }

      const isFPV = state.cameraMode === 'fpv';
      rider.visible = !isFPV && !state.hideRider;
      fpvHands.group.visible = isFPV;
    },
  };
}
