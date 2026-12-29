// Renderizador Realista de Espaço Profundo (estilo Hubble/JWST) em Camadas para ZTYPE BR
// Inclui: Via Láctea diagonal, nebulosas volumétricas multicamada, estrelas espectrais (O/B/A/F/G/K/M),
// planetas sombreados com atmosfera (limb glow) e anéis de Cassini, luas e estrelas cadentes.
window.ZTypeSpaceBG = (() => {
  // Cores espectrais astronômicas reais de estrelas
  const STAR_COLORS = [
    { rgb: '155, 195, 255', weight: 0.14 }, // O/B azul-claro quente
    { rgb: '215, 232, 255', weight: 0.24 }, // A branco-azulado
    { rgb: '255, 252, 245', weight: 0.28 }, // F/G branco solar
    { rgb: '255, 224, 178', weight: 0.20 }, // K alaranjado suave
    { rgb: '255, 184, 140', weight: 0.14 }  // M gigante avermelhada
  ];

  function pickStarColor() {
    let r = Math.random();
    for (const c of STAR_COLORS) {
      r -= c.weight;
      if (r <= 0) return c.rgb;
    }
    return '255, 252, 245';
  }

  let width = 1280;
  let height = 720;
  let stars = [];
  let nebulae = [];
  let shootingStars = [];
  let shootTimer = 3.5;
  let planet = null;
  let secondaryMoon = null;
  let galaxyDustCanvas = null;
  let galaxyAccentKey = '';

  function buildGalaxyBackdrop(w, h, accent) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.floor(w * 0.5));
    c.height = Math.max(1, Math.floor(h * 0.5));
    const g = c.getContext('2d');
    const cw = c.width;
    const ch = c.height;

    // Faixa diagonal da Via Láctea com múltiplas nuvens suaves
    g.save();
    g.translate(cw * 0.5, ch * 0.5);
    g.rotate(-0.42);

    const bandGrad = g.createLinearGradient(0, -ch * 0.28, 0, ch * 0.28);
    bandGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    bandGrad.addColorStop(0.28, 'rgba(72, 118, 198, 0.09)');
    bandGrad.addColorStop(0.5, 'rgba(180, 212, 255, 0.15)');
    bandGrad.addColorStop(0.72, 'rgba(116, 86, 178, 0.09)');
    bandGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    g.fillStyle = bandGrad;
    g.fillRect(-cw, -ch * 0.3, cw * 2, ch * 0.6);

    // Nuvens estelares densas ao longo da faixa galáctica
    for (let i = 0; i < 26; i++) {
      const rx = (Math.random() - 0.5) * cw * 1.45;
      const ry = (Math.random() - 0.5) * ch * 0.22;
      const rad = 28 + Math.random() * 85;
      const rg = g.createRadialGradient(rx, ry, 2, rx, ry, rad);
      rg.addColorStop(0, i % 3 === 0 ? `${accent}24` : 'rgba(210, 228, 255, 0.12)');
      rg.addColorStop(0.5, 'rgba(92, 118, 184, 0.05)');
      rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      g.fillStyle = rg;
      g.beginPath();
      g.arc(rx, ry, rad, 0, Math.PI * 2);
      g.fill();
    }

    // Filamentos sutis de poeira cósmica escura (dão profundidade real à Via Láctea!)
    for (let i = 0; i < 14; i++) {
      const dx = (Math.random() - 0.5) * cw * 1.3;
      const dy = (Math.random() - 0.5) * ch * 0.12;
      const dr = 18 + Math.random() * 52;
      const dg = g.createRadialGradient(dx, dy, 1, dx, dy, dr);
      dg.addColorStop(0, 'rgba(2, 4, 12, 0.38)');
      dg.addColorStop(1, 'rgba(2, 4, 12, 0)');
      g.fillStyle = dg;
      g.beginPath();
      g.arc(dx, dy, dr, 0, Math.PI * 2);
      g.fill();
    }

    // Microestrelas remotas da Via Láctea
    for (let i = 0; i < 240; i++) {
      const sx = (Math.random() - 0.5) * cw * 1.45;
      const sy = (Math.random() - 0.5) * ch * 0.32;
      const a = 0.12 + Math.random() * 0.35;
      g.fillStyle = `rgba(225, 238, 255, ${a})`;
      g.fillRect(sx, sy, 1, 1);
    }

    g.restore();
    return c;
  }

  function init(w, h) {
    width = Math.max(1, w);
    height = Math.max(1, h);

    // 4 camadas de estrelas com profundidade real e cores espectrais
    const total = Math.min(260, Math.max(130, Math.floor((width * height) / 6800)));
    stars = [];
    for (let i = 0; i < total; i++) {
      const r = Math.random();
      const layer = r < 0.45 ? 0 : r < 0.75 ? 1 : r < 0.92 ? 2 : 3;
      const speedMap = [6, 16, 34, 62];
      const sizeMap = [0.9, 1.35, 1.95, 2.7];
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        layer,
        speed: speedMap[layer] + Math.random() * (layer * 5 + 4),
        size: sizeMap[layer] + Math.random() * 0.5,
        alpha: 0.28 + layer * 0.18 + Math.random() * 0.22,
        rgb: pickStarColor(),
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 1.4 + Math.random() * 2.6,
        hasSpikes: layer === 3 && Math.random() < 0.55
      });
    }

    // Nebulosas volumétricas em paralaxe
    nebulae = [];
    for (let i = 0; i < 6; i++) {
      nebulae.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 170 + Math.random() * 260,
        speed: 4.5 + Math.random() * 7.5,
        aspect: 0.65 + Math.random() * 0.55,
        rot: Math.random() * Math.PI,
        tintOffset: i % 2 === 0 ? 0 : 1
      });
    }

    // Planeta principal realista + lua distante
    planet = {
      x: width * 0.77,
      y: height * 0.24,
      r: Math.min(width, height) * 0.115,
      hasRing: true,
      ringTilt: -0.26,
      bandPhase: Math.random() * 10
    };

    secondaryMoon = {
      angle: 0.6,
      orbitDist: planet.r * 2.2,
      r: Math.max(7, planet.r * 0.17)
    };

    galaxyDustCanvas = null;
    galaxyAccentKey = '';
  }

  function update(dt, reducedMotion = false, speedBoost = 1) {
    const factor = (reducedMotion ? 0.22 : 1) * speedBoost;

    for (const s of stars) {
      s.y += s.speed * factor * dt;
      s.twinkle += dt * s.twinkleSpeed;
      if (s.y > height + 6) {
        s.y = -6;
        s.x = Math.random() * width;
      }
    }

    for (const n of nebulae) {
      n.y += n.speed * factor * dt;
      if (n.y - n.r > height + 60) {
        n.y = -n.r - 60;
        n.x = width * (0.1 + Math.random() * 0.8);
      }
    }

    if (planet) {
      planet.y += 3.6 * factor * dt;
      planet.bandPhase += dt * 0.12;
      if (planet.y - planet.r * 1.6 > height + 140) {
        planet.y = -planet.r * 1.6 - 120;
        planet.x = width * (0.16 + Math.random() * 0.68);
        planet.hasRing = Math.random() < 0.72;
      }
    }

    if (secondaryMoon) {
      secondaryMoon.angle += dt * 0.18 * (reducedMotion ? 0.25 : 1);
    }

    // Estrelas cadentes ocasionais no espaço profundo
    if (!reducedMotion) {
      shootTimer -= dt;
      if (shootTimer <= 0) {
        shootTimer = 4.5 + Math.random() * 7;
        const fromLeft = Math.random() < 0.5;
        shootingStars.push({
          x: fromLeft ? Math.random() * width * 0.65 : width * (0.35 + Math.random() * 0.65),
          y: Math.random() * height * 0.45,
          vx: (fromLeft ? 1 : -1) * (420 + Math.random() * 340),
          vy: 180 + Math.random() * 210,
          life: 0.45 + Math.random() * 0.35,
          maxLife: 0.8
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

  function drawPlanet(ctx, sector) {
    if (!planet) return;
    const { x, y, r, hasRing, ringTilt } = planet;

    ctx.save();
    ctx.translate(x, y);

    // Anel traseiro (atrás do planeta)
    if (hasRing) {
      ctx.save();
      ctx.rotate(ringTilt);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 2.05, r * 0.38, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = `${sector.accent}36`;
      ctx.lineWidth = Math.max(5, r * 0.14);
      ctx.stroke();

      // Anel interno sutil (Divisão de Cassini)
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.62, r * 0.29, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = 'rgba(220, 235, 255, 0.18)';
      ctx.lineWidth = Math.max(2.5, r * 0.06);
      ctx.stroke();
      ctx.restore();
    }

    // Halo atmosférico externo (Rayleigh limb glow)
    const atmo = ctx.createRadialGradient(0, 0, r * 0.86, 0, 0, r * 1.24);
    atmo.addColorStop(0, `${sector.accent}42`);
    atmo.addColorStop(0.45, `${sector.accent}18`);
    atmo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = atmo;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.24, 0, Math.PI * 2);
    ctx.fill();

    // Corpo do planeta com clipe circular para faixas atmosféricas + terminador dia/noite
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.clip();

    // Base iluminada pelo sol no topo-esquerdo
    const bodyGrad = ctx.createRadialGradient(-r * 0.42, -r * 0.38, r * 0.08, 0, 0, r * 1.12);
    bodyGrad.addColorStop(0, `${sector.accent}cc`);
    bodyGrad.addColorStop(0.35, sector.bgInner);
    bodyGrad.addColorStop(0.75, '#070c1c');
    bodyGrad.addColorStop(1, '#02040a');
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(-r, -r, r * 2, r * 2);

    // Faixas gasosas atmosféricas sutis
    ctx.rotate(ringTilt * 0.6);
    for (let b = -3; b <= 3; b++) {
      const by = b * (r * 0.24) + Math.sin(planet.bandPhase + b) * 2.5;
      ctx.fillStyle = b % 2 === 0 ? 'rgba(255, 255, 255, 0.055)' : `${sector.accent}16`;
      ctx.fillRect(-r * 1.2, by, r * 2.4, r * 0.11);
    }

    // Sombra realista do terminador (lado noturno profundo)
    ctx.rotate(-ringTilt * 0.6);
    const shadowGrad = ctx.createRadialGradient(-r * 0.48, -r * 0.42, r * 0.42, r * 0.25, r * 0.25, r * 1.15);
    shadowGrad.addColorStop(0, 'rgba(0,0,0,0)');
    shadowGrad.addColorStop(0.62, 'rgba(2, 5, 14, 0.55)');
    shadowGrad.addColorStop(1, 'rgba(1, 3, 9, 0.92)');
    ctx.fillStyle = shadowGrad;
    ctx.fillRect(-r, -r, r * 2, r * 2);

    // Borda iluminada fina (crescente atmosférico)
    ctx.strokeStyle = `${sector.accent}70`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(-r * 0.05, -r * 0.05, r * 0.99, Math.PI * 0.85, Math.PI * 1.75);
    ctx.stroke();

    ctx.restore();

    // Anel frontal (passando na frente do planeta)
    if (hasRing) {
      ctx.save();
      ctx.rotate(ringTilt);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 2.05, r * 0.38, 0, 0, Math.PI);
      ctx.strokeStyle = `${sector.accent}52`;
      ctx.lineWidth = Math.max(5, r * 0.14);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.62, r * 0.29, 0, 0, Math.PI);
      ctx.strokeStyle = 'rgba(235, 244, 255, 0.26)';
      ctx.lineWidth = Math.max(2.5, r * 0.06);
      ctx.stroke();
      ctx.restore();
    }

    // Lua orbitando o planeta
    if (secondaryMoon) {
      const mx = Math.cos(secondaryMoon.angle) * secondaryMoon.orbitDist;
      const my = Math.sin(secondaryMoon.angle) * (secondaryMoon.orbitDist * 0.35);
      const mr = secondaryMoon.r;
      const mg = ctx.createRadialGradient(mx - mr * 0.35, my - mr * 0.35, 1, mx, my, mr);
      mg.addColorStop(0, '#e2e8f0');
      mg.addColorStop(0.55, '#64748b');
      mg.addColorStop(1, '#090d18');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function draw(ctx, sector, opts = {}) {
    const { activePlayTime = 0, reducedMotion = false, warpFactor = 0 } = opts;

    // 1. Fundo de espaço profundo com gradiente cósmico suave
    const bgGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.82,
      30,
      width * 0.5,
      height * 0.48,
      Math.max(width, height) * 0.98
    );
    bgGrad.addColorStop(0, sector.bgInner);
    bgGrad.addColorStop(0.5, sector.bgMid);
    bgGrad.addColorStop(1, sector.bgOuter);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Via Láctea / Poeira Galáctica em cache offscreen (altíssima qualidade visual a custo zero de CPU)
    if (!galaxyDustCanvas || galaxyAccentKey !== `${sector.accent}_${width}x${height}`) {
      galaxyDustCanvas = buildGalaxyBackdrop(width, height, sector.accent);
      galaxyAccentKey = `${sector.accent}_${width}x${height}`;
    }
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.drawImage(galaxyDustCanvas, 0, 0, width, height);
    ctx.restore();

    // 3. Nebulosas volumétricas em paralaxe (mistura aditiva estilo astrofotografia)
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const n of nebulae) {
      ctx.save();
      ctx.translate(n.x, n.y);
      ctx.rotate(n.rot);
      ctx.scale(1, n.aspect);
      const ng = ctx.createRadialGradient(0, 0, 8, 0, 0, n.r);
      if (n.tintOffset === 0) {
        ng.addColorStop(0, `${sector.accent}24`);
        ng.addColorStop(0.45, `${sector.accent}0b`);
      } else {
        ng.addColorStop(0, 'rgba(124, 152, 255, 0.14)');
        ng.addColorStop(0.45, 'rgba(168, 85, 247, 0.06)');
      }
      ng.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ng;
      ctx.beginPath();
      ctx.arc(0, 0, n.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    // 4. Planeta realista com atmosfera, anéis e lua
    drawPlanet(ctx, sector);

    // 5. Estrelas espectrais 3D com cintilação orgânica e raios de difração nas mais brilhantes
    for (const s of stars) {
      const tw = 0.72 + Math.sin(s.twinkle) * 0.28;
      const alpha = Math.min(1, s.alpha * tw);

      if (warpFactor > 0.15 && !reducedMotion && s.layer >= 2) {
        // Rastro sutil de velocidade estelar durante transições ou Eco Global
        const streak = (8 + s.layer * 8) * warpFactor;
        ctx.strokeStyle = `rgba(${s.rgb}, ${alpha * 0.85})`;
        ctx.lineWidth = s.size * 0.75;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y - streak);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      } else {
        ctx.fillStyle = `rgba(${s.rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      if (s.hasSpikes) {
        const len = s.size * 3.1 * tw;
        ctx.strokeStyle = `rgba(${s.rgb}, ${alpha * 0.38})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(s.x - len, s.y);
        ctx.lineTo(s.x + len, s.y);
        ctx.moveTo(s.x, s.y - len);
        ctx.lineTo(s.x, s.y + len);
        ctx.stroke();
      }
    }

    // 6. Estrelas cadentes / micro-cometas
    for (const ss of shootingStars) {
      const a = Math.max(0, ss.life / ss.maxLife);
      const tx = ss.x - ss.vx * 0.085;
      const ty = ss.y - ss.vy * 0.085;
      const grad = ctx.createLinearGradient(ss.x, ss.y, tx, ty);
      grad.addColorStop(0, `rgba(255, 255, 255, ${a})`);
      grad.addColorStop(0.35, `rgba(180, 232, 255, ${a * 0.6})`);
      grad.addColorStop(1, 'rgba(180, 232, 255, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }

    // 7. Vinheta sutil nas bordas para dar foco cinematográfico à arena
    const vig = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      Math.min(width, height) * 0.38,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.78
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(1, 3, 10, 0.42)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);

    void activePlayTime;
  }

  return {
    init,
    update,
    draw
  };
})();
