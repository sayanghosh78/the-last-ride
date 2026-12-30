import * as THREE from 'three';

function createHillTaxi(colorHex = '#f2f0e6', stripeColor = '#1e4d7a') {
  const g = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.35, metalness: 0.3 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: stripeColor, roughness: 0.4 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#1b2836', roughness: 0.15, metalness: 0.7 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#1b1d20', roughness: 0.85 });

  // Bolero/Sumo boxy iconic hill taxi silhouette
  const lower = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.85, 4.35), bodyMat);
  lower.position.y = 0.78;
  lower.castShadow = true;
  lower.receiveShadow = true;
  g.add(lower);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.18, 4.37), stripeMat);
  stripe.position.y = 0.85;
  g.add(stripe);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.78, 2.75), bodyMat);
  cabin.position.set(0, 1.56, 0.25);
  cabin.castShadow = true;
  g.add(cabin);

  const win = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.46, 2.45), glassMat);
  win.position.set(0, 1.62, 0.25);
  g.add(win);

  // Iconic roof luggage carrier rack
  const rack = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.1, 2.15), darkMat);
  rack.position.set(0, 2.02, 0.35);
  g.add(rack);
  // Luggage tarp bundle
  const luggage = new THREE.Mesh(
    new THREE.BoxGeometry(1.22, 0.28, 1.1),
    new THREE.MeshStandardMaterial({ color: '#2b5948', roughness: 0.9 })
  );
  luggage.position.set(0, 2.2, 0.45);
  g.add(luggage);

  // Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.26, 14);
  wheelGeo.rotateZ(Math.PI * 0.5);
  for (const [wx, wz] of [[-0.96, -1.35], [0.96, -1.35], [-0.96, 1.35], [0.96, 1.35]]) {
    const w = new THREE.Mesh(wheelGeo, darkMat);
    w.position.set(wx, 0.38, wz);
    g.add(w);
  }

  // Headlights & taillights
  const hlMat = new THREE.MeshStandardMaterial({ color: '#fff2cc', emissive: '#ffdf9e', emissiveIntensity: 2.2 });
  const tlMat = new THREE.MeshStandardMaterial({ color: '#ff2b2b', emissive: '#ff1f1f', emissiveIntensity: 1.8 });
  for (const sx of [-0.68, 0.68]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.06), hlMat);
    hl.position.set(sx, 0.85, -2.18);
    g.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.06), tlMat);
    tl.position.set(sx, 0.86, 2.18);
    g.add(tl);
  }

  // Yellow commercial plate hint
  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.14, 0.05),
    new THREE.MeshBasicMaterial({ color: '#f2bd1d' })
  );
  plate.position.set(0, 0.56, 2.19);
  g.add(plate);

  return g;
}

export class HillTraffic {
  constructor(scene, road, count) {
    this.scene = scene;
    this.road = road;
    this.group = new THREE.Group();
    this.vehicles = [];

    const palettes = [
      ['#f2f0e6', '#1e4d7a'], // Darjeeling white/blue Sumo taxi
      ['#f5c536', '#1c1d20'], // Yellow mountain cab
      ['#d6d9dc', '#8f2924'], // Silver/crimson Bolero
      ['#d8d2c5', '#2a5a42'], // Cream/green tourer
    ];

    for (let i = 0; i < count; i++) {
      const [col, stripe] = palettes[i % palettes.length];
      const mesh = createHillTaxi(col, stripe);
      const oncoming = i % 2 === 0;
      const s = 140 + (i / Math.max(1, count)) * (road.arcLength - 220);
      const lat = oncoming ? -road.halfWidth * 0.48 : road.halfWidth * 0.48;
      const speed = oncoming ? -(11.5 + (i % 3) * 2.2) : 9.2 + (i % 2) * 2.4;

      this.group.add(mesh);
      this.vehicles.push({ mesh, s, lat, speed, oncoming });
    }

    this.scene.add(this.group);
  }

  update(dt, player) {
    let hit = false;
    for (const v of this.vehicles) {
      v.s += v.speed * dt;
      if (v.s < 40) v.s = this.road.arcLength - 70;
      if (v.s > this.road.arcLength - 65) v.s = 50;

      const smp = this.road.sampleAtDistance(v.s);
      const pos = smp.pos.clone().addScaledVector(smp.right, v.lat);
      pos.y += Math.sin(smp.bank) * v.lat;
      v.mesh.position.copy(pos);
      const yaw = Math.atan2(-smp.tangent.x, -smp.tangent.z) + (v.oncoming ? Math.PI : 0);
      v.mesh.rotation.set(0, yaw, 0);

      // Soft collision check against player bike
      if (player.hitCooldown <= 0) {
        const ds = Math.abs(v.s - player.s);
        const dl = Math.abs(v.lat - player.lat);
        if (ds < 2.65 && dl < 1.38) {
          hit = true;
          player.hitCooldown = 1.05;
          player.speed *= 0.48;
          player.latVel = Math.sign(player.lat - v.lat || 1) * 5.2;
          player.bumpShake = 1.0;
        }
      }
    }
    return hit;
  }
}
