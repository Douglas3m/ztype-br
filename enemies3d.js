// Motor 3D de Malha Poligonal para Inimigos, Meteoros, Mísseis e Chefes do ZTYPE BR
// Renderiza todos os adversários em 3D verdadeiro com rotação, iluminação direcional e dano progressivo em chefes.
window.ZTypeEnemies3D = (() => {
  function hexToRgb(hex) {
    if (!hex || typeof hex !== 'string') return { r: 255, g: 90, b: 120 };
    const clean = hex.replace('#', '').trim();
    if (clean.length === 6) {
      return {
        r: parseInt(clean.slice(0, 2), 16) || 0,
        g: parseInt(clean.slice(2, 4), 16) || 0,
        b: parseInt(clean.slice(4, 6), 16) || 0
      };
    }
    return { r: 255, g: 90, b: 120 };
  }

  function shade(hex, intensity, spec = 0, flash = 0) {
    const { r, g, b } = hexToRgb(hex);
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const f = Math.min(1, flash * 3.5);
    const rr = clamp(r * intensity + 255 * (spec + f * 0.65));
    const gg = clamp(g * intensity + 255 * (spec + f * 0.65));
    const bb = clamp(b * intensity + 255 * (spec + f * 0.65));
    return `rgb(${rr},${gg},${bb})`;
  }

  function rotate3D(p, rx, ry, rz) {
    let [x, y, z] = p;
    // Roll (Y)
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    x = x1; z = z1;
    // Pitch (X)
    const cx = Math.cos(rx), sx = Math.sin(rx);
    const y1 = y * cx - z * sx;
    const z2 = y * sx + z * cx;
    y = y1; z = z2;
    // Yaw / Heading (Z)
    const cz = Math.cos(rz), sz = Math.sin(rz);
    return [x * cz - y * sz, x * sz + y * cz, z];
  }

  // Malha de Octaedro / Rocha Irregular para Meteoros 3D giratórios
  const METEOR_VERTS = [
    [0, -1.05, 0.15],
    [0.95, -0.25, 0.45],
    [0.72, 0.82, -0.35],
    [-0.85, 0.72, 0.42],
    [-0.98, -0.32, -0.28],
    [0.12, 0.1, 1.02],
    [-0.14, -0.08, -0.98]
  ];
  const METEOR_FACES = [
    [0, 1, 5], [1, 2, 5], [2, 3, 5], [3, 4, 5], [4, 0, 5],
    [0, 6, 1], [1, 6, 2], [2, 6, 3], [3, 6, 4], [4, 6, 0]
  ];

  function renderMesh(ctx, x, y, verts, faces, rot, palette, flash = 0, scale = 1) {
    const fov = 260;
    const light = [-0.42, -0.55, 0.72];

    const proj = verts.map((v) => {
      const r = rotate3D([v[0] * scale, v[1] * scale, v[2] * scale], rot[0], rot[1], rot[2]);
      const d = fov / (fov - r[2]);
      return { x: x + r[0] * d, y: y + r[1] * d, rx: r[0], ry: r[1], rz: r[2] };
    });

    const list = [];
    for (const f of faces) {
      const idx = f.idx || f;
      const mat = f.mat || 'hull';
      const a = proj[idx[0]], b = proj[idx[1]], c = proj[idx[2]];

      const ux = b.rx - a.rx, uy = b.ry - a.ry, uz = b.rz - a.rz;
      const vx = c.rx - a.rx, vy = c.ry - a.ry, vz = c.rz - a.rz;
      let nx = uy * vz - uz * vy;
      let ny = uz * vx - ux * vz;
      let nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len; ny /= len; nz /= len;

      if (!f.doubleSided && nz < -0.14) continue;

      const dot = Math.max(0, nx * light[0] + ny * light[1] + Math.abs(nz) * light[2]);
      const intensity = Math.min(1.3, (mat === 'core' ? 0.62 : 0.34) + dot * 0.82);
      const spec = mat === 'core' ? Math.pow(dot, 6) * 0.75 : Math.pow(dot, 10) * 0.25;
      const baseHex = mat === 'core' ? palette.core : mat === 'accent' ? palette.accent : palette.hull;

      list.push({
        pts: [a, b, c],
        avgZ: (a.rz + b.rz + c.rz) / 3,
        fill: shade(baseHex, intensity, spec, flash),
        stroke: mat === 'accent' || mat === 'core' ? palette.accent : shade(palette.accent, 0.55)
      });
    }

    list.sort((a, b) => a.avgZ - b.avgZ);
    ctx.save();
    for (const item of list) {
      ctx.beginPath();
      ctx.moveTo(item.pts[0].x, item.pts[0].y);
      ctx.lineTo(item.pts[1].x, item.pts[1].y);
      ctx.lineTo(item.pts[2].x, item.pts[2].y);
      ctx.closePath();
      ctx.fillStyle = item.fill;
      ctx.fill();
      ctx.strokeStyle = item.stroke;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Cache de malhas 3D de inimigos e chefes — elimina alocação de geometria por frame!
  const fighterCache = new Map();
  const bossCache = new Map();

  function getCachedFighterMesh(r, wide) {
    const key = `${Math.round(r)}_${wide ? 1 : 0}`;
    let m = fighterCache.get(key);
    if (!m) {
      m = buildFighterMesh(r, wide);
      fighterCache.set(key, m);
    }
    return m;
  }

  function getCachedBossMesh(r, phasesRatio) {
    const bucket = phasesRatio > 0.66 ? 3 : phasesRatio > 0.34 ? 2 : 1;
    const key = `${Math.round(r)}_${bucket}`;
    let m = bossCache.get(key);
    if (!m) {
      m = buildBossMesh(r, phasesRatio);
      bossCache.set(key, m);
    }
    return m;
  }

  function buildFighterMesh(r, wide = false) {
    const w = wide ? r * 1.25 : r * 0.98;
    const h = r * 1.15;
    const zTop = r * 0.42;
    const zBot = -r * 0.25;
    const verts = [
      [0, h, 0],               // 0: nariz apontando para baixo (+Y)
      [0, -h * 0.75, zTop],    // 1: dorso traseiro
      [0, 0, zTop * 1.15],     // 2: cabine topo
      [0, -h * 0.85, 0],       // 3: cauda
      [0, 0, zBot],            // 4: barriga
      [w * 0.42, -h * 0.1, 0], // 5: fuselagem dir
      [-w * 0.42, -h * 0.1, 0],// 6: fuselagem esq
      [w, -h * 0.55, -r * 0.12],  // 7: ponta asa dir
      [-w, -h * 0.55, -r * 0.12]  // 8: ponta asa esq
    ];
    const faces = [
      { idx: [0, 2, 5], mat: 'hull' },
      { idx: [0, 6, 2], mat: 'hull' },
      { idx: [2, 1, 5], mat: 'core' },
      { idx: [2, 6, 1], mat: 'core' },
      { idx: [1, 3, 5], mat: 'hull' },
      { idx: [1, 6, 3], mat: 'hull' },
      { idx: [5, 7, 0], mat: 'accent', doubleSided: true },
      { idx: [6, 0, 8], mat: 'accent', doubleSided: true },
      { idx: [5, 3, 7], mat: 'hull', doubleSided: true },
      { idx: [6, 8, 3], mat: 'hull', doubleSided: true },
      { idx: [0, 5, 4], mat: 'hull' },
      { idx: [0, 4, 6], mat: 'hull' }
    ];
    return { verts, faces };
  }

  function buildBossMesh(r, phasesRatio) {
    // Chefe colossal 3D com asas blindadas que QUEBRAM conforme phasesRatio cai!
    const verts = [
      [0, r * 1.05, 0.2],        // 0: proa central
      [0, -r * 0.85, r * 0.38],  // 1: dorso traseiro
      [0, 0, r * 0.58],          // 2: núcleo/ponte central
      [0, -r * 0.92, -r * 0.1],  // 3: popa
      [r * 0.55, r * 0.15, 0.1], // 4: casco dir
      [-r * 0.55, r * 0.15, 0.1],// 5: casco esq
      [r * 0.62, -r * 0.68, 0],  // 6: traseira dir
      [-r * 0.62, -r * 0.68, 0], // 7: traseira esq
      [0, 0, -r * 0.35]          // 8: barriga
    ];
    const faces = [
      { idx: [0, 2, 4], mat: 'hull' },
      { idx: [0, 5, 2], mat: 'hull' },
      { idx: [2, 6, 4], mat: 'core' },
      { idx: [2, 5, 7], mat: 'core' },
      { idx: [2, 1, 6], mat: 'hull' },
      { idx: [2, 7, 1], mat: 'hull' },
      { idx: [1, 3, 6], mat: 'accent' },
      { idx: [1, 7, 3], mat: 'accent' },
      { idx: [0, 4, 8], mat: 'hull' },
      { idx: [0, 8, 5], mat: 'hull' }
    ];

    // Asa blindada direita (quebra quando vida < 66%)
    if (phasesRatio > 0.34) {
      const b = verts.length;
      verts.push(
        [r * 0.5, r * 0.1, r * 0.12],
        [r * 1.48, -r * 0.25, -r * 0.15],
        [r * 1.28, -r * 0.78, r * 0.05],
        [r * 0.58, -r * 0.68, r * 0.1]
      );
      faces.push(
        { idx: [b, b + 1, b + 2], mat: 'accent', doubleSided: true },
        { idx: [b, b + 2, b + 3], mat: 'hull', doubleSided: true }
      );
    }

    // Asa blindada esquerda (quebra quando vida < 34%)
    if (phasesRatio > 0.66) {
      const b = verts.length;
      verts.push(
        [-r * 0.5, r * 0.1, r * 0.12],
        [-r * 1.48, -r * 0.25, -r * 0.15],
        [-r * 1.28, -r * 0.78, r * 0.05],
        [-r * 0.58, -r * 0.68, r * 0.1]
      );
      faces.push(
        { idx: [b, b + 2, b + 1], mat: 'accent', doubleSided: true },
        { idx: [b, b + 3, b + 2], mat: 'hull', doubleSided: true }
      );
    }

    return { verts, faces };
  }

  function drawEnemy3D(ctx, e, isLocked, time = 0) {
    const flash = e.hitFlash || 0;
    const r = e.radius || 20;

    // Halo de alvo travado
    if (isLocked) {
      ctx.save();
      ctx.strokeStyle = '#ff9f1c';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.arc(e.x, e.y, r + 9 + Math.sin(time * 8) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Indicador de Convergência (Onda 20+)
    if (e.willConverge && !e.convergedOnce) {
      ctx.save();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.72)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(e.x, e.y, r + 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (e.type === 'meteor') {
      const rx = time * 1.9 + (e.id || 0);
      const ry = time * 2.4 + (e.id || 0) * 0.7;
      const rz = time * 1.2;
      renderMesh(
        ctx,
        e.x,
        e.y,
        METEOR_VERTS,
        METEOR_FACES,
        [rx, ry, rz],
        { hull: '#78716c', accent: '#f97316', core: '#fb923c' },
        flash,
        r * 0.95
      );
      return;
    }

    if (e.type === 'treasure') {
      const mesh = getCachedFighterMesh(r, true);
      renderMesh(
        ctx,
        e.x,
        e.y,
        mesh.verts,
        mesh.faces,
        [0.25, time * 2.8, Math.sin(time * 2) * 0.25],
        { hull: '#eab308', accent: '#fef08a', core: '#ffffff' },
        flash,
        1
      );
      return;
    }

    if (e.type === 'missile') {
      const ang = Math.atan2(e.vy || 1, e.vx || 0) - Math.PI / 2;
      const mesh = getCachedFighterMesh(r * 0.85, false);
      renderMesh(
        ctx,
        e.x,
        e.y,
        mesh.verts,
        mesh.faces,
        [0.2, time * 5.2, ang],
        { hull: '#f43f5e', accent: '#fde047', core: '#ffffff' },
        flash,
        1
      );
      return;
    }

    if (e.type === 'boss') {
      const ratio = e.phasesTotal > 0 ? e.phasesRemaining / e.phasesTotal : 1;
      const mesh = getCachedBossMesh(r * 0.92, ratio);
      const roll = Math.sin(time * 1.4) * 0.24;
      const pitch = 0.28 + Math.cos(time * 1.1) * 0.08;
      renderMesh(
        ctx,
        e.x,
        e.y,
        mesh.verts,
        mesh.faces,
        [pitch, roll, 0],
        { hull: '#7f1d1d', accent: '#ff3b6b', core: '#fde047' },
        flash,
        1
      );
      // Núcleo energético pulsante no centro do Chefe
      ctx.save();
      const g = ctx.createRadialGradient(e.x, e.y, 2, e.x, e.y, r * 0.34);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.5, '#ff3b6b');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(e.x, e.y, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    // Caça, Cruzador ou Fragata em 3D
    const wide = e.type === 'frigate' || e.type === 'cruiser';
    const mesh = getCachedFighterMesh(r * (e.type === 'frigate' ? 1.05 : 0.92), wide);
    const roll = Math.sin(time * 2.5 + (e.id || 0)) * 0.34;
    const palette =
      e.type === 'frigate'
        ? { hull: '#581c87', accent: '#c084fc', core: '#f0abfc' }
        : e.type === 'cruiser'
          ? { hull: '#9a3412', accent: '#fb923c', core: '#fde047' }
          : { hull: '#1e3a5f', accent: e.color || '#38f2ff', core: '#e0f2fe' };

    renderMesh(ctx, e.x, e.y, mesh.verts, mesh.faces, [0.22, roll, 0], palette, flash, 1);
  }

  return {
    drawEnemy3D
  };
})();
