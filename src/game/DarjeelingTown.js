import * as THREE from 'three';

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const SHOP_SIGNS = [
  { t: 'DARJEELING CHAI', s: 'Fresh First Flush', bg: '#7a3322' },
  { t: 'HOT MOMOS', s: 'Steamed & Fried', bg: '#91421e' },
  { t: 'GHOOM BAZAAR', s: 'Local Market', bg: '#1b5139' },
  { t: 'HILL BAKERY', s: 'Warm Buns & Tea', bg: '#5a3a22' },
  { t: 'TEA HOUSE', s: 'Since 1954', bg: '#264f44' },
  { t: 'PHARMACY', s: 'Hill Medical Store', bg: '#204a6c' },
  { t: 'WOOLEN SHOP', s: 'Shawls & Caps', bg: '#6b3248' },
  { t: 'MOTO GARAGE', s: 'Tyres & Repairs', bg: '#3a424c' },
];

const FACADES = ['#d9ccb8', '#c7b8a3', '#b8c4bc', '#d4b898', '#c4a892', '#b9c2cc', '#c9b498'];
const ROOFS = ['#4f6166', '#6e4738', '#48594f', '#57616d', '#73543d'];

function makeTownShop(textures, w, h, d, facade, roofCol, signDef) {
  const g = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({
      map: textures.makeBuildingFacade(facade, Math.max(2, Math.round(w / 2.2)), Math.max(1, Math.round(h / 2.6))),
      roughness: 0.85,
    })
  );
  body.position.y = h * 0.5;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Tall stone plinth descending deep into steep hillside so shops NEVER float
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(w * 1.03, 12.0, d * 1.03),
    new THREE.MeshStandardMaterial({
      map: textures.stoneWall.map,
      bumpMap: textures.stoneWall.bumpMap,
      bumpScale: 0.14,
      roughness: 0.94,
    })
  );
  plinth.position.y = -5.9;
  g.add(plinth);

  // Awning over shopfront facing road
  const awning = new THREE.Mesh(
    new THREE.BoxGeometry(w * 0.96, 0.14, 1.5),
    new THREE.MeshStandardMaterial({ color: signDef.bg, roughness: 0.72 })
  );
  awning.position.set(0, 2.75, d * 0.5 + 0.65);
  awning.rotation.x = 0.24;
  g.add(awning);

  // Painted signboard above awning
  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(Math.min(w * 0.88, 3.6), 0.96, 0.12),
    new THREE.MeshStandardMaterial({
      map: textures.makeSignTexture(signDef.t, signDef.s, signDef.bg),
      roughness: 0.48,
    })
  );
  sign.position.set(0, 3.4, d * 0.5 + 0.12);
  g.add(sign);

  // Corrugated tin sloped roof
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(Math.hypot(w, d) * 0.59, 2.0, 4),
    new THREE.MeshStandardMaterial({
      map: textures.tinRoof.map,
      color: roofCol,
      roughness: 0.55,
      metalness: 0.35,
    })
  );
  roof.rotation.y = Math.PI * 0.25;
  roof.position.y = h + 0.96;
  roof.scale.set(1.06, 1, d / w);
  roof.castShadow = true;
  g.add(roof);

  // Warm hanging shopfront bulb
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 8, 8),
    new THREE.MeshBasicMaterial({ color: '#ffd994' })
  );
  bulb.position.set(0, 2.48, d * 0.5 + 1.05);
  g.add(bulb);

  return g;
}

function makeLocalPerson(jacketColor, scarfColor) {
  const g = new THREE.Group();
  const leg = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.11, 0.82, 8),
    new THREE.MeshStandardMaterial({ color: '#242933', roughness: 0.9 })
  );
  leg.position.y = 0.41;
  g.add(leg);

  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.15, 0.34, 6, 10),
    new THREE.MeshStandardMaterial({ color: jacketColor, roughness: 0.86 })
  );
  torso.position.y = 1.05;
  g.add(torso);

  const scarf = new THREE.Mesh(
    new THREE.TorusGeometry(0.1, 0.03, 6, 10),
    new THREE.MeshStandardMaterial({ color: scarfColor, roughness: 0.88 })
  );
  scarf.rotation.x = Math.PI * 0.5;
  scarf.position.y = 1.32;
  g.add(scarf);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.125, 10, 10),
    new THREE.MeshStandardMaterial({ color: '#b8825a', roughness: 0.7 })
  );
  head.position.y = 1.48;
  g.add(head);
  return g;
}

