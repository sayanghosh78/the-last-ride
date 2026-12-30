import * as THREE from 'three';

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeHouse(textures, w, h, d, facadeColor, roofColor = '#5e6d73') {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({
      map: textures.makeBuildingFacade(facadeColor, Math.max(2, Math.round(w / 2.2)), Math.max(1, Math.round(h / 2.8))),
      roughness: 0.85,
    })
  );
  body.position.y = h * 0.5;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Tall stone plinth basement extending down into steep Darjeeling slopes so houses NEVER float!
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(w * 1.02, 8.5, d * 1.02),
    new THREE.MeshStandardMaterial({
      map: textures.stoneWall.map,
      bumpMap: textures.stoneWall.bumpMap,
      bumpScale: 0.14,
      roughness: 0.94,
    })
  );
  plinth.position.y = -4.2;
  plinth.receiveShadow = true;
  g.add(plinth);

  // Sloped corrugated Darjeeling roof
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(Math.hypot(w, d) * 0.58, 2.1, 4),
    new THREE.MeshStandardMaterial({
      map: textures.tinRoof.map,
      bumpMap: textures.tinRoof.bumpMap,
      bumpScale: 0.1,
      color: roofColor,
      roughness: 0.58,
      metalness: 0.35,
    })
  );
  roof.rotation.y = Math.PI * 0.25;
  roof.position.y = h + 1.02;
  roof.scale.set(1.06, 1, d / w);
  roof.castShadow = true;
  g.add(roof);
  return g;
}

function makeSign(textures, title, subtitle, bg = '#1b5139') {
  const g = new THREE.Group();
  const postMat = new THREE.MeshStandardMaterial({ color: '#2b2d30', metalness: 0.5, roughness: 0.5 });
  // Long anchor poles extending deep into hillside embankments so signs never float!
  for (const sx of [-1.25, 1.25]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 7.6, 6), postMat);
    post.position.set(sx, -0.6, 0);
    g.add(post);
  }
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 1.38, 0.1),
    new THREE.MeshStandardMaterial({
      map: textures.makeSignTexture(title, subtitle, bg),
      roughness: 0.45,
    })
  );
  board.position.y = 2.7;
  board.castShadow = true;
  g.add(board);
  return g;
}

function makePrayerFlagSpan(textures, road, s, width) {
  const smp = road.sampleAtDistance(s);
  const g = new THREE.Group();
  const poleMat = new THREE.MeshStandardMaterial({ color: '#4d3a27', roughness: 0.92 });
  const poleH = 6.2;

  for (const side of [-1, 1]) {
    const p = smp.pos.clone().addScaledVector(smp.right, side * (width + 1.1));
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, poleH, 6), poleMat);
    pole.position.set(p.x, p.y + poleH * 0.5 - 0.2, p.z);
    pole.castShadow = true;
    g.add(pole);
  }

  const span = (width + 1.1) * 2;
  const flagGeo = new THREE.PlaneGeometry(span, 0.65, 14, 2);
  // Subtle catenary droop
  const posAttr = flagGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const norm = x / (span * 0.5);
    posAttr.setY(i, posAttr.getY(i) - (1 - norm * norm) * 0.68);
  }
  flagGeo.computeVertexNormals();

  const flagMat = new THREE.MeshStandardMaterial({
    map: textures.prayerFlag,
    side: THREE.DoubleSide,
    roughness: 0.85,
  });
  const flags = new THREE.Mesh(flagGeo, flagMat);
  flags.position.copy(smp.pos);
  flags.position.y += poleH - 0.72;
  flags.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);
  g.add(flags);

  return { group: g, mesh: flags, phase: s * 0.17 };
}

function makeNPC(colorHex, hatColor = '#2a221c') {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.3, 1.12, 8),
    new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.88 })
  );
  body.position.y = 0.72;
  body.castShadow = true;
  g.add(body);
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 10, 10),
    new THREE.MeshStandardMaterial({ color: '#c48d68', roughness: 0.75 })
  );
  head.position.y = 1.48;
  g.add(head);
  const hat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.23, 0.14, 10),
    new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.85 })
  );
  hat.position.y = 1.62;
  g.add(hat);
  return g;
}

