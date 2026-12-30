import * as THREE from 'three';

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeBoulderCluster() {
  const g = new THREE.Group();
  const rockMat = new THREE.MeshStandardMaterial({
    color: '#5a5f5d',
    roughness: 0.94,
    flatShading: true,
  });
  const mossMat = new THREE.MeshStandardMaterial({
    color: '#3f5a38',
    roughness: 0.95,
    flatShading: true,
  });
  for (let i = 0; i < 3; i++) {
    const r = i === 0 ? 0.68 : 0.42 + Math.random() * 0.16;
    const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), i === 2 ? mossMat : rockMat);
    mesh.position.set((i - 1) * 0.56, r * 0.52, (i % 2) * 0.25);
    mesh.scale.set(1.2, 0.78, 1.0);
    mesh.rotation.set(i * 0.5, i * 1.1, 0);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    g.add(mesh);
  }
  return g;
}

function makeBarricade() {
  const g = new THREE.Group();
  const orangeMat = new THREE.MeshStandardMaterial({ color: '#e6631e', roughness: 0.55 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f2eee4', roughness: 0.6 });
  const postMat = new THREE.MeshStandardMaterial({ color: '#26292e', metalness: 0.5, roughness: 0.5 });

  for (const sx of [-1.0, 1.0]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.15, 6), postMat);
    leg.position.set(sx, 0.57, 0);
    leg.castShadow = true;
    g.add(leg);
  }
  for (let i = 0; i < 5; i++) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.09), i % 2 === 0 ? orangeMat : whiteMat);
    plank.position.set(-0.92 + i * 0.46, 0.86, 0);
    plank.castShadow = true;
    g.add(plank);
  }
  // Flashing warning amber beacon
  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 10, 8),
    new THREE.MeshStandardMaterial({ color: '#ffb324', emissive: '#ff9000', emissiveIntensity: 2.2 })
  );
  beacon.position.set(0, 1.12, 0);
  g.add(beacon);

  // Adjacent cones
  for (const cx of [-1.45, 1.45]) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.48, 8), orangeMat);
    cone.position.set(cx, 0.24, 0.35);
    cone.castShadow = true;
    g.add(cone);
  }
  return { group: g, beacon };
}

function makeFallenLog() {
  const g = new THREE.Group();
  const barkMat = new THREE.MeshStandardMaterial({ color: '#4c3522', roughness: 0.96 });
  const log = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 3.1, 8), barkMat);
  log.rotation.z = Math.PI * 0.5;
  log.position.y = 0.22;
  log.castShadow = true;
  g.add(log);
  return g;
}

function makePuddle() {
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(1.75, 18),
    new THREE.MeshStandardMaterial({
      color: '#2e4147',
      metalness: 0.78,
      roughness: 0.08,
      transparent: true,
      opacity: 0.72,
    })
  );
  mesh.rotation.x = -Math.PI * 0.5;
  mesh.scale.set(1.25, 0.9, 1);
  mesh.position.y = 0.05;
  return mesh;
}

function makeSpeedBreaker(width) {
  const g = new THREE.Group();
  const yelMat = new THREE.MeshStandardMaterial({ color: '#e8b31e', roughness: 0.65 });
  const blkMat = new THREE.MeshStandardMaterial({ color: '#222428', roughness: 0.75 });
  const segs = 6;
  const sw = (width * 1.85) / segs;
  for (let i = 0; i < segs; i++) {
    const hump = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, sw, 10, 1, false, 0, Math.PI),
      i % 2 === 0 ? yelMat : blkMat
    );
    hump.rotation.z = Math.PI * 0.5;
    hump.rotation.x = -Math.PI * 0.5;
    hump.position.set(-width * 0.92 + (i + 0.5) * sw, 0.01, 0);
    hump.scale.set(0.65, 1, 1.8);
    g.add(hump);
  }
  return g;
}

function makeMountainGoat(colorHex = '#d9d3c7') {
  const g = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.95 });
  const dark = new THREE.MeshStandardMaterial({ color: '#2e2721', roughness: 0.85 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.44, 0.92), fur);
  body.position.y = 0.56;
  body.castShadow = true;
  g.add(body);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, 0.34), fur);
  head.position.set(0, 0.78, -0.52);
  g.add(head);

  for (const sx of [-0.09, 0.09]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.2, 6), dark);
    horn.position.set(sx, 0.97, -0.44);
    horn.rotation.x = -0.5;
    g.add(horn);
  }
  for (const [lx, lz] of [[-0.14, -0.32], [0.14, -0.32], [-0.14, 0.32], [0.14, 0.32]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.038, 0.42, 6), dark);
    leg.position.set(lx, 0.21, lz);
    g.add(leg);
  }
  return g;
}

