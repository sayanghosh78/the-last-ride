import * as THREE from 'three';

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function configureTex(canvas, repeatX = 1, repeatY = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

export function createTextureLibrary() {
  const cache = {};

  // 1. Weathered Darjeeling mountain asphalt (diffuse + bump + roughness)
  const asphalt = (() => {
    const w = 512, h = 512;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const cb = makeCanvas(w, h);
    const bctx = cb.getContext('2d');
    const cr = makeCanvas(w, h);
    const rctx = cr.getContext('2d');
    const rand = seededRand(42);

    ctx.fillStyle = '#33363b';
    ctx.fillRect(0, 0, w, h);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, w, h);
    rctx.fillStyle = '#c8c8c8';
    rctx.fillRect(0, 0, w, h);

    // Aggregate speckles
    for (let i = 0; i < 16000; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const sz = rand() < 0.85 ? 1 : 2;
      const v = Math.floor(38 + rand() * 34);
      ctx.fillStyle = `rgb(${v},${v + 1},${v + 4})`;
      ctx.fillRect(x, y, sz, sz);
      const bv = Math.floor(90 + rand() * 80);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(x, y, sz, sz);
    }

    // Damp reflective rain patches along wheel tracks
    for (let i = 0; i < 24; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const rx = 28 + rand() * 68;
      const ry = 40 + rand() * 90;
      const grad = ctx.createRadialGradient(x, y, 4, x, y, Math.max(rx, ry));
      grad.addColorStop(0, 'rgba(20, 24, 30, 0.34)');
      grad.addColorStop(1, 'rgba(20, 24, 30, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      const rgrad = rctx.createRadialGradient(x, y, 4, x, y, Math.max(rx, ry));
      rgrad.addColorStop(0, 'rgba(52, 52, 52, 0.9)');
      rgrad.addColorStop(1, 'rgba(180, 180, 180, 0)');
      rctx.fillStyle = rgrad;
      rctx.beginPath();
      rctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      rctx.fill();
    }

    // Subtle mossy / gritty road edges
    const leftEdge = ctx.createLinearGradient(0, 0, 56, 0);
    leftEdge.addColorStop(0, 'rgba(64, 70, 48, 0.72)');
    leftEdge.addColorStop(1, 'rgba(64, 70, 48, 0)');
    ctx.fillStyle = leftEdge;
    ctx.fillRect(0, 0, 56, h);

    const rightEdge = ctx.createLinearGradient(w - 56, 0, w, 0);
    rightEdge.addColorStop(0, 'rgba(64, 70, 48, 0)');
    rightEdge.addColorStop(1, 'rgba(64, 70, 48, 0.72)');
    ctx.fillStyle = rightEdge;
    ctx.fillRect(w - 56, 0, 56, h);

    // Subtle worn white edge lines
    ctx.fillStyle = 'rgba(226, 224, 214, 0.76)';
    ctx.fillRect(28, 0, 8, h);
    ctx.fillRect(w - 36, 0, 8, h);

    // Dashed amber-yellow center line
    ctx.fillStyle = 'rgba(232, 183, 66, 0.85)';
    for (let y = 20; y < h; y += 128) {
      ctx.fillRect(w * 0.5 - 5, y, 10, 72);
    }

    // Slight cracks
    ctx.strokeStyle = 'rgba(18, 19, 22, 0.65)';
    ctx.lineWidth = 1.5;
    bctx.strokeStyle = '#303030';
    bctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      let cx = 60 + rand() * (w - 120);
      let cy = rand() * h;
      ctx.beginPath();
      bctx.beginPath();
      ctx.moveTo(cx, cy);
      bctx.moveTo(cx, cy);
      for (let s = 0; s < 10; s++) {
        cx += (rand() - 0.5) * 28;
        cy += rand() * 34;
        ctx.lineTo(cx, cy);
        bctx.lineTo(cx, cy);
      }
      ctx.stroke();
      bctx.stroke();
    }

    return {
      map: configureTex(c, 1, 1, true),
      bumpMap: configureTex(cb, 1, 1, false),
      roughnessMap: configureTex(cr, 1, 1, false),
    };
  })();

  // 2. Happy Valley Tea Estate MTB Trail (mud, red clay, slate cobbles, grass border)
  const trail = (() => {
    const w = 512, h = 512;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const cb = makeCanvas(w, h);
    const bctx = cb.getContext('2d');
    const cr = makeCanvas(w, h);
    const rctx = cr.getContext('2d');
    const rand = seededRand(137);

    ctx.fillStyle = '#5c4632';
    ctx.fillRect(0, 0, w, h);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, w, h);
    rctx.fillStyle = '#b4b4b4';
    rctx.fillRect(0, 0, w, h);

    // Grassy mossy shoulders
    for (const [x0, x1] of [[0, 108], [w - 108, w]]) {
      const g = ctx.createLinearGradient(x0, 0, x1, 0);
      if (x0 === 0) {
        g.addColorStop(0, 'rgba(42, 74, 34, 0.96)');
        g.addColorStop(1, 'rgba(42, 74, 34, 0)');
      } else {
        g.addColorStop(0, 'rgba(42, 74, 34, 0)');
        g.addColorStop(1, 'rgba(42, 74, 34, 0.96)');
      }
      ctx.fillStyle = g;
      ctx.fillRect(x0, 0, 108, h);
    }

    // Tire rut & damp mud sheen
    const rut = ctx.createLinearGradient(140, 0, w - 140, 0);
    rut.addColorStop(0, 'rgba(48, 34, 22, 0)');
    rut.addColorStop(0.5, 'rgba(46, 33, 21, 0.55)');
    rut.addColorStop(1, 'rgba(48, 34, 22, 0)');
    ctx.fillStyle = rut;
    ctx.fillRect(140, 0, w - 280, h);

    // Slate pebbles and organic grit
    for (let i = 0; i < 1100; i++) {
      const x = 60 + rand() * (w - 120);
      const y = rand() * h;
      const r = 2 + rand() * 8;
      const slate = rand() < 0.35;
      if (slate) {
        const v = Math.floor(85 + rand() * 50);
        ctx.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
        bctx.fillStyle = `rgb(${180 + Math.floor(rand() * 50)},${180 + Math.floor(rand() * 50)},${180 + Math.floor(rand() * 50)})`;
      } else {
        ctx.fillStyle = `rgb(${70 + Math.floor(rand() * 48)},${50 + Math.floor(rand() * 34)},${34 + Math.floor(rand() * 24)})`;
        bctx.fillStyle = `rgb(${80 + Math.floor(rand() * 80)},${80 + Math.floor(rand() * 80)},${80 + Math.floor(rand() * 80)})`;
      }
      ctx.beginPath();
      ctx.ellipse(x, y, r * 1.15, r * 0.78, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
      bctx.beginPath();
      bctx.ellipse(x, y, r * 1.15, r * 0.78, rand() * Math.PI, 0, Math.PI * 2);
      bctx.fill();
    }

    // Wet puddles
    for (let i = 0; i < 10; i++) {
      const x = 150 + rand() * (w - 300);
      const y = rand() * h;
      const r = 22 + rand() * 34;
      const rg = rctx.createRadialGradient(x, y, 2, x, y, r);
      rg.addColorStop(0, 'rgba(32,32,32,0.92)');
      rg.addColorStop(1, 'rgba(180,180,180,0)');
      rctx.fillStyle = rg;
      rctx.beginPath();
      rctx.ellipse(x, y, r, r * 1.5, 0, 0, Math.PI * 2);
      rctx.fill();
      ctx.fillStyle = 'rgba(28, 22, 16, 0.25)';
      ctx.beginPath();
      ctx.ellipse(x, y, r * 0.85, r * 1.25, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    return {
      map: configureTex(c, 1, 1, true),
      bumpMap: configureTex(cb, 1, 1, false),
      roughnessMap: configureTex(cr, 1, 1, false),
    };
  })();

  // 3. Terraced Darjeeling Tea Gardens / lush mountain slope
  const teaGarden = (() => {
    const w = 512, h = 512;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const cb = makeCanvas(w, h);
    const bctx = cb.getContext('2d');
    const rand = seededRand(88);

    ctx.fillStyle = '#2d4f28';
    ctx.fillRect(0, 0, w, h);
    bctx.fillStyle = '#707070';
    bctx.fillRect(0, 0, w, h);

    // Soft organic mossy slope & tea-garden canopy variation (no harsh geometric stripes!)
    for (let i = 0; i < 140; i++) {
      const cx = rand() * w;
      const cy = rand() * h;
      const rx = 28 + rand() * 76;
      const ry = 18 + rand() * 44;
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
      const bright = rand() > 0.42;
      grad.addColorStop(0, bright ? 'rgba(82, 134, 58, 0.34)' : 'rgba(26, 48, 26, 0.36)');
      grad.addColorStop(1, 'rgba(45, 79, 40, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine leaf texture clusters
    for (let i = 0; i < 6500; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const gVal = 72 + Math.floor(rand() * 88);
      const rVal = 30 + Math.floor(rand() * 44);
      const bVal = 20 + Math.floor(rand() * 28);
      ctx.fillStyle = `rgb(${rVal},${gVal},${bVal})`;
      ctx.fillRect(x, y, 2 + rand() * 3, 2 + rand() * 2);
      const bv = 90 + Math.floor(rand() * 140);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(x, y, 2, 2);
    }

    return {
      map: configureTex(c, 16, 16, true),
      bumpMap: configureTex(cb, 16, 16, false),
    };
  })();

  // 4. Mossy Himalayan Slate Retaining Wall
  const stoneWall = (() => {
    const w = 512, h = 256;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const cb = makeCanvas(w, h);
    const bctx = cb.getContext('2d');
    const rand = seededRand(515);

    ctx.fillStyle = '#2d312e';
    ctx.fillRect(0, 0, w, h);
    bctx.fillStyle = '#202020';
    bctx.fillRect(0, 0, w, h);

    const rows = 8;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      let x = (r % 2) * -32;
      while (x < w) {
        const bw = 42 + rand() * 46;
        const base = 76 + Math.floor(rand() * 52);
        const greenTint = Math.floor(rand() * 14);
        ctx.fillStyle = `rgb(${base - 2},${base + greenTint},${base - 6})`;
        ctx.fillRect(x + 2, r * rh + 2, bw - 4, rh - 4);
        // moss flecks
        if (rand() < 0.45) {
          ctx.fillStyle = `rgba(60, 88, 42, ${0.25 + rand() * 0.4})`;
          ctx.fillRect(x + 2, r * rh + 2, bw - 4, 5 + rand() * 8);
        }
        const bv = 135 + Math.floor(rand() * 85);
        bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        bctx.fillRect(x + 3, r * rh + 3, bw - 6, rh - 6);
        x += bw;
      }
    }

    return {
      map: configureTex(c, 4, 1, true),
      bumpMap: configureTex(cb, 4, 1, false),
    };
  })();

  // 5. Tibetan Prayer Flags (Lung Ta)
  const prayerFlag = (() => {
    const w = 512, h = 128;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const colors = ['#2b61b8', '#eceae1', '#c73a32', '#2f8249', '#e6b733'];
    const fw = w / 5;
    colors.forEach((col, i) => {
      const x = i * fw;
      ctx.fillStyle = col;
      ctx.fillRect(x + 3, 4, fw - 6, h - 10);
      // delicate print border + text lines
      ctx.strokeStyle = 'rgba(20,20,20,0.42)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 11, 12, fw - 22, h - 26);
      ctx.fillStyle = 'rgba(20,20,20,0.34)';
      for (let y = 26; y < h - 28; y += 11) {
        ctx.fillRect(x + 18, y, fw - 36, 3);
      }
      ctx.beginPath();
      ctx.arc(x + fw * 0.5, h * 0.48, 12, 0, Math.PI * 2);
      ctx.stroke();
    });
    // Rope across top
    ctx.fillStyle = '#5c4b36';
    ctx.fillRect(0, 0, w, 5);
    const tex = configureTex(c, 1, 1, true);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  })();

  // 6. Corrugated Roof
  const tinRoof = (() => {
    const w = 256, h = 256;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const cb = makeCanvas(w, h);
    const bctx = cb.getContext('2d');
    const rand = seededRand(99);
    for (let x = 0; x < w; x += 8) {
      const g = ctx.createLinearGradient(x, 0, x + 8, 0);
      g.addColorStop(0, '#5a6368');
      g.addColorStop(0.5, '#9ea7ac');
      g.addColorStop(1, '#4c5459');
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, 8, h);

      const bg = bctx.createLinearGradient(x, 0, x + 8, 0);
      bg.addColorStop(0, '#404040');
      bg.addColorStop(0.5, '#dedede');
      bg.addColorStop(1, '#404040');
      bctx.fillStyle = bg;
      bctx.fillRect(x, 0, 8, h);
    }
    // subtle rust streaks
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = `rgba(125, 64, 34, ${0.12 + rand() * 0.2})`;
      ctx.fillRect(rand() * w, rand() * h, 4 + rand() * 14, 18 + rand() * 64);
    }
    return {
      map: configureTex(c, 2, 2, true),
      bumpMap: configureTex(cb, 2, 2, false),
    };
  })();

  // 7. Monastery wall (crimson + gold Tibetan frieze)
  const monasteryWall = (() => {
    const w = 256, h = 256;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#8b2421';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(0, 0, w, 26);
    ctx.fillStyle = '#202b38';
    ctx.fillRect(0, 26, w, 16);
    ctx.fillStyle = '#f2e8cf';
    ctx.fillRect(0, 42, w, 8);
    // Ornamental circles
    for (let x = 16; x < w; x += 32) {
      ctx.fillStyle = '#f2d06b';
      ctx.beginPath();
      ctx.arc(x, 13, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    // subtle plaster mottling
    const rand = seededRand(77);
    for (let i = 0; i < 1200; i++) {
      ctx.fillStyle = `rgba(0,0,0,${rand() * 0.08})`;
      ctx.fillRect(rand() * w, 50 + rand() * 206, 3, 3);
    }
    return configureTex(c, 2, 1, true);
  })();

  // 8. Soft radial glow/smoke/mist sprite
  const glowSprite = (() => {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.28, 'rgba(255,255,255,0.58)');
    g.addColorStop(0.65, 'rgba(255,255,255,0.16)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  })();

  // 9. Tire tread bump
  const tireTread = (() => {
    const w = 128, h = 256;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#252525';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d8d8d8';
    ctx.lineWidth = 8;
    for (let y = 0; y < h; y += 28) {
      ctx.beginPath();
      ctx.moveTo(w * 0.5, y);
      ctx.lineTo(12, y + 16);
      ctx.moveTo(w * 0.5, y + 10);
      ctx.lineTo(w - 12, y + 26);
      ctx.stroke();
    }
    return configureTex(c, 1, 6, false);
  })();

  // 10. DHR Toy Train side texture
  const dhrTrainSide = (() => {
    const w = 512, h = 160;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#24588a'; // DHR heritage blue
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#efe4c8'; // cream window band
    ctx.fillRect(0, 30, w, 62);
    ctx.fillStyle = '#c89b3c'; // gold stripe
    ctx.fillRect(0, 92, w, 6);
    ctx.fillRect(0, 26, w, 4);
    // Windows
    for (let x = 22; x < w - 30; x += 68) {
      ctx.fillStyle = '#1b2c3b';
      ctx.fillRect(x, 40, 48, 42);
      ctx.fillStyle = 'rgba(255, 220, 170, 0.35)';
      ctx.fillRect(x + 4, 44, 16, 34);
    }
    // Lettering
    ctx.fillStyle = '#f2d37c';
    ctx.font = 'bold 26px serif';
    ctx.textAlign = 'center';
    ctx.fillText('D. H. R.   DARJEELING', w * 0.5, 134);
    return configureTex(c, 1, 1, true);
  })();

  // 11. Helper for crisp Darjeeling road signs
  function makeSignTexture(title, subtitle = '', bg = '#1e573b', fg = '#f7f3e4') {
    const c = makeCanvas(512, 220);
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 220);
    ctx.strokeStyle = fg;
    ctx.lineWidth = 10;
    ctx.strokeRect(14, 14, 484, 192);
    ctx.fillStyle = fg;
    ctx.font = 'bold 46px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, 256, subtitle ? 86 : 112);
    if (subtitle) {
      ctx.font = '600 28px Inter, sans-serif';
      ctx.fillStyle = 'rgba(247,243,228,0.88)';
      ctx.fillText(subtitle, 256, 146);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  // 12. Building facade texture generator
  function makeBuildingFacade(colorHex = '#d8cbb4', windows = 3, floors = 2) {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = colorHex;
    ctx.fillRect(0, 0, 256, 256);
    // stone plinth
    ctx.fillStyle = '#505250';
    ctx.fillRect(0, 206, 256, 50);
    // trim bands
    ctx.fillStyle = 'rgba(40,42,46,0.22)';
    for (let f = 0; f < floors; f++) {
      ctx.fillRect(0, f * (206 / floors), 256, 6);
    }
    // glowing warm windows
    const cellW = 256 / windows;
    const cellH = 190 / floors;
    for (let f = 0; f < floors; f++) {
      for (let i = 0; i < windows; i++) {
        const wx = i * cellW + cellW * 0.24;
        const wy = f * cellH + 22;
        const ww = cellW * 0.52;
        const wh = cellH * 0.54;
        ctx.fillStyle = '#2d3540';
        ctx.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
        const lit = ((f + i * 3) % 2 === 0);
        ctx.fillStyle = lit ? '#e8b976' : '#3a4a5a';
        ctx.fillRect(wx, wy, ww, wh);
        // mullions
        ctx.strokeStyle = '#252930';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(wx + ww * 0.5, wy);
        ctx.lineTo(wx + ww * 0.5, wy + wh);
        ctx.moveTo(wx, wy + wh * 0.5);
        ctx.lineTo(wx + ww, wy + wh * 0.5);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  Object.assign(cache, {
    asphalt,
    trail,
    teaGarden,
    stoneWall,
    prayerFlag,
    tinRoof,
    monasteryWall,
    glowSprite,
    tireTread,
    dhrTrainSide,
    makeSignTexture,
    makeBuildingFacade,
  });

  return cache;
}
