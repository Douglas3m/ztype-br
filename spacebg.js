// Renderizador Realista de Espaço Profundo OTIMIZADO para GPU Integrada (Intel HD/UHD, AMD Vega)
// Estratégia: Sprites pré-assados (Baked Offscreen) para Via Láctea, Nebulosas, Planeta e Vinheta
// Paleta equilibrada 60-30-10 (60% espaço profundo, 30% atmosfera/nebulosa, 10% destaques) + estrelas em fillRect.
window.ZTypeSpaceBG = (() => {
  const STAR_COLORS = [
    { rgb: '165, 204, 255', weight: 0.16 },
    { rgb: '220, 236, 255', weight: 0.28 },
    { rgb: '255, 250, 240', weight: 0.28 },
    { rgb: '255, 224, 178', weight: 0.18 },
    { rgb: '255, 188, 148', weight: 0.10 }
  ];

  function pickStarColor() {
    let r = Math.random();
    for (const c of STAR_COLORS) {
      r -= c.weight;
      if (r <= 0) return c.rgb;
    }
    return '255, 250, 240';
  }

  let width = 1280;
  let height = 720;
  let stars = [];
  let nebulae = [];
  let shootingStars = [];
  let shootTimer = 4.2;
  let planet = null;
  let secondaryMoon = null;

  // Caches offscreen (assados 1 única vez por setor / resize -> 0 gradientes por frame!)
  let backdropCache = null;
  let backdropKey = '';
  let nebulaSpriteA = null;
  let nebulaSpriteB = null;
  let planetSprite = null;
  let planetSpriteKey = '';

  function bakeBackdrop(w, h, sector) {
    // 50% de resolução interna para o fundo estático + Via Láctea + Vinheta (upscale suave = 4x menos pixels!)
    const cw = Math.max(1, Math.floor(w * 0.5));
    const ch = Math.max(1, Math.floor(h * 0.5));
    const c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    const g = c.getContext('2d');

    // 60% dominante: espaço profundo com atmosfera sutil do setor
    const bgGrad = g.createRadialGradient(cw * 0.5, ch * 0.82, 16, cw * 0.5, ch * 0.48, Math.max(cw, ch) * 0.96);
    bgGrad.addColorStop(0, sector.bgInner);
    bgGrad.addColorStop(0.5, sector.bgMid);
    bgGrad.addColorStop(1, sector.bgOuter);
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, cw, ch);

    // 30% secundária: Faixa diagonal da Via Láctea + filamentos de poeira escura
    g.save();
    g.translate(cw * 0.5, ch * 0.5);
    g.rotate(-0.42);

    const bandGrad = g.createLinearGradient(0, -ch * 0.28, 0, ch * 0.28);
    bandGrad.addColorStop(0, 'rgba(0,0,0,0)');
    bandGrad.addColorStop(0.3, 'rgba(70, 112, 190, 0.09)');
    bandGrad.addColorStop(0.5, 'rgba(182, 214, 255, 0.14)');
    bandGrad.addColorStop(0.7, 'rgba(110, 84, 172, 0.09)');
    bandGrad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = bandGrad;
    g.fillRect(-cw, -ch * 0.3, cw * 2, ch * 0.6);

    for (let i = 0; i < 20; i++) {
      const rx = (Math.random() - 0.5) * cw * 1.4;
      const ry = (Math.random() - 0.5) * ch * 0.22;
      const rad = 26 + Math.random() * 75;
      const rg = g.createRadialGradient(rx, ry, 2, rx, ry, rad);
      rg.addColorStop(0, i % 3 === 0 ? `${sector.accent}22` : 'rgba(205, 224, 255, 0.11)');
      rg.addColorStop(0.55, 'rgba(84, 108, 174, 0.04)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg;
      g.beginPath();
      g.arc(rx, ry, rad, 0, Math.PI * 2);
      g.fill();
    }

    for (let i = 0; i < 12; i++) {
      const dx = (Math.random() - 0.5) * cw * 1.25;
      const dy = (Math.random() - 0.5) * ch * 0.11;
      const dr = 16 + Math.random() * 44;
      const dg = g.createRadialGradient(dx, dy, 1, dx, dy, dr);
      dg.addColorStop(0, 'rgba(2, 4, 12, 0.4)');
      dg.addColorStop(1, 'rgba(2, 4, 12, 0)');
      g.fillStyle = dg;
      g.beginPath();
      g.arc(dx, dy, dr, 0, Math.PI * 2);
      g.fill();
    }

    for (let i = 0; i < 190; i++) {
      const sx = (Math.random() - 0.5) * cw * 1.42;
      const sy = (Math.random() - 0.5) * ch * 0.3;
      g.fillStyle = `rgba(225, 238, 255, ${(0.12 + Math.random() * 0.32).toFixed(2)})`;
      g.fillRect(sx, sy, 1, 1);
    }
    g.restore();

    // Vinheta cinematográfica assada direto no backdrop (0 custo por frame!)
    const vig = g.createRadialGradient(cw * 0.5, ch * 0.5, Math.min(cw, ch) * 0.38, cw * 0.5, ch * 0.5, Math.max(cw, ch) * 0.78);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(1, 3, 10, 0.44)');
    g.fillStyle = vig;
    g.fillRect(0, 0, cw, ch);

    return c;
  }

  function bakeNebulaSprite(colorInner, colorMid) {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    const ng = g.createRadialGradient(128, 128, 6, 128, 128, 126);
    ng.addColorStop(0, colorInner);
    ng.addColorStop(0.45, colorMid);
    ng.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = ng;
    g.fillRect(0, 0, size, size);
    return c;
  }

  // Assa o planeta realista (halo atmosférico + faixas + terminador dia/noite + anéis de Cassini) 1x por setor!
  function bakePlanetSprite(r, hasRing, ringTilt, sector) {
    const pad = Math.ceil(r * 2.25);
    const size = pad * 2;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    g.translate(pad, pad);

    if (hasRing) {
      g.save();
      g.rotate(ringTilt);
      g.beginPath();
      g.ellipse(0, 0, r * 2.02, r * 0.37, 0, Math.PI, Math.PI * 2);
      g.strokeStyle = `${sector.accent}36`;
      g.lineWidth = Math.max(4, r * 0.13);
      g.stroke();
      g.beginPath();
      g.ellipse(0, 0, r * 1.6, r * 0.28, 0, Math.PI, Math.PI * 2);
      g.strokeStyle = 'rgba(220, 235, 255, 0.18)';
      g.lineWidth = Math.max(2, r * 0.055);
      g.stroke();
      g.restore();
    }

    const atmo = g.createRadialGradient(0, 0, r * 0.86, 0, 0, r * 1.24);
    atmo.addColorStop(0, `${sector.accent}42`);
    atmo.addColorStop(0.45, `${sector.accent}16`);
    atmo.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = atmo;
    g.beginPath();
    g.arc(0, 0, r * 1.24, 0, Math.PI * 2);
    g.fill();

    g.save();
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.clip();

    const bodyGrad = g.createRadialGradient(-r * 0.42, -r * 0.38, r * 0.08, 0, 0, r * 1.12);
    bodyGrad.addColorStop(0, `${sector.accent}cc`);
    bodyGrad.addColorStop(0.35, sector.bgInner);
    bodyGrad.addColorStop(0.75, '#070c1c');
    bodyGrad.addColorStop(1, '#02040a');
    g.fillStyle = bodyGrad;
    g.fillRect(-r, -r, r * 2, r * 2);

    g.rotate(ringTilt * 0.6);
    for (let b = -3; b <= 3; b++) {
      const by = b * (r * 0.24);
      g.fillStyle = b % 2 === 0 ? 'rgba(255, 255, 255, 0.055)' : `${sector.accent}16`;
      g.fillRect(-r * 1.2, by, r * 2.4, r * 0.11);
    }

    g.rotate(-ringTilt * 0.6);
    const shadowGrad = g.createRadialGradient(-r * 0.48, -r * 0.42, r * 0.42, r * 0.25, r * 0.25, r * 1.15);
    shadowGrad.addColorStop(0, 'rgba(0,0,0,0)');
    shadowGrad.addColorStop(0.62, 'rgba(2, 5, 14, 0.55)');
    shadowGrad.addColorStop(1, 'rgba(1, 3, 9, 0.92)');
    g.fillStyle = shadowGrad;
    g.fillRect(-r, -r, r * 2, r * 2);

    g.strokeStyle = `${sector.accent}70`;
    g.lineWidth = 2.2;
    g.beginPath();
    g.arc(-r * 0.05, -r * 0.05, r * 0.99, Math.PI * 0.85, Math.PI * 1.75);
    g.stroke();
    g.restore();

    if (hasRing) {
      g.save();
      g.rotate(ringTilt);
      g.beginPath();
      g.ellipse(0, 0, r * 2.02, r * 0.37, 0, 0, Math.PI);
      g.strokeStyle = `${sector.accent}52`;
      g.lineWidth = Math.max(4, r * 0.13);
      g.stroke();
      g.beginPath();
      g.ellipse(0, 0, r * 1.6, r * 0.28, 0, 0, Math.PI);
      g.strokeStyle = 'rgba(235, 244, 255, 0.26)';
      g.lineWidth = Math.max(2, r * 0.055);
      g.stroke();
      g.restore();
    }

    return { canvas: c, pad };
  }

  function init(w, h) {
    width = Math.max(1, w);
    height = Math.max(1, h);

    // Máximo 160 estrelas leves (fillRect) com cores espectrais reais
    const total = Math.min(160, Math.max(95, Math.floor((width * height) / 10500)));
    stars = [];
    for (let i = 0; i < total; i++) {
      const r = Math.random();
      const layer = r < 0.48 ? 0 : r < 0.78 ? 1 : r < 0.93 ? 2 : 3;
      const speedMap = [6, 16, 34, 60];
      const sizeMap = [1.0, 1.4, 2.0, 2.6];
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        layer,
        speed: speedMap[layer] + Math.random() * (layer * 4 + 3),
        size: sizeMap[layer],
        alpha: 0.3 + layer * 0.18 + Math.random() * 0.2,
        rgb: pickStarColor(),
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 1.4 + Math.random() * 2.2,
        hasSpikes: layer === 3 && Math.random() < 0.5
      });
    }

    // 4 nebulosas suaves (sprites pré-assados desenhados com drawImage!)
    nebulae = [];
    for (let i = 0; i < 4; i++) {
      nebulae.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 170 + Math.random() * 210,
        speed: 4.5 + Math.random() * 6.5,
        tintOffset: i % 2
      });
    }

    planet = {
      x: width * 0.77,
      y: height * 0.24,
      r: Math.min(92, Math.max(46, Math.min(width, height) * 0.105)),
      hasRing: true,
      ringTilt: -0.26
    };

    secondaryMoon = {
      angle: 0.6,
      orbitDist: planet.r * 2.15,
      r: Math.max(6, planet.r * 0.16)
    };

    backdropCache = null;
    backdropKey = '';
    planetSprite = null;
    planetSpriteKey = '';
  }

  function update(dt, reducedMotion = false, speedBoost = 1) {
    const factor = (reducedMotion ? 0.22 : 1) * speedBoost;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.y += s.speed * factor * dt;
      s.twinkle += dt * s.twinkleSpeed;
      if (s.y > height + 6) {
        s.y = -6;
        s.x = Math.random() * width;
      }
    }

    for (let i = 0; i < nebulae.length; i++) {
      const n = nebulae[i];
      n.y += n.speed * factor * dt;
      if (n.y - n.r > height + 60) {
        n.y = -n.r - 60;
        n.x = width * (0.12 + Math.random() * 0.76);
      }
    }

    if (planet) {
      planet.y += 3.5 * factor * dt;
      if (planet.y - planet.r * 1.6 > height + 140) {
        planet.y = -planet.r * 1.6 - 120;
        planet.x = width * (0.16 + Math.random() * 0.68);
        planet.hasRing = Math.random() < 0.72;
        planetSpriteKey = '';
      }
    }

    if (secondaryMoon) {
      secondaryMoon.angle += dt * 0.18 * (reducedMotion ? 0.25 : 1);
    }

    if (!reducedMotion) {
      shootTimer -= dt;
      if (shootTimer <= 0) {
        shootTimer = 5.0 + Math.random() * 7;
        const fromLeft = Math.random() < 0.5;
        shootingStars.push({
          x: fromLeft ? Math.random() * width * 0.65 : width * (0.35 + Math.random() * 0.65),
          y: Math.random() * height * 0.45,
          vx: (fromLeft ? 1 : -1) * (420 + Math.random() * 320),
          vy: 180 + Math.random() * 190,
          life: 0.45 + Math.random() * 0.3,
          maxLife: 0.75
        });
      }
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const ss = shootingStars[i];
      ss.x += ss.vx * dt;
      ss.y += ss.vy * dt;
      ss.life -= dt;
      if (ss.life <= 0) shootingStars.splice(i, 1);
    }
  }

  function draw(ctx, sector, opts = {}) {
    const { reducedMotion = false, warpFactor = 0 } = opts;
    const key = `${sector.accent}_${sector.bgInner}_${width}x${height}`;

    if (!backdropCache || backdropKey !== key) {
      backdropCache = bakeBackdrop(width, height, sector);
      nebulaSpriteA = bakeNebulaSprite(`${sector.accent}1f`, `${sector.accent}09`);
      nebulaSpriteB = bakeNebulaSprite('rgba(124, 152, 255, 0.12)', 'rgba(168, 85, 247, 0.05)');
      backdropKey = key;
    }

    // 1. Backdrop pré-assado (Espaço + Via Láctea + Vinheta) em 1 único drawImage!
    ctx.drawImage(backdropCache, 0, 0, width, height);

    // 2. Nebulosas pré-assadas (0 gradientes e 0 blend mode caro por frame!)
    for (let i = 0; i < nebulae.length; i++) {
      const n = nebulae[i];
      const sprite = n.tintOffset === 0 ? nebulaSpriteA : nebulaSpriteB;
      ctx.drawImage(sprite, n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
    }

    // 3. Planeta pré-assado em 1 único drawImage + lua leve
    if (planet) {
      const pKey = `${sector.accent}_${sector.bgInner}_${planet.r}_${planet.hasRing}`;
      if (!planetSprite || planetSpriteKey !== pKey) {
        planetSprite = bakePlanetSprite(planet.r, planet.hasRing, planet.ringTilt, sector);
        planetSpriteKey = pKey;
      }
      ctx.drawImage(planetSprite.canvas, planet.x - planetSprite.pad, planet.y - planetSprite.pad);

      if (secondaryMoon) {
        const mx = planet.x + Math.cos(secondaryMoon.angle) * secondaryMoon.orbitDist;
        const my = planet.y + Math.sin(secondaryMoon.angle) * (secondaryMoon.orbitDist * 0.35);
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.arc(mx, my, secondaryMoon.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Estrelas espectrais ultra-leves com fillRect (5x mais rápido que arc() em iGPU!)
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const tw = 0.74 + Math.sin(s.twinkle) * 0.26;
      const alpha = Math.min(1, s.alpha * tw);

      if (warpFactor > 0.15 && !reducedMotion && s.layer >= 2) {
        const streak = (8 + s.layer * 7) * warpFactor;
        ctx.fillStyle = `rgba(${s.rgb}, ${(alpha * 0.85).toFixed(2)})`;
        ctx.fillRect(s.x, s.y - streak, s.size * 0.75, streak);
      } else {
        ctx.fillStyle = `rgba(${s.rgb}, ${alpha.toFixed(2)})`;
        ctx.fillRect(s.x, s.y, s.size, s.size);
      }

      if (s.hasSpikes) {
        const len = s.size * 2.8 * tw;
        ctx.fillStyle = `rgba(${s.rgb}, ${(alpha * 0.34).toFixed(2)})`;
        ctx.fillRect(s.x - len, s.y + s.size * 0.3, len * 2 + s.size, 1);
        ctx.fillRect(s.x + s.size * 0.3, s.y - len, 1, len * 2 + s.size);
      }
    }

    // 5. Estrelas cadentes sem createLinearGradient por frame (stroke simples em 2 camadas leves)
    for (let i = 0; i < shootingStars.length; i++) {
      const ss = shootingStars[i];
      const a = Math.max(0, ss.life / ss.maxLife);
      ctx.strokeStyle = `rgba(210, 240, 255, ${(a * 0.85).toFixed(2)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(ss.x - ss.vx * 0.075, ss.y - ss.vy * 0.075);
      ctx.stroke();
    }
  }

  return {
    init,
    update,
    draw
  };
})();
