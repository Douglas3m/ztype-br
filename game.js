(() => {
  const {
    normalizeText,
    normalizeChar,
    pickWord,
    resetSession,
    setCustomWords,
    getCustomWordsCount,
    generateProceduralSector,
    generateBossTitle,
    getStats
  } = window.ZTypeWords;
  const AudioFX = window.ZTypeAudio;
  const SpaceBG = window.ZTypeSpaceBG;
  const Ship3D = window.ZTypeShip3D;
  const Enemies3D = window.ZTypeEnemies3D;

  // Elementos do DOM
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  const startScreen = document.getElementById('start-screen');
  const startHighscoreEl = document.getElementById('start-highscore');
  const btnStart = document.getElementById('btn-start');
  const btnContinueSaved = document.getElementById('btn-continue-saved');
  const btnStartBot = document.getElementById('btn-start-bot');
  const btnRanking = document.getElementById('btn-ranking');
  const btnCustomWords = document.getElementById('btn-custom-words');
  const btnMusicDialog = document.getElementById('btn-music-dialog');
  const btnMusicDialogHud = document.getElementById('btn-music-dialog-hud');
  const btnHelp = document.getElementById('btn-help');
  const btnOpenColors = document.getElementById('btn-open-colors');
  const btnColorsHud = document.getElementById('btn-colors-hud');
  const btnToggle3D = document.getElementById('btn-toggle-3d');
  const btnSaveGame = document.getElementById('btn-save-game');
  const btnPauseSave = document.getElementById('btn-pause-save');
  const pauseSaveStatus = document.getElementById('pause-save-status');
  const startVocabInfo = document.getElementById('start-vocab-info');
  const diffButtons = document.querySelectorAll('.diff-btn');
  const gameModeButtons = document.querySelectorAll('.gamemode-btn');
  const forceButtons = document.querySelectorAll('.force-btn');
  const mutatorButtons = document.querySelectorAll('.mut-btn');
  const skinButtons = document.querySelectorAll('.skin-btn[data-skin]');

  const btnWingman = document.getElementById('btn-wingman');
  const btnWeaponMode = document.getElementById('btn-weapon-mode');

  const hudScore = document.getElementById('hud-score');
  const hudSectorLabel = document.getElementById('hud-sector-label');
  const hudWave = document.getElementById('hud-wave');
  const hudCombo = document.getElementById('hud-combo');
  const hudLife = document.getElementById('hud-life');
  const hudOuterShield = document.getElementById('hud-outer-shield');
  const hudAtoms = document.getElementById('hud-atoms');
  const hudEchoWrap = document.getElementById('hud-echo-wrap');
  const hudEcho = document.getElementById('hud-echo');
  const hudAcc = document.getElementById('hud-acc');
  const hudTime = document.getElementById('hud-time');
  const hudWeapon = document.getElementById('hud-weapon');
  const hudSentinel = document.getElementById('hud-sentinel');
  const hudForce = document.getElementById('hud-force');
  const hudAccuracy = document.getElementById('hud-accuracy');
  const hudEmp = document.getElementById('hud-emp');
  const hudWpm = document.getElementById('hud-wpm');
  const btnSentinel = document.getElementById('btn-sentinel');
  const btnSpecial = document.getElementById('btn-special');
  const btnBeam = document.getElementById('btn-beam');
  const btnEmp = document.getElementById('btn-emp');
  const btnBot = document.getElementById('btn-bot');
  const btnToggleHud = document.getElementById('btn-toggle-hud');
  const hudDrawer = document.getElementById('hud-drawer');
  const btnStance = document.getElementById('btn-stance');
  const btnMusic = document.getElementById('btn-music');
  const btnMute = document.getElementById('btn-mute');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const btnPause = document.getElementById('btn-pause');

  const waveProgressFill = document.getElementById('wave-progress-fill');
  const waveProgressText = document.getElementById('wave-progress-text');
  const beamHudFill = document.getElementById('beam-hud-fill');
  const beamHudPct = document.getElementById('beam-hud-pct');

  const bossHud = document.getElementById('boss-hud');
  const bossHudTitle = document.getElementById('boss-hud-title');
  const bossHudPhases = document.getElementById('boss-hud-phases');
  const bossBarFill = document.getElementById('boss-bar-fill');

  const waveBanner = document.getElementById('wave-banner');
  const waveBannerSub = document.getElementById('wave-banner-sub');
  const waveBannerText = document.getElementById('wave-banner-text');
  const focusDock = document.getElementById('focus-dock');
  const focusWordEl = document.getElementById('focus-word');
  const focusHintEl = document.getElementById('focus-hint');
  let menuPreviewTime = 0;

  const helpDialog = document.getElementById('help-dialog');
  const rankingDialog = document.getElementById('ranking-dialog');
  const rankingListEl = document.getElementById('ranking-list');
  const medalsGridEl = document.getElementById('medals-grid');
  const customWordsDialog = document.getElementById('custom-words-dialog');
  const customWordsInput = document.getElementById('custom-words-input');
  const customWordsStatus = document.getElementById('custom-words-status');
  const musicDialog = document.getElementById('music-dialog');
  const musicFileInput = document.getElementById('music-file-input');
  const musicFileStatus = document.getElementById('music-file-status');
  const masterVolumeInput = document.getElementById('master-volume');
  const masterVolumeVal = document.getElementById('master-volume-val');
  const sfxVolumeInput = document.getElementById('sfx-volume');
  const sfxVolumeVal = document.getElementById('sfx-volume-val');
  const musicVolumeInput = document.getElementById('music-volume');
  const musicVolumeVal = document.getElementById('music-volume-val');
  const btnTestSound = document.getElementById('btn-test-sound');
  const btnBoostMax = document.getElementById('btn-boost-max');
  const btnOpenYtOst = document.getElementById('btn-open-yt-ost');
  const btnResetSynth = document.getElementById('btn-reset-synth');
  const colorsDialog = document.getElementById('colors-dialog');
  const colorsPresetGrid = document.getElementById('colors-preset-grid');
  const colorHullInput = document.getElementById('color-hull');
  const colorAccentInput = document.getElementById('color-accent');
  const colorCanopyInput = document.getElementById('color-canopy');
  const wingmanColorModeSelect = document.getElementById('wingman-color-mode');
  const toggle3DCheck = document.getElementById('toggle-3d-check');
  const btnApplyCustomColors = document.getElementById('btn-apply-custom-colors');
  const pauseDialog = document.getElementById('pause-dialog');
  const upgradeDialog = document.getElementById('upgrade-dialog');
  const upgradeCardsGrid = document.getElementById('upgrade-cards-grid');
  const gameoverDialog = document.getElementById('gameover-dialog');
  const gameoverRecordBadge = document.getElementById('gameover-record-badge');
  const btnContinueWave = document.getElementById('btn-continue-wave');

  const statScore = document.getElementById('stat-score');
  const statWave = document.getElementById('stat-wave');
  const statAccuracy = document.getElementById('stat-accuracy');
  const statWpm = document.getElementById('stat-wpm');
  const statKills = document.getElementById('stat-kills');
  const statBestCombo = document.getElementById('stat-best-combo');
  const statWeakLetters = document.getElementById('stat-weak-letters');

  // Preferência de movimento reduzido
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = reducedMotionQuery.matches;
  reducedMotionQuery.addEventListener('change', (e) => {
    prefersReducedMotion = e.matches;
  });

  // Fallback de light-dismiss para <dialog closedby="any"> onde não suportado
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }

  // Setores (Fases temáticas com identidade visual)
  const SECTORS = [
    {
      num: 1,
      name: 'ÓRBITA TERRESTRE',
      bgInner: '#0d1c3d',
      bgMid: '#060c1f',
      bgOuter: '#03050d',
      accent: '#38f2ff'
    },
    {
      num: 2,
      name: 'CINTURÃO DE ASTEROIDES',
      bgInner: '#24170c',
      bgMid: '#120b07',
      bgOuter: '#060403',
      accent: '#ff9f1c'
    },
    {
      num: 3,
      name: 'NEBULOSA CARMESIM',
      bgInner: '#280c1e',
      bgMid: '#140611',
      bgOuter: '#070208',
      accent: '#ff4d8d'
    },
    {
      num: 4,
      name: 'VAZIO QUÂNTICO',
      bgInner: '#072224',
      bgMid: '#041215',
      bgOuter: '#020709',
      accent: '#34d399'
    }
  ];

  function getSector(waveNum) {
    const idx = Math.floor((waveNum - 1) / 5);
    if (typeof generateProceduralSector === 'function') {
      return generateProceduralSector(idx);
    }
    return SECTORS[idx % SECTORS.length];
  }

  // Níveis de evolução de armamento (10 patamares + evolução infinita por onda!)
  const WEAPON_TIERS = [
    { level: 1, minScore: 0, minTime: 0, fastScore: 0, name: 'LASER PADRÃO', beams: 1, color: '#38f2ff', width: 2.6, knockbackMult: 1.0, splash: false, autoZap: 0, scoreMult: 1.0 },
    { level: 2, minScore: 1500, minTime: 25, fastScore: 4000, name: 'CANHÕES DUPLOS', beams: 2, color: '#38f2ff', width: 2.8, knockbackMult: 1.3, splash: false, autoZap: 0, scoreMult: 1.05 },
    { level: 3, minScore: 4500, minTime: 60, fastScore: 10000, name: 'PLASMA TRIPLO', beams: 3, color: '#34d399', width: 3.0, knockbackMult: 1.6, splash: true, autoZap: 0, scoreMult: 1.1 },
    { level: 4, minScore: 10000, minTime: 110, fastScore: 22000, name: 'RAIOS DE ÍON', beams: 3, color: '#c084fc', width: 3.6, knockbackMult: 1.9, splash: true, autoZap: 1, scoreMult: 1.15 },
    { level: 5, minScore: 20000, minTime: 170, fastScore: 40000, name: 'HIPERNOVA', beams: 4, color: '#ff9f1c', width: 4.0, knockbackMult: 2.2, splash: true, autoZap: 2, scoreMult: 1.25 },
    { level: 6, minScore: 35000, minTime: 230, fastScore: 65000, name: 'TEMPESTADE TESLA', beams: 4, color: '#38bdf8', width: 4.3, knockbackMult: 2.4, splash: true, autoZap: 2, scoreMult: 1.35 },
    { level: 7, minScore: 55000, minTime: 300, fastScore: 95000, name: 'RAILGUN QUÂNTICO', beams: 4, color: '#f43f5e', width: 4.6, knockbackMult: 2.6, splash: true, autoZap: 3, scoreMult: 1.45 },
    { level: 8, minScore: 80000, minTime: 380, fastScore: 140000, name: 'SINGULARIDADE', beams: 5, color: '#a855f7', width: 5.0, knockbackMult: 2.8, splash: true, autoZap: 3, scoreMult: 1.55 },
    { level: 9, minScore: 120000, minTime: 460, fastScore: 200000, name: 'SUPERNOVA ÔMEGA', beams: 5, color: '#fde047', width: 5.4, knockbackMult: 3.0, splash: true, autoZap: 4, scoreMult: 1.70 },
    { level: 10, minScore: 180000, minTime: 560, fastScore: 300000, name: 'MATRIZ INFINITA', beams: 6, color: '#34d399', width: 5.8, knockbackMult: 3.2, splash: true, autoZap: 5, scoreMult: 1.85 }
  ];

  // Sistemas de Armas Especiais alternáveis (Atalho: F4)
  const WEAPON_MODES = {
    standard: { id: 'standard', label: '⚔️ Padrão', color: '#38f2ff', desc: 'Feixes múltiplos balanceados' },
    tesla:    { id: 'tesla',    label: '⚡ Arco Tesla', color: '#38bdf8', desc: 'Salta raios elétricos em cadeia para 2 inimigos próximos' },
    railgun:  { id: 'railgun',  label: '🔫 Railgun', color: '#f43f5e', desc: 'Feixe perfurante que atravessa toda a tela' },
    swarm:    { id: 'swarm',    label: '🚀 Enxame', color: '#facc15', desc: 'Dispara micromísseis teleguiados extras' },
    vortex:   { id: 'vortex',   label: '🌀 Vórtice', color: '#c084fc', desc: 'Pulso gravitacional que puxa e desacelera inimigos' }
  };
  const WEAPON_MODE_ORDER = ['standard', 'tesla', 'railgun', 'swarm', 'vortex'];
  let activeWeaponMode = 'standard';

  function getCurrentWeaponTier() {
    let base = WEAPON_TIERS[0];
    for (const tier of WEAPON_TIERS) {
      if (wave >= tier.level || (score >= tier.minScore && activePlayTime >= tier.minTime) || score >= tier.fastScore) {
        base = tier;
      }
    }
    // Evolução contínua a cada onda além dos 5 níveis visuais
    const extraWaves = Math.max(0, wave - 1);
    return {
      ...base,
      rank: Math.max(base.level, wave),
      width: Math.min(6.0, base.width + extraWaves * 0.12),
      knockbackMult: Math.min(3.2, base.knockbackMult + extraWaves * 0.06),
      scoreMult: +(base.scoreMult + extraWaves * 0.04).toFixed(2),
      autoZap: base.autoZap + (wave >= 8 ? 1 : 0)
    };
  }

  function isEnemyVisible(e, strict = false) {
    const minY = strict ? Math.max(82, e.radius + 48) : 24;
    return e.y >= minY && e.y <= height - 8 && e.x >= 16 && e.x <= width - 16;
  }

  // 6 níveis de dificuldade com aceleração bem mais gradativa por onda
  const DIFFICULTIES = {
    beginner: { speedMult: 0.56, waveStep: 0.022, spawnRateMult: 1.42, startEmp: 3, startLife: 180, label: 'Iniciante' },
    easy: { speedMult: 0.70, waveStep: 0.030, spawnRateMult: 1.24, startEmp: 2, startLife: 150, label: 'Fácil' },
    medium: { speedMult: 0.86, waveStep: 0.038, spawnRateMult: 1.08, startEmp: 2, startLife: 120, label: 'Médio' },
    hard: { speedMult: 1.04, waveStep: 0.046, spawnRateMult: 0.94, startEmp: 1, startLife: 100, label: 'Difícil' },
    superhard: { speedMult: 1.24, waveStep: 0.055, spawnRateMult: 0.82, startEmp: 1, startLife: 80, label: 'Superdifícil' },
    nerd: { speedMult: 1.46, waveStep: 0.065, spawnRateMult: 0.70, startEmp: 1, startLife: 60, label: 'Nerd' }
  };

  // Persistência: Recorde, Ranking Top 5 e Medalhas/Conquistas
  const STORAGE_KEY = 'ztype_br_highscore_v1';
  const LEADERBOARD_KEY = 'ztype_br_leaderboard_v2';
  const MEDALS_KEY = 'ztype_br_medals_v1';
  let highScore = Number(localStorage.getItem(STORAGE_KEY) || 0);

  const MEDAL_DEFS = [
    { id: 'speedster', label: '⚡ Velocista (60+ PPM)' },
    { id: 'precision', label: '🎯 Precisão (97%+)' },
    { id: 'boss_slayer', label: '👑 Caçador de Chefes' },
    { id: 'echo_master', label: '🌟 Mestre do Eco Global' },
    { id: 'treasure_hunter', label: '💰 Caçador de Tesouros' },
    { id: 'survivor', label: '♾️ Sobrevivente (Onda 10+)' }
  ];

  function loadMedals() {
    try {
      const raw = localStorage.getItem(MEDALS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  let unlockedMedals = loadMedals();

  function unlockMedal(id) {
    if (unlockedMedals[id]) return;
    unlockedMedals[id] = true;
    localStorage.setItem(MEDALS_KEY, JSON.stringify(unlockedMedals));
    const def = MEDAL_DEFS.find((m) => m.id === id);
    if (def && state === 'playing') {
      AudioFX.playUpgrade();
      spawnFloatingText(player.x, player.y - 98, `🏅 CONQUISTA: ${def.label}`, '#fde047');
    }
  }

  function renderMedals() {
    medalsGridEl.innerHTML = '';
    for (const m of MEDAL_DEFS) {
      const div = document.createElement('div');
      div.className = 'medal-pill' + (unlockedMedals[m.id] ? ' unlocked' : '');
      div.textContent = m.label;
      medalsGridEl.appendChild(div);
    }
  }

  const SKINS = {
    cyan:     { hull1: '#475569', hull2: '#f8fafc', canopy1: '#7dd3fc', canopy2: '#0284c7', accent: '#38f2ff' },
    phoenix:  { hull1: '#7c2d12', hull2: '#fef08a', canopy1: '#fde047', canopy2: '#ea580c', accent: '#ff9f1c' },
    crimson:  { hull1: '#4c0519', hull2: '#fecdd3', canopy1: '#fda4af', canopy2: '#be123c', accent: '#ff3b6b' },
    emerald:  { hull1: '#064e3b', hull2: '#d1fae5', canopy1: '#6ee7b7', canopy2: '#059669', accent: '#34d399' },
    amethyst: { hull1: '#3b0764', hull2: '#f3e8ff', canopy1: '#d8b4fe', canopy2: '#7e22ce', accent: '#c084fc' },
    gold:     { hull1: '#713f12', hull2: '#fef9c3', canopy1: '#fde047', canopy2: '#ca8a04', accent: '#facc15' },
    obsidian: { hull1: '#0f172a', hull2: '#475569', canopy1: '#67e8f9', canopy2: '#0891b2', accent: '#22d3ee' },
    arctic:   { hull1: '#64748b', hull2: '#ffffff', canopy1: '#bae6fd', canopy2: '#0284c7', accent: '#7dd3fc' },
    plasma:   { hull1: '#831843', hull2: '#fce7f3', canopy1: '#f9a8d4', canopy2: '#db2777', accent: '#ec4899' },
    cobalt:   { hull1: '#1e3a8a', hull2: '#dbeafe', canopy1: '#93c5fd', canopy2: '#2563eb', accent: '#60a5fa' },
    venom:    { hull1: '#365314', hull2: '#ecfccb', canopy1: '#bef264', canopy2: '#65a30d', accent: '#a3e635' },
    prism:    { hull1: '#312e81', hull2: '#e0f2fe', canopy1: '#fde047', canopy2: '#c084fc', accent: '#38f2ff' }
  };

  const VISUAL_PREFS_KEY = 'ztype_br_visual_prefs_v1';
  const SAVE_GAME_KEY = 'ztype_br_save_v1';

  function loadVisualPrefs() {
    try {
      const raw = localStorage.getItem(VISUAL_PREFS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return {};
  }

  const savedVisual = loadVisualPrefs();
  let selectedSkin = savedVisual.skin && SKINS[savedVisual.skin] ? savedVisual.skin : 'cyan';
  let render3D = savedVisual.render3D !== undefined ? Boolean(savedVisual.render3D) : true;
  let wingmanColorMode = savedVisual.wingmanColorMode || 'complement';
  let customColors = {
    useCustom: Boolean(savedVisual.customColors?.useCustom),
    hull: savedVisual.customColors?.hull || '#94a3b8',
    accent: savedVisual.customColors?.accent || '#38f2ff',
    canopy: savedVisual.customColors?.canopy || '#0ea5e9'
  };

  function saveVisualPrefs() {
    try {
      localStorage.setItem(
        VISUAL_PREFS_KEY,
        JSON.stringify({
          skin: selectedSkin,
          render3D,
          wingmanColorMode,
          customColors
        })
      );
    } catch {}
  }

  function loadLeaderboard() {
    try {
      const raw = localStorage.getItem(LEADERBOARD_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
    } catch {
      return [];
    }
  }

  function saveLeaderboardEntry(entry) {
    const list = loadLeaderboard();
    list.push(entry);
    list.sort((a, b) => b.score - a.score);
    const trimmed = list.slice(0, 5);
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(trimmed));
    if (trimmed.length > 0 && trimmed[0].score > highScore) {
      highScore = trimmed[0].score;
      localStorage.setItem(STORAGE_KEY, String(highScore));
    }
    return trimmed;
  }

  function renderRanking() {
    const list = loadLeaderboard();
    rankingListEl.innerHTML = '';
    if (list.length === 0) {
      const p = document.createElement('p');
      p.className = 'ranking-empty';
      p.textContent = 'Nenhuma missão registrada ainda. Jogue uma partida para entrar no ranking!';
      rankingListEl.appendChild(p);
      return;
    }
    list.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'ranking-item';

      const pos = document.createElement('span');
      pos.className = 'ranking-pos';
      pos.textContent = `#${index + 1}`;

      const sc = document.createElement('span');
      sc.className = 'ranking-score';
      sc.textContent = `${item.score.toLocaleString('pt-BR')} pts`;

      const waveEl = document.createElement('span');
      waveEl.className = 'ranking-meta';
      waveEl.textContent = `Onda ${String(item.wave).padStart(2, '0')} • ${item.wpm} PPM`;

      const diffEl = document.createElement('span');
      diffEl.className = 'ranking-meta';
      diffEl.textContent = item.diff || 'Piloto';

      row.append(pos, sc, waveEl, diffEl);
      rankingListEl.appendChild(row);
    });
  }

  startHighscoreEl.textContent = highScore.toLocaleString('pt-BR');

  // Estado principal do jogo
  let width = window.innerWidth;
  let height = window.innerHeight;
  let dynamicScale = 1.0; // Escala adaptativa (1.0 -> 0.85 -> 0.75) para manter 30-60 FPS em iGPU
  let fpsAvg = 60;
  let fpsLowTime = 0;
  let fpsHighTime = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.25) * dynamicScale;
  let lastFocusDockKey = '';
  let cachedMonoCharW = 0;
  let waveStartScore = 0;

  let state = 'menu'; // 'menu' | 'playing' | 'paused' | 'gameover'
  let difficulty = 'medium';
  let playMode = 'endless'; // 'campaign' | 'endless'
  let selectedForce = 'round';
  let stance = 'balanced'; // 'balanced' | 'overdrive' | 'surgical'
  const mutators = { missiles: false, noatoms: false, earlyconv: false };

  // Segunda Nave Aliada (Desbloqueada SOMENTE na Onda 10, ativada pelo atalho F3)
  // Tem o MESMO desempenho/armas do jogador, ataca OUTROS inimigos e transfere TODAS as forças e pontos para o jogador!
  const WINGMAN_UNLOCK_WAVE = 10;
  const wingman = {
    active: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: -Math.PI / 2,
    targetAngle: -Math.PI / 2,
    recoil: 0,
    fireTimer: 0,
    pulseCooldown: 0,
    targetEnemy: null,
    unlockedNotified: false
  };

  const MAX_ORBIT_ATOMS = 12;
  let radioactiveWaveTimer = 3.2;
  let lastShipForm = 1;

  const SHIP_FORM_NAMES = [
    'CAÇA DELTA',
    'INTERCEPTOR DUPLO',
    'CRUZADOR CANARD',
    'DESTRÓIER QUÂNTICO',
    'CRUZADOR SOLAR X',
    'DREADNOUGHT PLASMA',
    'ARCANJO HIPERNOVA',
    'TITÃ QUÂNTICO SUPREMO'
  ];

  function getShipForm(level) {
    if (level >= 25) return 8;
    if (level >= 20) return 7;
    if (level >= 15) return 6;
    if (level >= 11) return 5;
    if (level >= 8) return 4;
    if (level >= 5) return 3;
    if (level >= 3) return 2;
    return 1;
  }

  function getTotalAtomPower() {
    return player.atoms + (player.atomLives || 0) * MAX_ORBIT_ATOMS + (player.atomReserve || 0);
  }

  function addAtoms(amount, x = player.x, y = player.y - 24, label = '') {
    if (amount <= 0) return;
    let remaining = amount;
    if (player.atoms < MAX_ORBIT_ATOMS) {
      const space = MAX_ORBIT_ATOMS - player.atoms;
      const toOrbit = Math.min(space, remaining);
      player.atoms += toOrbit;
      remaining -= toOrbit;
    }
    if (remaining > 0) {
      player.atomReserve = (player.atomReserve || 0) + remaining;
      while (player.atomReserve >= MAX_ORBIT_ATOMS) {
        player.atomReserve -= MAX_ORBIT_ATOMS;
        player.atomLives = (player.atomLives || 0) + 1;
        AudioFX.playUpgrade();
        spawnFloatingText(
          player.x,
          player.y - 92,
          `☢️ +1 VIDA ATÔMICA! (Total: ${player.atomLives})`,
          '#bef264'
        );
      }
    }
    if (label) {
      const power = getTotalAtomPower();
      const icon = power >= 15 ? '☢️' : '⚛️';
      spawnFloatingText(x, y, `+${amount} ${icon} ${label}`, getRadioactiveColor(power));
    }
  }

  function getAtomOrbitRadius() {
    // Raio de alcance ampliado que cresce com o poder atômico total (de 66px até 118px!)
    const power = Math.min(60, getTotalAtomPower());
    return 66 + Math.min(52, power * 0.9);
  }

  function getRadioactiveColor(atomPower) {
    if (atomPower >= 36) return '#bef264'; // Nuclear Crítico
    if (atomPower >= 24) return '#a3e635'; // Verde-Limão Radioativo Forte
    if (atomPower >= 12) return '#4ade80'; // Verde Radioativo
    return '#38f2ff';                      // Ciano Atômico
  }

  // Dispara ondas radioativas de longo alcance que atingem inimigos de longe!
  function emitRadioactiveWave(originX, originY, isHitCounter = false) {
    const power = getTotalAtomPower();
    if (power <= 0) return;
    const clampedPower = Math.min(60, power);
    const radColor = getRadioactiveColor(clampedPower);
    const waveCount = clampedPower >= 36 ? 3 : clampedPower >= 15 ? 2 : 1;
    const maxRange = (isHitCounter ? 240 : 185) + clampedPower * (isHitCounter ? 8.2 : 6.2);
    const letterDamage = clampedPower >= 36 ? 3 : clampedPower >= 18 ? 2 : 1;

    for (let w = 0; w < waveCount; w++) {
      shockwaves.push({
        x: originX,
        y: originY,
        radius: 26 + w * 22,
        maxRadius: maxRange + w * 38,
        alpha: isHitCounter ? 0.92 : 0.72,
        color: radColor,
        isEmp: clampedPower >= 24
      });
    }

    if (isHitCounter && clampedPower >= 10) {
      spawnFloatingText(
        originX,
        originY - 76,
        `☢️ ONDA RADIOATIVA (${Math.round(maxRange)}m)!`,
        radColor
      );
      AudioFX.playShieldHit();
    }

    // Atinge inimigos de longe dentro do alcance radioativo!
    // REGRA: A radioatividade NUNCA destrói palavras comuns/chefes sozinha — deixa sempre pelo menos 1 letra para o jogador digitar!
    for (const e of [...enemies]) {
      if (!e || e._destroyed || !isEnemyVisible(e, false)) continue;
      const dist = Math.hypot(e.x - originX, e.y - originY);
      if (dist <= maxRange) {
        e.hitFlash = 0.22;
        if (e.type === 'missile') {
          spawnExplosion(e.x, e.y, radColor, 10);
          completeEnemyWord(e);
          continue;
        }
        if (e.type !== 'boss') {
          const push = isHitCounter ? 24 : 12;
          const ang = Math.atan2(e.y - originY, e.x - originX);
          e.x += Math.cos(ang) * push * 0.5;
          e.y = Math.max(18, e.y - push);
        }
        for (let k = 0; k < letterDamage; k++) {
          // Nunca elimina a última letra — o jogador SEMPRE precisa digitar para finalizar a palavra!
          if (countUnhitLetters(e) <= 1) break;
          const nIdx = getNextUnhitIndex(e);
          if (nIdx >= 0) {
            e.hitMask[nIdx] = true;
          }
        }
      }
    }
  }

  // Micro hit-stop cinematográfico (segundos) ao destruir Chefes e Fragatas
  let hitStopTimer = 0;

  // Sistema de Cartas de Upgrade Roguelike entre Ondas (escolhe 1 de 3 após cada Chefe)
  const UPGRADE_CARDS = [
    {
      id: 'wingman_turbo',
      icon: '🚀',
      title: 'Aliada Overclock',
      desc: 'Nave Auxiliadora (Onda 10+) atira +30% mais rápido e recarrega o Pulso Auxiliar antes.',
      rarity: 'epic',
      rarityLabel: 'ÉPICA',
      apply: () => { activePerks.wingmanTurbo++; }
    },
    {
      id: 'tesla_chain',
      icon: '⚡',
      title: 'Cadeia Tesla +2',
      desc: 'Arco Tesla salta para +2 inimigos extras próximos em cada disparo.',
      rarity: 'rare',
      rarityLabel: 'RARA',
      apply: () => { activePerks.teslaBonus += 2; }
    },
    {
      id: 'shield_regen',
      icon: '🛡️',
      title: 'Blindagem Regenerativa',
      desc: 'Ganha +1 Proteção agora e +1 Proteção extra a cada novo setor.',
      rarity: 'rare',
      rarityLabel: 'RARA',
      apply: () => { activePerks.shieldRegen++; grantOuterShield(1, 'CARTA TÁTICA'); }
    },
    {
      id: 'nova_blast',
      icon: '💥',
      title: 'Explosão em Cadeia',
      desc: 'Inimigos destruídos arrancam 1 letra de inimigos vizinhos próximos!',
      rarity: 'epic',
      rarityLabel: 'ÉPICA',
      apply: () => { activePerks.novaBlast++; }
    },
    {
      id: 'beam_fast',
      icon: '🔋',
      title: 'Reator Wave Beam',
      desc: 'Wave Beam carrega +35% mais rápido a cada letra acertada.',
      rarity: 'common',
      rarityLabel: 'COMUM',
      apply: () => { activePerks.beamMult += 0.35; }
    },
    {
      id: 'score_mult',
      icon: '💎',
      title: 'Multiplicador Cósmico',
      desc: '+25% permanente em todos os pontos ganhos nesta missão.',
      rarity: 'rare',
      rarityLabel: 'RARA',
      apply: () => { activePerks.scoreMult += 0.25; }
    },
    {
      id: 'atom_forge',
      icon: '⚛️',
      title: 'Forja Atômica',
      desc: '+3 Átomos 360° imediatos e +1 Átomo automático ao iniciar cada onda.',
      rarity: 'rare',
      rarityLabel: 'RARA',
      apply: () => { activePerks.atomsPerWave++; addAtoms(3, player.x, player.y - 40, 'FORJA ATÔMICA'); }
    },
    {
      id: 'life_boost',
      icon: '❤️',
      title: 'Nanoreparo do Casco',
      desc: '+80 Vida imediata e +40% de vida extra ao destruir inimigos.',
      rarity: 'common',
      rarityLabel: 'COMUM',
      apply: () => { activePerks.lifeMult += 0.4; player.life += 80; }
    },
    {
      id: 'swarm_extra',
      icon: '🎯',
      title: 'Enxame Duplo',
      desc: 'Modo Enxame dispara +1 micromíssil teleguiado adicional por acerto.',
      rarity: 'rare',
      rarityLabel: 'RARA',
      apply: () => { activePerks.swarmExtra++; }
    },
    {
      id: 'sentinel_ai',
      icon: '🛰️',
      title: 'IA Sentinela Suprema',
      desc: '+2 cargas de Drones Sentinelas e +60% XP de evolução da IA.',
      rarity: 'common',
      rarityLabel: 'COMUM',
      apply: () => { activePerks.sentinelXpMult += 0.6; sentinel.charges = Math.min(5, sentinel.charges + 2); sentinel.maxCharges = Math.max(sentinel.maxCharges, 5); }
    },
    {
      id: 'emp_overcharge',
      icon: '🌩️',
      title: 'Capacitor EMP',
      desc: '+2 cargas EMP imediatas e limite máximo elevado para 5 cargas.',
      rarity: 'common',
      rarityLabel: 'COMUM',
      apply: () => { activePerks.maxEmp = Math.max(activePerks.maxEmp, 5); empCharges = Math.min(activePerks.maxEmp, empCharges + 2); }
    },
    {
      id: 'vortex_pull',
      icon: '🌀',
      title: 'Poço Gravitacional',
      desc: 'Modo Vórtice ganha +45% de raio gravitacional e empurra inimigos mais forte.',
      rarity: 'common',
      rarityLabel: 'COMUM',
      apply: () => { activePerks.vortexBonus += 0.45; }
    }
  ];

  function createDefaultPerks() {
    return {
      wingmanTurbo: 0,
      teslaBonus: 0,
      shieldRegen: 0,
      novaBlast: 0,
      beamMult: 1.0,
      scoreMult: 1.0,
      atomsPerWave: 0,
      lifeMult: 1.0,
      swarmExtra: 0,
      sentinelXpMult: 1.0,
      maxEmp: 3,
      vortexBonus: 0
    };
  }

  let activePerks = createDefaultPerks();
  let pendingUpgradeChoices = [];
  let pendingNextWave = 0;
  let botAutoPickTimer = null;

  function openUpgradeSelection(nextWaveNum) {
    if (!upgradeDialog || !upgradeCardsGrid) {
      startWave(nextWaveNum);
      return;
    }
    clearMovementKeys();
    state = 'paused';
    pendingNextWave = nextWaveNum;

    const shuffled = UPGRADE_CARDS.slice().sort(() => Math.random() - 0.5);
    pendingUpgradeChoices = shuffled.slice(0, 3);
    upgradeCardsGrid.innerHTML = '';

    pendingUpgradeChoices.forEach((card, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `upgrade-card rarity-${card.rarity}`;
      btn.innerHTML = `
        <div class="upgrade-card-top">
          <span class="upgrade-card-icon">${card.icon}</span>
          <span class="upgrade-card-key">[ ${idx + 1} ]</span>
        </div>
        <div class="upgrade-card-title">${card.title}</div>
        <div class="upgrade-card-desc">${card.desc}</div>
        <div class="upgrade-card-rarity">${card.rarityLabel}</div>
      `;
      btn.addEventListener('click', () => chooseUpgradeCard(idx));
      upgradeCardsGrid.appendChild(btn);
    });

    AudioFX.playWaveClear();
    upgradeDialog.showModal();

    if (botAutoPickTimer) clearTimeout(botAutoPickTimer);
    if (botMode) {
      botAutoPickTimer = setTimeout(() => {
        if (upgradeDialog.open) chooseUpgradeCard(Math.floor(Math.random() * pendingUpgradeChoices.length));
      }, 1100);
    }
  }

  function chooseUpgradeCard(index) {
    const card = pendingUpgradeChoices[index];
    if (!card) return;
    if (botAutoPickTimer) {
      clearTimeout(botAutoPickTimer);
      botAutoPickTimer = null;
    }
    card.apply();
    if (upgradeDialog.open) upgradeDialog.close();
    state = 'playing';
    AudioFX.playUpgrade();
    spawnFloatingText(player.x, player.y - 90, `${card.icon} ${card.title.toUpperCase()}!`, '#fde047');
    const targetWave = pendingNextWave || wave + 1;
    pendingNextWave = 0;
    pendingUpgradeChoices = [];
    startWave(targetWave);
  }

  const STANCES = {
    balanced: { label: '⚖️ Equilibrado', scoreMult: 1.0, beamMult: 1.0, enemySpeedMult: 1.0, missDamage: 0, perfectBonus: 1.0 },
    overdrive: { label: '⚡ Sobrecarga', scoreMult: 1.45, beamMult: 1.4, enemySpeedMult: 1.15, missDamage: 8, perfectBonus: 1.0 },
    surgical: { label: '🎯 Cirúrgico', scoreMult: 1.15, beamMult: 0.85, enemySpeedMult: 1.05, missDamage: 0, perfectBonus: 1.35 }
  };

  function getMutatorScoreMult() {
    let m = 1.0;
    if (mutators.missiles) m += 0.25;
    if (mutators.noatoms) m += 0.35;
    if (mutators.earlyconv) m += 0.30;
    return m;
  }

  const FORCE_STYLES = {
    round: { name: 'ROUND', color: '#ff9f1c', glow: 'rgba(255, 159, 28, 0.55)', shredCd: 0.55 },
    shadow: { name: 'SHADOW', color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.55)', shredCd: 0.5 },
    cyclone: { name: 'CYCLONE', color: '#c084fc', glow: 'rgba(192, 132, 252, 0.55)', shredCd: 0.34 }
  };

  const forcePod = {
    type: 'round',
    attached: true,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    spin: 0,
    crystal: 'none', // 'none' | 'red' | 'blue' | 'yellow'
    shredTimer: 0,
    yellowCounter: 0,
    level: 1,
    xp: 0
  };

  function addForcePodXP(amount) {
    if (amount <= 0) return;
    forcePod.xp = (forcePod.xp || 0) + amount;
    const needed = forcePod.level * 18;
    if (forcePod.level < 8 && forcePod.xp >= needed) {
      forcePod.xp -= needed;
      forcePod.level++;
      AudioFX.playUpgrade();
      shockwaves.push({
        x: forcePod.x,
        y: forcePod.y,
        radius: 8,
        maxRadius: 68,
        alpha: 0.85,
        color: FORCE_STYLES[forcePod.type].color
      });
      spawnFloatingText(
        forcePod.x,
        forcePod.y - 26,
        `⚡ FORCE POD EVOLUIU: NV ${forcePod.level}!`,
        FORCE_STYLES[forcePod.type].color
      );
      updateHUD();
    }
  }

  // Calibragem de Precisão Progressiva (sobe ao digitar corretamente, cai ao errar)
  let precisionMeter = 40; // 0..100%
  // Integridade do Escudo de Proteção Externa (enfraquece com o tempo e sob ataques -> precisa buscar mais!)
  let shieldIntegrity = 100; // 0..100%
  let shieldWarnedLow = false;

  let beamCharge = 0; // 0..100
  let waveBeams = [];
  let reboundBolts = [];
  let botMode = false;
  let botTypeTimer = 0;
  let campaignCleared = false;
  const CAMPAIGN_FINAL_WAVE = 20;

  // Detecção de digitação super rápida -> Proteção + Modo Eco Global de Letra (15s)
  let bossLasers = [];
  let treasureTimer = 22;
  let meteorTimer = 17;
  let missedLetters = {};
  let recentHitTimes = [];
  let letterEchoTimer = 0;
  let letterEchoCooldown = 0;

  // Armamento automático evolutivo limitado: Drones Sentinelas (aprendem conforme você digita e destroem)
  const SENTINEL_TIERS = [
    { level: 1, minXP: 0, ammo: 14, interval: 0.60, shots: 1 },
    { level: 2, minXP: 25, ammo: 18, interval: 0.48, shots: 1 },
    { level: 3, minXP: 65, ammo: 22, interval: 0.38, shots: 1 },
    { level: 4, minXP: 120, ammo: 26, interval: 0.30, shots: 2 },
    { level: 5, minXP: 200, ammo: 32, interval: 0.22, shots: 2 }
  ];

  const sentinel = {
    charges: 1,
    maxCharges: 3,
    activeAmmo: 0,
    fireTimer: 0,
    sideToggle: 1,
    learnXP: 0,
    iqLevel: 1
  };

  function getSentinelTier() {
    let base = SENTINEL_TIERS[0];
    for (const t of SENTINEL_TIERS) {
      if (sentinel.learnXP >= t.minXP || wave >= t.level) base = t;
    }
    const extra = Math.max(0, wave - 1);
    return {
      level: Math.max(base.level, wave),
      ammo: Math.min(48, base.ammo + extra * 2),
      interval: Math.max(0.14, +(base.interval - extra * 0.015).toFixed(3)),
      shots: wave >= 7 ? 3 : base.shots
    };
  }

  function addSentinelXP(amount) {
    sentinel.learnXP += amount;
    const tier = getSentinelTier();
    if (tier.level > sentinel.iqLevel) {
      sentinel.iqLevel = tier.level;
      AudioFX.playUpgrade();
      spawnFloatingText(player.x, player.y - 84, `🛰️ SENTINELA EVOLUIU: IA NV ${tier.level}!`, '#34d399');
    }
  }

  // Utilitários de hitMask (mantém a palavra inteira visível, apenas escurecendo letras já atingidas)
  function getNextUnhitIndex(e) {
    if (!e.hitMask) return -1;
    for (let i = 0; i < e.hitMask.length; i++) {
      if (!e.hitMask[i]) return i;
    }
    return -1;
  }

  function countUnhitLetters(e) {
    if (!e.hitMask) return 0;
    let c = 0;
    for (let i = 0; i < e.hitMask.length; i++) {
      if (!e.hitMask[i]) c++;
    }
    return c;
  }

  function hasAnyHitLetter(e) {
    if (!e.hitMask) return false;
    return e.hitMask.some(Boolean);
  }

  function resetEnemyWord(e, newWord) {
    e.word = newWord;
    e.norm = normalizeText(newWord);
    e.hitMask = new Array(e.word.length).fill(false);
    e.typedCount = 0;
  }

  const player = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: -Math.PI / 2,
    targetAngle: -Math.PI / 2,
    recoil: 0,
    shieldPulse: 0,
    life: 100,
    outerShield: 0,
    atoms: 3,
    atomAngle: 0,
    atomHitCooldown: 0,
    weaponAcc: 0,
    weaponLevel: 1
  };

  const keysHeld = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false
  };

  function clearMovementKeys() {
    keysHeld.ArrowUp = false;
    keysHeld.ArrowDown = false;
    keysHeld.ArrowLeft = false;
    keysHeld.ArrowRight = false;
  }

  let stars = [];
  let nebulae = [];
  let planet = { x: 0, y: 0, r: 90, hasRing: true };
  let enemies = [];
  let lasers = [];
  let playerMissiles = [];
  let pickups = [];
  let particles = [];
  let shockwaves = [];
  let floatingTexts = [];
  let pickupDropTimer = 9;

  let lockedEnemy = null;
  let score = 0;
  let wave = 1;
  let combo = 0;
  let bestCombo = 0;
  let kills = 0;
  let wordsCompleted = 0;
  let perfectStreak = 0;
  let empCharges = 1;
  let correctKeys = 0;
  let totalKeys = 0;
  let activePlayTime = 0;
  let shakeTime = 0;
  let shakeIntensity = 0;
  let dangerPulse = 0;

  // Controle de onda / formações
  let waveSpawnQueue = [];
  let waveTotalCount = 0;
  let waveClearedCount = 0;
  let spawnTimer = 0;
  let waveBannerTimer = 0;
  let nextWaveDelay = 0;
  let enemyIdCounter = 1;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    // Escala adaptativa segura para PCs sem GPU dedicada (Intel HD/UHD, AMD Vega)
    const baseDpr = Math.min(window.devicePixelRatio || 1, 1.25);
    dpr = Math.max(0.65, baseDpr * dynamicScale);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cachedMonoCharW = 0;

    player.x = Math.max(36, Math.min(width - 36, player.x || width / 2));
    player.y = Math.max(120, Math.min(height - 44, player.y || height - 66));
    SpaceBG?.init(width, height);
    initStars();
  }

  function initStars() {
    const count = Math.min(185, Math.floor((width * height) / 7600));
    stars = [];
    for (let i = 0; i < count; i++) {
      const layer = Math.random();
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: layer < 0.6 ? 1.1 : layer < 0.9 ? 1.9 : 2.8,
        speed: layer < 0.6 ? 12 : layer < 0.9 ? 30 : 60,
        alpha: 0.25 + layer * 0.68,
        twinkle: Math.random() * Math.PI * 2
      });
    }
    nebulae = [
      { x: width * 0.22, y: height * 0.3, r: Math.max(width, height) * 0.32, speed: 6 },
      { x: width * 0.78, y: height * 0.65, r: Math.max(width, height) * 0.36, speed: 9 }
    ];
    planet = {
      x: width * 0.78,
      y: height * 0.28,
      r: Math.min(92, Math.max(54, width * 0.065)),
      hasRing: true
    };
  }

  function getActiveFirstLetters() {
    const set = new Set();
    for (const e of enemies) {
      if (e.remainingNorm.length > 0) {
        set.add(e.remainingNorm[0]);
      }
    }
    return set;
  }

  // Constrói ondas refinadas com formações e Chefes de Setor a cada 5 ondas
  function buildWaveQueue(waveNum) {
    const isBossWave = waveNum % 5 === 0;
    const queue = [];

    if (isBossWave) {
      // Escolta inicial + Nave-Mãe Chefe
      queue.push({ type: 'fighter', xNorm: 0.25 });
      queue.push({ type: 'fighter', xNorm: 0.75 });
      queue.push({ type: 'boss', xNorm: 0.5 });
      return queue;
    }

    // Escala segura para 100.000.000+ ondas sem jamais estourar memória ou travar o FPS!
    const totalBase = Math.min(
      48,
      6 + Math.floor(Math.min(waveNum, 20) * 1.4 + Math.log2(Math.max(1, waveNum)) * 2.2)
    );
    const frigates = waveNum >= 2 ? Math.min(6, 1 + Math.floor((Math.min(waveNum, 30) - 1) / 3)) : 0;

    // Formação de abertura em V a partir da onda 2
    if (waveNum >= 2) {
      queue.push({ type: 'interceptor', xNorm: 0.35 });
      queue.push({ type: 'interceptor', xNorm: 0.65 });
    }

    const remaining = Math.max(4, totalBase - queue.length);
    for (let i = 0; i < remaining; i++) {
      const r = Math.random();
      if (waveNum >= 3 && r < 0.26) {
        queue.push({ type: 'interceptor' });
      } else if (waveNum >= 4 && r > 0.74) {
        queue.push({ type: 'cruiser' });
      } else {
        queue.push({ type: 'fighter' });
      }
    }

    // Insere Fragatas Lança-Mísseis (naves grandes) espaçadas na onda
    for (let f = 0; f < frigates; f++) {
      const pos = Math.floor(((f + 1) / (frigates + 1)) * queue.length);
      const xNorm = frigates === 1 ? 0.5 : 0.24 + (f / Math.max(1, frigates - 1)) * 0.52;
      queue.splice(pos, 0, { type: 'frigate', xNorm });
    }

    return queue;
  }

  function createEnemy(type, opts = {}) {
    const diff = DIFFICULTIES[difficulty];
    const forbidden = getActiveFirstLetters();

    let tier = 'short';
    if (type === 'missile') tier = Math.random() < 0.7 ? 'tiny' : 'short';
    else if (type === 'interceptor') tier = 'short';
    else if (type === 'fighter') tier = wave >= 3 && Math.random() < 0.45 ? 'medium' : 'short';
    else if (type === 'cruiser') tier = 'medium';
    else if (type === 'frigate') tier = 'long';
    else if (type === 'boss') tier = 'long';

    const word = pickWord(tier, forbidden);
    if (!word) return null;

    const norm = normalizeText(word);
    const margin = Math.min(130, width * 0.14);
    const x =
      opts.x !== undefined
        ? opts.x
        : opts.xNorm !== undefined
          ? margin + opts.xNorm * (width - margin * 2)
          : margin + Math.random() * (width - margin * 2);
    const y = opts.y !== undefined ? opts.y : type === 'boss' ? -70 : -42;

    const waveSpeedScale = 1 + Math.min(1.65, (wave - 1) * diff.waveStep);
    let baseSpeed = 42;
    let radius = 18;
    let color = '#38f2ff';
    let points = 100;
    let lifeGain = 10;
    let damage = 25;
    let phasesTotal = 1;

    if (type === 'treasure') {
      baseSpeed = 125;
      radius = 22;
      color = '#fde047';
      points = 650;
      lifeGain = 15;
      damage = 0;
    } else if (type === 'meteor') {
      baseSpeed = 95;
      radius = 16;
      color = '#fb923c';
      points = 120;
      lifeGain = 6;
      damage = 18;
    } else if (type === 'missile') {
      baseSpeed = 108;
      radius = 12;
      color = '#ff4d6d';
      points = 95;
      lifeGain = 5;
      damage = 42;
    } else if (type === 'interceptor') {
      baseSpeed = 68;
      radius = 16;
      color = '#a78bfa';
      points = 140;
      lifeGain = 10;
      damage = 44;
    } else if (type === 'cruiser') {
      baseSpeed = 38;
      radius = 24;
      color = '#34d399';
      points = 220;
      lifeGain = 14;
      damage = 62;
    } else if (type === 'frigate') {
      baseSpeed = 24;
      radius = 36;
      color = '#ff9f1c';
      points = 420;
      lifeGain = 24;
      damage = 85;
    } else if (type === 'boss') {
      baseSpeed = 28;
      radius = 58;
      color = '#ff3b6b';
      points = 1400;
      lifeGain = 55;
      damage = 135;
      phasesTotal = Math.min(8, 3 + Math.floor(wave / 5));
    }

    // Inimigos fortes multi-palavra (exigem digitar 2, 3, 4 ou 5 vezes conforme a nave fica poderosa!)
    let wordsTotal = 1;
    if (type !== 'boss' && type !== 'missile' && type !== 'treasure' && type !== 'meteor') {
      if (type === 'frigate') {
        wordsTotal = wave >= 20 ? 5 : wave >= 14 ? 4 : wave >= 8 ? 3 : wave >= 4 ? 2 : 1;
      } else if (type === 'cruiser') {
        wordsTotal = wave >= 22 ? 4 : wave >= 14 ? 3 : wave >= 7 ? 2 : 1;
      } else if (type === 'fighter' || type === 'interceptor') {
        wordsTotal = wave >= 24 ? 3 : wave >= 13 ? 2 : (mutators.earlyconv && wave >= 5 ? 2 : 1);
      }
    }

    const launchSide = opts.launchSide || (Math.random() < 0.5 ? -1 : 1);

    return {
      id: enemyIdCounter++,
      type,
      word,
      norm,
      hitMask: new Array(word.length).fill(false),
      typedCount: 0,
      get remainingNorm() {
        let out = '';
        for (let i = 0; i < this.norm.length; i++) {
          if (!this.hitMask[i]) out += this.norm[i];
        }
        return out;
      },
      x,
      y,
      vx: type === 'missile' ? launchSide * 130 : type === 'treasure' ? launchSide * 135 : type === 'meteor' ? launchSide * 75 : 0,
      vy: type === 'missile' ? 25 : type === 'treasure' ? 0 : type === 'meteor' ? 105 : 0,
      speed: baseSpeed * waveSpeedScale * diff.speedMult * STANCES[stance].enemySpeedMult,
      radius,
      color,
      points,
      lifeGain,
      damage,
      angle: Math.PI / 2,
      wobblePhase: Math.random() * Math.PI * 2,
      hitFlash: 0,
      bossSpecialCd: type === 'boss' ? 3.2 : 0,
      // Mísseis-palavra mais agressivos lançados por Fragatas e Chefes
      missileCooldown:
        type === 'frigate'
          ? 2.4 + Math.random() * 0.9
          : type === 'boss'
            ? 2.0
            : 0,
      missileCharge: 0,
      launchToggle: 1,
      // Fases de múltiplas palavras para Chefes e Convergência (Onda 20+)
      phasesTotal,
      phasesRemaining: phasesTotal,
      wordsTotal,
      wordsRemaining: wordsTotal,
      tier,
      convergePending: wordsTotal > 1,
      convergedOnce: false,
      totalLetters: word.length,
      countsForWave: type !== 'missile' && type !== 'treasure' && type !== 'meteor',
      trailTimer: 0
    };
  }

  function launchMissileFrom(ship, side) {
    const offsetX = side * (ship.radius * 0.72);
    const offsetY = ship.radius * 0.25;
    const missile = createEnemy('missile', {
      x: ship.x + offsetX,
      y: ship.y + offsetY,
      launchSide: side
    });
    if (!missile) return;
    enemies.push(missile);
    AudioFX.playMissileLaunch();

    // Clarão no lançador
    for (let i = 0; i < 8; i++) {
      const ang = Math.random() * Math.PI * 2;
      particles.push({
        x: ship.x + offsetX,
        y: ship.y + offsetY,
        vx: Math.cos(ang) * (30 + Math.random() * 60),
        vy: Math.sin(ang) * (30 + Math.random() * 60),
        life: 0.25,
        maxLife: 0.25,
        size: 2.2,
        color: '#ff9f1c'
      });
    }
  }

  function startWave(waveNum) {
    const prevSector = getSector(wave);
    wave = waveNum;
    const sector = getSector(waveNum);
    const isBossWave = waveNum % 5 === 0;

    waveSpawnQueue = buildWaveQueue(waveNum);
    waveTotalCount = waveSpawnQueue.length;
    waveClearedCount = 0;
    spawnTimer = 0.7;
    nextWaveDelay = 0;

    // A cada nova onda, TODAS as armas evoluem (Canhão, Force Pod, Sentinela e Wave Beam)!
    if (waveNum > 1) {
      const wTier = getCurrentWeaponTier();
      const sTier = getSentinelTier();
      player.weaponLevel = wTier.rank;
      sentinel.iqLevel = sTier.level;
      const newForm = getShipForm(player.weaponLevel);
      if (newForm > lastShipForm) {
        lastShipForm = newForm;
        shockwaves.push({
          x: player.x,
          y: player.y,
          radius: 14,
          maxRadius: 140,
          alpha: 0.9,
          color: '#fde047'
        });
        spawnFloatingText(
          player.x,
          player.y - 98,
          `✨ TRANSFORMAÇÃO 3D • FORMA ${newForm}: ${SHIP_FORM_NAMES[newForm - 1]}!`,
          '#fde047'
        );
      }
      AudioFX.playUpgrade();
      spawnFloatingText(
        player.x,
        player.y - 74,
        `⚡ TODAS AS ARMAS EVOLUÍRAM — NV ${waveNum}!`,
        '#c084fc'
      );
    }

    // Bônus de vida ao avançar de setor + carta de Blindagem Regenerativa
    if (waveNum > 1 && sector.num !== prevSector.num) {
      player.life += 40;
      spawnFloatingText(player.x, player.y - 54, '+40 VIDA (NOVO SETOR)!', '#34d399');
      if (activePerks.shieldRegen > 0) {
        grantOuterShield(activePerks.shieldRegen, 'BLINDAGEM REGEN');
      }
    }

    // Ao passar de onda: os pontos ganhos na onda retornam em Átomos (até 12 + Vidas Atômicas) e Escudo!
    if (waveNum > 1) {
      const waveEarned = Math.max(0, score - waveStartScore);
      const bonusAtoms = Math.max(1, Math.min(12, Math.floor(waveEarned / 450)));
      const bonusShield = Math.max(1, Math.min(3, Math.floor(waveEarned / 1600) + 1));
      addAtoms(bonusAtoms);
      grantOuterShield(bonusShield, 'RETORNO DA ONDA');
      spawnFloatingText(
        player.x,
        player.y - 116,
        `✨ PONTOS → +${bonusAtoms} ⚛️ ÁTOMOS • +${bonusShield} 🛡️ ESCUDO!`,
        '#38f2ff'
      );
    }
    waveStartScore = score;

    // Carta Forja Atômica: +Átomos a cada nova onda
    if (waveNum > 1 && activePerks.atomsPerWave > 0) {
      addAtoms(activePerks.atomsPerWave);
    }

    // A cada 3 ondas ganha +1 carga EMP e +1 carga Sentinela
    if (waveNum > 1 && (waveNum - 1) % 3 === 0) {
      if (empCharges < activePerks.maxEmp) {
        empCharges++;
        spawnFloatingText(player.x, player.y - 36, '+1 EMP!', '#38f2ff');
      }
      if (sentinel.charges < sentinel.maxCharges) {
        sentinel.charges++;
        spawnFloatingText(player.x, player.y - 52, '+1 🛰️ SENTINELA!', '#34d399');
      }
    }

    waveBanner.classList.toggle('boss-alert', isBossWave);
    waveBannerSub.textContent = isBossWave
      ? `ALERTA DE SETOR 0${sector.num} • ${sector.name}`
      : `SETOR 0${sector.num} • ${sector.name}`;
    waveBannerText.textContent = isBossWave
      ? `CHEFE • ONDA ${String(waveNum).padStart(2, '0')}`
      : `ONDA ${String(waveNum).padStart(2, '0')}`;
    waveBanner.hidden = false;
    waveBannerTimer = isBossWave ? 2.6 : 2.0;

    // Desbloqueio da Segunda Nave Aliada na Onda 10 (ativada pelo atalho F3)
    if (waveNum >= WINGMAN_UNLOCK_WAVE && !wingman.unlockedNotified) {
      wingman.unlockedNotified = true;
      AudioFX.playUpgrade();
      spawnFloatingText(
        player.x,
        player.y - 102,
        '🚀 NAVE ALIADA DESBLOQUEADA! Pressione F3 para ativar!',
        '#38f2ff'
      );
    }

    if (isBossWave) {
      AudioFX.playBossWarning();
      AudioFX.startBGM('boss');
    } else {
      AudioFX.startBGM(letterEchoTimer > 0 ? 'echo' : 'stage');
    }
    if (waveNum >= 10) unlockMedal('survivor');

    saveGameState(true);
    updateHUD();
  }

  function saveGameState(silent = false) {
    if (state !== 'playing' && state !== 'paused') return false;
    try {
      const payload = {
        version: 1,
        savedAt: Date.now(),
        difficulty,
        playMode,
        selectedForce,
        stance,
        mutators: { ...mutators },
        activeWeaponMode,
        score,
        wave,
        combo,
        bestCombo,
        kills,
        wordsCompleted,
        perfectStreak,
        empCharges,
        beamCharge,
        correctKeys,
        totalKeys,
        activePlayTime,
        campaignCleared,
        player: {
          life: player.life,
          outerShield: player.outerShield,
          atoms: player.atoms,
          atomLives: player.atomLives || 0,
          atomReserve: player.atomReserve || 0,
          weaponAcc: player.weaponAcc,
          weaponLevel: player.weaponLevel
        },
        forcePod: {
          type: forcePod.type,
          crystal: forcePod.crystal,
          level: forcePod.level || 1,
          xp: forcePod.xp || 0
        },
        sentinel: {
          charges: sentinel.charges,
          learnXP: sentinel.learnXP,
          iqLevel: sentinel.iqLevel
        },
        wingman: {
          active: wingman.active && wave >= WINGMAN_UNLOCK_WAVE,
          unlockedNotified: wingman.unlockedNotified
        },
        activePerks: { ...activePerks }
      };
      localStorage.setItem(SAVE_GAME_KEY, JSON.stringify(payload));
      refreshSavedGameButton();
      if (!silent) {
        AudioFX.playPickup();
        spawnFloatingText(player.x, player.y - 88, `💾 JOGO SALVO — ONDA ${String(wave).padStart(2, '0')}!`, '#34d399');
        if (pauseSaveStatus) {
          pauseSaveStatus.textContent = `Jogo salvo na Onda ${String(wave).padStart(2, '0')} (${score.toLocaleString('pt-BR')} pts).`;
        }
      }
      return true;
    } catch {
      return false;
    }
  }

  function loadSavedGameData() {
    try {
      const raw = localStorage.getItem(SAVE_GAME_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || typeof data.wave !== 'number' || data.wave < 1) return null;
      return data;
    } catch {
      return null;
    }
  }

  function refreshSavedGameButton() {
    if (!btnContinueSaved) return;
    const saved = loadSavedGameData();
    if (saved) {
      btnContinueSaved.hidden = false;
      btnContinueSaved.textContent = `▶ Continuar Salvo (Onda ${String(saved.wave).padStart(2, '0')} • ${Number(saved.score || 0).toLocaleString('pt-BR')} pts)`;
    } else {
      btnContinueSaved.hidden = true;
    }
  }

  function resumeSavedGame() {
    const saved = loadSavedGameData();
    if (!saved) {
      startGame();
      return;
    }

    difficulty = DIFFICULTIES[saved.difficulty] ? saved.difficulty : 'medium';
    playMode = saved.playMode === 'campaign' ? 'campaign' : 'endless';
    selectedForce = FORCE_STYLES[saved.selectedForce] ? saved.selectedForce : 'round';
    stance = STANCES[saved.stance] ? saved.stance : 'balanced';
    mutators.missiles = Boolean(saved.mutators?.missiles);
    mutators.noatoms = Boolean(saved.mutators?.noatoms);
    mutators.earlyconv = Boolean(saved.mutators?.earlyconv);
    activeWeaponMode = WEAPON_MODES[saved.activeWeaponMode] ? saved.activeWeaponMode : 'standard';

    // Sincroniza botões do menu com estado restaurado
    diffButtons.forEach((b) => b.classList.toggle('active', b.dataset.diff === difficulty));
    gameModeButtons.forEach((b) => b.classList.toggle('active', b.dataset.gamemode === playMode));
    forceButtons.forEach((b) => b.classList.toggle('active', b.dataset.force === selectedForce));
    mutatorButtons.forEach((b) => b.classList.toggle('active', Boolean(mutators[b.dataset.mut])));

    if (typeof resetSession === 'function') resetSession();
    enemies = [];
    lasers = [];
    playerMissiles = [];
    waveBeams = [];
    reboundBolts = [];
    bossLasers = [];
    pickups = [];
    particles = [];
    shockwaves = [];
    floatingTexts = [];
    lockedEnemy = null;
    pickupDropTimer = 8;
    treasureTimer = 22;
    meteorTimer = 17;
    missedLetters = {};
    clearMovementKeys();

    score = Number(saved.score || 0);
    wave = Math.max(1, Number(saved.wave || 1));
    combo = Number(saved.combo || 0);
    bestCombo = Number(saved.bestCombo || 0);
    kills = Number(saved.kills || 0);
    wordsCompleted = Number(saved.wordsCompleted || 0);
    perfectStreak = Number(saved.perfectStreak || 0);
    empCharges = Number(saved.empCharges ?? 1);
    beamCharge = Number(saved.beamCharge || 0);
    correctKeys = Number(saved.correctKeys || 0);
    totalKeys = Number(saved.totalKeys || 0);
    activePlayTime = Number(saved.activePlayTime || 0);
    campaignCleared = Boolean(saved.campaignCleared);
    shakeTime = 0;

    player.x = width / 2;
    player.y = height - 66;
    player.vx = 0;
    player.vy = 0;
    player.angle = -Math.PI / 2;
    player.targetAngle = -Math.PI / 2;
    player.recoil = 0;
    player.life = Math.max(20, Number(saved.player?.life || DIFFICULTIES[difficulty].startLife));
    player.outerShield = Number(saved.player?.outerShield || 0);
    player.atoms = Math.min(MAX_ORBIT_ATOMS, Number(saved.player?.atoms ?? 3));
    player.atomLives = Number(saved.player?.atomLives || 0);
    player.atomReserve = Number(saved.player?.atomReserve || 0);
    waveStartScore = score;
    player.weaponAcc = Number(saved.player?.weaponAcc || 0);
    player.weaponLevel = Math.max(1, Number(saved.player?.weaponLevel || wave));
    lastShipForm = getShipForm(player.weaponLevel);
    radioactiveWaveTimer = 3.0;

    forcePod.type = FORCE_STYLES[saved.forcePod?.type] ? saved.forcePod.type : selectedForce;
    forcePod.crystal = saved.forcePod?.crystal || 'none';
    forcePod.level = Math.max(1, Number(saved.forcePod?.level || 1));
    forcePod.xp = Number(saved.forcePod?.xp || 0);
    forcePod.attached = true;
    precisionMeter = 50;
    shieldIntegrity = 100;
    shieldWarnedLow = false;
    forcePod.vx = 0;
    forcePod.vy = 0;
    forcePod.x = width / 2;
    forcePod.y = height - 110;

    sentinel.charges = Number(saved.sentinel?.charges ?? 1);
    sentinel.activeAmmo = 0;
    sentinel.fireTimer = 0;
    sentinel.learnXP = Number(saved.sentinel?.learnXP || 0);
    sentinel.iqLevel = Number(saved.sentinel?.iqLevel || 1);

    wingman.active = Boolean(saved.wingman?.active) && wave >= WINGMAN_UNLOCK_WAVE;
    wingman.unlockedNotified = Boolean(saved.wingman?.unlockedNotified) || wave >= WINGMAN_UNLOCK_WAVE;
    wingman.x = Math.min(width - 48, player.x + 88);
    wingman.y = player.y + 8;
    wingman.vx = 0;
    wingman.vy = 0;
    wingman.angle = -Math.PI / 2;
    wingman.targetAngle = -Math.PI / 2;
    wingman.recoil = 0;
    wingman.fireTimer = 0;
    wingman.pulseCooldown = 0;
    wingman.targetEnemy = null;
    activePerks = { ...createDefaultPerks(), ...(saved.activePerks || {}) };
    sentinel.maxCharges = Math.max(3, activePerks.sentinelXpMult > 1 ? 5 : 3);
    hitStopTimer = 0;

    botMode = false;
    botTypeTimer = 0;
    recentHitTimes = [];
    letterEchoTimer = 0;
    letterEchoCooldown = 0;

    bossHud.hidden = true;
    startScreen.hidden = true;
    state = 'playing';
    startWave(wave);
    spawnFloatingText(player.x, player.y - 72, `▶ PARTIDA RETOMADA • ONDA ${String(wave).padStart(2, '0')}!`, '#34d399');
    updateHUD();
  }

  function toggleWingman() {
    if (state !== 'playing') return;
    if (wave < WINGMAN_UNLOCK_WAVE) {
      AudioFX.playMiss();
      spawnFloatingText(
        player.x,
        player.y - 76,
        `🔒 NAVE ALIADA DISPONÍVEL NA ONDA ${WINGMAN_UNLOCK_WAVE}!`,
        '#ff9f1c'
      );
      return;
    }
    wingman.active = !wingman.active;
    if (wingman.active) {
      wingman.x = Math.max(44, Math.min(width - 44, player.x + (player.x > width / 2 ? -88 : 88)));
      wingman.y = player.y + 6;
      wingman.vx = 0;
      wingman.vy = 0;
      wingman.targetEnemy = null;
      AudioFX.playUpgrade();
      spawnFloatingText(player.x, player.y - 84, '🚀 NAVE ALIADA ATIVADA! (Forças e pts pra você)', '#38f2ff');
    } else {
      wingman.targetEnemy = null;
      AudioFX.playForceToggle();
      spawnFloatingText(player.x, player.y - 68, '🚀 NAVE ALIADA EM ESPERA', '#93a7c8');
    }
    updateHUD();
  }

  function cycleWeaponMode() {
    if (state !== 'playing') return;
    const idx = WEAPON_MODE_ORDER.indexOf(activeWeaponMode);
    activeWeaponMode = WEAPON_MODE_ORDER[(idx + 1) % WEAPON_MODE_ORDER.length];
    const info = WEAPON_MODES[activeWeaponMode];
    AudioFX.playForceToggle();
    spawnFloatingText(player.x, player.y - 76, `ARMA: ${info.label}`, info.color);
    updateHUD();
  }

  function collectPickupForPlayer(p, collectorLabel = '') {
    const suffix = collectorLabel ? ` (${collectorLabel})` : '';
    if (p.type === 'shield') {
      grantOuterShield(1, `BÔNUS COLETADO${suffix}`);
    } else if (p.type === 'life') {
      player.life += 25;
      AudioFX.playPickup();
      spawnFloatingText(p.x, p.y - 10, `+25 ❤️ BÔNUS${suffix}`, '#34d399');
    } else if (p.type === 'emp') {
      empCharges = Math.min(3, empCharges + 1);
      AudioFX.playPickup();
      spawnFloatingText(p.x, p.y - 10, `+1 ⚡ EMP${suffix}`, '#ff9f1c');
    } else if (p.type === 'atom') {
      AudioFX.playShieldGain();
      addAtoms(2, p.x, p.y - 12, `ÁTOMOS${suffix}`);
    } else if (p.type === 'accumulator') {
      player.weaponAcc++;
      beamCharge = Math.min(100, beamCharge + 35);
      AudioFX.playUpgrade();
      spawnFloatingText(p.x, p.y - 12, `+1 🔋 ACUMULADOR!${suffix}`, '#facc15');
    } else if (p.type === 'sentinel') {
      sentinel.charges = Math.min(sentinel.maxCharges, sentinel.charges + 1);
      AudioFX.playUpgrade();
      spawnFloatingText(p.x, p.y - 12, `+1 🛰️ SENTINELA!${suffix}`, '#34d399');
    } else if (p.type === 'crystal_red') {
      forcePod.crystal = 'red';
      AudioFX.playUpgrade();
      spawnFloatingText(p.x, p.y - 12, `CRISTAL VERMELHO: LASER!${suffix}`, '#f43f5e');
    } else if (p.type === 'crystal_blue') {
      forcePod.crystal = 'blue';
      AudioFX.playUpgrade();
      spawnFloatingText(p.x, p.y - 12, `CRISTAL AZUL: RICOCHETE!${suffix}`, '#38bdf8');
    } else if (p.type === 'crystal_yellow') {
      forcePod.crystal = 'yellow';
      AudioFX.playUpgrade();
      spawnFloatingText(p.x, p.y - 12, `CRISTAL AMARELO: TELEGUIADO!${suffix}`, '#facc15');
    }
  }

  function startGame() {
    const diff = DIFFICULTIES[difficulty];
    if (typeof resetSession === 'function') resetSession();
    enemies = [];
    lasers = [];
    playerMissiles = [];
    waveBeams = [];
    reboundBolts = [];
    bossLasers = [];
    pickups = [];
    particles = [];
    shockwaves = [];
    floatingTexts = [];
    lockedEnemy = null;
    pickupDropTimer = 8;
    treasureTimer = 22;
    meteorTimer = 17;
    missedLetters = {};
    beamCharge = 0;
    clearMovementKeys();

    forcePod.type = selectedForce;
    forcePod.attached = true;
    forcePod.crystal = 'none';
    forcePod.level = 1;
    forcePod.xp = 0;
    precisionMeter = 40;
    shieldIntegrity = 100;
    shieldWarnedLow = false;
    forcePod.vx = 0;
    forcePod.vy = 0;
    forcePod.x = width / 2;
    forcePod.y = height - 110;

    score = 0;
    wave = 1;
    combo = 0;
    bestCombo = 0;
    kills = 0;
    wordsCompleted = 0;
    perfectStreak = 0;
    empCharges = diff.startEmp;
    correctKeys = 0;
    totalKeys = 0;
    activePlayTime = 0;
    shakeTime = 0;

    player.x = width / 2;
    player.y = height - 66;
    player.vx = 0;
    player.vy = 0;
    player.angle = -Math.PI / 2;
    player.targetAngle = -Math.PI / 2;
    player.recoil = 0;
    player.life = diff.startLife;
    player.outerShield = 0;
    player.atoms = mutators.noatoms ? 0 : 3;
    player.atomLives = 0;
    player.atomReserve = 0;
    waveStartScore = 0;
    player.weaponAcc = 0;
    player.weaponLevel = 1;
    lastShipForm = 1;
    radioactiveWaveTimer = 3.2;
    sentinel.charges = 1;
    sentinel.activeAmmo = 0;
    sentinel.fireTimer = 0;
    sentinel.learnXP = 0;
    sentinel.iqLevel = 1;
    wingman.active = false;
    wingman.unlockedNotified = false;
    wingman.x = Math.min(width - 48, width / 2 + 88);
    wingman.y = height - 60;
    wingman.vx = 0;
    wingman.vy = 0;
    wingman.angle = -Math.PI / 2;
    wingman.targetAngle = -Math.PI / 2;
    wingman.recoil = 0;
    wingman.fireTimer = 0;
    wingman.pulseCooldown = 0;
    wingman.targetEnemy = null;
    activePerks = createDefaultPerks();
    sentinel.maxCharges = 3;
    hitStopTimer = 0;
    campaignCleared = false;
    botTypeTimer = 0;
    recentHitTimes = [];
    letterEchoTimer = 0;
    letterEchoCooldown = 0;

    bossHud.hidden = true;
    startScreen.hidden = true;
    state = 'playing';
    startWave(1);
    updateHUD();
  }

  function continueFromCurrentWave() {
    const diff = DIFFICULTIES[difficulty];
    enemies = [];
    lasers = [];
    playerMissiles = [];
    waveBeams = [];
    reboundBolts = [];
    pickups = [];
    particles = [];
    shockwaves = [];
    floatingTexts = [];
    lockedEnemy = null;
    pickupDropTimer = 8;
    clearMovementKeys();

    forcePod.attached = true;
    forcePod.x = width / 2;
    forcePod.y = height - 110;
    forcePod.vx = 0;
    forcePod.vy = 0;

    combo = 0;
    shakeTime = 0;
    player.x = width / 2;
    player.y = height - 66;
    player.vx = 0;
    player.vy = 0;
    player.angle = -Math.PI / 2;
    player.targetAngle = -Math.PI / 2;
    player.recoil = 0;
    player.life = diff.startLife;
    player.outerShield = Math.max(1, player.outerShield);
    player.atoms = Math.max(3, player.atoms);
    if (empCharges < 1) empCharges = 1;

    bossHud.hidden = true;
    state = 'playing';
    startWave(wave);
    spawnFloatingText(player.x, player.y - 52, `CONTINUANDO • +${diff.startLife} ❤️`, '#34d399');
    updateHUD();
  }

  function spawnPickup(x, y, forceType) {
    if (pickups.length >= 14) return;
    let type = forceType;
    if (!type) {
      const r = Math.random();
      if (r < 0.18) type = 'shield';
      else if (r < 0.30) type = 'life';
      else if (r < 0.45) type = 'atom';
      else if (r < 0.60) type = 'accumulator';
      else if (r < 0.72) type = 'sentinel';
      else if (r < 0.80) type = 'crystal_red';
      else if (r < 0.88) type = 'crystal_blue';
      else if (r < 0.94) type = 'crystal_yellow';
      else type = empCharges < 3 ? 'emp' : 'sentinel';
    }
    const clampedX = Math.max(46, Math.min(width - 46, x));
    pickups.push({
      x: clampedX,
      y,
      vy: 68 + Math.random() * 22,
      type,
      phase: Math.random() * Math.PI * 2,
      radius: 17
    });
  }

  function activateSentinel() {
    if (state !== 'playing' || sentinel.charges <= 0) return false;
    const tier = getSentinelTier();
    sentinel.charges--;
    sentinel.activeAmmo += tier.ammo;
    sentinel.fireTimer = 0.18;
    AudioFX.playUpgrade();
    spawnFloatingText(
      player.x,
      player.y - 62,
      `🛰️ SENTINELAS IA NV ${tier.level} (${tier.ammo} TIROS)!`,
      '#34d399'
    );
    updateHUD();
    return true;
  }

  function fireAtomicSpecial() {
    if (state !== 'playing' || player.weaponAcc < 3) return false;
    player.weaponAcc -= 3;
    addAtoms(3);
    AudioFX.playAtomicSpecial();
    triggerShake(0.5, 11);

    spawnFloatingText(player.x, player.y - 72, 'TEMPESTADE ATÔMICA 360°!', '#facc15');

    // Onda de choque dourada e ciano 360°
    shockwaves.push({
      x: player.x,
      y: player.y,
      radius: 20,
      maxRadius: Math.max(width, height) * 0.78,
      alpha: 0.95,
      color: '#facc15',
      isEmp: true
    });
    shockwaves.push({
      x: player.x,
      y: player.y,
      radius: 10,
      maxRadius: Math.max(width, height) * 0.55,
      alpha: 0.9,
      color: '#38f2ff',
      isEmp: true
    });

    // Dispara 12 mísseis atômicos em 360° e devasta apenas inimigos VISÍVEIS na tela
    const targets = enemies.filter((e) => isEnemyVisible(e, false));
    for (let k = 0; k < 12; k++) {
      const ang = (k / 12) * Math.PI * 2;
      const t = targets.length > 0 ? targets[k % targets.length] : null;
      playerMissiles.push({
        x: player.x + Math.cos(ang) * 24,
        y: player.y + Math.sin(ang) * 24,
        vx: Math.cos(ang) * 380,
        vy: Math.sin(ang) * 380,
        targetId: t ? t.id : -1,
        targetX: t ? t.x : player.x + Math.cos(ang) * 350,
        targetY: t ? t.y : player.y + Math.sin(ang) * 350,
        letter: '⚛',
        life: 0.85
      });
    }

    for (const e of targets) {
      if (e.type === 'missile') {
        completeEnemyWord(e);
      } else if (e.type === 'boss') {
        completeEnemyWord(e);
      } else if (countUnhitLetters(e) <= 4) {
        completeEnemyWord(e);
      } else {
        let left = 4;
        for (let idx = e.hitMask.length - 1; idx >= 0 && left > 0; idx--) {
          if (!e.hitMask[idx]) {
            e.hitMask[idx] = true;
            left--;
          }
        }
        e.y = Math.max(20, e.y - 90);
        e.hitFlash = 0.25;
      }
    }

    updateHUD();
    return true;
  }

  function toggleForcePod() {
    if (state !== 'playing') return;
    AudioFX.playForceToggle();
    if (forcePod.attached) {
      forcePod.attached = false;
      forcePod.vx = 0;
      forcePod.vy = -420 - (forcePod.level - 1) * 28;
      addForcePodXP(4);
      spawnFloatingText(forcePod.x, forcePod.y - 20, `${FORCE_STYLES[forcePod.type].name} NV ${forcePod.level} LANÇADO!`, FORCE_STYLES[forcePod.type].color);
    } else {
      forcePod.attached = true;
      addForcePodXP(3);
      spawnFloatingText(player.x, player.y - 40, `FORCE NV ${forcePod.level} ACOPLADO!`, FORCE_STYLES[forcePod.type].color);
    }
  }

  function fireWaveBeam() {
    if (state !== 'playing' || beamCharge < 100) return false;
    beamCharge = 0;
    AudioFX.playWaveBeam();
    triggerShake(0.4, 9);

    const aimX = lockedEnemy ? lockedEnemy.x : player.x;
    const beamX = aimX;
    const beamHalfW = Math.min(92, 54 + (wave - 1) * 3);

    waveBeams.push({
      x: beamX,
      startY: player.y - 16,
      life: 0.48,
      maxLife: 0.48,
      width: beamHalfW * 2,
      color: FORCE_STYLES[forcePod.type].color
    });

    spawnFloatingText(player.x, player.y - 60, 'MEGA WAVE CANNON!', '#ff9f1c');

    // Atinge apenas inimigos e mísseis VISÍVEIS no corredor do feixe!
    const targets = enemies.filter((e) => isEnemyVisible(e, false));
    for (const e of targets) {
      if (Math.abs(e.x - beamX) <= beamHalfW + e.radius) {
        completeEnemyWord(e);
      }
    }

    updateHUD();
    return true;
  }

  function grantOuterShield(amount, reason) {
    player.outerShield += amount;
    shieldIntegrity = 100;
    shieldWarnedLow = false;
    AudioFX.playShieldGain();
    spawnFloatingText(
      player.x,
      player.y - 58,
      `+${amount} PROTEÇÃO EXTERNA (${reason})`,
      '#38f2ff'
    );
    shockwaves.push({
      x: player.x,
      y: player.y,
      radius: 26,
      maxRadius: 95,
      alpha: 0.75,
      color: '#38f2ff'
    });
  }

  function checkWeaponUpgrade() {
    const tier = getCurrentWeaponTier();
    if (tier.rank > player.weaponLevel) {
      player.weaponLevel = tier.rank;
      AudioFX.playUpgrade();
      spawnFloatingText(
        player.x,
        player.y - 78,
        `ARMAMENTO NV ${tier.rank}: ${tier.name}!`,
        '#c084fc'
      );
      shockwaves.push({
        x: player.x,
        y: player.y,
        radius: 20,
        maxRadius: 150,
        alpha: 0.85,
        color: tier.color,
        isEmp: true
      });
    }
  }

  function returnToMenu() {
    state = 'menu';
    AudioFX.stopBGM();
    enemies = [];
    lasers = [];
    shockwaves = [];
    floatingTexts = [];
    lockedEnemy = null;
    waveBanner.hidden = true;
    bossHud.hidden = true;
    startHighscoreEl.textContent = highScore.toLocaleString('pt-BR');
    refreshSavedGameButton();
    startScreen.hidden = false;
    btnStart.focus();
  }

  function triggerGameOver() {
    state = 'gameover';
    AudioFX.stopBGM();
    clearMovementKeys();
    bossHud.hidden = true;
    AudioFX.playGameOver();
    spawnExplosion(player.x, player.y, '#38f2ff', 46);
    triggerShake(0.45, 10);

    const accuracy = totalKeys > 0 ? Math.round((correctKeys / totalKeys) * 100) : 100;
    const wpm = computeWPM();

    const prevHigh = highScore;
    saveLeaderboardEntry({
      score,
      wave,
      wpm,
      accuracy,
      diff: DIFFICULTIES[difficulty].label,
      date: new Date().toISOString()
    });
    const isNewRecord = score > prevHigh && score > 0;

    statScore.textContent = score.toLocaleString('pt-BR');
    statWave.textContent = String(wave).padStart(2, '0');
    statAccuracy.textContent = `${accuracy}%`;
    statWpm.textContent = `${wpm} PPM`;
    statKills.textContent = String(kills);
    statBestCombo.textContent = String(bestCombo);
    gameoverRecordBadge.hidden = !isNewRecord;
    btnContinueWave.textContent = `Continuar da Onda ${String(wave).padStart(2, '0')}`;

    const weakSorted = Object.entries(missedLetters)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    statWeakLetters.textContent =
      weakSorted.length > 0
        ? weakSorted.map(([ch, n]) => `${ch.toUpperCase()} (${n}x)`).join('  •  ')
        : 'Nenhuma — digitação impecável!';

    if (wpm >= 60) unlockMedal('speedster');
    if (accuracy >= 97 && totalKeys >= 40) unlockMedal('precision');

    if (!gameoverDialog.open) {
      gameoverDialog.showModal();
    }
  }

  function handlePlayerDamage(collidingEnemy) {
    // Contra-ataque em Ondas Radioativas de longo alcance sempre que for atingido tendo Átomos!
    if (player.atoms > 0) {
      emitRadioactiveWave(player.x, player.y, true);
    }

    // Se encostar diretamente em algo externo: Proteção Externa absorve mas ENFRAQUECE (e chefes/mísseis potentes podem vazar dano!)
    const dmgScale = 1.45 * (1 + Math.min(3.0, (wave - 1) * 0.16));
    const fullDmg = Math.round((collidingEnemy.damage || 35) * dmgScale);

    if (player.outerShield > 0 || player.atoms > 0) {
      let msg = 'PROTEÇÃO ABSORVEU!';
      let leakDmg = 0;
      if (player.outerShield > 0) {
        const isHeavy = collidingEnemy.type === 'boss' || collidingEnemy.type === 'frigate' || collidingEnemy.type === 'missile';
        const integrityLoss = isHeavy ? 85 : 55;
        shieldIntegrity -= integrityLoss;
        if (shieldIntegrity <= 0) {
          player.outerShield = Math.max(0, player.outerShield - 1);
          shieldIntegrity = player.outerShield > 0 ? 75 : 0;
          shieldWarnedLow = false;
          msg = '🛡️ ESCUDO QUEBROU! BUSQUE MAIS!';
        } else {
          msg = `🛡️ ESCUDO ENFRAQUECEU (${Math.round(shieldIntegrity)}%)!`;
        }
        // Ataques pesados de Chefes / Fragatas / Mísseis vazam dano real se o escudo estiver enfraquecido!
        if (isHeavy && shieldIntegrity < 65) {
          leakDmg = Math.round(fullDmg * 0.45);
        }
      } else {
        player.atoms = Math.max(0, player.atoms - 3);
        msg = 'ÁTOMOS PERDIDOS NO IMPACTO!';
        if (collidingEnemy.type === 'boss') {
          leakDmg = Math.round(fullDmg * 0.5);
        }
      }

      if (leakDmg > 0) {
        player.life = Math.max(0, player.life - leakDmg);
        spawnFloatingText(player.x, player.y - 26, `PERFUROU -${leakDmg} ❤️`, '#ff3b6b');
        if (player.life <= 0) {
          if ((player.atomLives || 0) > 0) {
            player.atomLives--;
            player.atoms = MAX_ORBIT_ATOMS;
            player.life = 70;
            emitRadioactiveWave(player.x, player.y, true);
            spawnFloatingText(player.x, player.y - 72, `☢️ VIDA ATÔMICA SALVOU! (${player.atomLives})`, '#bef264');
          } else {
            updateHUD();
            triggerGameOver();
            return;
          }
        }
      }

      AudioFX.playShieldHit();
      triggerShake(0.32, 8);
      spawnFloatingText(player.x, player.y - 52, msg, '#38f2ff');

      shockwaves.push({
        x: player.x,
        y: player.y,
        radius: 30,
        maxRadius: 260,
        alpha: 0.9,
        color: '#38f2ff',
        isEmp: true
      });

      if (collidingEnemy.type !== 'boss') {
        spawnExplosion(collidingEnemy.x, collidingEnemy.y, collidingEnemy.color, 22);
        if (collidingEnemy.countsForWave) waveClearedCount++;
        enemies = enemies.filter((item) => item.id !== collidingEnemy.id);
        if (lockedEnemy && lockedEnemy.id === collidingEnemy.id) {
          lockedEnemy = null;
        }
      }

      for (const e of enemies) {
        const dist = Math.hypot(e.x - player.x, e.y - player.y);
        if (dist < 280) {
          e.y = Math.max(20, e.y - 140);
        }
      }
      updateHUD();
      return;
    }

    const dmg = fullDmg;
    player.life = Math.max(0, player.life - dmg);

    // Se a vida chegar a 0, tenta consumir 1 Vida Atômica (cada 12 átomos extras) para reviver!
    if (player.life <= 0 && (player.atomLives || 0) > 0) {
      player.atomLives--;
      player.atoms = MAX_ORBIT_ATOMS;
      player.life = 70;
      AudioFX.playAtomicSpecial();
      triggerShake(0.45, 10);
      emitRadioactiveWave(player.x, player.y, true);
      spawnFloatingText(player.x, player.y - 70, `☢️ VIDA ATÔMICA ATIVADA! (Restam ${player.atomLives})`, '#bef264');
      updateHUD();
      return;
    }

    if (player.life <= 0) {
      updateHUD();
      triggerGameOver();
      return;
    }

    AudioFX.playShieldHit();
    triggerShake(0.32, 8);
    spawnFloatingText(player.x, player.y - 48, `-${dmg} VIDA`, '#ff3b6b');

    shockwaves.push({
      x: player.x,
      y: player.y,
      radius: 26,
      maxRadius: 240,
      alpha: 0.9,
      color: '#ff3b6b',
      isEmp: true
    });

    // Destrói o inimigo/míssil que colidiu (se não for chefe) e empurra os demais
    if (collidingEnemy.type !== 'boss') {
      spawnExplosion(collidingEnemy.x, collidingEnemy.y, collidingEnemy.color, 20);
      if (collidingEnemy.countsForWave) waveClearedCount++;
      enemies = enemies.filter((item) => item.id !== collidingEnemy.id);
      if (lockedEnemy && lockedEnemy.id === collidingEnemy.id) {
        lockedEnemy = null;
      }
    }

    for (const e of enemies) {
      const dist = Math.hypot(e.x - player.x, e.y - player.y);
      if (dist < 260) {
        e.y = Math.max(20, e.y - 130);
      }
    }
    updateHUD();
  }

  function computeWPM() {
    if (activePlayTime < 2) return 0;
    const minutes = activePlayTime / 60;
    return Math.round((correctKeys / 5) / minutes);
  }

  function updateHUD() {
    const sector = getSector(wave);
    hudScore.textContent = String(score).padStart(6, '0');
    hudSectorLabel.textContent = `SETOR 0${sector.num}`;
    hudWave.textContent =
      playMode === 'endless'
        ? `ONDA ${String(wave).padStart(2, '0')} ∞`
        : `ONDA ${String(wave).padStart(2, '0')}`;
    const mult = 1 + Math.floor(combo / 10);
    hudCombo.textContent = `x${mult}`;
    hudLife.textContent = `❤️ ${player.life.toLocaleString('pt-BR')}`;
    hudLife.classList.toggle('low', player.life <= 35 && player.outerShield === 0);
    hudOuterShield.textContent =
      player.outerShield > 0
        ? `🛡️ ${player.outerShield} (${Math.round(shieldIntegrity)}%)`
        : '🛡️ 0';
    const totalAtomPower = getTotalAtomPower();
    const atomIcon = totalAtomPower >= 15 ? '☢️' : '⚛️';
    const atomLivesTag = (player.atomLives || 0) > 0 ? ` (+${player.atomLives})` : '';
    hudAtoms.textContent = `${atomIcon} ${player.atoms}${atomLivesTag}`;
    if (letterEchoTimer > 0) {
      hudEchoWrap.hidden = false;
      hudEcho.textContent = `⚡ ${Math.ceil(letterEchoTimer)}s`;
    } else {
      hudEchoWrap.hidden = true;
    }
    hudAcc.textContent = `🔋 ${player.weaponAcc}`;
    const mins = String(Math.floor(activePlayTime / 60)).padStart(2, '0');
    const secs = String(Math.floor(activePlayTime % 60)).padStart(2, '0');
    hudTime.textContent = `${mins}:${secs}`;
    hudWeapon.textContent = `NV ${player.weaponLevel}`;
    hudSentinel.textContent =
      sentinel.activeAmmo > 0
        ? `🛰️ ${sentinel.activeAmmo}t • IA${sentinel.iqLevel}`
        : `🛰️ ${sentinel.charges} • IA${sentinel.iqLevel}`;
    const crystalTag = forcePod.crystal === 'none' ? '' : ` • ${forcePod.crystal[0].toUpperCase()}`;
    hudForce.textContent = `${FORCE_STYLES[forcePod.type].name} NV${forcePod.level || 1}${crystalTag}`;
    const acc = totalKeys > 0 ? Math.round((correctKeys / totalKeys) * 100) : 100;
    const isPrecisionFocus = precisionMeter >= 80;
    hudAccuracy.textContent = isPrecisionFocus ? `🎯 ${Math.round(precisionMeter)}%` : `${Math.round(precisionMeter)}% (${acc}%)`;
    hudAccuracy.classList.toggle('focus', isPrecisionFocus);
    hudEmp.textContent = empCharges > 0 ? '⚡'.repeat(empCharges) : '—';
    hudWpm.textContent = String(computeWPM());
    btnEmp.disabled = state !== 'playing' || empCharges <= 0;
    btnBeam.disabled = state !== 'playing' || beamCharge < 100;
    btnSpecial.disabled = state !== 'playing' || player.weaponAcc < 3;
    btnSentinel.disabled = state !== 'playing' || sentinel.charges <= 0;
    btnBot.textContent = botMode ? 'Bot: ON 🤖' : 'Bot: OFF';
    btnBot.classList.toggle('active', botMode);
    btnStance.textContent = STANCES[stance].label;

    if (btnWingman) {
      const unlocked = wave >= WINGMAN_UNLOCK_WAVE;
      btnWingman.classList.toggle('unlocked', unlocked && !wingman.active);
      btnWingman.classList.toggle('active', unlocked && wingman.active);
      if (!unlocked) {
        btnWingman.textContent = `🔒 Aliada (O${WINGMAN_UNLOCK_WAVE})`;
      } else {
        btnWingman.textContent = wingman.active ? '🚀 Aliada: ON (F3)' : '🚀 Aliada: OFF (F3)';
      }
    }
    if (btnWeaponMode) {
      btnWeaponMode.textContent = WEAPON_MODES[activeWeaponMode].label;
    }
    if (btnToggle3D) {
      btnToggle3D.textContent = render3D ? '🧊 3D: ON' : '📐 2D: ON';
    }

    const beamPct = Math.min(100, Math.round(beamCharge));
    beamHudFill.style.width = `${beamPct}%`;
    beamHudFill.classList.toggle('ready', beamPct >= 100);
    beamHudPct.textContent = beamPct >= 100 ? 'PRONTO!' : `${beamPct}%`;

    // Barra de progresso da onda
    const pct = waveTotalCount > 0 ? Math.min(100, Math.round((waveClearedCount / waveTotalCount) * 100)) : 0;
    waveProgressFill.style.width = `${pct}%`;
    waveProgressText.textContent = `${waveClearedCount} / ${waveTotalCount}`;

    // Barra de vida CONTÍNUA do Chefe (diminui suavemente a cada letra digitada!)
    const activeBoss = enemies.find((e) => e.type === 'boss');
    if (activeBoss && state === 'playing') {
      bossHud.hidden = false;
      bossHudTitle.textContent =
        typeof generateBossTitle === 'function'
          ? `${generateBossTitle(wave)} • SETOR ${String(sector.num).padStart(2, '0')}`
          : `NAVE-MÃE • SETOR 0${sector.num}`;
      const curRemain = countUnhitLetters(activeBoss);
      const curLen = Math.max(1, activeBoss.word.length);
      const exactRatio = Math.max(0, Math.min(1, ((activeBoss.phasesRemaining - 1) + (curRemain / curLen)) / activeBoss.phasesTotal));
      const hpPct = Math.round(exactRatio * 100);
      bossHudPhases.textContent = `HP ${hpPct}% • FASE ${activeBoss.phasesRemaining}/${activeBoss.phasesTotal}`;
      bossBarFill.style.width = `${hpPct}%`;
    } else {
      bossHud.hidden = true;
    }

    updateFocusDock();
  }

  function updateFocusDock() {
    if (!focusDock || !focusWordEl || !focusHintEl) return;
    if (state !== 'playing') {
      focusDock.hidden = true;
      return;
    }
    focusDock.hidden = false;

    if (lockedEnemy && !lockedEnemy._destroyed) {
      const nextIdx = getNextUnhitIndex(lockedEnemy);
      focusWordEl.innerHTML = '';
      for (let i = 0; i < lockedEnemy.word.length; i++) {
        const span = document.createElement('span');
        span.textContent = lockedEnemy.word[i].toUpperCase();
        if (lockedEnemy.hitMask[i]) {
          span.className = 'fw-hit';
        } else if (i === nextIdx) {
          span.className = 'fw-next';
        } else {
          span.className = 'fw-rest';
        }
        focusWordEl.appendChild(span);
      }
    } else {
      focusWordEl.textContent = '';
    }

    // Dica contextual convidativa conforme recursos prontos
    let hintText = 'Digite a inicial de qualquer nave • Setas movem • F4 troca arma';
    let isReady = false;
    if (wave >= WINGMAN_UNLOCK_WAVE && !wingman.active) {
      hintText = '🚀 Pressione F3 para ativar sua Segunda Nave Aliada!';
      isReady = true;
    } else if (beamCharge >= 100) {
      hintText = '⚡ WAVE BEAM 100% — Pressione ENTER para disparar!';
      isReady = true;
    } else if (player.weaponAcc >= 3) {
      hintText = '☄️ TEMPESTADE ATÔMICA PRONTA — Pressione BACKSPACE!';
      isReady = true;
    } else if (sentinel.charges > 0 && sentinel.activeAmmo === 0 && enemies.length >= 4) {
      hintText = '🛰️ Pressione DELETE para chamar Drones Sentinelas!';
      isReady = true;
    } else if (lockedEnemy && !lockedEnemy._destroyed) {
      const nextIdx = getNextUnhitIndex(lockedEnemy);
      const nextCh = nextIdx >= 0 ? lockedEnemy.word[nextIdx].toUpperCase() : '';
      hintText = nextCh ? `Próxima tecla: [ ${nextCh} ] • TAB troca de alvo` : 'Alvo destruído!';
    }
    focusHintEl.textContent = hintText;
    focusHintEl.classList.toggle('ready', isReady);
  }

  function triggerShake(duration, intensity) {
    if (prefersReducedMotion) return;
    shakeTime = Math.max(shakeTime, duration);
    shakeIntensity = Math.max(shakeIntensity, intensity);
  }

  function spawnExplosion(x, y, color, count = 22) {
    const actualCount = prefersReducedMotion ? Math.ceil(count * 0.4) : count;
    const room = Math.max(0, 420 - particles.length);
    const toSpawn = Math.min(actualCount, room);
    for (let i = 0; i < toSpawn; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 230;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.35 + Math.random() * 0.45,
        maxLife: 0.8,
        size: 1.5 + Math.random() * 3.2,
        color
      });
    }
    if (shockwaves.length < 32) {
      shockwaves.push({
        x,
        y,
        radius: 8,
        maxRadius: count > 35 ? 125 : count > 25 ? 82 : 52,
        alpha: 0.8,
        color
      });
    }
  }

  function spawnFloatingText(x, y, text, color) {
    if (floatingTexts.length >= 28) floatingTexts.shift();
    floatingTexts.push({
      x,
      y,
      text,
      color,
      life: 1.0,
      maxLife: 1.0
    });
  }

  function fireLaserAt(enemy, lethal, sourceShip = player) {
    const tier = getCurrentWeaponTier();
    // Precisão real progressiva baseada na digitação correta (0..100%)
    const precRatio = Math.max(0, Math.min(1, precisionMeter / 100));
    const precisionFocus = precisionMeter >= 80;
    const spreadFactor = (1 - precRatio) * 18; // Quanto mais preciso você digita, mais cirúrgico o tiro fica!
    const modeInfo = WEAPON_MODES[activeWeaponMode] || WEAPON_MODES.standard;
    const dx = enemy.x - sourceShip.x;
    const dy = enemy.y - sourceShip.y;
    sourceShip.targetAngle = Math.atan2(dy, dx);
    sourceShip.recoil = 5 + Math.min(6, tier.level * 0.7);

    const perpX = -Math.sin(sourceShip.targetAngle);
    const perpY = Math.cos(sourceShip.targetAngle);
    const beamOffsets =
      tier.beams === 1
        ? [0]
        : tier.beams === 2
          ? [-7, 7]
          : tier.beams === 3
            ? [-11, 0, 11]
            : tier.beams === 4
              ? [-14, -5, 5, 14]
              : [-16, -8, 0, 8, 16];

    const beamColor = activeWeaponMode === 'standard' ? (lethal ? '#ff9f1c' : tier.color) : modeInfo.color;

    for (const offset of beamOffsets) {
      const muzzleX = sourceShip.x + Math.cos(sourceShip.targetAngle) * 20 + perpX * offset;
      const muzzleY = sourceShip.y + Math.sin(sourceShip.targetAngle) * 20 + perpY * offset;
      const jitterX = (Math.random() - 0.5) * spreadFactor;
      const jitterY = (Math.random() - 0.5) * spreadFactor;
      lasers.push({
        x: muzzleX,
        y: muzzleY,
        targetX: enemy.x + perpX * (offset * (precisionFocus ? 0.04 : 0.28)) + jitterX,
        targetY: enemy.y + perpY * (offset * (precisionFocus ? 0.04 : 0.28)) + jitterY,
        life: 0.14 + Math.min(0.08, tier.level * 0.01),
        maxLife: 0.14 + Math.min(0.08, tier.level * 0.01),
        width: lethal ? tier.width + 1 : tier.width,
        color: beamColor,
        precisionCore: precisionFocus
      });
    }

    // Efeitos especiais dos 4 novos sistemas de armas (Atalho F4) — tanto Jogador quanto Nave Aliada!
    if (activeWeaponMode === 'tesla') {
      // Arco Tesla: salta raios elétricos em cadeia (ampliado por cartas Roguelike!)
      const maxChains = 2 + (activePerks.teslaBonus || 0);
      const chainTargets = enemies
        .filter((e) => e.id !== enemy.id && !e._destroyed && isEnemyVisible(e, false))
        .sort((a, b) => Math.hypot(a.x - enemy.x, a.y - enemy.y) - Math.hypot(b.x - enemy.x, b.y - enemy.y))
        .slice(0, maxChains);
      let prevX = enemy.x;
      let prevY = enemy.y;
      for (const ct of chainTargets) {
        if (Math.hypot(ct.x - prevX, ct.y - prevY) <= 230) {
          lasers.push({
            x: prevX,
            y: prevY,
            targetX: ct.x,
            targetY: ct.y,
            life: 0.19,
            maxLife: 0.19,
            width: 3.2,
            color: '#7dd3fc',
            precisionCore: true
          });
          ct.hitFlash = 0.18;
          if (ct.type === 'missile') {
            completeEnemyWord(ct);
          } else {
            const idx = getNextUnhitIndex(ct);
            if (idx >= 0 && countUnhitLetters(ct) > 1) {
              ct.hitMask[idx] = true;
            }
          }
          prevX = ct.x;
          prevY = ct.y;
        }
      }
    } else if (activeWeaponMode === 'railgun') {
      // Canhão Railgun: feixe perfurante estendido até a borda da tela atravessando todos na linha!
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const farX = sourceShip.x + ux * Math.max(width, height);
      const farY = sourceShip.y + uy * Math.max(width, height);
      lasers.push({
        x: sourceShip.x + ux * 18,
        y: sourceShip.y + uy * 18,
        targetX: farX,
        targetY: farY,
        life: 0.22,
        maxLife: 0.22,
        width: 5.5,
        color: '#f43f5e',
        precisionCore: true
      });
      for (const other of [...enemies]) {
        if (other.id === enemy.id || other._destroyed || !isEnemyVisible(other, false)) continue;
        const ox = other.x - sourceShip.x;
        const oy = other.y - sourceShip.y;
        const proj = ox * ux + oy * uy;
        if (proj > 0) {
          const perpDist = Math.abs(ox * -uy + oy * ux);
          if (perpDist <= other.radius + 20) {
            other.hitFlash = 0.2;
            const idx = getNextUnhitIndex(other);
            if (idx >= 0) {
              other.hitMask[idx] = true;
              if (countUnhitLetters(other) <= 0) completeEnemyWord(other);
            }
          }
        }
      }
    } else if (activeWeaponMode === 'swarm') {
      // Enxame de Mísseis: lança micromísseis extras em outros alvos visíveis!
      const swarmCount = 1 + (activePerks.swarmExtra || 0);
      const alts = enemies
        .filter((e) => e.id !== enemy.id && !e._destroyed && isEnemyVisible(e, false))
        .sort((a, b) => b.y - a.y)
        .slice(0, swarmCount);
      for (const alt of alts) {
        const idx = getNextUnhitIndex(alt);
        if (idx >= 0) {
          playerMissiles.push({
            x: sourceShip.x + (Math.random() < 0.5 ? -18 : 18),
            y: sourceShip.y - 8,
            vx: (Math.random() - 0.5) * 180,
            vy: -320,
            target: alt,
            absIdx: idx,
            life: 2.2
          });
        }
      }
    } else if (activeWeaponMode === 'vortex') {
      // Vórtice Gravitacional: puxa e desacelera inimigos próximos ao ponto de impacto!
      const vMult = 1 + (activePerks.vortexBonus || 0);
      if (shockwaves.length < 36) {
        shockwaves.push({
          x: enemy.x,
          y: enemy.y,
          radius: 12,
          maxRadius: 115 * vMult,
          alpha: 0.7,
          color: '#c084fc'
        });
      }
      for (const near of enemies) {
        if (near.id === enemy.id || near._destroyed || near.type === 'boss') continue;
        const d = Math.hypot(near.x - enemy.x, near.y - enemy.y);
        if (d > 8 && d <= 155 * vMult) {
          near.x += ((enemy.x - near.x) / d) * (14 * vMult);
          near.y = Math.max(20, near.y - 10 * vMult);
          near.hitFlash = Math.max(near.hitFlash, 0.14);
        }
      }
    }

    const sparkCount = 5 + tier.level * 2;
    for (let i = 0; i < sparkCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * (95 + tier.level * 18);
      particles.push({
        x: enemy.x,
        y: enemy.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.2 + Math.random() * 0.2,
        maxLife: 0.4,
        size: 1.6 + tier.level * 0.2,
        color: precisionFocus ? '#ffffff' : tier.color
      });
    }

    // Carrega barra R-Type Wave Beam a cada acerto (ajustado pela postura tática e cartas!)
    const waveChargeBonus = Math.min(4, (wave - 1) * 0.35);
    beamCharge = Math.min(
      100,
      beamCharge + ((precisionFocus ? 6 : 4.5) + waveChargeBonus) * STANCES[stance].beamMult * (activePerks.beamMult || 1)
    );

    // Disparo auxiliar do Force Pod com EVOLUÇÃO PRÓPRIA (NV 1–8)!
    const fpLvl = forcePod.level || 1;
    if (forcePod.crystal === 'red') {
      addForcePodXP(2);
      const redW = Math.min(5.6, 2.6 + fpLvl * 0.35);
      const redOffsets = fpLvl >= 5 ? [-14, -5, 5, 14] : fpLvl >= 3 ? [-12, 0, 12] : [-10, 10];
      for (const ro of redOffsets) {
        lasers.push({
          x: forcePod.x + ro,
          y: forcePod.y,
          targetX: enemy.x + ro * 0.4,
          targetY: enemy.y,
          life: 0.15,
          maxLife: 0.15,
          width: redW,
          color: '#f43f5e',
          precisionCore: fpLvl >= 4
        });
      }
    } else if (forcePod.crystal === 'blue') {
      addForcePodXP(2);
      const side = Math.random() < 0.5 ? -1 : 1;
      reboundBolts.push({
        x: forcePod.x,
        y: forcePod.y,
        vx: side * (380 + fpLvl * 20),
        vy: -440,
        bounces: Math.min(7, 2 + fpLvl),
        life: 1.6
      });
    } else if (forcePod.crystal === 'yellow') {
      addForcePodXP(2);
      const yellowThreshold = fpLvl >= 4 ? 1 : fpLvl >= 2 ? 2 : 3;
      forcePod.yellowCounter++;
      if (forcePod.yellowCounter >= yellowThreshold) {
        forcePod.yellowCounter = 0;
        const nearMissile = enemies
          .filter((m) => m.type === 'missile' && m.id !== enemy.id && !m._destroyed && isEnemyVisible(m, false))
          .sort((a, b) => b.y - a.y)[0];
        if (nearMissile) {
          lasers.push({
            x: forcePod.x,
            y: forcePod.y,
            targetX: nearMissile.x,
            targetY: nearMissile.y,
            life: 0.2,
            maxLife: 0.2,
            width: 3.2 + fpLvl * 0.2,
            color: '#facc15'
          });
          completeEnemyWord(nearMissile);
        }
      }
    } else if (fpLvl >= 2 && sourceShip === player) {
      // A partir do NV 2, mesmo sem cristal o Force Pod dispara feixe auxiliar sincronizado!
      addForcePodXP(1);
      lasers.push({
        x: forcePod.x,
        y: forcePod.y,
        targetX: enemy.x,
        targetY: enemy.y,
        life: 0.14,
        maxLife: 0.14,
        width: 2.2 + fpLvl * 0.25,
        color: FORCE_STYLES[forcePod.type].color,
        precisionCore: fpLvl >= 5
      });
    }

    enemy.hitFlash = 0.14;
    // Raio de tiro crescente conforme a nave evolui (empurra alvos próximos ao impacto!)
    const shotRadius = 18 + Math.min(54, (player.weaponLevel - 1) * 4.5);
    if (shotRadius >= 24 && shockwaves.length < 32) {
      shockwaves.push({
        x: enemy.x,
        y: enemy.y,
        radius: 6,
        maxRadius: shotRadius,
        alpha: 0.45,
        color: tier.color
      });
    }
    if (enemy.type !== 'boss') {
      const baseKnock = enemy.type === 'frigate' ? 4 : enemy.type === 'missile' ? 16 : 12;
      const knockback = baseKnock * tier.knockbackMult * (precisionFocus ? 1.2 : 1.0);
      const dist = Math.hypot(dx, dy) || 1;
      enemy.x += (dx / dist) * knockback * 0.4;
      enemy.y -= knockback;
    }
    for (const near of enemies) {
      if (near.id === enemy.id || near._destroyed || near.type === 'boss') continue;
      if (Math.hypot(near.x - enemy.x, near.y - enemy.y) <= shotRadius) {
        near.y = Math.max(-10, near.y - 6);
        near.hitFlash = Math.max(near.hitFlash, 0.08);
      }
    }
  }

  function triggerEMP() {
    if (state !== 'playing' || empCharges <= 0) return;
    empCharges--;
    AudioFX.playEMP();
    triggerShake(0.35, 8);

    shockwaves.push({
      x: player.x,
      y: player.y,
      radius: 18,
      maxRadius: Math.max(width, height) * 0.62,
      alpha: 0.9,
      color: '#38f2ff',
      isEmp: true
    });

    const empKillRadius = Math.min(width, height) * 0.48;
    const survivors = [];

    for (const e of enemies) {
      const dist = Math.hypot(e.x - player.x, e.y - player.y);
      if (e.type === 'boss') {
        // EMP atrasa mísseis do chefe mas não o destrói instantaneamente
        e.missileCooldown = Math.max(e.missileCooldown, 3.5);
        e.hitFlash = 0.25;
        survivors.push(e);
      } else if (dist <= empKillRadius || e.type === 'missile') {
        spawnExplosion(e.x, e.y, e.color, 20);
        kills++;
        if (e.countsForWave) waveClearedCount++;
        score += Math.round(e.points * 0.5);
        player.life += Math.max(2, Math.round((e.lifeGain || 6) * 0.5));
        if (lockedEnemy && lockedEnemy.id === e.id) {
          lockedEnemy = null;
        }
      } else {
        e.y = Math.max(-20, e.y - 120);
        survivors.push(e);
      }
    }

    enemies = survivors;
    updateHUD();
  }

  function trackFastTypingBurst() {
    if (letterEchoTimer > 0 || letterEchoCooldown > 0) return;
    const now = performance.now();
    recentHitTimes.push(now);
    // Mantém apenas acertos dos últimos 3 segundos
    recentHitTimes = recentHitTimes.filter((t) => now - t <= 3000);
    // 14+ letras corretas em 3 segundos ativa Proteção + Modo Eco Global (15s)!
    if (recentHitTimes.length >= 14) {
      recentHitTimes = [];
      letterEchoTimer = 15.0;
      grantOuterShield(1, 'VELOCIDADE TURBO');
      AudioFX.playAtomicSpecial();
      AudioFX.startBGM('echo');
      unlockMedal('echo_master');
      spawnFloatingText(
        player.x,
        player.y - 90,
        '⚡ ECO GLOBAL 15s! CADA LETRA ATINGE A TELA TODA!',
        '#fde047'
      );
      shockwaves.push({
        x: player.x,
        y: player.y,
        radius: 16,
        maxRadius: 210,
        alpha: 0.9,
        color: '#fde047',
        isEmp: true
      });
    }
  }

  function handleTyping(char) {
    const key = normalizeChar(char);
    if (!key || !/^[a-z]$/.test(key)) return;

    totalKeys++;

    // MODO ECO GLOBAL (15s): digitar uma letra (ex.: 'a') acerta TODOS os 'a's visíveis na tela!
    if (letterEchoTimer > 0) {
      const visibleAll = enemies.filter((e) => !e._destroyed && isEnemyVisible(e, false));
      let hitAny = false;
      for (const e of [...visibleAll]) {
        if (!e || e._destroyed) continue;
        let matchedThisEnemy = false;
        for (let i = 0; i < e.norm.length; i++) {
          if (!e.hitMask[i] && e.norm[i] === key) {
            e.hitMask[i] = true;
            e.typedCount++;
            matchedThisEnemy = true;
            hitAny = true;
          }
        }
        if (matchedThisEnemy) {
          correctKeys++;
          combo++;
          if (combo > bestCombo) bestCombo = combo;
          addSentinelXP(1);
          const finished = countUnhitLetters(e) <= 0;
          fireLaserAt(e, finished);
          if (finished) {
            completeEnemyWord(e);
          }
        }
      }
      if (hitAny) {
        AudioFX.playLaser(combo + 6);
        updateHUD();
      } else {
        registerMiss();
      }
      return;
    }

    // 1. Prioridade: continua no alvo atual se estiver visível e a letra bater
    if (lockedEnemy && isEnemyVisible(lockedEnemy, false) && lockedEnemy.remainingNorm[0] === key) {
      registerHit(lockedEnemy);
      return;
    }

    // 2. Troca livre de alvo: apenas entre naves/mísseis já visíveis na tela
    const visibleList = enemies.filter((e) => isEnemyVisible(e, false));
    let best = null;
    for (const e of visibleList) {
      if (e.remainingNorm[0] === key) {
        if (!best || e.y > best.y) {
          best = e;
        }
      }
    }

    if (best) {
      lockedEnemy = best;
      registerHit(best);
      return;
    }

    // 3. Míssil por Letra: procura letra ainda não atingida no meio/fim de uma palavra visível
    let letterTarget = null;
    let letterAbsIdx = -1;
    for (const e of visibleList) {
      const nextIdx = getNextUnhitIndex(e);
      for (let i = 0; i < e.norm.length; i++) {
        if (i !== nextIdx && !e.hitMask[i] && e.norm[i] === key) {
          if (!letterTarget || e.y > letterTarget.y) {
            letterTarget = e;
            letterAbsIdx = i;
          }
          break;
        }
      }
    }

    if (letterTarget && letterAbsIdx >= 0) {
      launchPlayerLetterMissile(letterTarget, letterAbsIdx);
    } else {
      registerMiss();
    }
  }

  function launchPlayerLetterMissile(enemy, absIdx) {
    const hitChar = enemy.word[absIdx];

    // Marca apenas a letra atingida como escura (hitMask) SEM apagar da palavra (ex.: 'vida' mantém 'i' escuro!)
    enemy.hitMask[absIdx] = true;
    addSentinelXP(1);

    correctKeys++;
    combo++;
    precisionMeter = Math.min(100, precisionMeter + 5);
    if (combo > bestCombo) bestCombo = combo;

    const dx = enemy.x - player.x;
    const dy = enemy.y - player.y;
    player.targetAngle = Math.atan2(dy, dx);
    player.recoil = 7;

    const side = Math.random() < 0.5 ? -1 : 1;
    const ang = player.targetAngle + side * 0.55;
    playerMissiles.push({
      x: player.x + Math.cos(player.targetAngle) * 18,
      y: player.y + Math.sin(player.targetAngle) * 18,
      vx: Math.cos(ang) * 320,
      vy: Math.sin(ang) * 320,
      targetId: enemy.id,
      targetX: enemy.x,
      targetY: enemy.y,
      letter: hitChar.toUpperCase(),
      life: 0.75
    });

    AudioFX.playMissileLaunch();
    enemy.hitFlash = 0.18;
    if (enemy.type !== 'boss') {
      enemy.y -= 10;
    }
    spawnFloatingText(enemy.x, enemy.y - 18, `-${hitChar.toUpperCase()}`, '#38f2ff');

    if (countUnhitLetters(enemy) <= 0) {
      completeEnemyWord(enemy);
    } else {
      updateHUD();
    }
  }

  function completeEnemyWord(enemy) {
    if (!enemy || enemy._destroyed) return;
    const mult = 1 + Math.floor(combo / 10);
    wordsCompleted++;
    const tier = getCurrentWeaponTier();
    const acc = totalKeys > 0 ? (correctKeys / totalKeys) * 100 : 100;
    const precisionMult = acc >= 95 && totalKeys >= 10 ? 1.25 : 1.0;

    if (!enemy.hadMiss) {
      perfectStreak++;
      if (perfectStreak > 0 && perfectStreak % 10 === 0) {
        grantOuterShield(1, 'PRECISÃO PERFEITA');
      }
    } else {
      perfectStreak = 0;
    }

    if (wordsCompleted % 10 === 0) {
      grantOuterShield(1, '10 PALAVRAS');
    }

    if (enemy.type === 'boss' && enemy.phasesRemaining > 1) {
      enemy.phasesRemaining--;
      const forbidden = getActiveFirstLetters();
      const nextWord = pickWord('long', forbidden) || pickWord('medium', forbidden);
      resetEnemyWord(enemy, nextWord || 'supernova');
      enemy.totalLetters = (enemy.totalLetters || 0) + enemy.word.length;

      AudioFX.playBossPhaseBreak();
      spawnExplosion(enemy.x, enemy.y, '#ff9f1c', 26);
      spawnFloatingText(enemy.x, enemy.y - 24, 'ESCUDO QUEBRADO!', '#ff9f1c');
      triggerShake(0.24, 6);
      lockedEnemy = null;
      updateHUD();
      return;
    }

    // Inimigos fortes multi-palavra (exigem digitar 2, 3, 4 ou 5 vezes conforme o nível!)
    if (enemy.type !== 'boss' && (enemy.wordsRemaining || 1) > 1) {
      enemy.wordsRemaining--;
      enemy.convergePending = enemy.wordsRemaining > 1;
      enemy.convergedOnce = true;
      const forbidden = getActiveFirstLetters();
      const nextWord = pickWord(enemy.tier || 'medium', forbidden) || pickWord('short', forbidden);
      resetEnemyWord(enemy, nextWord || 'energia');
      enemy.totalLetters = (enemy.totalLetters || 0) + enemy.word.length;
      enemy.hadMiss = false;
      enemy.hitFlash = 0.25;
      enemy.y = Math.max(48, enemy.y - 44);

      AudioFX.playForceToggle();
      shockwaves.push({
        x: enemy.x,
        y: enemy.y,
        radius: 10,
        maxRadius: 64,
        alpha: 0.8,
        color: '#ff9f1c'
      });
      spawnFloatingText(enemy.x, enemy.y - 22, `🛡️ BLINDAGEM ${enemy.wordsRemaining}/${enemy.wordsTotal}`, '#ff9f1c');
      if (lockedEnemy && lockedEnemy.id === enemy.id) {
        lockedEnemy = null;
      }
      updateHUD();
      return;
    }

    const stanceInfo = STANCES[stance];
    const perfectMult = !enemy.hadMiss ? stanceInfo.perfectBonus : 1.0;
    const gained = Math.round(
      enemy.points *
      mult *
      tier.scoreMult *
      precisionMult *
      stanceInfo.scoreMult *
      perfectMult *
      getMutatorScoreMult() *
      (activePerks.scoreMult || 1)
    );
    let lifeBonus = enemy.lifeGain || 10;
    if (enemy.type === 'boss') {
      // Chefe destruído: 20 a 45 vidas dependendo do tamanho total das palavras
      lifeBonus = Math.max(20, Math.min(45, Math.round((enemy.totalLetters || 24) * 0.85)));
      hitStopTimer = prefersReducedMotion ? 0 : 0.045;
    } else if (enemy.type === 'frigate') {
      lifeBonus = Math.max(8, Math.min(18, Math.round((enemy.word.length || 6) * 1.3)));
      hitStopTimer = prefersReducedMotion ? 0 : 0.025;
    } else if (enemy.convergedOnce) {
      // Nave convergida (Onda 20+): 5 a 15 vidas dependendo do tamanho das palavras
      lifeBonus = Math.max(5, Math.min(15, Math.round((enemy.totalLetters || 8) * 0.65)));
    } else if (enemy.type !== 'missile') {
      lifeBonus = Math.max(5, Math.min(15, Math.round((enemy.word.length || 5) * 1.25)));
    }
    lifeBonus = Math.round(lifeBonus * (activePerks.lifeMult || 1));
    score += gained;
    const maxLifeCap = 240 + wave * 14 + (activePerks.lifeMult > 1 ? 100 : 0);
    player.life = Math.min(maxLifeCap, player.life + lifeBonus);

    // Carta Explosão em Cadeia: inimigo destruído arranca 1 letra de vizinhos próximos!
    if (activePerks.novaBlast > 0) {
      const blastR = 120 + activePerks.novaBlast * 35;
      shockwaves.push({
        x: enemy.x,
        y: enemy.y,
        radius: 10,
        maxRadius: blastR,
        alpha: 0.72,
        color: '#ff9f1c'
      });
      for (const near of [...enemies]) {
        if (!near || near._destroyed || near.id === enemy.id || near.type === 'boss') continue;
        if (Math.hypot(near.x - enemy.x, near.y - enemy.y) <= blastR) {
          const nIdx = getNextUnhitIndex(near);
          if (nIdx >= 0) {
            near.hitMask[nIdx] = true;
            near.hitFlash = 0.18;
            if (countUnhitLetters(near) <= 0) {
              completeEnemyWord(near);
            }
          }
        }
      }
    }
    kills++;
    if (kills % 15 === 0) {
      player.weaponAcc++;
      spawnFloatingText(player.x, player.y - 68, '+1 🔋 ACUMULADOR DE ARMAS!', '#facc15');
    }
    if (enemy.countsForWave) waveClearedCount++;

    if (enemy.type === 'treasure') {
      unlockMedal('treasure_hunter');
      spawnPickup(enemy.x - 28, enemy.y, 'shield');
      spawnPickup(enemy.x, enemy.y, 'atom');
      spawnPickup(enemy.x + 28, enemy.y, 'accumulator');
      spawnFloatingText(enemy.x, enemy.y - 26, '💰 TESOURO COLETADO!', '#fde047');
    } else if (enemy.type === 'cruiser' || enemy.type === 'frigate') {
      grantOuterShield(1, enemy.type === 'frigate' ? 'FRAGATA' : 'CRUZADOR');
      spawnPickup(enemy.x, enemy.y, 'shield');
    } else if (enemy.type === 'boss') {
      unlockMedal('boss_slayer');
      grantOuterShield(2, 'CHEFE');
      spawnPickup(enemy.x - 35, enemy.y, 'shield');
      spawnPickup(enemy.x + 35, enemy.y, 'life');
    } else if (Math.random() < 0.14) {
      spawnPickup(enemy.x, enemy.y);
    }

    const isBig = enemy.type === 'frigate' || enemy.type === 'boss';
    AudioFX.playExplosion(isBig);
    spawnExplosion(
      enemy.x,
      enemy.y,
      enemy.color,
      enemy.type === 'boss' ? 58 : enemy.type === 'frigate' ? 38 : 22
    );
    spawnFloatingText(enemy.x, enemy.y - 12, `+${gained}  +${lifeBonus}❤️`, '#34d399');
    triggerShake(
      enemy.type === 'boss' ? 0.5 : enemy.type === 'frigate' ? 0.28 : 0.12,
      enemy.type === 'boss' ? 10 : enemy.type === 'frigate' ? 6 : 2.5
    );

    const killedX = enemy.x;
    const killedY = enemy.y;
    enemy._destroyed = true;
    enemies = enemies.filter((item) => item.id !== enemy.id);
    if (lockedEnemy && lockedEnemy.id === enemy.id) {
      lockedEnemy = null;
    }

    if (tier.splash) {
      for (const other of enemies) {
        if (other.type === 'boss') continue;
        const d = Math.hypot(other.x - killedX, other.y - killedY);
        if (d < 150) {
          other.y = Math.max(-10, other.y - 36);
          other.hitFlash = 0.1;
        }
      }
    }

    if (tier.autoZap > 0) {
      const missiles = enemies
        .filter((m) => m.type === 'missile')
        .sort(
          (a, b) =>
            Math.hypot(a.x - killedX, a.y - killedY) - Math.hypot(b.x - killedX, b.y - killedY)
        )
        .slice(0, tier.autoZap);

      for (const m of missiles) {
        lasers.push({
          x: killedX,
          y: killedY,
          targetX: m.x,
          targetY: m.y,
          life: 0.22,
          maxLife: 0.22,
          width: 3,
          color: tier.color
        });
        spawnExplosion(m.x, m.y, tier.color, 14);
        score += m.points;
        player.life += m.lifeGain || 5;
        kills++;
        enemies = enemies.filter((item) => item.id !== m.id);
      }
    }

    checkWeaponUpgrade();
    updateHUD();
  }

  function registerHit(enemy) {
    const nextIdx = getNextUnhitIndex(enemy);
    if (nextIdx < 0) return;

    correctKeys++;
    combo++;
    precisionMeter = Math.min(100, precisionMeter + 5);
    if (combo > bestCombo) bestCombo = combo;
    if (combo === 15) spawnFloatingText(player.x, player.y - 68, '✨ ÓTIMO RITMO!', '#38f2ff');
    else if (combo === 35) spawnFloatingText(player.x, player.y - 68, '🔥 INCRÍVEL!', '#ff9f1c');
    else if (combo === 60) spawnFloatingText(player.x, player.y - 68, '⚡ IMPARÁVEL!', '#fde047');
    else if (combo === 100) spawnFloatingText(player.x, player.y - 68, '👑 MESTRE ESTELAR!', '#c084fc');
    else if (combo === 150) spawnFloatingText(player.x, player.y - 68, '🌌 LENDÁRIO!', '#34d399');
    addSentinelXP(1);
    trackFastTypingBurst();

    enemy.hitMask[nextIdx] = true;
    enemy.typedCount++;

    // Mira Cirúrgica (100% precisão): tiro crítico arranca uma letra bônus quando restam > 2 letras!
    if (precisionMeter >= 100 && countUnhitLetters(enemy) > 2 && combo % 4 === 0) {
      const critIdx = getNextUnhitIndex(enemy);
      if (critIdx >= 0) {
        enemy.hitMask[critIdx] = true;
        spawnFloatingText(enemy.x, enemy.y - 24, '🎯 CRÍTICO!', '#fde047');
      }
    }

    const wordFinished = countUnhitLetters(enemy) <= 0;

    fireLaserAt(enemy, wordFinished, player);
    AudioFX.playLaser(combo, activeWeaponMode, 0);

    if (wordFinished) {
      completeEnemyWord(enemy);
    } else {
      updateHUD();
    }
  }

  function registerMiss() {
    combo = 0;
    perfectStreak = 0;
    precisionMeter = Math.max(0, precisionMeter - 22);
    if (lockedEnemy) {
      lockedEnemy.hadMiss = true;
      const nIdx = getNextUnhitIndex(lockedEnemy);
      if (nIdx >= 0) {
        const expectedChar = lockedEnemy.word[nIdx];
        missedLetters[expectedChar] = (missedLetters[expectedChar] || 0) + 1;
      }
    }
    const missDmg = STANCES[stance].missDamage;
    if (missDmg > 0 && state === 'playing') {
      player.life = Math.max(1, player.life - missDmg);
      spawnFloatingText(player.x, player.y - 42, `SOBRECARGA -${missDmg} ❤️`, '#ff3b6b');
    }
    AudioFX.playMiss();
    updateHUD();
  }

  // Loop de atualização
  function update(dt) {
    const bgBoost = letterEchoTimer > 0 ? 2.1 : waveBannerTimer > 0.6 ? 1.55 : 1.0;
    if (SpaceBG) {
      SpaceBG.update(dt, prefersReducedMotion, bgBoost);
    } else {
      const starFactor = prefersReducedMotion ? 0.25 : 1;
      for (const s of stars) {
        s.y += s.speed * starFactor * dt;
        s.twinkle += dt * 3;
        if (s.y > height + 4) {
          s.y = -4;
          s.x = Math.random() * width;
        }
      }
      for (const n of nebulae) {
        n.y += n.speed * starFactor * dt;
        if (n.y - n.r > height + 40) {
          n.y = -n.r - 40;
          n.x = width * (0.15 + Math.random() * 0.7);
        }
      }
      planet.y += 4.5 * starFactor * dt;
      if (planet.y - planet.r > height + 120) {
        planet.y = -planet.r - 120;
        planet.x = width * (0.18 + Math.random() * 0.64);
      }
    }

    if (state !== 'playing') {
      menuPreviewTime += dt;
      if (state === 'menu') {
        player.x = width * 0.5 + Math.sin(menuPreviewTime * 0.9) * 32;
        player.y = height - 68 + Math.cos(menuPreviewTime * 1.4) * 6;
        player.vx = Math.cos(menuPreviewTime * 0.9) * 90;
        player.vy = -Math.sin(menuPreviewTime * 1.4) * 20;
        player.angle = -Math.PI / 2;
        player.shieldPulse += dt * 2.0;
      }
      updateParticlesAndFX(dt);
      return;
    }

    // Micro hit-stop cinematográfico ao destruir Chefes/Fragatas
    if (hitStopTimer > 0) {
      hitStopTimer = Math.max(0, hitStopTimer - dt);
      updateParticlesAndFX(dt * 0.35);
      return;
    }

    activePlayTime += dt;
    dangerPulse += dt * 4.5;

    if (letterEchoTimer > 0) {
      letterEchoTimer = Math.max(0, letterEchoTimer - dt);
      if (letterEchoTimer === 0) {
        letterEchoCooldown = 6.0;
        spawnFloatingText(player.x, player.y - 54, 'ECO GLOBAL ENCERRADO', '#93a7c8');
        AudioFX.startBGM(enemies.some((e) => e.type === 'boss') ? 'boss' : 'stage');
        updateHUD();
      }
    } else if (letterEchoCooldown > 0) {
      letterEchoCooldown = Math.max(0, letterEchoCooldown - dt);
    }

    // Eventos Dinâmicos: Nave-Tesouro Dourada e Chuva de Meteoros
    treasureTimer -= dt;
    if (treasureTimer <= 0) {
      treasureTimer = 24 + Math.random() * 10;
      const fromLeft = Math.random() < 0.5;
      const tShip = createEnemy('treasure', {
        x: fromLeft ? 20 : width - 20,
        y: 96 + Math.random() * 55,
        launchSide: fromLeft ? 1 : -1
      });
      if (tShip) {
        enemies.push(tShip);
        spawnFloatingText(width / 2, 118, '✨ NAVE-TESOURO DETECTADA!', '#fde047');
      }
    }

    meteorTimer -= dt;
    if (meteorTimer <= 0 && wave >= 2) {
      meteorTimer = 18 + Math.random() * 8;
      for (let m = 0; m < 2; m++) {
        const side = m === 0 ? 1 : -1;
        const met = createEnemy('meteor', {
          x: side > 0 ? 60 + Math.random() * (width * 0.3) : width - 60 - Math.random() * (width * 0.3),
          y: -25 - m * 35,
          launchSide: side
        });
        if (met) enemies.push(met);
      }
    }

    // Atualiza Lasers Verticais Telegrafados do Chefe do Setor 3
    for (let i = bossLasers.length - 1; i >= 0; i--) {
      const bl = bossLasers[i];
      bl.timer -= dt;
      if (bl.phase === 'warn' && bl.timer <= 0) {
        bl.phase = 'fire';
        bl.timer = 0.65;
        AudioFX.playWaveBeam();
      } else if (bl.phase === 'fire') {
        if (Math.abs(player.x - bl.x) < 30 && !bl.hitPlayer) {
          bl.hitPlayer = true;
          handlePlayerDamage({ type: 'boss', damage: 95, color: '#ff3b6b' });
        }
        if (bl.timer <= 0) bossLasers.splice(i, 1);
      }
    }

    // Garante integridade do alvo travado a cada frame
    if (lockedEnemy && (lockedEnemy._destroyed || !enemies.some((e) => e.id === lockedEnemy.id))) {
      lockedEnemy = null;
    }

    if (waveBannerTimer > 0) {
      waveBannerTimer -= dt;
      if (waveBannerTimer <= 0) {
        waveBanner.hidden = true;
      }
    }

    if (shakeTime > 0) {
      shakeTime = Math.max(0, shakeTime - dt);
    }

    const angleDiff = Math.atan2(
      Math.sin(player.targetAngle - player.angle),
      Math.cos(player.targetAngle - player.angle)
    );
    player.angle += angleDiff * Math.min(1, dt * 18);
    player.recoil = Math.max(0, player.recoil - dt * 28);
    player.shieldPulse += dt * 2.4;

    // Movimento livre da nave do jogador com as setas (↑ ↓ ← →) ou Piloto Automático (Modo Bot)
    let moveX = (keysHeld.ArrowRight ? 1 : 0) - (keysHeld.ArrowLeft ? 1 : 0);
    let moveY = (keysHeld.ArrowDown ? 1 : 0) - (keysHeld.ArrowUp ? 1 : 0);

    if (botMode) {
      // IA do Modo Bot: só ataca inimigos CLARAMENTE VISÍVEIS na tela para quem assiste acompanhar!
      const visibleEnemies = enemies.filter((e) => isEnemyVisible(e, true));
      let targetX = width / 2;
      let targetY = height - 86;

      // 1. Procura cápsula coletável segura
      const bestPickup = pickups
        .filter((p) => p.y > 70 && p.y < height - 45)
        .sort((a, b) => Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y))[0];
      if (bestPickup) {
        targetX = bestPickup.x;
        targetY = Math.max(height * 0.44, bestPickup.y);
      }

      // 2. Desvia se algum inimigo/míssil visível estiver muito próximo
      let threat = null;
      let minDist = 155;
      for (const e of visibleEnemies) {
        const d = Math.hypot(e.x - player.x, e.y - player.y);
        if (d < minDist) {
          minDist = d;
          threat = e;
        }
      }
      if (threat) {
        targetX = player.x + (player.x >= threat.x ? 140 : -140);
        targetY = Math.min(height - 56, player.y + 70);
      }

      const bdx = targetX - player.x;
      const bdy = targetY - player.y;
      moveX = Math.abs(bdx) > 12 ? Math.sign(bdx) : 0;
      moveY = Math.abs(bdy) > 12 ? Math.sign(bdy) : 0;

      // 3. Dispara especiais apenas quando há alvos visíveis suficientes na tela
      if (sentinel.activeAmmo === 0 && sentinel.charges > 0 && visibleEnemies.length >= 3) {
        activateSentinel();
      } else if (player.weaponAcc >= 3 && visibleEnemies.length >= 3) {
        fireAtomicSpecial();
      } else if (beamCharge >= 100 && visibleEnemies.length >= 2) {
        fireWaveBeam();
      } else if (empCharges > 0 && threat && minDist < 95) {
        triggerEMP();
      }

      // 4. Digitação automática do Bot somente em inimigos visíveis (ritmo assistível)
      botTypeTimer -= dt;
      if (botTypeTimer <= 0 && visibleEnemies.length > 0) {
        botTypeTimer = 0.115;
        let tgt = lockedEnemy && isEnemyVisible(lockedEnemy, true) ? lockedEnemy : null;
        if (!tgt || !visibleEnemies.some((e) => e.id === tgt.id)) {
          tgt = [...visibleEnemies].sort((a, b) => b.y - a.y)[0];
        }
        if (tgt && tgt.remainingNorm.length > 0) {
          handleTyping(tgt.remainingNorm[0]);
        }
      }
    }

    if (moveX !== 0 && moveY !== 0) {
      moveX *= 0.7071;
      moveY *= 0.7071;
    }
    const moveSpeed = 350;
    player.vx += (moveX * moveSpeed - player.vx) * Math.min(1, dt * 14);
    player.vy += (moveY * moveSpeed - player.vy) * Math.min(1, dt * 14);
    player.x = Math.max(36, Math.min(width - 36, player.x + player.vx * dt));
    player.y = Math.max(Math.max(120, height * 0.22), Math.min(height - 44, player.y + player.vy * dt));

    // Queda periódica de cápsulas de bônus (Proteção, Vida, EMP)
    pickupDropTimer -= dt;
    if (pickupDropTimer <= 0) {
      pickupDropTimer = 10 + Math.random() * 5;
      spawnPickup(60 + Math.random() * (width - 120), -20);
    }

    // Atualiza bônus coletáveis
    for (let i = pickups.length - 1; i >= 0; i--) {
      const p = pickups[i];
      p.phase += dt * 4;
      p.y += p.vy * dt;

      const pdx = player.x - p.x;
      const pdy = player.y - p.y;
      const pdist = Math.hypot(pdx, pdy) || 1;
      // Atração magnética suave quando a nave chega perto
      if (pdist < 85) {
        p.x += (pdx / pdist) * 240 * dt;
        p.y += (pdy / pdist) * 240 * dt;
      }

      if (pdist < 34) {
        collectPickupForPlayer(p);
        pickups.splice(i, 1);
        updateHUD();
        continue;
      }

      // A Segunda Nave Aliada também coleta cápsulas e transfere TODAS as forças para o jogador!
      if (wingman.active && wave >= WINGMAN_UNLOCK_WAVE) {
        const wdx = wingman.x - p.x;
        const wdy = wingman.y - p.y;
        const wdist = Math.hypot(wdx, wdy) || 1;
        if (wdist < 95) {
          p.x += (wdx / wdist) * 260 * dt;
          p.y += (wdy / wdist) * 260 * dt;
        }
        if (wdist < 36) {
          collectPickupForPlayer(p, 'ALIADA');
          pickups.splice(i, 1);
          updateHUD();
          continue;
        }
      }

      if (p.y > height + 30) {
        pickups.splice(i, 1);
      }
    }

    // --- SEGUNDA NAVE ALIADA (Desbloqueada na Onda 10 • Atalho F3) ---
    // Mesmo desempenho/evolução/armas que o jogador, ataca OUTROS inimigos e transfere forças e pontos para o jogador!
    if (wingman.active && wave >= WINGMAN_UNLOCK_WAVE) {
      const wAngDiff = Math.atan2(
        Math.sin(wingman.targetAngle - wingman.angle),
        Math.cos(wingman.targetAngle - wingman.angle)
      );
      wingman.angle += wAngDiff * Math.min(1, dt * 18);
      wingman.recoil = Math.max(0, wingman.recoil - dt * 28);

      const visibleEnemies = enemies.filter((e) => !e._destroyed && isEnemyVisible(e, true));

      // Posicionamento tático inteligente: cobre o flanco oposto ao jogador e busca cápsulas de bônus
      let desiredX = player.x > width * 0.5 ? Math.max(70, player.x - 135) : Math.min(width - 70, player.x + 135);
      let desiredY = Math.min(height - 54, Math.max(height * 0.38, player.y - 12));

      const nearPickup = pickups
        .filter((p) => p.y > 60 && p.y < height - 45)
        .sort((a, b) => Math.hypot(a.x - wingman.x, a.y - wingman.y) - Math.hypot(b.x - wingman.x, b.y - wingman.y))[0];
      if (nearPickup && Math.hypot(nearPickup.x - wingman.x, nearPickup.y - wingman.y) < 260) {
        desiredX = nearPickup.x;
        desiredY = Math.max(height * 0.35, nearPickup.y);
      }

      // Desvia de ameaças muito próximas
      for (const e of visibleEnemies) {
        const d = Math.hypot(e.x - wingman.x, e.y - wingman.y);
        if (d < 115) {
          desiredX += wingman.x >= e.x ? 95 : -95;
          desiredY = Math.min(height - 48, desiredY + 45);
          break;
        }
      }

      const wMoveDx = desiredX - wingman.x;
      const wMoveDy = desiredY - wingman.y;
      const wMoveDist = Math.hypot(wMoveDx, wMoveDy) || 1;
      const wSpeed = Math.min(350, wMoveDist * 4.5);
      const targetVx = wMoveDist > 8 ? (wMoveDx / wMoveDist) * wSpeed : 0;
      const targetVy = wMoveDist > 8 ? (wMoveDy / wMoveDist) * wSpeed : 0;
      wingman.vx += (targetVx - wingman.vx) * Math.min(1, dt * 12);
      wingman.vy += (targetVy - wingman.vy) * Math.min(1, dt * 12);
      wingman.x = Math.max(36, Math.min(width - 36, wingman.x + wingman.vx * dt));
      wingman.y = Math.max(Math.max(120, height * 0.22), Math.min(height - 44, wingman.y + wingman.vy * dt));

      // Seleção de alvo estilo BOT TÁTICO:
      // 1) Intercepta mísseis/meteoros próximos do jogador primeiro!
      // 2) Depois limpa outros inimigos visíveis (diferentes do alvo travado pelo jogador) mais próximos da base!
      if (
        wingman.targetEnemy &&
        (wingman.targetEnemy._destroyed ||
          !enemies.some((e) => e.id === wingman.targetEnemy.id) ||
          !isEnemyVisible(wingman.targetEnemy, false) ||
          (lockedEnemy && wingman.targetEnemy.id === lockedEnemy.id && visibleEnemies.length > 1))
      ) {
        wingman.targetEnemy = null;
      }

      const urgentThreat = visibleEnemies
        .filter((e) => (e.type === 'missile' || e.type === 'meteor') && Math.hypot(e.x - player.x, e.y - player.y) < 300)
        .sort((a, b) => Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y))[0];

      if (urgentThreat && (!wingman.targetEnemy || (wingman.targetEnemy.type !== 'missile' && wingman.targetEnemy.type !== 'meteor'))) {
        wingman.targetEnemy = urgentThreat;
      }

      if (!wingman.targetEnemy && visibleEnemies.length > 0) {
        const others = lockedEnemy
          ? visibleEnemies.filter((e) => e.id !== lockedEnemy.id)
          : visibleEnemies;
        const pool = others.length > 0 ? others : visibleEnemies;
        pool.sort((a, b) => b.y - a.y);
        wingman.targetEnemy = pool[0];
      }

      // Pulso Auxiliar Tático da Nave Bot (a cada ~10s quando há 4+ inimigos visíveis)
      if (wingman.pulseCooldown > 0) wingman.pulseCooldown -= dt;
      if (wingman.pulseCooldown <= 0 && visibleEnemies.length >= 4) {
        const cd = Math.max(5.5, 10.5 - (activePerks.wingmanTurbo || 0) * 1.5);
        wingman.pulseCooldown = cd;
        const pulseTargets = visibleEnemies
          .filter((e) => !e._destroyed && e.type !== 'boss')
          .sort((a, b) => b.y - a.y)
          .slice(0, 3);
        if (pulseTargets.length > 0) {
          shockwaves.push({
            x: wingman.x,
            y: wingman.y,
            radius: 12,
            maxRadius: 150,
            alpha: 0.72,
            color: '#c084fc'
          });
          spawnFloatingText(wingman.x, wingman.y - 36, '⚡ PULSO BOT AUXILIAR!', '#c084fc');
          for (const pt of pulseTargets) {
            lasers.push({
              x: wingman.x,
              y: wingman.y,
              targetX: pt.x,
              targetY: pt.y,
              life: 0.2,
              maxLife: 0.2,
              width: 3.4,
              color: '#c084fc',
              precisionCore: true
            });
            pt.y = Math.max(24, pt.y - 26);
            const idx = getNextUnhitIndex(pt);
            if (idx >= 0) {
              pt.hitMask[idx] = true;
              if (countUnhitLetters(pt) <= 0) completeEnemyWord(pt);
            }
          }
        }
      }

      // Disparo com DESEMPENHO DE BOT REAL (cadência ágil ~0.105s, turbinada por Aliada Overclock)
      wingman.fireTimer -= dt;
      if (wingman.fireTimer <= 0 && wingman.targetEnemy) {
        const baseBotCadence = 0.105;
        const turboMult = 1 + (activePerks.wingmanTurbo || 0) * 0.30;
        wingman.fireTimer = Math.max(0.055, baseBotCadence / turboMult);
        const tgt = wingman.targetEnemy;
        const nextIdx = getNextUnhitIndex(tgt);
        if (nextIdx >= 0) {
          tgt.hitMask[nextIdx] = true;
          tgt.typedCount++;
          combo++;
          if (combo > bestCombo) bestCombo = combo;
          addSentinelXP(1);

          const finished = countUnhitLetters(tgt) <= 0;
          fireLaserAt(tgt, finished, wingman);
          const pan = Math.max(-0.7, Math.min(0.7, (wingman.x / Math.max(1, width)) * 2 - 1));
          AudioFX.playWingmanLaser(combo, pan);

          if (finished) {
            completeEnemyWord(tgt);
            wingman.targetEnemy = null;
          } else {
            updateHUD();
          }
        }
      }
    }

    // Defesa 360° em Átomos Orbitais (até 12 em órbita + Vidas Atômicas acumuladas a cada 12!):
    const atomPower = getTotalAtomPower();
    player.atomAngle += (prefersReducedMotion ? 1.0 : 3.2 + Math.min(3, atomPower * 0.04)) * dt;
    if (player.atomHitCooldown > 0) player.atomHitCooldown -= dt;
    if (player.atoms > 0) {
      const atomRadius = getAtomOrbitRadius();
      const radColor = getRadioactiveColor(atomPower);

      // Ondas radioativas passivas de longo alcance quando poder atômico >= 10
      if (atomPower >= 10) {
        radioactiveWaveTimer -= dt;
        if (radioactiveWaveTimer <= 0) {
          radioactiveWaveTimer = Math.max(1.6, 4.4 - Math.min(50, atomPower) * 0.055);
          emitRadioactiveWave(player.x, player.y, false);
        }
      }

      for (const e of [...enemies]) {
        if (!e || e._destroyed) continue;
        const da = Math.hypot(e.x - player.x, e.y - player.y);
        if (da <= atomRadius + e.radius && da > e.radius + 22) {
          if (e.type === 'missile') {
            spawnExplosion(e.x, e.y, radColor, 14);
            completeEnemyWord(e);
            if (player.atoms >= 8) emitRadioactiveWave(player.x, player.y, true);
            continue;
          }
          if (player.atomHitCooldown <= 0 && e.type !== 'boss') {
            player.atomHitCooldown = 0.28;
            // Átomos repelem, arrancam letra e disparam onda radioativa de alcance!
            const pushAng = Math.atan2(e.y - player.y, e.x - player.x);
            e.x += Math.cos(pushAng) * 32;
            e.y += Math.sin(pushAng) * 32;
            e.hitFlash = 0.16;
            spawnExplosion(e.x, e.y, radColor, 10);
            if (player.atoms >= 8) emitRadioactiveWave(player.x, player.y, true);
            const nIdx = getNextUnhitIndex(e);
            if (nIdx >= 0) {
              e.hitMask[nIdx] = true;
              if (countUnhitLetters(e) <= 0) {
                completeEnemyWord(e);
              }
            }
          }
        }
      }
    }

    // Atualiza Force Pod (acoplado à frente ou lançado para frente)
    forcePod.spin += (forcePod.type === 'cyclone' && !forcePod.attached ? 14 : 4) * dt;
    if (forcePod.attached) {
      forcePod.x += (player.x - forcePod.x) * Math.min(1, dt * 16);
      forcePod.y += (player.y - 44 - forcePod.y) * Math.min(1, dt * 16);
    } else {
      forcePod.vy *= 0.96;
      forcePod.x = Math.max(40, Math.min(width - 40, forcePod.x + (player.x - forcePod.x) * (forcePod.type === 'shadow' ? dt * 4 : 0)));
      forcePod.y = Math.max(90, Math.min(height - 90, forcePod.y + forcePod.vy * dt));
    }

    // Desgaste progressivo da Proteção Externa: escudos enfraquecem com o tempo e obrigam a buscar mais!
    if (player.outerShield > 0) {
      shieldIntegrity -= (2.8 + Math.min(6, wave * 0.28)) * dt;
      if (shieldIntegrity < 35 && !shieldWarnedLow) {
        shieldWarnedLow = true;
        spawnFloatingText(player.x, player.y - 64, '⚠️ PROTEÇÃO FRACA — BUSQUE MAIS!', '#facc15');
      }
      if (shieldIntegrity <= 0) {
        player.outerShield = Math.max(0, player.outerShield - 1);
        shieldIntegrity = player.outerShield > 0 ? 85 : 0;
        shieldWarnedLow = false;
        AudioFX.playShieldHit();
        spawnFloatingText(player.x, player.y - 64, '🛡️ PROTEÇÃO DISSIPOU!', '#ff9f1c');
        updateHUD();
      }
    }

    // Force Pod bloqueia mísseis inimigos, tritura naves ao encostar e EVOLUI (NV 1–8)!
    if (forcePod.shredTimer > 0) forcePod.shredTimer -= dt;
    const fpReach = 19 + (forcePod.level - 1) * 2.5;
    for (const e of [...enemies]) {
      if (!e || e._destroyed) continue;
      const df = Math.hypot(e.x - forcePod.x, e.y - forcePod.y);
      if (df < e.radius + fpReach) {
        if (e.type === 'missile') {
          spawnExplosion(e.x, e.y, FORCE_STYLES[forcePod.type].color, 14);
          addForcePodXP(8);
          completeEnemyWord(e);
          continue;
        }
        if (!forcePod.attached && forcePod.shredTimer <= 0) {
          const nIdx = getNextUnhitIndex(e);
          if (nIdx >= 0) {
            forcePod.shredTimer = Math.max(0.11, FORCE_STYLES[forcePod.type].shredCd - (forcePod.level - 1) * 0.045);
            e.hitMask[nIdx] = true;
            e.hitFlash = 0.14;
            addForcePodXP(5);
            spawnExplosion(forcePod.x, forcePod.y, FORCE_STYLES[forcePod.type].color, 6);
            if (countUnhitLetters(e) <= 0) {
              completeEnemyWord(e);
            } else {
              updateHUD();
            }
          }
        }
      }
    }

    // Atualiza Rebound Lasers azuis (ricocheteiam nas laterais!)
    for (let i = reboundBolts.length - 1; i >= 0; i--) {
      const rb = reboundBolts[i];
      rb.life -= dt;
      rb.x += rb.vx * dt;
      rb.y += rb.vy * dt;
      if (rb.x < 10 && rb.bounces > 0) {
        rb.x = 10;
        rb.vx = Math.abs(rb.vx);
        rb.bounces--;
      } else if (rb.x > width - 10 && rb.bounces > 0) {
        rb.x = width - 10;
        rb.vx = -Math.abs(rb.vx);
        rb.bounces--;
      }
      let hit = false;
      for (const e of enemies) {
        if (Math.hypot(e.x - rb.x, e.y - rb.y) < e.radius + 12) {
          hit = true;
          e.hitFlash = 0.12;
          if (e.type === 'missile') {
            completeEnemyWord(e);
          } else if (countUnhitLetters(e) > 1) {
            for (let k = e.hitMask.length - 1; k >= 0; k--) {
              if (!e.hitMask[k]) {
                e.hitMask[k] = true;
                break;
              }
            }
            spawnExplosion(rb.x, rb.y, '#38bdf8', 8);
          }
          break;
        }
      }
      if (hit || rb.life <= 0 || rb.y < -20) {
        reboundBolts.splice(i, 1);
      }
    }

    // Drones Sentinelas Evolutivos (aprendem conforme você digita e destroem alvos visíveis com precisão!)
    if (sentinel.activeAmmo > 0) {
      sentinel.fireTimer -= dt;
      if (sentinel.fireTimer <= 0) {
        const sTier = getSentinelTier();
        const vis = enemies
          .filter((e) => !e._destroyed && isEnemyVisible(e, true))
          .sort((a, b) => {
            if (sTier.level >= 3) {
              const pa = (a.type === 'missile' ? 140 : 0) + a.y;
              const pb = (b.type === 'missile' ? 140 : 0) + b.y;
              return pb - pa;
            }
            return b.y - a.y;
          });

        if (vis.length > 0) {
          sentinel.fireTimer = sTier.interval;
          const shotsThisTick = Math.min(sTier.shots, sentinel.activeAmmo);

          for (let s = 0; s < shotsThisTick; s++) {
            const target = vis[s % vis.length];
            if (!target || target._destroyed) continue;
            const nIdx = getNextUnhitIndex(target);
            if (nIdx < 0) continue;

            sentinel.activeAmmo--;
            sentinel.sideToggle *= -1;
            const sx = player.x + sentinel.sideToggle * 38;
            const sy = player.y - 12;

            lasers.push({
              x: sx,
              y: sy,
              targetX: target.x,
              targetY: target.y,
              life: 0.18,
              maxLife: 0.18,
              width: 2.8 + sTier.level * 0.3,
              color: '#34d399',
              precisionCore: true
            });
            AudioFX.playLaser(10 + sTier.level * 2);
            target.hitFlash = 0.14;

            if (target.type === 'missile') {
              addSentinelXP(6);
              completeEnemyWord(target);
            } else {
              target.hitMask[nIdx] = true;
              if (countUnhitLetters(target) <= 0) {
                addSentinelXP(6);
                completeEnemyWord(target);
              } else {
                updateHUD();
              }
            }
          }
        }
      }
    }

    // Atualiza feixes Mega Wave Cannon
    for (let i = waveBeams.length - 1; i >= 0; i--) {
      waveBeams[i].life -= dt;
      if (waveBeams[i].life <= 0) waveBeams.splice(i, 1);
    }

    // Spawn de inimigos da fila
    const diff = DIFFICULTIES[difficulty];
    if (waveSpawnQueue.length > 0) {
      spawnTimer -= dt;
      const nonMissiles = enemies.filter((e) => e.type !== 'missile').length;
      const maxOnScreen = Math.min(10, 4 + Math.floor(wave * 0.8));
      if (spawnTimer <= 0 && nonMissiles < maxOnScreen) {
        const spec = waveSpawnQueue[0];
        const spawned = createEnemy(spec.type, spec);
        if (spawned) {
          waveSpawnQueue.shift();
          enemies.push(spawned);
          updateHUD();
        }
        const baseInterval = Math.max(0.55, 1.7 - wave * 0.085);
        spawnTimer = baseInterval * diff.spawnRateMult;
      }
    } else if (enemies.length === 0) {
      if (nextWaveDelay === 0) {
        AudioFX.playWaveClear();
        nextWaveDelay = 1.65;
      } else {
        nextWaveDelay -= dt;
        if (nextWaveDelay <= 0) {
          if (playMode === 'campaign' && wave >= CAMPAIGN_FINAL_WAVE && !campaignCleared) {
            campaignCleared = true;
            botMode = false;
            AudioFX.playWaveClear();
            spawnFloatingText(player.x, player.y - 80, '🏆 CAMPANHA ZERADA! MODO ILIMITADO ∞!', '#facc15');
            playMode = 'endless';
            updateHUD();
          }
          // Ao derrotar um Chefe de Setor (a cada 5 ondas), abre escolha de 1 de 3 Cartas Roguelike!
          if (wave % 5 === 0) {
            openUpgradeSelection(wave + 1);
          } else {
            startWave(wave + 1);
          }
        }
      }
    }

    // Movimento e comportamento dos inimigos e mísseis
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      const dx = player.x - e.x;
      const dy = player.y - e.y;
      const dist = Math.hypot(dx, dy) || 1;

      if (e.type === 'boss') {
        // Chefe estaciona no topo e patrulha horizontalmente lançando salvas de mísseis
        const targetY = Math.min(165, height * 0.24);
        if (e.y < targetY) {
          e.y += e.speed * 1.4 * dt;
        } else {
          e.wobblePhase += dt * 0.9;
          const patrolAmp = Math.min(220, width * 0.26);
          const targetX = width / 2 + Math.sin(e.wobblePhase) * patrolAmp;
          e.x += (targetX - e.x) * Math.min(1, dt * 2.5);
        }
        e.angle = Math.atan2(dy, dx);

        e.missileCooldown -= dt;
        e.missileCharge = e.missileCooldown < 0.85 ? 1 - e.missileCooldown / 0.85 : 0;
        if (e.missileCooldown <= 0 && e.y >= targetY - 10) {
          const activeMissiles = enemies.filter((m) => m.type === 'missile').length;
          if (activeMissiles < 4) {
            launchMissileFrom(e, -1);
            launchMissileFrom(e, 1);
          }
          e.missileCooldown = Math.max(2.9, 4.4 - Math.floor(wave / 5) * 0.35);
          e.missileCharge = 0;
        }

        // Ataques exclusivos por Setor do Chefe!
        e.bossSpecialCd -= dt;
        if (e.bossSpecialCd <= 0 && e.y >= targetY - 10) {
          const secNum = getSector(wave).num;
          e.bossSpecialCd = 5.2;
          if (secNum === 2) {
            const esc = createEnemy('interceptor', { x: e.x + (Math.random() < 0.5 ? -70 : 70), y: e.y + 30 });
            if (esc) enemies.push(esc);
          } else if (secNum === 3) {
            bossLasers.push({ x: player.x, startY: e.y + 30, phase: 'warn', timer: 1.15, hitPlayer: false });
            spawnFloatingText(player.x, height - 120, '⚠️ DESVIE DO LASER!', '#ff3b6b');
          } else if (secNum === 4) {
            e.x = Math.max(120, Math.min(width - 120, width * (0.25 + Math.random() * 0.5)));
            spawnExplosion(e.x, e.y, '#34d399', 18);
          }
        }
      } else if (e.type === 'treasure') {
        e.x += e.vx * dt;
        e.y += Math.sin(activePlayTime * 5) * 28 * dt;
        if (e.x < -50 || e.x > width + 50) {
          if (lockedEnemy && lockedEnemy.id === e.id) lockedEnemy = null;
          enemies.splice(i, 1);
          i--;
          continue;
        }
      } else if (e.type === 'meteor') {
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.angle = Math.atan2(e.vy, e.vx);
      } else if (e.type === 'missile') {
        // Míssil inimigo teleguiado enquanto está acima do jogador; permite desviar com as setas
        const desiredVx = e.y < player.y - 30 ? (dx / dist) * e.speed : e.vx;
        const desiredVy = e.y < player.y - 30 ? Math.max(e.speed * 0.65, (dy / dist) * e.speed) : Math.max(e.speed, e.vy);
        e.vx += (desiredVx - e.vx) * Math.min(1, dt * 2.2);
        e.vy += (desiredVy - e.vy) * Math.min(1, dt * 2.2);
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.angle = Math.atan2(e.vy, e.vx);

        e.trailTimer -= dt;
        if (e.trailTimer <= 0 && !prefersReducedMotion) {
          e.trailTimer = 0.035;
          particles.push({
            x: e.x - Math.cos(e.angle) * 10,
            y: e.y - Math.sin(e.angle) * 10,
            vx: (Math.random() - 0.5) * 20,
            vy: (Math.random() - 0.5) * 20,
            life: 0.28,
            maxLife: 0.28,
            size: 2.2,
            color: Math.random() < 0.5 ? '#ff9f1c' : '#ff4d6d'
          });
        }
      } else {
        // Descida arcade: rastreio horizontal suave acima do jogador para permitir esquiva com as setas
        let vx = e.y < player.y - 55 ? (dx / dist) * (e.speed * 0.42) : 0;
        let vy = e.speed;

        if (e.type === 'interceptor') {
          e.wobblePhase += dt * 3.4;
          vx += Math.cos(e.wobblePhase) * 48;
        }

        e.x = Math.max(24, Math.min(width - 24, e.x + vx * dt));
        e.y += vy * dt;
        e.angle = Math.atan2(vy, vx);

        // Fragata Lança-Mísseis dispara mísseis-palavra alternando os compartimentos
        if (e.type === 'frigate' && e.y > 45 && e.y < height * 0.68) {
          e.missileCooldown -= dt;
          e.missileCharge = e.missileCooldown < 0.8 ? 1 - e.missileCooldown / 0.8 : 0;
          if (e.missileCooldown <= 0) {
            const activeMissiles = enemies.filter((m) => m.type === 'missile').length;
            const maxMissiles = mutators.missiles ? 6 : 4;
            if (activeMissiles < maxMissiles) {
              launchMissileFrom(e, e.launchToggle);
              if (mutators.missiles) launchMissileFrom(e, -e.launchToggle);
              e.launchToggle *= -1;
            }
            e.missileCooldown = Math.max(mutators.missiles ? 1.8 : 2.6, 4.2 - wave * 0.12);
            e.missileCharge = 0;
          }
        }
      }

      if (e.hitFlash > 0) {
        e.hitFlash = Math.max(0, e.hitFlash - dt);
      }

      // Se a nave/míssil passar pela linha inferior sem ser destruída, desconta na Vida!
      if (e.type !== 'boss' && e.y > height + e.radius + 16) {
        // Inimigos que passam de você arrancam vida AGRESSIVAMENTE (risco real de morte!)
        const escScale = 1.55 * (1 + Math.min(2.6, (wave - 1) * 0.15));
        const escapeDmg = Math.round((e.damage || 35) * escScale);
        player.life = Math.max(0, player.life - escapeDmg);
        AudioFX.playEscapeWarning();
        triggerShake(0.28, 7);
        spawnFloatingText(
          Math.max(70, Math.min(width - 70, e.x)),
          height - 28,
          `PASSOU! -${escapeDmg} ❤️`,
          '#ff3b6b'
        );
        if (e.countsForWave) waveClearedCount++;
        if (lockedEnemy && lockedEnemy.id === e.id) lockedEnemy = null;
        enemies.splice(i, 1);
        i--;
        if (player.life <= 0 && (player.atomLives || 0) > 0) {
          player.atomLives--;
          player.atoms = MAX_ORBIT_ATOMS;
          player.life = 70;
          emitRadioactiveWave(player.x, player.y, true);
          spawnFloatingText(player.x, player.y - 70, `☢️ VIDA ATÔMICA SALVOU! (${player.atomLives})`, '#bef264');
        }
        updateHUD();
        if (player.life <= 0) {
          triggerGameOver();
          return;
        }
        continue;
      }

      // Colisão direta com a nave do jogador
      if (dist < e.radius + 22) {
        handlePlayerDamage(e);
        return;
      }
    }

    updateParticlesAndFX(dt);

    // Atualiza tempo de tela, PPM e checa evolução de arma por pontuação + tempo
    if (Math.floor(activePlayTime) !== Math.floor(activePlayTime - dt)) {
      checkWeaponUpgrade();
      updateHUD();
    }
  }

  function updateParticlesAndFX(dt) {
    // Limites rígidos para manter 60 FPS constantes até a onda 100.000.000+!
    if (particles.length > 180) particles.splice(0, particles.length - 180);
    if (lasers.length > 90) lasers.splice(0, lasers.length - 90);
    if (shockwaves.length > 42) shockwaves.splice(0, shockwaves.length - 42);
    if (floatingTexts.length > 36) floatingTexts.splice(0, floatingTexts.length - 36);

    for (let i = lasers.length - 1; i >= 0; i--) {
      lasers[i].life -= dt;
      if (lasers[i].life <= 0) lasers.splice(i, 1);
    }

    // Mísseis teleguiados por letra disparados pelo jogador
    for (let i = playerMissiles.length - 1; i >= 0; i--) {
      const m = playerMissiles[i];
      m.life -= dt;
      const target = enemies.find((e) => e.id === m.targetId);
      if (target) {
        m.targetX = target.x;
        m.targetY = target.y;
      }
      const dx = m.targetX - m.x;
      const dy = m.targetY - m.y;
      const dist = Math.hypot(dx, dy) || 1;
      const spd = 760;
      m.vx += ((dx / dist) * spd - m.vx) * Math.min(1, dt * 14);
      m.vy += ((dy / dist) * spd - m.vy) * Math.min(1, dt * 14);
      m.x += m.vx * dt;
      m.y += m.vy * dt;

      if (!prefersReducedMotion) {
        particles.push({
          x: m.x,
          y: m.y,
          vx: (Math.random() - 0.5) * 30,
          vy: (Math.random() - 0.5) * 30,
          life: 0.18,
          maxLife: 0.18,
          size: 2,
          color: '#38f2ff'
        });
      }

      if (dist < 22 || m.life <= 0) {
        spawnExplosion(m.targetX, m.targetY, '#38f2ff', 10);
        playerMissiles.splice(i, 1);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      const rate = sw.isEmp ? 560 : 210;
      sw.radius += rate * dt;
      sw.alpha = Math.max(0, 1 - sw.radius / sw.maxRadius);
      if (sw.radius >= sw.maxRadius) shockwaves.splice(i, 1);
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const ft = floatingTexts[i];
      ft.y -= 34 * dt;
      ft.life -= dt;
      if (ft.life <= 0) floatingTexts.splice(i, 1);
    }
  }

  // Renderização
  function draw() {
    ctx.save();

    const sector = getSector(wave);
    const warpFactor = letterEchoTimer > 0 ? 0.85 : waveBannerTimer > 0.8 ? 0.45 : 0;

    if (SpaceBG) {
      SpaceBG.draw(ctx, sector, {
        activePlayTime: state === 'menu' ? menuPreviewTime : activePlayTime,
        reducedMotion: prefersReducedMotion,
        warpFactor
      });
    } else {
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.85,
        40,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.92
      );
      bgGrad.addColorStop(0, sector.bgInner);
      bgGrad.addColorStop(0.55, sector.bgMid);
      bgGrad.addColorStop(1, sector.bgOuter);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);
    }

    if (shakeTime > 0 && !prefersReducedMotion) {
      const sx = (Math.random() - 0.5) * shakeIntensity * 2;
      const sy = (Math.random() - 0.5) * shakeIntensity * 2;
      ctx.translate(sx, sy);
    }

    // Alerta de proximidade crítica
    let closestDist = Infinity;
    for (const e of enemies) {
      const d = Math.hypot(e.x - player.x, e.y - player.y);
      if (d < closestDist) closestDist = d;
    }
    if (state === 'playing' && closestDist < 190) {
      const urgency = 1 - closestDist / 190;
      ctx.save();
      ctx.beginPath();
      ctx.arc(player.x, player.y, 44 + Math.sin(dangerPulse) * 4, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 59, 107, ${0.25 + urgency * 0.45})`;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // Linha de mira conectando jogador ao alvo travado
    if (state === 'playing' && lockedEnemy) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 159, 28, 0.28)';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.moveTo(player.x, player.y);
      ctx.lineTo(lockedEnemy.x, lockedEnemy.y);
      ctx.stroke();
      ctx.restore();
    }

    // Ondas de choque
    for (const sw of shockwaves) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.strokeStyle = sw.color;
      ctx.globalAlpha = sw.alpha * (sw.isEmp ? 0.8 : 0.55);
      ctx.lineWidth = sw.isEmp ? 4 : 2;
      ctx.stroke();
      ctx.restore();
    }

    // Lasers (glow leve em 2 camadas sem shadowBlur de CPU!)
    for (const l of lasers) {
      const alpha = l.life / l.maxLife;
      ctx.save();
      ctx.strokeStyle = l.color;
      ctx.globalAlpha = alpha * 0.35;
      ctx.lineWidth = (l.width || 3) + 4;
      ctx.beginPath();
      ctx.moveTo(l.x, l.y);
      ctx.lineTo(l.targetX, l.targetY);
      ctx.stroke();

      ctx.globalAlpha = alpha;
      ctx.lineWidth = l.width || 3;
      ctx.beginPath();
      ctx.moveTo(l.x, l.y);
      ctx.lineTo(l.targetX, l.targetY);
      ctx.stroke();

      // Núcleo branco concentrado quando em Modo Precisão (>= 95%)
      if (l.precisionCore) {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(1, (l.width || 3) * 0.4);
        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.targetX, l.targetY);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Cápsulas de bônus coletáveis (Proteção, Vida, EMP e Cristais R-Type R/B/Y)
    for (const p of pickups) {
      ctx.save();
      ctx.translate(p.x, p.y);
      const pulse = 1 + Math.sin(p.phase) * 0.08;
      ctx.scale(pulse, pulse);
      const colors = {
        shield: '#38f2ff',
        life: '#34d399',
        emp: '#ff9f1c',
        atom: '#38f2ff',
        accumulator: '#facc15',
        sentinel: '#34d399',
        crystal_red: '#f43f5e',
        crystal_blue: '#38bdf8',
        crystal_yellow: '#facc15'
      };
      const icons = {
        shield: '🛡️',
        life: '❤️',
        emp: '⚡',
        atom: '⚛️',
        accumulator: '🔋',
        sentinel: '🛰️',
        crystal_red: 'R',
        crystal_blue: 'B',
        crystal_yellow: 'Y'
      };
      const col = colors[p.type] || '#38f2ff';
      ctx.fillStyle = 'rgba(8, 16, 36, 0.92)';
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.2;
      ctx.shadowColor = col;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.font = '700 14px "Cascadia Code", "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(icons[p.type] || '★', 0, 1);
      ctx.restore();
    }

    // Feixes Verticais Telegrafados do Chefe (Setor 3)
    for (const bl of bossLasers) {
      ctx.save();
      if (bl.phase === 'warn') {
        ctx.strokeStyle = 'rgba(255, 59, 107, 0.8)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.moveTo(bl.x, bl.startY);
        ctx.lineTo(bl.x, height);
        ctx.stroke();
      } else {
        const bg = ctx.createLinearGradient(bl.x - 28, 0, bl.x + 28, 0);
        bg.addColorStop(0, 'rgba(255, 59, 107, 0)');
        bg.addColorStop(0.5, '#ffffff');
        bg.addColorStop(1, 'rgba(255, 59, 107, 0)');
        ctx.fillStyle = bg;
        ctx.fillRect(bl.x - 28, bl.startY, 56, height - bl.startY);
      }
      ctx.restore();
    }

    // Feixes Mega Wave Cannon (R-Type)
    for (const wb of waveBeams) {
      const a = wb.life / wb.maxLife;
      ctx.save();
      ctx.globalAlpha = a;
      const g = ctx.createLinearGradient(wb.x - wb.width / 2, 0, wb.x + wb.width / 2, 0);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.25, wb.color);
      g.addColorStop(0.5, '#ffffff');
      g.addColorStop(0.75, wb.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(wb.x - wb.width / 2, 0, wb.width, wb.startY);

      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let y = wb.startY; y >= 0; y -= 22) {
        const ox = Math.sin(y * 0.08 + wb.life * 45) * (wb.width * 0.32);
        if (y === wb.startY) ctx.moveTo(wb.x + ox, y);
        else ctx.lineTo(wb.x + ox, y);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Rebound Lasers azuis (sem shadowBlur)
    for (const rb of reboundBolts) {
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(rb.x, rb.y);
      ctx.lineTo(rb.x - rb.vx * 0.04, rb.y - rb.vy * 0.04);
      ctx.stroke();
      ctx.restore();
    }

    // Mísseis por letra do jogador (sem shadowBlur)
    for (const m of playerMissiles) {
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(Math.atan2(m.vy, m.vx) + Math.PI / 2);
      ctx.fillStyle = '#38f2ff';
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(5, 6);
      ctx.lineTo(-5, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Inimigos
    for (const e of enemies) {
      drawEnemyShip(e, lockedEnemy && lockedEnemy.id === e.id);
    }

    // Nave do jogador + Segunda Nave Aliada (Onda 10+) + Force Pod R-Type
    if (state !== 'gameover') {
      drawForcePod();
      if (wingman.active && wave >= WINGMAN_UNLOCK_WAVE) {
        drawWingmanShip();
      }
      drawPlayerShip();
    }

    // Partículas
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Etiquetas de palavras
    for (const e of enemies) {
      if (!lockedEnemy || e.id !== lockedEnemy.id) {
        drawWordTag(e, false);
      }
    }
    if (lockedEnemy) {
      drawWordTag(lockedEnemy, true);
    }

    // Pontuação flutuante
    ctx.save();
    ctx.font = '700 14px "Cascadia Code", Consolas, monospace';
    ctx.textAlign = 'center';
    for (const ft of floatingTexts) {
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.restore();

    ctx.restore();
  }

  function drawForcePod() {
    const fInfo = FORCE_STYLES[forcePod.type];
    const fpLvl = forcePod.level || 1;
    const fpScale = 1 + Math.min(0.45, (fpLvl - 1) * 0.065);
    ctx.save();
    ctx.translate(forcePod.x, forcePod.y);

    // Anel evolutivo do Force Pod (NV 2+) e satélites orbitais (NV 4+)
    if (fpLvl >= 2) {
      ctx.save();
      ctx.rotate(-forcePod.spin * 0.7);
      ctx.strokeStyle = fInfo.color;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, 18 * fpScale, 0, Math.PI * 2);
      ctx.stroke();
      if (fpLvl >= 4) {
        const orbs = Math.min(4, fpLvl - 2);
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = '#ffffff';
        for (let o = 0; o < orbs; o++) {
          const ang = (o * Math.PI * 2) / orbs;
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * 18 * fpScale, Math.sin(ang) * 18 * fpScale, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    ctx.scale(fpScale, fpScale);
    const halo = ctx.createRadialGradient(0, 0, 3, 0, 0, 24);
    halo.addColorStop(0, fInfo.glow);
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fill();

    // Shadow Force exibe 2 Shadow Bits laterais
    if (forcePod.type === 'shadow') {
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 22, 4);
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, -7);
        ctx.lineTo(5, 4);
        ctx.lineTo(-5, 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    ctx.rotate(forcePod.spin);
    if (forcePod.type === 'cyclone') {
      ctx.fillStyle = '#1e1038';
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.lineTo(Math.cos(a) * 16, Math.sin(a) * 16);
        ctx.lineTo(Math.cos(a + 0.3) * 9, Math.sin(a + 0.3) * 9);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      const g = ctx.createRadialGradient(-3, -3, 2, 0, 0, 14);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.4, fInfo.color);
      g.addColorStop(1, '#1e293b');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawPlayerShip() {
    ctx.save();
    const tier = getCurrentWeaponTier();
    const rx = player.x - Math.cos(player.angle) * player.recoil;
    const ry = player.y - Math.sin(player.angle) * player.recoil;

    // Drones Sentinelas Automáticos ativos nas laterais da nave
    if (sentinel.activeAmmo > 0) {
      for (const side of [-1, 1]) {
        const dx = player.x + side * 38;
        const dy = player.y - 10 + Math.sin(player.shieldPulse * 2 + side) * 4;
        ctx.save();
        ctx.translate(dx, dy);
        ctx.fillStyle = '#06281e';
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#34d399';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(8, 6);
        ctx.lineTo(0, 2);
        ctx.lineTo(-8, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // Halo de energia vital da base
    ctx.beginPath();
    ctx.arc(player.x, player.y, 29 + Math.sin(player.shieldPulse) * 2, 0, Math.PI * 2);
    ctx.strokeStyle =
      player.life > 35 ? 'rgba(52, 211, 153, 0.45)' : 'rgba(255, 59, 107, 0.55)';
    ctx.lineWidth = player.life > 35 ? 2 : 1.6;
    ctx.stroke();

    // Órbitas Atômicas 360° (até 12 elétrons leves em órbita — ZERO shadowBlur! Radioatividade cresce com Vidas Atômicas!)
    if (player.atoms > 0) {
      const orbitR = getAtomOrbitRadius();
      const atomPower = getTotalAtomPower();
      const radColor = getRadioactiveColor(atomPower);
      const radIntensity = Math.min(1, atomPower / 48);

      // Aura radioativa nuclear leve (círculo translúcido sem gradiente pesado)
      if (atomPower >= 10) {
        ctx.save();
        ctx.fillStyle = `rgba(163, 230, 53, ${(0.05 + radIntensity * 0.09).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(player.x, player.y, orbitR * 1.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const rings = Math.min(4, Math.max(1, Math.ceil(player.atoms / 3)));
      for (let r = 0; r < rings; r++) {
        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.rotate((r * Math.PI) / rings + player.atomAngle * 0.22);
        ctx.strokeStyle = atomPower >= 12 ? `rgba(163, 230, 53, ${(0.24 + radIntensity * 0.28).toFixed(2)})` : 'rgba(56, 242, 255, 0.3)';
        ctx.lineWidth = 1.4 + radIntensity * 0.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, orbitR, orbitR * 0.44, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      for (let a = 0; a < player.atoms; a++) {
        const ringIdx = a % rings;
        const tilt = (ringIdx * Math.PI) / rings + player.atomAngle * 0.22;
        const theta = player.atomAngle * (ringIdx % 2 === 0 ? 1 : -1) + (a * Math.PI * 2) / player.atoms;
        const lx = Math.cos(theta) * orbitR;
        const ly = Math.sin(theta) * (orbitR * 0.44);
        const ax = player.x + lx * Math.cos(tilt) - ly * Math.sin(tilt);
        const ay = player.y + lx * Math.sin(tilt) + ly * Math.cos(tilt);

        // Glow simulado sem shadowBlur (halo translúcido + núcleo brilhante)
        ctx.fillStyle = radColor;
        ctx.globalAlpha = 0.32;
        ctx.beginPath();
        ctx.arc(ax, ay, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(ax, ay, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ax, ay, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Camadas visuais de Proteção Externa (piscam em amarelo/vermelho quando enfraquecidas!)
    const visibleLayers = Math.min(5, player.outerShield);
    const shieldWeak = shieldIntegrity < 38;
    for (let layer = 0; layer < visibleLayers; layer++) {
      ctx.save();
      ctx.translate(player.x, player.y);
      const dir = layer % 2 === 0 ? 1 : -1;
      const rot = prefersReducedMotion ? layer * 0.6 : player.shieldPulse * 0.45 * dir + layer;
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.arc(0, 0, 44 + layer * 8, 0, Math.PI * 2);
      ctx.strokeStyle =
        shieldWeak && layer === visibleLayers - 1
          ? (Math.sin(dangerPulse * 3) > 0 ? 'rgba(250, 204, 21, 0.85)' : 'rgba(255, 59, 107, 0.65)')
          : layer % 2 === 0
            ? 'rgba(56, 242, 255, 0.75)'
            : 'rgba(52, 211, 153, 0.65)';
      ctx.lineWidth = shieldWeak ? 1.8 : 2.4;
      ctx.setLineDash([14, 8]);
      ctx.stroke();
      ctx.restore();
    }

    // Aura dourada pulsante quando Modo Eco Global (15s) está ativo
    if (letterEchoTimer > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(player.x, player.y, 64 + Math.sin(dangerPulse * 2) * 5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
      ctx.lineWidth = 2.6;
      ctx.setLineDash([10, 6]);
      ctx.stroke();
      ctx.restore();
    }

    // Casco 3D com 8 TRANSFORMAÇÕES ÉPICAS conforme o poder da nave!
    const shipForm = getShipForm(player.weaponLevel);

    // Renderização 3D em tempo real (Camada 3) — com fallback instantâneo para o 2D original se desativado!
    if (render3D && Ship3D && typeof Ship3D.drawShip3D === 'function') {
      Ship3D.drawShip3D(ctx, {
        x: rx,
        y: ry,
        angle: player.angle,
        vx: player.vx,
        vy: player.vy,
        shipForm,
        skinId: selectedSkin,
        customColors: customColors.useCustom ? customColors : null,
        tierColor: tier.color,
        echoActive: letterEchoTimer > 0,
        beamReady: beamCharge >= 80,
        isWingman: false,
        time: state === 'menu' ? menuPreviewTime : activePlayTime
      });
      ctx.restore();
      return;
    }

    ctx.translate(rx, ry);
    ctx.rotate(player.angle + Math.PI / 2);

    // Aura de carga pronta no bico quando Wave Beam >= 80%
    if (beamCharge >= 80) {
      const bg = ctx.createRadialGradient(0, -26 - shipForm * 2, 2, 0, -26 - shipForm * 2, 18);
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(0.5, '#ff9f1c');
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(0, -26 - shipForm * 2, 18, 0, Math.PI * 2);
      ctx.fill();
    }

    // Propulsores (1 -> 2 -> 3 conforme forma da nave)
    const fLen = 15 + shipForm * 3.5 + Math.random() * 6;
    const thrusterOffsets = shipForm >= 3 ? [-11, 0, 11] : shipForm === 2 ? [-7, 7] : [0];
    for (const tx of thrusterOffsets) {
      const fg = ctx.createLinearGradient(tx, 14, tx, 14 + fLen);
      fg.addColorStop(0, '#ffffff');
      fg.addColorStop(0.45, letterEchoTimer > 0 ? '#fde047' : tier.color);
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(tx - 4.5, 14);
      ctx.lineTo(tx, 14 + fLen);
      ctx.lineTo(tx + 4.5, 14);
      ctx.closePath();
      ctx.fill();
    }

    const skin = SKINS[selectedSkin] || SKINS.cyan;
    const hullGrad = ctx.createLinearGradient(-22, 0, 22, 0);
    hullGrad.addColorStop(0, skin.hull1);
    hullGrad.addColorStop(0.5, skin.hull2);
    hullGrad.addColorStop(1, skin.hull1);
    ctx.fillStyle = hullGrad;
    ctx.strokeStyle = letterEchoTimer > 0 ? '#fde047' : skin.accent;
    ctx.lineWidth = shipForm >= 4 ? 2.2 : 1.8;

    ctx.beginPath();
    if (shipForm === 1) {
      // Forma 1: Caça Delta Ágil
      ctx.moveTo(0, -24);
      ctx.lineTo(15, 14);
      ctx.lineTo(5, 10);
      ctx.lineTo(0, 16);
      ctx.lineTo(-5, 10);
      ctx.lineTo(-15, 14);
    } else if (shipForm === 2) {
      // Forma 2: Caça Pesado de Asas Duplas
      ctx.moveTo(0, -27);
      ctx.lineTo(8, -10);
      ctx.lineTo(21, 6);
      ctx.lineTo(17, 16);
      ctx.lineTo(7, 11);
      ctx.lineTo(0, 18);
      ctx.lineTo(-7, 11);
      ctx.lineTo(-17, 16);
      ctx.lineTo(-21, 6);
      ctx.lineTo(-8, -10);
    } else if (shipForm === 3) {
      // Forma 3: Cruzador Estelar com asas em flecha invertida
      ctx.moveTo(0, -30);
      ctx.lineTo(9, -12);
      ctx.lineTo(24, -4);
      ctx.lineTo(22, 15);
      ctx.lineTo(11, 18);
      ctx.lineTo(0, 14);
      ctx.lineTo(-11, 18);
      ctx.lineTo(-22, 15);
      ctx.lineTo(-24, -4);
      ctx.lineTo(-9, -12);
    } else if (shipForm === 4) {
      // Forma 4: Destróier Quântico multi-asas
      ctx.moveTo(0, -33);
      ctx.lineTo(10, -16);
      ctx.lineTo(18, -18);
      ctx.lineTo(28, 2);
      ctx.lineTo(24, 18);
      ctx.lineTo(12, 14);
      ctx.lineTo(0, 21);
      ctx.lineTo(-12, 14);
      ctx.lineTo(-24, 18);
      ctx.lineTo(-28, 2);
      ctx.lineTo(-18, -18);
      ctx.lineTo(-10, -16);
    } else {
      // Forma 5: Nave-Mãe Apex Suprema (6 asas energizadas)
      ctx.moveTo(0, -36);
      ctx.lineTo(11, -18);
      ctx.lineTo(22, -22);
      ctx.lineTo(33, -2);
      ctx.lineTo(29, 17);
      ctx.lineTo(16, 22);
      ctx.lineTo(0, 18);
      ctx.lineTo(-16, 22);
      ctx.lineTo(-29, 17);
      ctx.lineTo(-33, -2);
      ctx.lineTo(-22, -22);
      ctx.lineTo(-11, -18);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Canhões de energia nas asas (evoluem com a forma)
    if (shipForm >= 2) {
      ctx.fillStyle = tier.color;
      ctx.fillRect(-19, -8, 3.8, 16);
      ctx.fillRect(15.2, -8, 3.8, 16);
    }
    if (shipForm >= 4) {
      ctx.fillStyle = '#ff9f1c';
      ctx.fillRect(-26, -4, 4, 16);
      ctx.fillRect(22, -4, 4, 16);
    }

    // Cabine translúcida conforme skin com reflexo especular
    const cg = ctx.createLinearGradient(0, -13, 0, 4);
    cg.addColorStop(0, shipForm >= 5 ? '#fef08a' : skin.canopy1);
    cg.addColorStop(0.6, shipForm >= 5 ? '#f59e0b' : skin.canopy2);
    cg.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(0, -5, 4.2 + shipForm * 0.3, 8 + shipForm * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.ellipse(-1.2, -7.5, 1.4, 3.2, -0.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawWingmanShip() {
    ctx.save();
    const tier = getCurrentWeaponTier();
    const rx = wingman.x - Math.cos(wingman.angle) * wingman.recoil;
    const ry = wingman.y - Math.sin(wingman.angle) * wingman.recoil;

    // Linha sutil de mira da Nave Aliada ao alvo secundário
    if (wingman.targetEnemy && !wingman.targetEnemy._destroyed) {
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 242, 255, 0.24)';
      ctx.lineWidth = 1.1;
      ctx.setLineDash([4, 7]);
      ctx.beginPath();
      ctx.moveTo(wingman.x, wingman.y);
      ctx.lineTo(wingman.targetEnemy.x, wingman.targetEnemy.y);
      ctx.stroke();
      ctx.restore();
    }

    // Halo de energia da Nave Aliada
    ctx.beginPath();
    ctx.arc(wingman.x, wingman.y, 24 + Math.sin(player.shieldPulse * 1.4) * 2, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const shipForm = getShipForm(player.weaponLevel);

    if (render3D && Ship3D && typeof Ship3D.drawShip3D === 'function') {
      Ship3D.drawShip3D(ctx, {
        x: rx,
        y: ry,
        angle: wingman.angle,
        vx: wingman.vx,
        vy: wingman.vy,
        shipForm,
        skinId: selectedSkin,
        customColors: customColors.useCustom ? customColors : null,
        tierColor: tier.color,
        echoActive: letterEchoTimer > 0,
        beamReady: false,
        isWingman: true,
        wingmanColorMode,
        time: activePlayTime
      });
      ctx.restore();
      return;
    }

    // Fallback 2D da Nave Aliada
    ctx.translate(rx, ry);
    ctx.rotate(wingman.angle + Math.PI / 2);
    ctx.fillStyle = '#c084fc';
    ctx.strokeStyle = '#38f2ff';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(15, 13);
    ctx.lineTo(0, 8);
    ctx.lineTo(-15, 13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawEnemyShip(e, isLocked) {
    if (render3D && Enemies3D && typeof Enemies3D.drawEnemy3D === 'function') {
      Enemies3D.drawEnemy3D(ctx, e, isLocked, activePlayTime);
      return;
    }

    ctx.save();
    ctx.translate(e.x, e.y);

    // Indicador visual de Convergência pendente (Onda 20+)
    if (e.convergePending) {
      ctx.save();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.7)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, e.radius + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Retículo de mira no alvo travado
    if (isLocked) {
      ctx.save();
      ctx.strokeStyle = '#ff9f1c';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, e.radius + 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.rotate(e.angle + Math.PI / 2);

    const fill = e.hitFlash > 0 ? '#ffffff' : '#132042';
    const stroke = isLocked ? '#ff9f1c' : e.color;

    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = e.type === 'boss' ? 2.6 : 1.9;
    ctx.shadowColor = stroke;
    ctx.shadowBlur = isLocked ? 14 : e.type === 'boss' ? 16 : 7;

    if (e.type === 'treasure') {
      // Nave-Tesouro Dourada: cristal hexagonal reluzente com aura dourada
      const tg = ctx.createRadialGradient(-4, -4, 2, 0, 0, e.radius);
      tg.addColorStop(0, '#ffffff');
      tg.addColorStop(0.4, '#fde047');
      tg.addColorStop(1, '#b45309');
      ctx.fillStyle = tg;
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3;
        const px = Math.cos(a) * e.radius;
        const py = Math.sin(a) * e.radius;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (e.type === 'meteor') {
      // Meteoro flamejante com aura de reentrada
      const mg = ctx.createRadialGradient(0, 0, 4, 0, 0, e.radius * 1.45);
      mg.addColorStop(0, '#fde047');
      mg.addColorStop(0.5, 'rgba(249, 115, 22, 0.55)');
      mg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(0, 0, e.radius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#573626';
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -15);
      ctx.lineTo(13, -7);
      ctx.lineTo(15, 6);
      ctx.lineTo(5, 15);
      ctx.lineTo(-10, 13);
      ctx.lineTo(-15, 1);
      ctx.lineTo(-9, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (e.type === 'missile') {
      // Míssil teleguiado alongado com ogiva vermelha e propulsor
      ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : '#26101b';
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(5, -4);
      ctx.lineTo(5, 9);
      ctx.lineTo(9, 13);
      ctx.lineTo(3, 11);
      ctx.lineTo(-3, 11);
      ctx.lineTo(-9, 13);
      ctx.lineTo(-5, 9);
      ctx.lineTo(-5, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Ogiva brilhante
      ctx.fillStyle = '#ff4d6d';
      ctx.beginPath();
      ctx.arc(0, -7, 2.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (e.type === 'frigate') {
      // Fragata Lança-Mísseis (grande, casco pesado e compartimentos laterais)
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(14, -20);
      ctx.lineTo(32, -6);
      ctx.lineTo(34, 14);
      ctx.lineTo(18, 24);
      ctx.lineTo(8, 18);
      ctx.lineTo(-8, 18);
      ctx.lineTo(-18, 24);
      ctx.lineTo(-34, 14);
      ctx.lineTo(-32, -6);
      ctx.lineTo(-14, -20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Compartimentos de mísseis que brilham ao carregar disparo
      const bayColor = e.missileCharge > 0 ? `rgba(255, 77, 109, ${0.4 + e.missileCharge * 0.6})` : 'rgba(255, 159, 28, 0.35)';
      ctx.fillStyle = bayColor;
      ctx.fillRect(-26, -2, 8, 14);
      ctx.fillRect(18, -2, 8, 14);

      // Núcleo do reator
      ctx.fillStyle = stroke;
      ctx.beginPath();
      ctx.arc(0, -2, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (e.type === 'boss') {
      // Nave-Mãe Dreadnought (colossal, múltiplos segmentos)
      ctx.beginPath();
      ctx.moveTo(0, -52);
      ctx.lineTo(22, -34);
      ctx.lineTo(52, -16);
      ctx.lineTo(58, 10);
      ctx.lineTo(36, 34);
      ctx.lineTo(16, 26);
      ctx.lineTo(0, 38);
      ctx.lineTo(-16, 26);
      ctx.lineTo(-36, 34);
      ctx.lineTo(-58, 10);
      ctx.lineTo(-52, -16);
      ctx.lineTo(-22, -34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Placas internas
      ctx.strokeStyle = 'rgba(255, 159, 28, 0.45)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-36, -12);
      ctx.lineTo(36, -12);
      ctx.moveTo(-26, 12);
      ctx.lineTo(26, 12);
      ctx.stroke();

      // Lançadores de mísseis duplos
      const bayAlpha = 0.35 + e.missileCharge * 0.65;
      ctx.fillStyle = `rgba(255, 77, 109, ${bayAlpha})`;
      ctx.fillRect(-44, -4, 11, 18);
      ctx.fillRect(33, -4, 11, 18);

      // Núcleo pulsante
      ctx.fillStyle = '#ff3b6b';
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ff9f1c';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (e.type === 'interceptor') {
      ctx.beginPath();
      ctx.moveTo(0, -17);
      ctx.lineTo(12, 12);
      ctx.lineTo(0, 5);
      ctx.lineTo(-12, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = stroke;
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (e.type === 'cruiser') {
      ctx.beginPath();
      ctx.moveTo(0, -22);
      ctx.lineTo(18, -2);
      ctx.lineTo(14, 18);
      ctx.lineTo(-14, 18);
      ctx.lineTo(-18, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = stroke;
      ctx.beginPath();
      ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(15, 6);
      ctx.lineTo(6, 13);
      ctx.lineTo(-6, 13);
      ctx.lineTo(-15, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = stroke;
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawWordTag(e, isLocked) {
    ctx.save();
    const isMissile = e.type === 'missile';
    const fontSize = isLocked ? 16 : e.type === 'boss' ? 16 : 14;
    ctx.font = `700 ${fontSize}px "Cascadia Code", Consolas, monospace`;

    // Largura monoespaçada cacheada (evita chamar measureText por caractere em todo frame!)
    if (!cachedMonoCharW) {
      cachedMonoCharW = ctx.measureText('W').width / fontSize;
    }
    const charW = cachedMonoCharW * fontSize;
    const armorTag = e.type !== 'boss' && (e.wordsRemaining || 1) > 1 ? ` ×${e.wordsRemaining}` : '';
    const totalWidth = e.word.length * charW + (armorTag ? armorTag.length * charW * 0.9 : 0);
    const padX = 9;
    const boxW = totalWidth + padX * 2;
    const boxH = fontSize + 10;

    const clampedX = Math.max(boxW / 2 + 8, Math.min(width - boxW / 2 - 8, e.x));
    const tagY = e.y + e.radius + 16;

    const isPartial = !isLocked && hasAnyHitLetter(e);
    ctx.fillStyle = isLocked
      ? 'rgba(22, 14, 5, 0.96)'
      : isPartial
        ? 'rgba(8, 22, 26, 0.94)'
        : isMissile
          ? 'rgba(34, 8, 16, 0.94)'
          : 'rgba(6, 11, 26, 0.90)';
    ctx.strokeStyle = isLocked
      ? '#ff9f1c'
      : isPartial
        ? 'rgba(52, 211, 153, 0.85)'
        : isMissile
          ? 'rgba(255, 77, 109, 0.82)'
          : e.type === 'boss'
            ? 'rgba(255, 59, 107, 0.9)'
            : armorTag
              ? 'rgba(255, 159, 28, 0.78)'
              : 'rgba(56, 242, 255, 0.42)';
    ctx.lineWidth = isLocked || e.type === 'boss' ? 2 : isPartial || armorTag ? 1.5 : 1.1;

    ctx.beginPath();
    ctx.roundRect(clampedX - boxW / 2, tagY - boxH / 2, boxW, boxH, 6);
    ctx.fill();
    ctx.stroke();

    const nextIdx = getNextUnhitIndex(e);
    let cursorX = clampedX - totalWidth / 2;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    for (let k = 0; k < e.word.length; k++) {
      const ch = e.word[k];
      if (e.hitMask && e.hitMask[k]) {
        ctx.fillStyle = 'rgba(142, 165, 201, 0.28)';
      } else if (k === nextIdx) {
        ctx.fillStyle = isLocked ? '#ff9f1c' : isMissile ? '#ff6b8f' : '#38f2ff';
      } else {
        ctx.fillStyle = '#edf6ff';
      }
      ctx.fillText(ch, cursorX, tagY + 1);
      cursorX += charW;
    }

    if (armorTag) {
      ctx.fillStyle = '#ff9f1c';
      ctx.fillText(armorTag, cursorX, tagY + 1);
    }

    ctx.restore();
  }

  // Controle de pausa e tela cheia
  function openPause() {
    if (state !== 'playing') return;
    clearMovementKeys();
    saveGameState(true);
    state = 'paused';
    if (pauseSaveStatus) {
      pauseSaveStatus.textContent = `Progresso salvo automaticamente na Onda ${String(wave).padStart(2, '0')} (${score.toLocaleString('pt-BR')} pts).`;
    }
    pauseDialog.showModal();
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  // Eventos de UI e teclado
  diffButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      difficulty = btn.dataset.diff;
      diffButtons.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  gameModeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      playMode = btn.dataset.gamemode;
      gameModeButtons.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  forceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedForce = btn.dataset.force;
      forceButtons.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  mutatorButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.mut;
      mutators[key] = !mutators[key];
      btn.classList.toggle('active', mutators[key]);
    });
  });

  skinButtons.forEach((btn) => {
    btn.classList.toggle('active', !customColors.useCustom && btn.dataset.skin === selectedSkin);
    btn.addEventListener('click', () => {
      selectedSkin = btn.dataset.skin;
      customColors.useCustom = false;
      saveVisualPrefs();
      skinButtons.forEach((b) => b.classList.toggle('active', b === btn));
      syncColorsDialogUI();
    });
  });

  function syncSliderStyle(slider, readoutEl) {
    if (!slider) return;
    slider.style.setProperty('--attr-min', slider.min || 0);
    slider.style.setProperty('--attr-max', slider.max || 300);
    slider.style.setProperty('--control-value', slider.value);
    slider.setAttribute('aria-valuetext', `${slider.value}%`);
    if (readoutEl) readoutEl.textContent = `${slider.value}%`;
  }

  function initVolumeSliders() {
    const mVal = Math.round((AudioFX.getMasterVolume ? AudioFX.getMasterVolume() : 1.5) * 100);
    const sVal = Math.round((AudioFX.getSfxVolume ? AudioFX.getSfxVolume() : 1.25) * 100);
    const muVal = Math.round((AudioFX.getMusicVolume ? AudioFX.getMusicVolume() : 0.9) * 100);

    if (masterVolumeInput) {
      masterVolumeInput.value = String(mVal);
      syncSliderStyle(masterVolumeInput, masterVolumeVal);
      masterVolumeInput.addEventListener('input', () => {
        syncSliderStyle(masterVolumeInput, masterVolumeVal);
        AudioFX.setMasterVolume?.(Number(masterVolumeInput.value) / 100);
      });
    }
    if (sfxVolumeInput) {
      sfxVolumeInput.value = String(sVal);
      syncSliderStyle(sfxVolumeInput, sfxVolumeVal);
      sfxVolumeInput.addEventListener('input', () => {
        syncSliderStyle(sfxVolumeInput, sfxVolumeVal);
        AudioFX.setSfxVolume?.(Number(sfxVolumeInput.value) / 100);
      });
    }
    if (musicVolumeInput) {
      musicVolumeInput.value = String(muVal);
      syncSliderStyle(musicVolumeInput, musicVolumeVal);
      musicVolumeInput.addEventListener('input', () => {
        syncSliderStyle(musicVolumeInput, musicVolumeVal);
        AudioFX.setMusicVolume?.(Number(musicVolumeInput.value) / 100);
      });
    }
    btnTestSound?.addEventListener('click', () => {
      AudioFX.playTestTone?.();
    });
    btnBoostMax?.addEventListener('click', () => {
      if (masterVolumeInput) {
        masterVolumeInput.value = '250';
        syncSliderStyle(masterVolumeInput, masterVolumeVal);
        AudioFX.setMasterVolume?.(2.5);
      }
      if (sfxVolumeInput) {
        sfxVolumeInput.value = '220';
        syncSliderStyle(sfxVolumeInput, sfxVolumeVal);
        AudioFX.setSfxVolume?.(2.2);
      }
      AudioFX.playTestTone?.();
    });
  }

  function syncColorsDialogUI() {
    if (colorsPresetGrid) {
      for (const b of colorsPresetGrid.querySelectorAll('.color-preset-btn')) {
        b.classList.toggle('active', !customColors.useCustom && b.dataset.skin === selectedSkin);
      }
    }
    if (colorHullInput) colorHullInput.value = customColors.hull;
    if (colorAccentInput) colorAccentInput.value = customColors.accent;
    if (colorCanopyInput) colorCanopyInput.value = customColors.canopy;
    if (wingmanColorModeSelect) wingmanColorModeSelect.value = wingmanColorMode;
    if (toggle3DCheck) toggle3DCheck.checked = render3D;
  }

  function initColorsDialog() {
    if (colorsPresetGrid && Ship3D && Ship3D.PRESET_SKINS) {
      colorsPresetGrid.innerHTML = '';
      for (const [id, info] of Object.entries(Ship3D.PRESET_SKINS)) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'color-preset-btn';
        b.dataset.skin = id;
        b.textContent = info.label;
        b.addEventListener('click', () => {
          selectedSkin = id;
          customColors.useCustom = false;
          customColors.hull = info.hull;
          customColors.accent = info.accent;
          customColors.canopy = info.canopy;
          saveVisualPrefs();
          skinButtons.forEach((sb) => sb.classList.toggle('active', sb.dataset.skin === id));
          syncColorsDialogUI();
        });
        colorsPresetGrid.appendChild(b);
      }
    }

    btnApplyCustomColors?.addEventListener('click', () => {
      customColors = {
        useCustom: true,
        hull: colorHullInput?.value || '#94a3b8',
        accent: colorAccentInput?.value || '#38f2ff',
        canopy: colorCanopyInput?.value || '#0ea5e9'
      };
      saveVisualPrefs();
      skinButtons.forEach((sb) => sb.classList.remove('active'));
      syncColorsDialogUI();
      if (state === 'playing') {
        spawnFloatingText(player.x, player.y - 68, '🎨 CORES PERSONALIZADAS APLICADAS!', customColors.accent);
      }
    });

    wingmanColorModeSelect?.addEventListener('change', () => {
      wingmanColorMode = wingmanColorModeSelect.value;
      saveVisualPrefs();
    });

    toggle3DCheck?.addEventListener('change', () => {
      render3D = toggle3DCheck.checked;
      saveVisualPrefs();
      updateHUD();
    });

    const openColors = () => {
      syncColorsDialogUI();
      colorsDialog?.showModal();
    };
    btnOpenColors?.addEventListener('click', openColors);
    btnColorsHud?.addEventListener('click', () => {
      openColors();
      btnColorsHud.blur();
    });
    colorsDialog?.addEventListener('close', () => {
      colorsDialog.returnValue = '';
    });

    syncColorsDialogUI();
  }

  btnContinueSaved?.addEventListener('click', () => {
    resumeSavedGame();
  });

  btnWingman?.addEventListener('click', () => {
    toggleWingman();
    btnWingman.blur();
  });

  btnWeaponMode?.addEventListener('click', () => {
    cycleWeaponMode();
    btnWeaponMode.blur();
  });

  btnSaveGame?.addEventListener('click', () => {
    saveGameState(false);
    btnSaveGame.blur();
  });

  btnPauseSave?.addEventListener('click', () => {
    saveGameState(false);
  });

  btnToggle3D?.addEventListener('click', () => {
    render3D = !render3D;
    saveVisualPrefs();
    if (toggle3DCheck) toggle3DCheck.checked = render3D;
    spawnFloatingText(player.x, player.y - 68, render3D ? '🧊 MODO NAVE 3D ATIVADO!' : '📐 MODO NAVE 2D CLÁSSICO', '#38f2ff');
    updateHUD();
    btnToggle3D.blur();
  });

  btnMusic.addEventListener('click', () => {
    const m = AudioFX.toggleMusic();
    btnMusic.textContent = m ? 'Música: OFF' : 'Música: ON';
    btnMusic.blur();
  });

  btnCustomWords.addEventListener('click', () => {
    const count = getCustomWordsCount();
    customWordsStatus.textContent =
      count >= 8
        ? `Ativo: ${count} palavras customizadas.`
        : 'Usando banco padrão (1.014 palavras em português).';
    customWordsDialog.showModal();
  });

  function openMusicDialog() {
    musicDialog.showModal();
  }

  btnMusicDialog.addEventListener('click', openMusicDialog);
  btnMusicDialogHud.addEventListener('click', () => {
    openMusicDialog();
    btnMusicDialogHud.blur();
  });

  musicFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      AudioFX.loadCustomAudioFile(file);
      musicFileStatus.textContent = `Tocando trilha local: ${file.name}`;
      btnMusic.textContent = 'Música: ON';
    }
  });

  btnOpenYtOst.addEventListener('click', () => {
    AudioFX.setMusicMuted(true);
    btnMusic.textContent = 'Música: OFF';
    musicFileStatus.textContent = 'Música interna silenciada — tocando OST no YouTube (SFX ativos).';
    window.open('https://www.youtube.com/watch?v=6aGqMWDu1ak', '_blank', 'noopener,noreferrer');
  });

  btnResetSynth.addEventListener('click', () => {
    AudioFX.clearCustomAudio();
    AudioFX.setMusicMuted(false);
    btnMusic.textContent = 'Música: ON';
    musicFileStatus.textContent = 'Trilha ativa: Synthwave 16-bit interna (com bateria).';
  });

  musicDialog.addEventListener('close', () => {
    musicDialog.returnValue = '';
  });

  customWordsDialog.addEventListener('close', () => {
    const act = customWordsDialog.returnValue;
    customWordsDialog.returnValue = '';
    if (act === 'clear') {
      customWordsInput.value = '';
      setCustomWords('');
    } else if (act === 'save') {
      setCustomWords(customWordsInput.value);
    }
  });

  function cycleStance() {
    const order = ['balanced', 'overdrive', 'surgical'];
    stance = order[(order.indexOf(stance) + 1) % order.length];
    spawnFloatingText(player.x, player.y - 64, `POSTURA: ${STANCES[stance].label}`, '#38f2ff');
    updateHUD();
  }

  btnStance.addEventListener('click', () => {
    cycleStance();
    btnStance.blur();
  });

  btnStart.addEventListener('click', () => {
    botMode = false;
    startGame();
  });

  btnStartBot.addEventListener('click', () => {
    botMode = true;
    startGame();
  });

  btnHelp.addEventListener('click', () => helpDialog.showModal());
  btnRanking.addEventListener('click', () => {
    renderRanking();
    renderMedals();
    rankingDialog.showModal();
  });

  btnSentinel.addEventListener('click', () => {
    activateSentinel();
    btnSentinel.blur();
  });

  btnSpecial.addEventListener('click', () => {
    fireAtomicSpecial();
    btnSpecial.blur();
  });

  btnBeam.addEventListener('click', () => {
    fireWaveBeam();
    btnBeam.blur();
  });

  btnBot.addEventListener('click', () => {
    botMode = !botMode;
    updateHUD();
    btnBot.blur();
  });

  btnToggleHud.addEventListener('click', () => {
    const isOpen = hudDrawer.hidden;
    hudDrawer.hidden = !isOpen;
    btnToggleHud.setAttribute('aria-expanded', String(isOpen));
    btnToggleHud.textContent = isOpen ? '✕ Ocultar' : '☰ Mais';
    btnToggleHud.blur();
  });

  btnEmp.addEventListener('click', () => {
    triggerEMP();
    btnEmp.blur();
  });

  btnMute.addEventListener('click', () => {
    const isMuted = AudioFX.toggleMute();
    btnMute.textContent = isMuted ? 'Som: OFF' : 'Som: ON';
    btnMute.blur();
  });

  btnFullscreen.addEventListener('click', () => {
    toggleFullscreen();
    btnFullscreen.blur();
  });

  btnPause.addEventListener('click', () => {
    if (state === 'playing') {
      openPause();
    }
    btnPause.blur();
  });

  pauseDialog.addEventListener('close', () => {
    const action = pauseDialog.returnValue;
    pauseDialog.returnValue = '';
    if (action === 'restart') {
      startGame();
    } else if (action === 'menu') {
      returnToMenu();
    } else if (state === 'paused') {
      state = 'playing';
    }
  });

  gameoverDialog.addEventListener('close', () => {
    const action = gameoverDialog.returnValue;
    gameoverDialog.returnValue = '';
    if (action === 'continue') {
      continueFromCurrentWave();
    } else if (action === 'restart') {
      startGame();
    } else {
      returnToMenu();
    }
  });

  helpDialog.addEventListener('close', () => {
    helpDialog.returnValue = '';
  });

  rankingDialog.addEventListener('close', () => {
    rankingDialog.returnValue = '';
  });

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Dead') return;

    // Seleção rápida de Carta Roguelike pelas teclas 1, 2 ou 3
    if (upgradeDialog && upgradeDialog.open) {
      if (e.key === '1' || e.key === '2' || e.key === '3') {
        e.preventDefault();
        chooseUpgradeCard(Number(e.key) - 1);
      }
      return;
    }

    if (state === 'playing') {
      if (e.key in keysHeld) {
        e.preventDefault();
        keysHeld[e.key] = true;
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        openPause();
        return;
      }
      if (e.key === 'F2') {
        e.preventDefault();
        cycleStance();
        return;
      }
      if (e.key === 'F3') {
        e.preventDefault();
        toggleWingman();
        return;
      }
      if (e.key === 'F4') {
        e.preventDefault();
        cycleWeaponMode();
        return;
      }
      if (e.key === 'Delete' || e.key === 'Insert') {
        e.preventDefault();
        activateSentinel();
        return;
      }
      if (e.key === 'Backspace') {
        e.preventDefault();
        fireAtomicSpecial();
        return;
      }
      if (e.key === 'Shift') {
        e.preventDefault();
        toggleForcePod();
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (!fireWaveBeam()) triggerEMP();
        return;
      }
      if (e.key === ' ') {
        e.preventDefault();
        triggerEMP();
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        lockedEnemy = null;
        return;
      }
      if (e.key.length === 1) {
        e.preventDefault();
        handleTyping(e.key);
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.key in keysHeld) {
      keysHeld[e.key] = false;
    }
  });

  window.addEventListener('blur', clearMovementKeys);

  window.addEventListener('resize', resize);

  // Loop principal com Resolução Dinâmica Adaptativa (mantém 30-60 FPS estáveis em PCs sem GPU dedicada)
  let lastTime = performance.now();
  function loop(now) {
    const rawDt = Math.max(0.001, (now - lastTime) / 1000);
    const dt = Math.min(0.05, rawDt);
    lastTime = now;

    // Monitora FPS suavizado e ajusta escala interna se a iGPU estiver sobrecarregada
    const instFps = 1 / rawDt;
    fpsAvg = fpsAvg * 0.92 + Math.min(120, instFps) * 0.08;
    if (state === 'playing') {
      if (fpsAvg < 42 && dynamicScale > 0.72) {
        fpsLowTime += dt;
        fpsHighTime = 0;
        if (fpsLowTime > 1.8) {
          dynamicScale = Math.max(0.72, +(dynamicScale - 0.12).toFixed(2));
          fpsLowTime = 0;
          resize();
        }
      } else if (fpsAvg > 56 && dynamicScale < 1.0) {
        fpsHighTime += dt;
        fpsLowTime = 0;
        if (fpsHighTime > 4.0) {
          dynamicScale = Math.min(1.0, +(dynamicScale + 0.08).toFixed(2));
          fpsHighTime = 0;
          resize();
        }
      } else {
        fpsLowTime = Math.max(0, fpsLowTime - dt * 0.5);
      }
    }

    update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  initVolumeSliders();
  initColorsDialog();
  refreshSavedGameButton();
  if (startVocabInfo && typeof getStats === 'function') {
    const st = getStats();
    startVocabInfo.textContent = `${st.uniqueWords.toLocaleString('pt-BR')} formas em PT-BR • ${st.possibilitiesLabel} combinações`;
  }
  resize();
  updateHUD();
  requestAnimationFrame(loop);
})();