function makePostcardPickup() {
  const g = new THREE.Group();
  const card = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.52, 0.06),
    new THREE.MeshStandardMaterial({
      color: '#f7ebd0',
      emissive: '#f2b857',
      emissiveIntensity: 0.55,
      roughness: 0.4,
    })
  );
  card.position.y = 1.15;
  g.add(card);

  const seal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.08, 12),
    new THREE.MeshStandardMaterial({ color: '#c22929', emissive: '#941818', emissiveIntensity: 0.65 })
  );
  seal.rotation.x = Math.PI * 0.5;
  seal.position.set(0, 1.15, 0.04);
  g.add(seal);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.65, 0.035, 8, 22),
    new THREE.MeshBasicMaterial({ color: '#ffd37a', transparent: true, opacity: 0.72 })
  );
  ring.rotation.x = Math.PI * 0.5;
  ring.position.y = 0.18;
  g.add(ring);

  return { group: g, card, seal };
}

export class RoadObstacles {
  constructor(scene, road, seed = 404) {
    this.scene = scene;
    this.road = road;
    this.group = new THREE.Group();
    this.items = [];
    this.postcards = [];
    this.goats = [];
    this.beacons = [];
    const rand = seededRand(seed);

    const usableStart = 185;
    const usableEnd = road.arcLength - 180;
    const span = usableEnd - usableStart;

    // 1. Place rich varied Darjeeling road hazards along the 8.4 km journey
    const hazardCount = 56;
    for (let i = 0; i < hazardCount; i++) {
      const u = (i + 0.35 + rand() * 0.4) / hazardCount;
      const s = usableStart + u * span;
      const smp = road.sampleAtDistance(s);
      const side = rand() < 0.5 ? -1 : 1;
      const lat = side * (1.55 + rand() * 1.45);
      const roll = rand();

      let type = 'boulder';
      let mesh;
      let radius = 1.1;

      if (u > 0.25 && u < 0.55 && roll < 0.35) {
        type = 'puddle';
        mesh = makePuddle();
        radius = 1.65;
      } else if (u > 0.28 && u < 0.58 && roll < 0.58) {
        type = 'log';
        mesh = makeFallenLog();
        radius = 1.35;
      } else if (roll < 0.72) {
        type = 'boulder';
        mesh = makeBoulderCluster();
        radius = 1.1;
      } else if (roll < 0.88) {
        type = 'barricade';
        const built = makeBarricade();
        mesh = built.group;
        this.beacons.push(built.beacon);
        radius = 1.2;
      } else {
        type = 'breaker';
        mesh = makeSpeedBreaker(road.halfWidth);
        mesh.position.copy(smp.pos);
        mesh.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);
        this.group.add(mesh);
        this.items.push({ type, mesh, s, lat: 0, radius: road.halfWidth, hitCd: 0 });
        continue;
      }

      const pos = smp.pos.clone().addScaledVector(smp.right, lat);
      pos.y += Math.sin(smp.bank) * lat;
      mesh.position.copy(pos);
      mesh.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);
      this.group.add(mesh);
      this.items.push({
        type,
        mesh,
        s,
        lat,
        radius,
        hitCd: 0,
        // Dynamic physics state for knockable barricades!
        knocked: false,
        velS: 0,
        velLat: 0,
        velY: 0,
        rotVelX: 0,
        rotVelZ: 0,
        baseY: pos.y,
        offY: 0,
      });
    }

    // 2. Cute wandering Himalayan mountain goats (honk H to safely shoo them clear!)
    const goatCount = 12;
    for (let i = 0; i < goatCount; i++) {
      const s = usableStart + ((i + 0.5) / goatCount) * span;
      const smp = road.sampleAtDistance(s);
      const lat = (i % 2 === 0 ? -1 : 1) * (road.halfWidth * 0.42);
      const mesh = makeMountainGoat(i % 3 === 0 ? '#3c352f' : '#e0d9cb');
      const pos = smp.pos.clone().addScaledVector(smp.right, lat);
      pos.y += Math.sin(smp.bank) * lat;
      mesh.position.copy(pos);
      mesh.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z) + Math.PI * 0.5 * (lat > 0 ? 1 : -1);
      this.group.add(mesh);
      this.goats.push({ mesh, s, lat, targetLat: lat, scooted: false, hitCd: 0, smp });
    }

    // 3. 12 collectible wax-sealed Dada Heritage Postcards along scenic racing lines
    for (let i = 0; i < 12; i++) {
      const s = 210 + (i / 11.4) * (road.arcLength - 360);
      const smp = road.sampleAtDistance(s);
      const lat = Math.sin(i * 1.9) * (road.halfWidth * 0.46);
      const pc = makePostcardPickup();
      const pos = smp.pos.clone().addScaledVector(smp.right, lat);
      pos.y += Math.sin(smp.bank) * lat;
      pc.group.position.copy(pos);
      this.group.add(pc.group);
      this.postcards.push({ ...pc, s, lat, collected: false, phase: i * 0.8 });
    }

    this.scene.add(this.group);
  }

  shooGoatsNear(playerS) {
    let shooed = false;
    for (const gt of this.goats) {
      if (Math.abs(gt.s - playerS) < 42 && !gt.scooted) {
        gt.scooted = true;
        gt.targetLat = Math.sign(gt.lat || 1) * (this.road.halfWidth + 1.8);
        shooed = true;
      }
    }
    return shooed;
  }

  update(dt, time, physics, collectedSet) {
    const events = {
      hitObstacle: null,
      splash: false,
      jump: false,
      postcardIndex: -1,
    };

    // Pulse warning barricade beacons
    const pulse = 1.2 + Math.sin(time * 7.0) * 1.2;
    for (const b of this.beacons) b.material.emissiveIntensity = pulse;

    // Spin & hover glowing postcards
    for (let i = 0; i < this.postcards.length; i++) {
      const pc = this.postcards[i];
      if (collectedSet && collectedSet.has(i)) pc.collected = true;
      pc.group.visible = !pc.collected;
      if (pc.collected) continue;
      pc.card.rotation.y = time * 1.8 + pc.phase;
      pc.card.position.y = 1.15 + Math.sin(time * 3.0 + pc.phase) * 0.14;
      pc.seal.rotation.z = time * 1.8 + pc.phase;
      pc.seal.position.y = pc.card.position.y;

      if (Math.abs(pc.s - physics.s) < 2.2 && Math.abs(pc.lat - physics.lat) < 1.85) {
        pc.collected = true;
        pc.group.visible = false;
        events.postcardIndex = i;
      }
    }

    // Move startled mountain goats gracefully off the road
    for (const gt of this.goats) {
      if (Math.abs(gt.lat - gt.targetLat) > 0.08) {
        gt.lat += Math.sign(gt.targetLat - gt.lat) * dt * 4.5;
        const pos = gt.smp.pos.clone().addScaledVector(gt.smp.right, gt.lat);
        pos.y += Math.sin(gt.smp.bank) * gt.lat + Math.abs(Math.sin(time * 12)) * 0.12;
        gt.mesh.position.copy(pos);
      }
      gt.hitCd = Math.max(0, gt.hitCd - dt);
      if (!gt.scooted && gt.hitCd <= 0 && Math.abs(gt.s - physics.s) < 1.65 && Math.abs(gt.lat - physics.lat) < 1.05) {
        gt.hitCd = 1.5;
        gt.scooted = true;
        gt.targetLat = Math.sign(gt.lat || 1) * (this.road.halfWidth + 1.8);
        const dir = Math.sign(physics.lat - gt.lat || 1);
        if (physics.applyImpact) {
          physics.applyImpact({
            speedScale: 0.72,
            deflectLatVel: dir * 3.8,
            shake: 0.65,
            suspKick: -2.8,
            pitchKick: -0.1,
            wobbleSec: 0.45,
            wobbleAmp: 0.12,
          });
        } else {
          physics.speed *= 0.68;
          physics.bumpShake = 0.7;
        }
        events.hitObstacle = 'goat';
      }
    }

    // Advance dynamic flying/tumbling knocked barricades & check realistic elliptical collisions
    for (const item of this.items) {
      if (item.knocked) {
        item.s += item.velS * dt;
        item.lat += item.velLat * dt;
        item.velY -= 19.0 * dt;
        item.offY += item.velY * dt;
        if (item.offY < 0) {
          item.offY = 0;
          item.velY = -item.velY * 0.25;
          item.velS *= 0.72;
          item.velLat *= 0.72;
        }
        item.velS *= Math.max(0, 1 - dt * 1.4);
        item.velLat *= Math.max(0, 1 - dt * 1.4);
        item.mesh.rotation.x += item.rotVelX * dt;
        item.mesh.rotation.z += item.rotVelZ * dt;
        item.rotVelX *= Math.max(0, 1 - dt * 2.2);
        item.rotVelZ *= Math.max(0, 1 - dt * 2.2);
        const ksmp = this.road.sampleAtDistance(Math.min(this.road.arcLength - 10, item.s));
        const kp = ksmp.pos.clone().addScaledVector(ksmp.right, item.lat);
        kp.y += Math.sin(ksmp.bank) * item.lat + item.offY;
        item.mesh.position.copy(kp);
        continue;
      }

      if (item.hitCd > 0) item.hitCd -= dt;
      const ds = Math.abs(item.s - physics.s);
      if (ds > 2.6) continue;

      if (item.type === 'breaker') {
        if (item.hitCd <= 0 && ds < 1.05 && physics.speed > 7) {
          item.hitCd = 1.2;
          physics.triggerJump(Math.min(5.0, physics.speed * 0.19));
          events.jump = true;
        }
        continue;
      }

      // True radial/elliptical collision check (eliminates phantom wide corner hits!)
      const dLat = physics.lat - item.lat;
      const normDist = Math.hypot(ds / 1.55, dLat / item.radius);
      if (normDist < 1.0 && item.hitCd <= 0) {
        item.hitCd = 1.05;
        const sideDir = dLat === 0 ? 1 : Math.sign(dLat);
        const glancing = normDist > 0.62;
        const spd = physics.speed;

        if (item.type === 'puddle') {
          physics.applyImpact?.({
            speedScale: 0.88,
            deflectLatVel: Math.sin(time * 9) * 1.4,
            shake: 0.3,
            suspKick: -1.1,
            pitchKick: -0.02,
            slipSec: 1.1,
          });
          events.splash = true;
        } else if (item.type === 'barricade' && physics.jumpHeight < 0.7) {
          // Physically knock & tumble the wooden barricade down the road!
          item.knocked = true;
          item.velS = Math.max(8, spd * 1.15);
          item.velLat = -sideDir * (2.6 + Math.random() * 2.5);
          item.velY = 3.2 + Math.min(3.0, spd * 0.1);
          item.rotVelX = 7.5;
          item.rotVelZ = sideDir * 6.0;
          physics.applyImpact?.({
            speedScale: glancing ? 0.84 : 0.72,
            deflectLatVel: sideDir * 2.4,
            shake: 0.78,
            suspKick: -3.2,
            pitchKick: -0.11,
            wobbleSec: 0.45,
            wobbleAmp: 0.14,
          });
          events.hitObstacle = 'barricade';
        } else if (item.type === 'log' && physics.jumpHeight < 0.45) {
          if (spd > 14) {
            // Fast impact vaults the front wheel cleanly over the pine log!
            physics.triggerJump(Math.min(4.6, spd * 0.18));
            physics.applyImpact?.({
              speedScale: 0.78,
              shake: 0.72,
              suspKick: -4.2,
              pitchKick: 0.08,
              wobbleSec: 0.48,
              wobbleAmp: 0.13,
            });
            events.jump = true;
          } else {
            physics.applyImpact?.({
              speedScale: 0.58,
              deflectLatVel: sideDir * 4.2,
              shake: 0.85,
              suspKick: -4.0,
              pitchKick: -0.16,
              wobbleSec: 0.58,
              wobbleAmp: 0.16,
            });
          }
          events.hitObstacle = 'log';
        } else if (item.type === 'boulder' && physics.jumpHeight < 0.55) {
          // Solid heavy rock: glancing scrape vs heavy head-on deflection + hop + wobble!
          physics.applyImpact?.({
            speedScale: glancing ? 0.78 : 0.38,
            deflectLatVel: sideDir * (glancing ? 4.8 : 7.8),
            shake: glancing ? 0.75 : 1.0,
            suspKick: glancing ? -3.4 : -5.8,
            jumpVel: glancing ? 0 : 2.6,
            pitchKick: glancing ? -0.1 : -0.22,
            wobbleSec: glancing ? 0.48 : 0.85,
            wobbleAmp: glancing ? 0.13 : 0.22,
          });
          events.hitObstacle = 'boulder';
        }
      }
    }

    return events;
  }
}