function makeExitChaiStall(textures, road, s, townName) {
  const smp = road.sampleAtDistance(s);
  const pos = road.worldTerrainPoint(s, road.halfWidth + 4.2);
  const g = new THREE.Group();
  g.position.copy(pos);
  g.rotation.y = Math.atan2(-smp.tangent.x, -smp.tangent.z);

  const woodMat = new THREE.MeshStandardMaterial({ color: '#614026', roughness: 0.88 });
  const roofMat = new THREE.MeshStandardMaterial({ map: textures.tinRoof.map, color: '#6e4e38', roughness: 0.58, metalness: 0.32 });

  // Cozy wooden stall frame + slanted tin awning
  for (const [px, pz] of [[-1.9, -1.0], [1.9, -1.0], [-1.9, 1.0], [1.9, 1.0]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 2.75, 6), woodMat);
    post.position.set(px, 1.37, pz);
    g.add(post);
  }
  const awning = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.14, 2.8), roofMat);
  awning.position.set(0, 2.82, 0);
  awning.rotation.x = -0.14;
  awning.castShadow = true;
  g.add(awning);

  // Stall counter + sign
  const counter = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.92, 0.9), woodMat);
  counter.position.set(0, 0.46, -0.35);
  counter.castShadow = true;
  g.add(counter);

  const board = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.9, 0.1),
    new THREE.MeshStandardMaterial({
      map: textures.makeSignTexture(`${townName.split(' ')[0].toUpperCase()} CHAI`, 'Hot Darjeeling Tea · Rest Stop', '#7a3322'),
      roughness: 0.46,
    })
  );
  board.position.set(0, 3.25, 0.95);
  g.add(board);

  // Warm lantern glow
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), new THREE.MeshBasicMaterial({ color: '#ffcf7a' }));
  bulb.position.set(0, 2.48, 0.35);
  g.add(bulb);
  const warmLight = new THREE.PointLight('#ffb963', 4.5, 16, 1.6);
  warmLight.position.set(0, 2.4, 0.5);
  g.add(warmLight);

  // Steaming tea kettle & cups
  const kettle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.18, 0.24, 10),
    new THREE.MeshStandardMaterial({ color: '#b8bec4', metalness: 0.9, roughness: 0.25 })
  );
  kettle.position.set(-0.7, 1.04, -0.35);
  g.add(kettle);

  const cupMat = new THREE.MeshStandardMaterial({ color: '#f2ece1', roughness: 0.3 });
  for (const cx of [-0.1, 0.35, 0.78]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.036, 0.095, 10), cupMat);
    cup.position.set(cx, 0.97, -0.2);
    g.add(cup);
  }

  // Waiting tea-seller + 2 chatting locals
  const seller = makeLocalPerson('#8f4b2c', '#e8c170');
  seller.position.set(-0.85, 0, -1.2);
  g.add(seller);

  const local1 = makeLocalPerson('#425948', '#c44536');
  local1.position.set(1.05, 0, 0.75);
  local1.rotation.y = -1.2;
  g.add(local1);

  // Stone base plinth extending deep into terrain
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 6.0, 3.4),
    new THREE.MeshStandardMaterial({ map: textures.stoneWall.map, roughness: 0.95 })
  );
  base.position.y = -3.0;
  g.add(base);

  return g;
}