export class DarjeelingLandmarks {
  constructor(scene, road, chapter, textures) {
    this.scene = scene;
    this.road = road;
    this.chapter = chapter;
    this.textures = textures;
    this.group = new THREE.Group();
    this.prayerFlags = [];
    this.trainState = null;

    this._buildPrayerFlags();
    this._buildRoadsideSettlements();
    this._buildSignposts();

    this._buildBatasiaLoop();
    this._buildGhoomMonastery();
    this._buildHappyValleyEstate();
    this._buildChowrastaMall();
    this._buildTigerHillObservatory();

    this.scene.add(this.group);
  }

  _buildPrayerFlags() {
    const count = 28;
    for (let i = 0; i < count; i++) {
      const s = 90 + ((i + 0.3) / count) * (this.road.arcLength - 140);
      const span = makePrayerFlagSpan(this.textures, this.road, s, this.road.halfWidth);
      this.group.add(span.group);
      this.prayerFlags.push(span);
    }
  }

  _buildRoadsideSettlements() {
    const rand = seededRand(this.chapter.seed + 505);
    const palette = ['#d6c7ac', '#b6cbd6', '#dfc3a8', '#c6d1b6', '#e0d6c2'];
    const roofs = ['#3d5c66', '#7d3a2d', '#495259', '#2f5e4d'];

    const clusterCount = 34;

    for (let i = 0; i < clusterCount; i++) {
      const s = 90 + (i / clusterCount) * (this.road.arcLength - 190) + (rand() - 0.5) * 32;
      const smp = this.road.sampleAtDistance(s);
      const side = rand() < 0.25 ? -1 : 1;
      const lat = side * (this.road.halfWidth + 9.2 + rand() * 4.5);
      const p = this.road.worldTerrainPoint(s, lat);

      const house = makeHouse(
        this.textures,
        5 + rand() * 4.5,
        4.6 + rand() * 3.8,
        4.6 + rand() * 3.2,
        palette[Math.floor(rand() * palette.length)],
        roofs[Math.floor(rand() * roofs.length)]
      );
      house.position.copy(p);
      house.position.y -= 0.4;
      house.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);
      this.group.add(house);
    }

    // Classic Darjeeling warm chai stall near Batasia Loop with Pema Didi
    {
      const stallS = 128;
      const smp = this.road.sampleAtDistance(stallS);
      const stallPos = this.road.worldTerrainPoint(stallS, this.road.halfWidth + 5.2);
      const stall = makeHouse(this.textures, 4.6, 3.2, 3.4, '#e0c79c', '#8f3224');
      stall.position.copy(stallPos);
      stall.position.y -= 0.1;
      stall.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z) - 0.35;
      this.group.add(stall);

