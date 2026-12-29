// Motor 3D de Malha Poligonal em Tempo Real para Naves do ZTYPE BR
// Renderiza a Nave do Jogador e a Nave Aliada em 3D verdadeiro (com rolagem, inclinação, iluminação direcional e reflexo especular)
// Camada 100% independente e segura: funciona em qualquer Canvas 2D sem WebGL e sem quebrar o renderer existente.
window.ZTypeShip3D = (() => {
  // Paletas de cores pré-definidas (12 estilos + cor personalizada ilimitada)
  const PRESET_SKINS = {
    cyan:     { label: '🔷 Ciano',      hull: '#94a3b8', accent: '#38f2ff', canopy: '#0ea5e9' },
    phoenix:  { label: '🔥 Fênix',      hull: '#fb923c', accent: '#fde047', canopy: '#ea580c' },
    crimson:  { label: '♦️ Carmesim',   hull: '#f43f5e', accent: '#fda4af', canopy: '#9f1239' },
    emerald:  { label: '💚 Esmeralda',  hull: '#34d399', accent: '#a7f3d0', canopy: '#047857' },
    amethyst: { label: '🔮 Ametista',   hull: '#a855f7', accent: '#e9d5ff', canopy: '#6b21a8' },
    gold:     { label: '👑 Ouro Solar', hull: '#eab308', accent: '#fef08a', canopy: '#a16207' },
    obsidian: { label: '🖤 Obsidiana',  hull: '#334155', accent: '#22d3ee', canopy: '#0f172a' },
    arctic:   { label: '❄️ Ártico',     hull: '#e2e8f0', accent: '#7dd3fc', canopy: '#0284c7' },
    plasma:   { label: '💗 Plasma',     hull: '#ec4899', accent: '#f9a8d4', canopy: '#be185d' },
    cobalt:   { label: '🌌 Cobalto',    hull: '#3b82f6', accent: '#93c5fd', canopy: '#1d4ed8' },
    venom:    { label: '🧪 Veneno',     hull: '#84cc16', accent: '#d9f99d', canopy: '#3f6212' },
    prism:    { label: '🌈 Prismática', hull: '#38f2ff', accent: '#fde047', canopy: '#c084fc', rainbow: true }
  };

  function hexToRgb(hex) {
    if (!hex || typeof hex !== 'string') return { r: 148, g: 163, b: 184 };
    const clean = hex.replace('#', '').trim();
    if (clean.length === 3) {
      return {
        r: parseInt(clean[0] + clean[0], 16) || 0,
        g: parseInt(clean[1] + clean[1], 16) || 0,
        b: parseInt(clean[2] + clean[2], 16) || 0
      };
    }
    if (clean.length === 6) {
      return {
        r: parseInt(clean.slice(0, 2), 16) || 0,
        g: parseInt(clean.slice(2, 4), 16) || 0,
        b: parseInt(clean.slice(4, 6), 16) || 0
      };
    }
    return { r: 148, g: 163, b: 184 };
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s /= 100;
    l /= 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    const toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        default: h = (r - g) / d + 4; break;
      }
      h *= 60;
    }
    return { h, s: s * 100, l: l * 100 };
  }

  function complementaryHex(hex) {
    const { r, g, b } = hexToRgb(hex);
    const hsl = rgbToHsl(r, g, b);
    return hslToHex((hsl.h + 150) % 360, Math.max(55, hsl.s), Math.min(68, Math.max(42, hsl.l)));
  }

  function shadeColor(hex, intensity, specular = 0) {
    const { r, g, b } = hexToRgb(hex);
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const rr = clamp(r * intensity + 255 * specular);
    const gg = clamp(g * intensity + 255 * specular);
    const bb = clamp(b * intensity + 255 * specular);
    return `rgb(${rr},${gg},${bb})`;
  }

  // Cache de malhas 3D por (form, isWingman) — ZERO realocação de geometria por frame!
  const meshCache = new Map();

  function getCachedShipMesh(shipForm, isWingman) {
    const key = `${Math.max(1, Math.min(8, shipForm))}_${isWingman ? 1 : 0}`;
    let cached = meshCache.get(key);
    if (!cached) {
      cached = buildShipMesh(shipForm, isWingman);
      meshCache.set(key, cached);
    }
    return cached;
  }

  // Constrói malha 3D paramétrica com 8 TRANSFORMAÇÕES ÉPICAS conforme o poder da nave (1 a 8)
  // Sistema de coordenadas local da nave:
  // X: direita (+) / esquerda (-)
  // Y: traseira (+) / nariz (-)
  // Z: cima / dorso (+) / barriga (-)
  function buildShipMesh(shipForm, isWingman) {
    const form = Math.max(1, Math.min(8, shipForm));
    const scale = isWingman ? 0.92 : 1.0;
    const noseY = (-25 - Math.min(form, 6) * 2.4 - (form >= 7 ? 3 : 0)) * scale;
    const tailY = (15 + Math.min(form, 6) * 1.4) * scale;
    const wingSpan = (17 + Math.min(form, 5) * 3.8 + (form >= 6 ? (form - 5) * 2.8 : 0)) * scale;
    const spineZ = (7.2 + Math.min(form, 6) * 0.75) * scale;
    const bellyZ = (-4.5 - Math.min(form, 6) * 0.4) * scale;
    const midY = -3 * scale;
    const bodyW = (6.8 + Math.min(form, 6) * 0.65) * scale;

    const verts = [
      // 0: Nariz
      [0, noseY, 0.5],
      // 1: Dorso central frontal
      [0, noseY * 0.45, spineZ],
      // 2: Dorso central traseiro
      [0, tailY * 0.78, spineZ * 0.78],
      // 3: Cauda central
      [0, tailY, 0],
      // 4: Barriga central
      [0, midY, bellyZ],
      // 5: Lateral direita da fuselagem
      [bodyW, midY + 2, 1.2],
      // 6: Lateral esquerda da fuselagem
      [-bodyW, midY + 2, 1.2],
      // 7: Ponta da asa direita
      [wingSpan, tailY * 0.68, -1.6],
      // 8: Ponta da asa esquerda
      [-wingSpan, tailY * 0.68, -1.6],
      // 9: Bordo de fuga interno direito
      [bodyW * 1.15, tailY * 0.85, -0.5],
      // 10: Bordo de fuga interno esquerdo
      [-bodyW * 1.15, tailY * 0.85, -0.5],
      // 11: Cabine topo
      [0, noseY * 0.25, spineZ * 1.28],
      // 12: Cabine direita
      [bodyW * 0.46, midY * 0.8, spineZ * 0.72],
      // 13: Cabine esquerda
      [-bodyW * 0.46, midY * 0.8, spineZ * 0.72],
      // 14: Cabine trás
      [0, midY + 7 * scale, spineZ * 0.88]
    ];

    // Faces: [indices, material: 'hull' | 'canopy' | 'accent' | 'wing']
    const faces = [
      // Nariz superior
      { idx: [0, 5, 1], mat: 'hull' },
      { idx: [0, 1, 6], mat: 'hull' },
      // Dorso principal
      { idx: [1, 5, 2], mat: 'hull' },
      { idx: [1, 2, 6], mat: 'hull' },
      // Cauda superior
      { idx: [2, 5, 9], mat: 'hull' },
      { idx: [2, 9, 3], mat: 'hull' },
      { idx: [2, 10, 6], mat: 'hull' },
      { idx: [2, 3, 10], mat: 'hull' },
      // Asas principais (com leve diedro 3D)
      { idx: [5, 7, 9], mat: 'wing' },
      { idx: [6, 10, 8], mat: 'wing' },
      { idx: [0, 7, 5], mat: 'accent' },
      { idx: [0, 6, 8], mat: 'accent' },
      // Barriga / casco inferior
      { idx: [0, 4, 5], mat: 'hull' },
      { idx: [0, 6, 4], mat: 'hull' },
      { idx: [4, 9, 5], mat: 'hull' },
      { idx: [4, 6, 10], mat: 'hull' },
      { idx: [4, 3, 9], mat: 'hull' },
      { idx: [4, 10, 3], mat: 'hull' },
      // Cabine 3D facetada
      { idx: [0, 12, 11], mat: 'canopy' },
      { idx: [0, 11, 13], mat: 'canopy' },
      { idx: [11, 12, 14], mat: 'canopy' },
      { idx: [11, 14, 13], mat: 'canopy' }
    ];

    // Forma 2+: Leme dorsal 3D + estabilizadores
    if (shipForm >= 2) {
      const finBase = verts.length;
      verts.push(
        [0, tailY * 0.2, spineZ * 0.85],
        [0, tailY * 0.92, spineZ * 1.95],
        [0, tailY * 0.95, spineZ * 0.4]
      );
      faces.push(
        { idx: [finBase, finBase + 1, finBase + 2], mat: 'accent', doubleSided: true }
      );
    }

    // Forma 3+: Asas canard dianteiras 3D
    if (shipForm >= 3) {
      const cBase = verts.length;
      const cw = wingSpan * 0.65;
      verts.push(
        [bodyW * 0.7, noseY * 0.52, 0.4],
        [cw, noseY * 0.25, 2.2],
        [bodyW * 0.9, noseY * 0.12, 0.6],
        [-bodyW * 0.7, noseY * 0.52, 0.4],
        [-cw, noseY * 0.25, 2.2],
        [-bodyW * 0.9, noseY * 0.12, 0.6]
      );
      faces.push(
        { idx: [cBase, cBase + 1, cBase + 2], mat: 'accent', doubleSided: true },
        { idx: [cBase + 3, cBase + 5, cBase + 4], mat: 'accent', doubleSided: true }
      );
    }

    // Forma 4+: Pods de armas 3D nas pontas das asas
    if (form >= 4) {
      for (const side of [1, -1]) {
        const px = side * (wingSpan * 0.88);
        const start = verts.length;
        verts.push(
          [px, noseY * 0.35, 1.5],
          [px + side * 3.5, tailY * 0.55, 0],
          [px - side * 2.5, tailY * 0.55, 0],
          [px, tailY * 0.55, 4.2]
        );
        faces.push(
          { idx: [start, start + 1, start + 3], mat: 'accent', doubleSided: true },
          { idx: [start, start + 3, start + 2], mat: 'wing', doubleSided: true }
        );
      }
    }

    // Forma 5+: Asas duplas escalonadas em X (elevação superior + inferior)
    if (form >= 5) {
      for (const side of [1, -1]) {
        const start = verts.length;
        verts.push(
          [side * bodyW * 0.85, midY - 2, spineZ * 0.65],
          [side * wingSpan * 1.12, tailY * 0.35, spineZ * 1.15],
          [side * wingSpan * 0.92, tailY * 0.92, spineZ * 0.55]
        );
        faces.push(
          { idx: [start, start + 1, start + 2], mat: 'wing', doubleSided: true }
        );
      }
    }

    // Forma 6+: Lâminas de energia dianteiras (espigões de plasma avançados)
    if (form >= 6) {
      for (const side of [1, -1]) {
        const start = verts.length;
        verts.push(
          [side * bodyW * 1.35, noseY * 1.18, 1.2],
          [side * bodyW * 1.85, midY + 4, 2.5],
          [side * bodyW * 0.95, midY + 4, -0.5]
        );
        faces.push(
          { idx: [start, start + 1, start + 2], mat: 'accent', doubleSided: true }
        );
      }
    }

    // Forma 7+: Asas em leque traseiras (Arcanjo Hipernova)
    if (form >= 7) {
      for (const side of [1, -1]) {
        const start = verts.length;
        verts.push(
          [side * bodyW * 0.5, tailY * 0.6, spineZ * 0.9],
          [side * wingSpan * 1.24, tailY * 0.05, spineZ * 1.45],
          [side * wingSpan * 1.05, tailY * 1.12, spineZ * 0.2]
        );
        faces.push(
          { idx: [start, start + 1, start + 2], mat: 'accent', doubleSided: true }
        );
      }
    }

    // Forma 8: Coroa Quântica dorsal (Titã Quântico Supremo)
    if (form >= 8) {
      const start = verts.length;
      verts.push(
        [0, noseY * 0.85, spineZ * 1.75],
        [bodyW * 1.1, midY + 3, spineZ * 1.5],
        [-bodyW * 1.1, midY + 3, spineZ * 1.5],
        [0, tailY * 0.7, spineZ * 2.1]
      );
      faces.push(
        { idx: [start, start + 1, start + 3], mat: 'canopy', doubleSided: true },
        { idx: [start, start + 3, start + 2], mat: 'canopy', doubleSided: true }
      );
    }

    return { verts, faces, scale, tailY, noseY, wingSpan, form };
  }

  function rotatePoint(p, rx, ry, rz) {
    let [x, y, z] = p;

    // Roll em torno do eixo Y (inclinação lateral ao mover esquerda/direita!)
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    x = x1; z = z1;

    // Pitch em torno do eixo X (inclinação frontal/traseira ao acelerar)
    const cx = Math.cos(rx), sx = Math.sin(rx);
    const y1 = y * cx - z * sx;
    const z2 = y * sx + z * cx;
    y = y1; z = z2;

    // Rotação 2D da direção de mira (Z)
    const cz = Math.cos(rz), sz = Math.sin(rz);
    const x2 = x * cz - y * sz;
    const y2 = x * sz + y * cz;

    return [x2, y2, z];
  }

  function drawShip3D(ctx, opts) {
    const {
      x,
      y,
      angle,
      vx = 0,
      vy = 0,
      shipForm = 1,
      skinId = 'cyan',
      customColors = null,
      tierColor = '#38f2ff',
      echoActive = false,
      beamReady = false,
      isWingman = false,
      wingmanColorMode = 'complement', // 'mirror' | 'complement' | 'gold'
      time = 0
    } = opts;

    // Resolve paleta de cores (presets + prismático + custom RGB + modo da nave aliada)
    const preset = PRESET_SKINS[skinId] || PRESET_SKINS.cyan;
    let hullHex = customColors?.hull || preset.hull;
    let accentHex = customColors?.accent || preset.accent;
    let canopyHex = customColors?.canopy || preset.canopy;

    if (preset.rainbow && !customColors?.useCustom) {
      const baseHue = (time * 95) % 360;
      hullHex = hslToHex(baseHue, 82, 58);
      accentHex = hslToHex((baseHue + 60) % 360, 95, 68);
      canopyHex = hslToHex((baseHue + 180) % 360, 85, 52);
    }

    if (isWingman) {
      if (wingmanColorMode === 'complement') {
        hullHex = complementaryHex(hullHex);
        accentHex = complementaryHex(accentHex);
      } else if (wingmanColorMode === 'gold') {
        hullHex = '#eab308';
        accentHex = '#fef08a';
        canopyHex = '#38bdf8';
      }
    }

    if (echoActive) {
      accentHex = '#fde047';
    }

    const mesh = getCachedShipMesh(shipForm, isWingman);

    // Inclinação 3D dinâmica baseada na velocidade e flutuação espacial
    const roll = Math.max(-0.62, Math.min(0.62, (vx / 350) * 0.55)) + Math.sin(time * 2.2 + (isWingman ? 1.8 : 0)) * 0.08;
    const pitch = Math.max(-0.32, Math.min(0.32, (vy / 350) * 0.28)) + 0.16;
    const heading = angle + Math.PI / 2;

    // Transforma vértices e projeta em perspectiva
    const fov = 260;
    const projected = mesh.verts.map((v) => {
      const r = rotatePoint(v, pitch, roll, heading);
      const depth = fov / (fov - r[2]);
      return {
        x: x + r[0] * depth,
        y: y + r[1] * depth,
        rx: r[0],
        ry: r[1],
        rz: r[2]
      };
    });

    // Direção de luz 3D (topo-esquerda-frente)
    const light = [-0.42, -0.52, 0.74];

    // Desenha propulsores 3D sem criar LinearGradient por frame (camada externa + núcleo branco!)
    const thrusterOffsets =
      mesh.form >= 8 ? [-18 * mesh.scale, -9 * mesh.scale, 0, 9 * mesh.scale, 18 * mesh.scale] :
      mesh.form >= 5 ? [-15 * mesh.scale, -6 * mesh.scale, 6 * mesh.scale, 15 * mesh.scale] :
      mesh.form >= 3 ? [-10 * mesh.scale, 0, 10 * mesh.scale] :
      mesh.form === 2 ? [-6.5 * mesh.scale, 6.5 * mesh.scale] : [0];
    const flameLen = (15 + Math.min(mesh.form, 8) * 3.0 + Math.random() * 6) * mesh.scale;
    ctx.save();
    ctx.lineCap = 'round';
    const flameCol = echoActive ? '#fde047' : accentHex;
    for (let i = 0; i < thrusterOffsets.length; i++) {
      const tx = thrusterOffsets[i];
      const pBase = rotatePoint([tx, mesh.tailY - 1, 0], pitch, roll, heading);
      const pTip = rotatePoint([tx, mesh.tailY + flameLen, -1], pitch, roll, heading);
      const d1 = fov / (fov - pBase[2]);
      const d2 = fov / (fov - pTip[2]);
      const bx = x + pBase[0] * d1;
      const by = y + pBase[1] * d1;
      const ex = x + pTip[0] * d2;
      const ey = y + pTip[1] * d2;

      ctx.strokeStyle = flameCol;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 6.5 * mesh.scale;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.globalAlpha = 0.92;
      ctx.lineWidth = 2.6 * mesh.scale;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + (ex - bx) * 0.55, by + (ey - by) * 0.55);
      ctx.stroke();
    }
    ctx.restore();

    // Aura de carga no bico quando Wave Beam >= 80%
    if (beamReady && !isWingman) {
      const pNose = projected[0];
      ctx.save();
      const bg = ctx.createRadialGradient(pNose.x, pNose.y, 2, pNose.x, pNose.y, 18);
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(0.5, '#ff9f1c');
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(pNose.x, pNose.y, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Calcula normais 3D, iluminação e ordena faces por profundidade (Painter's Algorithm)
    const renderList = [];
    for (const f of mesh.faces) {
      const a = projected[f.idx[0]];
      const b = projected[f.idx[1]];
      const c = projected[f.idx[2]];

      // Vetores da face em espaço 3D rotacionado
      const ux = b.rx - a.rx, uy = b.ry - a.ry, uz = b.rz - a.rz;
      const vx1 = c.rx - a.rx, vy1 = c.ry - a.ry, vz1 = c.rz - a.rz;
      let nx = uy * vz1 - uz * vy1;
      let ny = uz * vx1 - ux * vz1;
      let nz = ux * vy1 - uy * vx1;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      nx /= nLen; ny /= nLen; nz /= nLen;

      // Backface culling (pula faces viradas para trás, exceto lemes/canards)
      if (!f.doubleSided && nz < -0.12) continue;

      const dot = Math.max(0, nx * light[0] + ny * light[1] + Math.abs(nz) * light[2]);
      const ambient = f.mat === 'accent' ? 0.55 : f.mat === 'canopy' ? 0.48 : 0.34;
      const intensity = Math.min(1.35, ambient + dot * 0.85);
      const spec = f.mat === 'canopy' ? Math.pow(Math.max(0, dot), 6) * 0.72 : Math.pow(Math.max(0, dot), 10) * 0.25;

      let baseHex = hullHex;
      if (f.mat === 'canopy') baseHex = canopyHex;
      else if (f.mat === 'accent') baseHex = accentHex;
      else if (f.mat === 'wing') baseHex = hullHex;

      const avgZ = (a.rz + b.rz + c.rz) / 3;
      renderList.push({
        pts: [a, b, c],
        avgZ,
        fill: shadeColor(baseHex, intensity, spec),
        stroke: f.mat === 'accent' ? accentHex : shadeColor(accentHex, 0.55),
        isAccent: f.mat === 'accent'
      });
    }

    renderList.sort((a, b) => a.avgZ - b.avgZ);

    ctx.save();
    for (const face of renderList) {
      ctx.beginPath();
      ctx.moveTo(face.pts[0].x, face.pts[0].y);
      ctx.lineTo(face.pts[1].x, face.pts[1].y);
      ctx.lineTo(face.pts[2].x, face.pts[2].y);
      ctx.closePath();
      ctx.fillStyle = face.fill;
      ctx.fill();
      ctx.strokeStyle = face.stroke;
      ctx.lineWidth = face.isAccent ? 1.35 : 0.85;
      ctx.stroke();
    }

    // Brilho neon simulado sem shadowBlur (2 traços leves = 10x mais rápido em iGPU!)
    ctx.strokeStyle = accentHex;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(projected[0].x, projected[0].y);
    ctx.lineTo(projected[1].x, projected[1].y);
    ctx.lineTo(projected[2].x, projected[2].y);
    ctx.stroke();

    ctx.globalAlpha = 1;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(projected[0].x, projected[0].y);
    ctx.lineTo(projected[1].x, projected[1].y);
    ctx.lineTo(projected[2].x, projected[2].y);
    ctx.stroke();

    // Halo energético giratório nas Formas 7 e 8 (Arcanjo / Titã Quântico)
    if (mesh.form >= 7) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(time * (mesh.form === 8 ? 2.4 : 1.5));
      ctx.strokeStyle = accentHex;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = mesh.form === 8 ? 2.2 : 1.5;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.ellipse(0, 0, mesh.wingSpan * 0.95, mesh.wingSpan * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Emblema sutil da Nave Aliada (sem shadowBlur)
    if (isWingman) {
      ctx.fillStyle = accentHex;
      ctx.font = '700 9px "Cascadia Code", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ALIADA', x, y + 32);
    }

    ctx.restore();
  }

  return {
    PRESET_SKINS,
    drawShip3D,
    complementaryHex
  };
})();