export class DarjeelingTownBuilder {
  constructor(scene, road, textures) {
    this.group = new THREE.Group();
    this.bulbs = [];
    this.locals = [];
    this.flags = [];
    const rand = seededRand(2027);

    const lampPostMat = new THREE.MeshStandardMaterial({ color: '#24292f', metalness: 0.65, roughness: 0.42 });
    const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffcf80' });
    const curbMat = new THREE.MeshStandardMaterial({ color: '#787b7d', roughness: 0.9 });

    for (const zone of road.townZones || []) {
      const start = zone.startS;
      const end = zone.endS;

      // Dense Darjeeling bazaar rows on both sides of the winding town street
      for (let s = start; s < end; s += 16 + rand() * 8) {
        const smp = road.sampleAtDistance(s);
        const yawBase = Math.atan2(-smp.tangent.x, -smp.tangent.z);

        for (const side of [-1, 1]) {
          // Leave occasional scenic gaps on valley side to glimpse Kanchenjunga!
          if (side === -1 && rand() < 0.34) continue;

          const w = 5.4 + rand() * 3.8;
          const h = 4.6 + rand() * 4.4;
          const d = 4.4 + rand() * 2.2;
          const lat = side * (road.halfWidth + 4.0 + d * 0.45);
          const pos = road.worldTerrainPoint(s, lat);

          const signDef = SHOP_SIGNS[Math.floor(rand() * SHOP_SIGNS.length)];
          const facade = FACADES[Math.floor(rand() * FACADES.length)];
          const roof = ROOFS[Math.floor(rand() * ROOFS.length)];
          const shop = makeTownShop(textures, w, h, d, facade, roof, signDef);
          shop.position.copy(pos);
          // Face shopfront directly toward the road!
          shop.rotation.y = yawBase + (side === 1 ? -Math.PI * 0.5 : Math.PI * 0.5);
          this.group.add(shop);

          // Add local townspeople standing near shops
          if (rand() < 0.55) {
            const pPos = road.worldTerrainPoint(s + (rand() - 0.5) * 4, side * (road.halfWidth + 1.45));
            const person = makeLocalPerson(
              ['#7d3b46', '#3b5c49', '#5e4b3a', '#44586e', '#8c5233'][Math.floor(rand() * 5)],
              ['#e8b366', '#c44536', '#e6dfd3', '#6da384'][Math.floor(rand() * 4)]
            );
            person.position.copy(pPos);
            person.rotation.y = yawBase + (side === 1 ? -Math.PI * 0.5 : Math.PI * 0.5) + (rand() - 0.5) * 0.6;
            person.userData = { baseY: pPos.y, phase: rand() * Math.PI * 2 };
            this.group.add(person);
            this.locals.push(person);
          }
        }

        // Raised stone town sidewalk curb segments along road edges
        if (Math.floor(s) % 32 < 20) {
          for (const side of [-1, 1]) {
            const cp = smp.pos.clone().addScaledVector(smp.right, side * (road.halfWidth + 0.55));
            const curb = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.24, 14), curbMat);
            curb.position.set(cp.x, cp.y + 0.08, cp.z);
            curb.rotation.y = yawBase;
            this.group.add(curb);
          }
        }

        // Streetlamps & overhead bazaar string lights every ~42m
        if (Math.floor(s - start) % 42 < 18) {
          for (const side of [-1, 1]) {
            const lp = smp.pos.clone().addScaledVector(smp.right, side * (road.halfWidth + 1.0));
            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 5.4, 6), lampPostMat);
            pole.position.set(lp.x, lp.y + 2.5, lp.z);
            this.group.add(pole);

            const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), bulbMat);
            lamp.position.set(lp.x, lp.y + 5.2, lp.z);
            this.group.add(lamp);
          }

          // Overhead colorful prayer / bazaar bunting
          const span = (road.halfWidth + 1.1) * 2;
          const bGeo = new THREE.PlaneGeometry(span, 0.45, 10, 1);
          const posAttr = bGeo.attributes.position;
          for (let i = 0; i < posAttr.count; i++) {
            const n = posAttr.getX(i) / (span * 0.5);
            posAttr.setY(i, posAttr.getY(i) - (1 - n * n) * 0.55);
          }
          bGeo.computeVertexNormals();
          const banner = new THREE.Mesh(
            bGeo,
            new THREE.MeshStandardMaterial({ map: textures.prayerFlag, side: THREE.DoubleSide, roughness: 0.85 })
          );
          banner.position.copy(smp.pos);
          banner.position.y += 5.1;
          banner.rotation.y = yawBase;
          this.group.add(banner);
          this.flags.push({ mesh: banner, phase: s * 0.13 });
        }
      }

      // Cozy Exit Chai Stall waiting right where the player leaves the town!
      this.group.add(makeExitChaiStall(textures, road, zone.chaiStopS, zone.name));
    }

    scene.add(this.group);
  }

  update(time) {
    for (const fl of this.flags) {
      fl.mesh.rotation.x = Math.sin(time * 2.1 + fl.phase) * 0.06;
    }
    for (const loc of this.locals) {
      loc.position.y = loc.userData.baseY + Math.abs(Math.sin(time * 1.4 + loc.userData.phase)) * 0.025;
    }
  }
}