      const pemaPos = this.road.worldTerrainPoint(stallS - 4, this.road.halfWidth + 2.2);
      const pema = makeNPC('#b54242', '#e0a938');
      pema.position.copy(pemaPos);
      pema.position.y += 0.05;
      this.group.add(pema);
    }
  }

  _buildSignposts() {
    const place = (u, side, title, sub, bg) => {
      const s = u * this.road.arcLength;
      const smp = this.road.sampleAtDistance(s);
      const sign = makeSign(this.textures, title, sub, bg);
      const lat = side * (this.road.halfWidth + 1.5);
      const sp = this.road.worldTerrainPoint(s, lat);
      sign.position.set(sp.x, Math.max(sp.y, smp.pos.y - 0.1), sp.z);
      sign.rotation.y = Math.atan2(smp.tangent.x, smp.tangent.z);
      this.group.add(sign);
    };

    place(0.015, -1, 'BATASIA LOOP', 'ELEV. 2,120 M', '#1b5139');
    place(0.16,  -1, 'GHOOM MONASTERY', 'ELEV. 2,258 M', '#702b24');
    place(0.32,   1, 'HAPPY VALLEY', 'TEA ESTATE · RAIN', '#235933');
    place(0.52,  -1, 'CHOWRASTA', 'MALL ROAD · 2,140 M', '#1b5139');
    place(0.70,   1, 'HILL CART RD', 'HAIRPIN CLIMB', '#b87a14');
    place(0.86,  -1, 'TIGER HILL', 'OBSERVATORY 2,590 M', '#702b24');
  }

  _buildBatasiaLoop() {
    // Scenic Batasia spiral terrace + War Memorial obelisk + live moving DHR Toy Train!
    const loopS = 148;
    const center = this.road.worldTerrainPoint(loopS, -26);
    center.y += 1.2;

    const loopGroup = new THREE.Group();
    loopGroup.position.copy(center);

    // Tall circular stone retaining embankment anchored down into the valley slope
    const terrace = new THREE.Mesh(
      new THREE.CylinderGeometry(20, 25, 18, 36),
      new THREE.MeshStandardMaterial({
        map: this.textures.stoneWall.map,
        bumpMap: this.textures.stoneWall.bumpMap,
        bumpScale: 0.18,
        roughness: 0.92,
      })
    );
    terrace.position.y = -6.75;
    terrace.receiveShadow = true;
    loopGroup.add(terrace);

    const lawn = new THREE.Mesh(
      new THREE.CylinderGeometry(19.6, 19.6, 0.35, 36),
      new THREE.MeshStandardMaterial({ color: '#3b6633', roughness: 0.92 })
    );
    lawn.position.y = 2.2;
    lawn.receiveShadow = true;
    loopGroup.add(lawn);

    // Iconic Gorkha War Memorial obelisk
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 2.2, 5.5),
      new THREE.MeshStandardMaterial({ color: '#c8c4b8', roughness: 0.85 })
    );
    base.position.y = 3.2;
    loopGroup.add(base);
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 1.35, 9.5, 4),
      new THREE.MeshStandardMaterial({ color: '#d8d4c8', roughness: 0.8 })
    );
    pillar.position.y = 8.8;
    pillar.rotation.y = Math.PI * 0.25;
    pillar.castShadow = true;
    loopGroup.add(pillar);

    // Narrow-gauge circular track bed
    const trackRadius = 17.5;
    const track = new THREE.Mesh(
      new THREE.TorusGeometry(trackRadius, 0.55, 6, 48),
      new THREE.MeshStandardMaterial({ color: '#45484c', roughness: 0.9 })
    );
    track.rotation.x = Math.PI * 0.5;
    track.position.y = 2.45;
    loopGroup.add(track);

    // Moving DHR Toy Train (iconic blue steam engine + 2 cream/blue carriages!)
    const trainPivot = new THREE.Group();
    trainPivot.position.y = 2.65;
    loopGroup.add(trainPivot);

    const cars = [];
    const carMat = new THREE.MeshStandardMaterial({ map: this.textures.dhrTrainSide, roughness: 0.45 });
    const roofMat = new THREE.MeshStandardMaterial({ color: '#dfe3e6', roughness: 0.5 });

    // Locomotive
    const loco = new THREE.Group();
    const boiler = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.78, 3.2, 14),
      new THREE.MeshStandardMaterial({ color: '#215486', metalness: 0.55, roughness: 0.35 })
    );
    boiler.rotation.x = Math.PI * 0.5;
    boiler.position.set(0, 1.15, 0.5);
    loco.add(boiler);
    const cab = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 2.2, 1.85),
      new THREE.MeshStandardMaterial({ color: '#215486', roughness: 0.45 })
    );
    cab.position.set(0, 1.3, -1.5);
    loco.add(cab);
    const chimney = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.32, 1.15, 10),
      new THREE.MeshStandardMaterial({ color: '#1b1d20', metalness: 0.7, roughness: 0.35 })
    );
    chimney.position.set(0, 2.05, 1.35);
    loco.add(chimney);
    cars.push(loco);
    trainPivot.add(loco);

    // Carriages
    for (let c = 0; c < 2; c++) {
      const car = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.0, 4.6), carMat);
      box.position.y = 1.25;
      car.add(box);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.28, 4.85), roofMat);
      roof.position.y = 2.38;
      car.add(roof);
      cars.push(car);
      trainPivot.add(car);
    }

    this.group.add(loopGroup);
    this.trainState = {
      center,
      trackRadius,
      cars,
      angle: 0.4,
      steamPoint: new THREE.Object3D(),
    };
    chimney.add(this.trainState.steamPoint);
    this.trainState.steamPoint.position.y = 0.65;
  }

  _buildGhoomMonastery() {
    const endS = this.road.arcLength * 0.175;
    const smp = this.road.sampleAtDistance(endS);
    const pos = this.road.worldTerrainPoint(endS, 13.5);
    pos.y += 0.2;

    const mGroup = new THREE.Group();
    mGroup.position.copy(pos);
    mGroup.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);

    const wallMat = new THREE.MeshStandardMaterial({ map: this.textures.monasteryWall, roughness: 0.78 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#e6b742',
      emissive: '#784e00',
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.22,
    });

    const mainHall = new THREE.Mesh(new THREE.BoxGeometry(15, 7.5, 11), wallMat);
    mainHall.position.y = 3.75;
    mainHall.castShadow = true;
    mainHall.receiveShadow = true;
    mGroup.add(mainHall);

    // Tiered golden Tibetan pagoda roof
    const roof1 = new THREE.Mesh(new THREE.ConeGeometry(11.5, 3.2, 4), goldMat);
    roof1.position.y = 9.0;
    roof1.rotation.y = Math.PI * 0.25;
    mGroup.add(roof1);

    const upper = new THREE.Mesh(new THREE.BoxGeometry(7.2, 2.8, 5.4), wallMat);
    upper.position.y = 10.2;
    mGroup.add(upper);

    const roof2 = new THREE.Mesh(new THREE.ConeGeometry(6.2, 2.6, 4), goldMat);
    roof2.position.y = 12.6;
    roof2.rotation.y = Math.PI * 0.25;
    mGroup.add(roof2);

    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.55, 2.6, 10), goldMat);
    spire.position.y = 14.8;
    mGroup.add(spire);

    // Warm butter-lamp glow at entrance
    const doorGlow = new THREE.PointLight('#ffbb66', 14, 24);
    doorGlow.position.set(-4, 3.0, 6.2);
    mGroup.add(doorGlow);

    // Spinning prayer wheels row along wall
    for (let i = 0; i < 5; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.65, 10), goldMat);
      wheel.position.set(-5 + i * 1.1, 1.35, 5.9);
      mGroup.add(wheel);
    }

    // Lama Dorje welcoming figure
    const lama = makeNPC('#9e1f1f', '#e0a938');
    lama.position.set(-7.2, 0, 6.6);
    mGroup.add(lama);

    this.group.add(mGroup);
  }

  _buildHappyValleyEstate() {
    const endS = this.road.arcLength * 0.35;
    const smp = this.road.sampleAtDistance(endS);
    const pos = this.road.worldTerrainPoint(endS, 14.5);

    const eGroup = new THREE.Group();
    eGroup.position.copy(pos);
    eGroup.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);

    const factory = makeHouse(this.textures, 16, 7.2, 9.5, '#e8e2d2', '#2b6147');
    eGroup.add(factory);

    const chimney = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.72, 11, 10),
      new THREE.MeshStandardMaterial({ color: '#6b4739', roughness: 0.9 })
    );
    chimney.position.set(6.2, 5.5, -2.5);
    eGroup.add(chimney);

    const maya = makeNPC('#3a7352', '#4a372a');
    maya.position.set(-5.8, 0, 5.5);
    eGroup.add(maya);

    this.group.add(eGroup);
  }

  _buildChowrastaMall() {
    const mallS = this.road.arcLength * 0.545;
    const smp = this.road.sampleAtDistance(mallS);
    const pos = this.road.worldTerrainPoint(mallS, 12.5);
    const cGroup = new THREE.Group();
    cGroup.position.copy(pos);
    cGroup.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);

    const clockTower = makeHouse(this.textures, 6.5, 11.5, 6.5, '#dfd4bf', '#702b24');
    cGroup.add(clockTower);
    const face = new THREE.Mesh(
      new THREE.CircleGeometry(1.15, 20),
      new THREE.MeshStandardMaterial({ color: '#f7efd8', emissive: '#ffcf88', emissiveIntensity: 0.55 })
    );
    face.position.set(0, 9.2, 3.32);
    cGroup.add(face);

    const bikram = makeNPC('#9c6334', '#262b30');
    bikram.position.set(-6.2, 0, 2.5);
    cGroup.add(bikram);

    this.group.add(cGroup);
  }

  _buildTigerHillObservatory() {
    // Iconic summit pavilion & glowing sunrise/sunset deck looking straight at Kanchenjunga!
    const endS = this.road.arcLength - 22;
    const smp = this.road.sampleAtDistance(endS);
    const pos = smp.pos.clone().addScaledVector(smp.right, -1.5);

    const tGroup = new THREE.Group();
    tGroup.position.copy(pos);
    tGroup.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);

    const deck = new THREE.Mesh(
      new THREE.CylinderGeometry(14, 16, 1.2, 24),
      new THREE.MeshStandardMaterial({ map: this.textures.stoneWall.map, roughness: 0.85 })
    );
    deck.position.set(0, -0.4, -14);
    deck.receiveShadow = true;
    tGroup.add(deck);

    const tower = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 4.9, 8.2, 16),
      new THREE.MeshStandardMaterial({ color: '#dfd6c5', roughness: 0.75 })
    );
    tower.position.set(6.5, 4.1, -12);
    tower.castShadow = true;
    tGroup.add(tower);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(4.5, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
      new THREE.MeshStandardMaterial({ color: '#39556e', metalness: 0.6, roughness: 0.3 })
    );
    dome.position.set(6.5, 8.1, -12);
    tGroup.add(dome);

    // Summit lantern glow
    const lantern = new THREE.PointLight('#ffaa55', 22, 42);
    lantern.position.set(0, 6.2, -10);
    tGroup.add(lantern);

    const subba = makeNPC('#465a73', '#2e2924');
    subba.position.set(-2.5, 0.2, -6.5);
    tGroup.add(subba);

    this._buildArrivalBeacon(smp, '#ff9f5a');
    this.group.add(tGroup);
  }

  _buildArrivalBeacon(smp, colorHex) {
    const g = new THREE.Group();
    const pillarMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.8, 34, 18, 1, true), pillarMat);
    beam.position.copy(smp.pos);
    beam.position.y += 17;
    g.add(beam);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(this.road.halfWidth * 0.92, 0.14, 10, 32),
      new THREE.MeshBasicMaterial({ color: colorHex })
    );
    ring.rotation.x = Math.PI * 0.5;
    ring.position.copy(smp.pos);
    ring.position.y += 0.2;
    g.add(ring);

    this.group.add(g);
  }

  update(dt, time) {
    // Wind-flutter prayer flags
    for (const pf of this.prayerFlags) {
      pf.mesh.rotation.x = Math.sin(time * 2.6 + pf.phase) * 0.18;
    }

    // Move DHR Toy Train around Batasia Loop!
    if (this.trainState) {
      this.trainState.angle += dt * 0.18;
      this.trainState.cars.forEach((car, idx) => {
        const a = this.trainState.angle - idx * 0.34;
        car.position.set(
          Math.cos(a) * this.trainState.trackRadius,
          0,
          Math.sin(a) * this.trainState.trackRadius
        );
        car.rotation.y = -a;
      });
    }
  }
}
