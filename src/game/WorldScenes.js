import * as THREE from 'three';

// Living Darjeeling Social, Camping, Emergency & Arrival Beacon Setpieces:
// 1. Glowing golden mission destination beacon (only triggers when stopped/slow inside!)
// 2. Roadside Tea Stall Hangout table + steaming cups & plates
// 3. Nighttime Bonfire Camping ring with crackling dynamic light & sparks
// 4. Emergency Roadside Help scene (tipped scooter + injured traveler + arriving ambulance!)

export class WorldScenes {
  constructor(scene, road, textures) {
    this.scene = scene;
    this.road = road;
    this.textures = textures;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.bonfireLight = null;
    this.bonfireSparks = [];
    this.ambulance = null;
    this.ambulanceActive = false;
    this.ambulanceT = 0;
    this.emergencyResolved = false;

    this._buildArrivalBeacon();
    this._buildTeaStallHangout();
    this._buildBonfireCamp();
    this._buildEmergencyScene();
  }

  _buildArrivalBeacon() {
    this.beacon = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.4, 0.14, 10, 36),
      new THREE.MeshBasicMaterial({ color: '#f5be6b', transparent: true, opacity: 0.85 })
    );
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = 0.22;
    this.beacon.add(ring);

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 3.2, 22, 18, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#f5be6b',
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      })
    );
    beam.position.y = 11;
    this.beacon.add(beam);
    this.beaconRing = ring;
    this.group.add(this.beacon);
  }

  moveBeaconToProgress(progress) {
    const s = Math.min(this.road.arcLength - 32, Math.max(120, progress * (this.road.arcLength - 28)));
    const smp = this.road.sampleAtDistance(s);
    this.beacon.position.copy(smp.pos);
    this.beaconS = s;
  }

  _buildTeaStallHangout() {
    const s = this.road.arcLength * 0.23;
    const smp = this.road.sampleAtDistance(s);
    const pos = this.road.worldTerrainPoint(s, this.road.halfWidth + 4.4);
    const g = new THREE.Group();
    g.position.copy(pos);
    g.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);

    const wood = new THREE.MeshStandardMaterial({ color: '#6b472c', roughness: 0.88 });
    const cupMat = new THREE.MeshStandardMaterial({ color: '#efeae0', roughness: 0.3 });
    const plateMat = new THREE.MeshStandardMaterial({ color: '#d9c8a9', roughness: 0.4 });

    // Wooden tea table
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 1.0), wood);
    top.position.y = 0.78;
    top.castShadow = true;
    g.add(top);
    for (const [lx, lz] of [[-0.8, -0.4], [0.8, -0.4], [-0.8, 0.4], [0.8, 0.4]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.78, 6), wood);
      leg.position.set(lx, 0.39, lz);
      g.add(leg);
    }
    // 3 stools around table
    for (const sx of [-0.65, 0, 0.65]) {
      const stool = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.42), wood);
      stool.position.set(sx, 0.23, 0.72);
      g.add(stool);
    }
    // Steaming chai cups & momo plates
    for (let i = 0; i < 3; i++) {
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.025, 14), plateMat);
      plate.position.set(-0.5 + i * 0.5, 0.84, 0.1);
      g.add(plate);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.036, 0.09, 10), cupMat);
      cup.position.set(-0.42 + i * 0.5, 0.87, -0.18);
      g.add(cup);
    }

    this.teaStallS = s;
    this.group.add(g);
  }

  _buildBonfireCamp() {
    const s = this.road.arcLength * 0.765;
    const smp = this.road.sampleAtDistance(s);
    const pos = this.road.worldTerrainPoint(s, -(this.road.halfWidth + 4.8));
    const g = new THREE.Group();
    g.position.copy(pos);

    const stoneMat = new THREE.MeshStandardMaterial({ color: '#5c5e5a', roughness: 0.94 });
    const logMat = new THREE.MeshStandardMaterial({ color: '#45301f', roughness: 0.96 });

    // Stone fire ring
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), stoneMat);
      st.position.set(Math.cos(a) * 0.72, 0.14, Math.sin(a) * 0.72);
      g.add(st);
    }
    // Crossed firewood logs
    for (let i = 0; i < 3; i++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 1.15, 7), logMat);
      log.position.set(0, 0.18, 0);
      log.rotation.set(0.4, (i * Math.PI) / 3, Math.PI * 0.42);
      g.add(log);
    }
    // Glowing animated flame core
    const flameMat = new THREE.MeshBasicMaterial({ color: '#ff8a24', transparent: true, opacity: 0.88 });
    this.flameCone = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.05, 8), flameMat);
    this.flameCone.position.y = 0.62;
    g.add(this.flameCone);

    // Dynamic warm flickering bonfire light!
    this.bonfireLight = new THREE.PointLight('#ff8f33', 28, 36, 1.4);
    this.bonfireLight.position.set(0, 1.4, 0);
    g.add(this.bonfireLight);

    // Log seating around the fire
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 1.6, 8), logMat);
      seat.rotation.z = Math.PI * 0.5;
      seat.rotation.y = -a + Math.PI * 0.5;
      seat.position.set(Math.cos(a) * 2.15, 0.24, Math.sin(a) * 2.15);
      g.add(seat);
    }

    // Rising fire sparks
    const sparkMat = new THREE.SpriteMaterial({
      map: this.textures.glowSprite,
      color: '#ffae42',
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    for (let i = 0; i < 16; i++) {
      const sp = new THREE.Sprite(sparkMat);
      sp.scale.setScalar(0.18);
      sp.userData = { y: Math.random() * 2.5, phase: Math.random() * Math.PI * 2, spd: 0.8 + Math.random() * 1.1 };
      g.add(sp);
      this.bonfireSparks.push(sp);
    }

    this.bonfireS = s;
    this.bonfirePos = pos;
    this.group.add(g);
  }

  _buildEmergencyScene() {
    // Respectful, non-graphic roadside breakdown/injury help event around M09/M10
    const s = this.road.arcLength * 0.48;
    const smp = this.road.sampleAtDistance(s);
    const pos = smp.pos.clone().addScaledVector(smp.right, -(this.road.halfWidth - 1.35));

    const g = new THREE.Group();
    g.position.copy(pos);
    g.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);

    // Tipped scooter silhouette
    const scooter = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.7, 1.55),
      new THREE.MeshStandardMaterial({ color: '#9c2c2c', roughness: 0.4 })
    );
    scooter.position.set(-0.5, 0.28, 0);
    scooter.rotation.z = 1.15;
    g.add(scooter);

    // Seated resting traveler beside road edge
    const traveler = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.16, 0.42, 6, 10),
      new THREE.MeshStandardMaterial({ color: '#4c5f75', roughness: 0.88 })
    );
    traveler.position.set(0.45, 0.45, 0.4);
    g.add(traveler);
    const tHead = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 10, 10),
      new THREE.MeshStandardMaterial({ color: '#ba845c', roughness: 0.7 })
    );
    tHead.position.set(0.45, 0.86, 0.4);
    g.add(tHead);

    // Emergency warning triangle
    const tri = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 0.44, 3),
      new THREE.MeshStandardMaterial({ color: '#ff4b2b', emissive: '#ff2b1a', emissiveIntensity: 0.9 })
    );
    tri.position.set(0.7, 0.22, -2.5);
    g.add(tri);

    // Arriving Ambulance (hidden until player triggers Help!)
    const amb = new THREE.Group();
    const ambBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 1.7, 4.4),
      new THREE.MeshStandardMaterial({ color: '#f2f0ea', roughness: 0.35 })
    );
    ambBody.position.y = 1.1;
    amb.add(ambBody);
    const cross = new THREE.Mesh(
      new THREE.BoxGeometry(2.04, 0.25, 0.8),
      new THREE.MeshStandardMaterial({ color: '#c42b2b' })
    );
    cross.position.y = 1.3;
    amb.add(cross);
    const sirenRed = new THREE.PointLight('#ff2e2e', 16, 26);
    sirenRed.position.set(-0.5, 2.2, 0.6);
    const sirenBlue = new THREE.PointLight('#2e7cff', 16, 26);
    sirenBlue.position.set(0.5, 2.2, 0.6);
    amb.add(sirenRed, sirenBlue);
    amb.visible = false;
    this.ambulance = { group: amb, sirenRed, sirenBlue, targetPos: pos.clone(), s };
    this.group.add(amb);

    this.emergencyS = s;
    this.group.add(g);
  }

  triggerAmbulanceArrival() {
    if (!this.ambulance || this.emergencyResolved) return;
    this.ambulanceActive = true;
    this.ambulanceT = 0;
    this.ambulance.group.visible = true;
  }

  update(dt, time) {
    if (this.beaconRing) {
      const s = 1.0 + Math.sin(time * 3.2) * 0.08;
      this.beaconRing.scale.set(s, s, 1);
    }

    // Flickering bonfire flame & sparks
    if (this.bonfireLight && this.flameCone) {
      this.bonfireLight.intensity = 24 + Math.sin(time * 13) * 5 + Math.cos(time * 21) * 3;
      this.flameCone.scale.y = 0.88 + Math.sin(time * 15) * 0.16;
      for (const sp of this.bonfireSparks) {
        sp.userData.y += dt * sp.userData.spd;
        if (sp.userData.y > 2.8) sp.userData.y = 0.2;
        sp.position.set(
          Math.sin(time * 2.5 + sp.userData.phase) * 0.35,
          0.5 + sp.userData.y,
          Math.cos(time * 2.2 + sp.userData.phase) * 0.35
        );
        sp.material.opacity = Math.max(0, 1 - sp.userData.y / 2.8) * 0.8;
      }
    }

    // Animate ambulance driving smoothly to emergency scene!
    if (this.ambulanceActive && this.ambulance) {
      this.ambulanceT = Math.min(1, this.ambulanceT + dt * 0.18);
      const curS = this.ambulance.s - (1 - this.ambulanceT) * 55;
      const smp = this.road.sampleAtDistance(curS);
      this.ambulance.group.position.copy(smp.pos).addScaledVector(smp.right, -1.6);
      this.ambulance.group.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);
      const flash = Math.sin(time * 14) > 0;
      this.ambulance.sirenRed.intensity = flash ? 22 : 2;
      this.ambulance.sirenBlue.intensity = flash ? 2 : 22;
      if (this.ambulanceT >= 1) this.emergencyResolved = true;
    }
  }
}
