// Sintetizador Cinematográfico Realista HD via Web Audio API
// Inclui Amplificador / Boost até 300% com Compressor Dinâmico anti-clipping (ideal para PCs com som baixo)
// Síntese multicamada com ruído rosa/branco, filtros ressonantes, saturação analógica e espacialização estéreo.
window.ZTypeAudio = (() => {
  const AUDIO_PREFS_KEY = 'ztype_br_audio_prefs_v2';

  let ctx = null;
  let masterGain = null;
  let sfxGain = null;
  let musicGain = null;
  let compressor = null;
  let whiteNoiseBuf = null;
  let brownNoiseBuf = null;
  let warmDriveCurve = null;

  let muted = false;
  let musicMuted = false;
  let bgmTimer = null;
  let bgmStep = 0;
  let currentMood = 'none'; // 'none' | 'stage' | 'boss' | 'echo'

  let customAudio = null;
  let customAudioUrl = null;
  let customSourceNode = null;
  let customAudioGain = null;

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(AUDIO_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          master: clampVol(parsed.master ?? 1.5),
          sfx: clampVol(parsed.sfx ?? 1.25),
          music: clampVol(parsed.music ?? 0.9)
        };
      }
    } catch {}
    return { master: 1.5, sfx: 1.25, music: 0.9 };
  }

  function clampVol(v) {
    const num = Number(v);
    if (!Number.isFinite(num)) return 1.0;
    return Math.max(0, Math.min(3.0, num));
  }

  const prefs = loadPrefs();
  let masterVolume = prefs.master;
  let sfxVolume = prefs.sfx;
  let musicVolume = prefs.music;

  function savePrefs() {
    try {
      localStorage.setItem(
        AUDIO_PREFS_KEY,
        JSON.stringify({ master: masterVolume, sfx: sfxVolume, music: musicVolume })
      );
    } catch {}
  }

  function applyGainValues() {
    if (!ctx) return;
    const now = ctx.currentTime;
    if (masterGain) {
      masterGain.gain.setTargetAtTime(muted ? 0 : masterVolume, now, 0.015);
    }
    if (sfxGain) {
      sfxGain.gain.setTargetAtTime(sfxVolume, now, 0.015);
    }
    if (musicGain) {
      musicGain.gain.setTargetAtTime(musicMuted ? 0 : musicVolume, now, 0.015);
    }
    if (customAudio && !customSourceNode) {
      customAudio.volume = Math.min(1, musicVolume * masterVolume);
    }
  }

  function initSharedAudioResources(ac) {
    const len = Math.floor(ac.sampleRate * 1.2);

    // Buffer de ruído branco (transientes, estalos elétricos, caixa)
    whiteNoiseBuf = ac.createBuffer(1, len, ac.sampleRate);
    const wData = whiteNoiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      wData[i] = Math.random() * 2 - 1;
    }

    // Buffer de ruído marrom/rosa (combustão, explosões profundas e vento espacial)
    brownNoiseBuf = ac.createBuffer(1, len, ac.sampleRate);
    const bData = brownNoiseBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.045 * white) / 1.045;
      bData[i] = Math.max(-1, Math.min(1, last * 3.8));
    }

    // Curva de saturação analógica suave para explosões e railgun
    warmDriveCurve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 256 - 1;
      warmDriveCurve[i] = Math.tanh(x * 2.4);
    }
  }

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();

      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-10, ctx.currentTime);
      compressor.knee.setValueAtTime(14, ctx.currentTime);
      compressor.ratio.setValueAtTime(8, ctx.currentTime);
      compressor.attack.setValueAtTime(0.003, ctx.currentTime);
      compressor.release.setValueAtTime(0.12, ctx.currentTime);

      masterGain = ctx.createGain();
      sfxGain = ctx.createGain();
      musicGain = ctx.createGain();

      sfxGain.connect(masterGain);
      musicGain.connect(masterGain);
      masterGain.connect(compressor);
      compressor.connect(ctx.destination);

      initSharedAudioResources(ctx);
      applyGainValues();
      attachCustomAudioToGraph();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function attachCustomAudioToGraph() {
    if (!ctx || !customAudio || customSourceNode) return;
    try {
      customSourceNode = ctx.createMediaElementSource(customAudio);
      customAudioGain = ctx.createGain();
      customAudioGain.gain.setValueAtTime(1.2, ctx.currentTime);
      customSourceNode.connect(customAudioGain);
      customAudioGain.connect(musicGain);
      customAudio.volume = 1.0;
    } catch {
      customAudio.volume = Math.min(1, musicVolume * masterVolume);
    }
  }

  function getSfxOut(ac, pan = 0) {
    if (pan !== 0 && typeof ac.createStereoPanner === 'function') {
      const panner = ac.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-0.85, Math.min(0.85, pan)), ac.currentTime);
      panner.connect(sfxGain);
      return panner;
    }
    return sfxGain;
  }

  function setMuted(value) {
    muted = Boolean(value);
    applyGainValues();
  }

  function isMuted() {
    return muted;
  }

  function toggleMute() {
    muted = !muted;
    applyGainValues();
    if (muted) {
      stopBGM();
      if (customAudio) customAudio.pause();
    } else if (currentMood !== 'none') {
      startBGM(currentMood);
    }
    return muted;
  }

  function toggleMusic() {
    musicMuted = !musicMuted;
    applyGainValues();
    if (musicMuted) {
      stopBGM();
      if (customAudio) customAudio.pause();
    } else if (!muted && currentMood !== 'none') {
      startBGM(currentMood);
    }
    return musicMuted;
  }

  function setMusicMuted(val) {
    musicMuted = Boolean(val);
    applyGainValues();
    if (musicMuted) {
      stopBGM();
      if (customAudio) customAudio.pause();
    } else if (!muted && currentMood !== 'none') {
      startBGM(currentMood);
    }
  }

  function setMasterVolume(vol) {
    masterVolume = clampVol(vol);
    savePrefs();
    applyGainValues();
  }

  function getMasterVolume() {
    return masterVolume;
  }

  function setSfxVolume(vol) {
    sfxVolume = clampVol(vol);
    savePrefs();
    applyGainValues();
  }

  function getSfxVolume() {
    return sfxVolume;
  }

  function setMusicVolume(vol) {
    musicVolume = clampVol(vol);
    savePrefs();
    applyGainValues();
  }

  function getMusicVolume() {
    return musicVolume;
  }

  function setCustomVolume(vol) {
    setMusicVolume(vol);
  }

  function loadCustomAudioFile(file) {
    if (!file) return false;
    if (customAudio) {
      customAudio.pause();
      customAudio = null;
    }
    if (customSourceNode) {
      try { customSourceNode.disconnect(); } catch {}
      customSourceNode = null;
    }
    if (customAudioGain) {
      try { customAudioGain.disconnect(); } catch {}
      customAudioGain = null;
    }
    if (customAudioUrl) {
      URL.revokeObjectURL(customAudioUrl);
    }
    customAudioUrl = URL.createObjectURL(file);
    customAudio = new Audio(customAudioUrl);
    customAudio.loop = true;
    customAudio.crossOrigin = 'anonymous';
    musicMuted = false;
    stopBGM();
    ensureContext();
    attachCustomAudioToGraph();
    if (!muted) {
      customAudio.play().catch(() => {});
    }
    return true;
  }

  function clearCustomAudio() {
    if (customAudio) {
      customAudio.pause();
      customAudio = null;
    }
    if (customSourceNode) {
      try { customSourceNode.disconnect(); } catch {}
      customSourceNode = null;
    }
    if (customAudioGain) {
      try { customAudioGain.disconnect(); } catch {}
      customAudioGain = null;
    }
    if (customAudioUrl) {
      URL.revokeObjectURL(customAudioUrl);
      customAudioUrl = null;
    }
    if (!muted && !musicMuted && currentMood !== 'none') {
      startBGM(currentMood);
    }
  }

  function isMusicMuted() {
    return musicMuted;
  }

  // Trilha sonora espacial cinematográfica com baixo analógico filtrado, pad atmosférico e bateria encorpada
  const SYNTH_STAGE_BASS = [65.41, 65.41, 73.42, 73.42, 82.41, 82.41, 73.42, 65.41, 55.0, 55.0, 65.41, 65.41, 58.27, 58.27, 73.42, 82.41];
  const SYNTH_STAGE_ARP = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 392.0, 220.0, 261.63, 329.63, 440.0, 293.66, 349.23, 440.0, 523.25];
  const SYNTH_BOSS_BASS = [55.0, 55.0, 61.74, 55.0, 65.41, 65.41, 73.42, 61.74];
  const SYNTH_BOSS_ARP = [220.0, 261.63, 311.13, 329.63, 311.13, 261.63, 220.0, 196.0];

  function startBGM(mood = 'stage') {
    currentMood = mood;
    if (muted || musicMuted || mood === 'none') {
      stopBGM();
      if (customAudio) customAudio.pause();
      return;
    }

    if (customAudio) {
      stopBGM();
      if (customAudio.paused) customAudio.play().catch(() => {});
      return;
    }

    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }

    const tempoMs = mood === 'echo' ? 115 : mood === 'boss' ? 128 : 156;
    bgmTimer = setInterval(() => {
      if (muted || musicMuted || customAudio) return;
      const ac = ensureContext();
      if (!ac || ac.state !== 'running') return;
      const now = ac.currentTime;
      const step = bgmStep;

      const bassArr = mood === 'boss' ? SYNTH_BOSS_BASS : SYNTH_STAGE_BASS;
      const arpArr = mood === 'boss' ? SYNTH_BOSS_ARP : SYNTH_STAGE_ARP;
      const bFreq = bassArr[step % bassArr.length];
      const aFreq = arpArr[step % arpArr.length] * (mood === 'echo' ? 1.5 : 1);

      // Baixo analógico quente com filtro passa-baixa dinâmico
      const bass = ac.createOscillator();
      const bFilter = ac.createBiquadFilter();
      const bGain = ac.createGain();
      bass.type = 'sawtooth';
      bass.frequency.setValueAtTime(bFreq, now);
      bFilter.type = 'lowpass';
      bFilter.Q.setValueAtTime(2.6, now);
      bFilter.frequency.setValueAtTime(mood === 'boss' ? 620 : 460, now);
      bFilter.frequency.exponentialRampToValueAtTime(140, now + 0.14);
      bGain.gain.setValueAtTime(0.062, now);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      bass.connect(bFilter);
      bFilter.connect(bGain);
      bGain.connect(musicGain);
      bass.start(now);
      bass.stop(now + 0.16);

      // Lead synth suave filtrado (menos estridente, mais cinematográfico)
      const arp = ac.createOscillator();
      const aFilter = ac.createBiquadFilter();
      const aGain = ac.createGain();
      arp.type = 'triangle';
      arp.frequency.setValueAtTime(aFreq, now);
      aFilter.type = 'lowpass';
      aFilter.frequency.setValueAtTime(1900, now);
      aGain.gain.setValueAtTime(0.032, now);
      aGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      arp.connect(aFilter);
      aFilter.connect(aGain);
      aGain.connect(musicGain);
      arp.start(now);
      arp.stop(now + 0.14);

      // Pad espacial quente (acorde de quinta) a cada 8 tempos
      if (step % 8 === 0) {
        [bFreq * 2, bFreq * 3].forEach((pf) => {
          const pad = ac.createOscillator();
          const pFilter = ac.createBiquadFilter();
          const pGain = ac.createGain();
          pad.type = 'sawtooth';
          pad.frequency.setValueAtTime(pf, now);
          pFilter.type = 'lowpass';
          pFilter.frequency.setValueAtTime(480, now);
          pFilter.frequency.linearRampToValueAtTime(920, now + 0.4);
          pFilter.frequency.linearRampToValueAtTime(360, now + 0.95);
          pGain.gain.setValueAtTime(0.001, now);
          pGain.gain.linearRampToValueAtTime(0.022, now + 0.14);
          pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
          pad.connect(pFilter);
          pFilter.connect(pGain);
          pGain.connect(musicGain);
          pad.start(now);
          pad.stop(now + 0.98);
        });
      }

      // Bumbo cinematográfico (Kick profundo)
      if (step % 4 === 0) {
        const kick = ac.createOscillator();
        const kGain = ac.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(155, now);
        kick.frequency.exponentialRampToValueAtTime(32, now + 0.11);
        kGain.gain.setValueAtTime(0.125, now);
        kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        kick.connect(kGain);
        kGain.connect(musicGain);
        kick.start(now);
        kick.stop(now + 0.13);
      }

      // Caixa acústica sintetizada (Snare com ruído branco pré-gerado)
      if (step % 8 === 4 && whiteNoiseBuf) {
        const snare = ac.createBufferSource();
        snare.buffer = whiteNoiseBuf;
        const sFilter = ac.createBiquadFilter();
        sFilter.type = 'bandpass';
        sFilter.frequency.setValueAtTime(1650, now);
        sFilter.Q.setValueAtTime(0.9, now);
        const sGain = ac.createGain();
        sGain.gain.setValueAtTime(0.055, now);
        sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        snare.connect(sFilter);
        sFilter.connect(sGain);
        sGain.connect(musicGain);
        snare.start(now, Math.random() * 0.4, 0.085);
      }

      // Hi-hat de ruído filtrado (muito mais natural que onda quadrada)
      if (step % 2 === 1 && whiteNoiseBuf) {
        const hat = ac.createBufferSource();
        hat.buffer = whiteNoiseBuf;
        const hFilter = ac.createBiquadFilter();
        hFilter.type = 'highpass';
        hFilter.frequency.setValueAtTime(6800, now);
        const hGain = ac.createGain();
        hGain.gain.setValueAtTime(0.018, now);
        hGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.032);
        hat.connect(hFilter);
        hFilter.connect(hGain);
        hGain.connect(musicGain);
        hat.start(now, Math.random() * 0.5, 0.036);
      }

      bgmStep++;
    }, tempoMs);
  }

  function stopBGM() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  // Disparo blaster espacial realista (transiente de impacto + filtro ressonante + subgrave)
  function playLaser(combo = 0, weaponMode = 'standard', pan = 0) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const out = getSfxOut(ac, pan);

    if (weaponMode === 'tesla') {
      playTeslaArc(pan);
      return;
    }
    if (weaponMode === 'railgun') {
      playRailgun(pan);
      return;
    }

    // 1. Transiente de disparo mecânico/plasma (ruído curto filtrado)
    if (whiteNoiseBuf) {
      const click = ac.createBufferSource();
      click.buffer = whiteNoiseBuf;
      const cf = ac.createBiquadFilter();
      cf.type = 'bandpass';
      cf.frequency.setValueAtTime(2400 + Math.min(combo, 20) * 35, now);
      cf.Q.setValueAtTime(1.8, now);
      const cg = ac.createGain();
      cg.gain.setValueAtTime(0.075, now);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
      click.connect(cf);
      cf.connect(cg);
      cg.connect(out);
      click.start(now, Math.random() * 0.4, 0.032);
    }

    // 2. Corpo do feixe com filtro passa-baixa ressonante (som sci-fi orgânico)
    const osc = ac.createOscillator();
    const filter = ac.createBiquadFilter();
    const gain = ac.createGain();
    osc.type = weaponMode === 'vortex' ? 'triangle' : 'sawtooth';

    const baseFreq = 620 + Math.min(combo, 30) * 14;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(145, now + 0.095);

    filter.type = 'lowpass';
    filter.Q.setValueAtTime(4.5, now);
    filter.frequency.setValueAtTime(2800, now);
    filter.frequency.exponentialRampToValueAtTime(340, now + 0.09);

    gain.gain.setValueAtTime(0.125, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.105);

    // 3. Punch subgrave para sensação tátil
    const sub = ac.createOscillator();
    const subGain = ac.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(190, now);
    sub.frequency.exponentialRampToValueAtTime(62, now + 0.065);
    subGain.gain.setValueAtTime(0.075, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    sub.connect(subGain);
    subGain.connect(out);
    sub.start(now);
    sub.stop(now + 0.075);
  }

  function playWingmanLaser(combo = 0, pan = 0.35) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const out = getSfxOut(ac, pan);

    const osc = ac.createOscillator();
    const filter = ac.createBiquadFilter();
    const gain = ac.createGain();
    osc.type = 'sawtooth';
    const baseFreq = 780 + Math.min(combo, 25) * 12;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(230, now + 0.075);

    filter.type = 'lowpass';
    filter.Q.setValueAtTime(3.2, now);
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.075);

    gain.gain.setValueAtTime(0.085, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.085);
  }

  // Arco Tesla: estalos elétricos reais com múltiplos micro-bursts
  function playTeslaArc(pan = 0) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const out = getSfxOut(ac, pan);

    [0, 0.032, 0.068].forEach((off, idx) => {
      if (whiteNoiseBuf) {
        const spark = ac.createBufferSource();
        spark.buffer = whiteNoiseBuf;
        const bp = ac.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(2800 + idx * 900, now + off);
        bp.Q.setValueAtTime(3.5, now + off);
        const sg = ac.createGain();
        sg.gain.setValueAtTime(0.11, now + off);
        sg.gain.exponentialRampToValueAtTime(0.001, now + off + 0.035);
        spark.connect(bp);
        bp.connect(sg);
        sg.connect(out);
        spark.start(now + off, Math.random() * 0.5, 0.04);
      }
    });

    const hum = ac.createOscillator();
    const hGain = ac.createGain();
    hum.type = 'sawtooth';
    hum.frequency.setValueAtTime(920, now);
    hum.frequency.exponentialRampToValueAtTime(240, now + 0.12);
    hGain.gain.setValueAtTime(0.065, now);
    hGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    hum.connect(hGain);
    hGain.connect(out);
    hum.start(now);
    hum.stop(now + 0.14);
  }

  // Railgun: estrondo eletromagnético com saturação analógica
  function playRailgun(pan = 0) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const out = getSfxOut(ac, pan);

    const shaper = ac.createWaveShaper();
    shaper.curve = warmDriveCurve;
    shaper.connect(out);

    const sub = ac.createOscillator();
    const subGain = ac.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(240, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.2);
    subGain.gain.setValueAtTime(0.22, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    sub.connect(subGain);
    subGain.connect(shaper);
    sub.start(now);
    sub.stop(now + 0.23);

    if (whiteNoiseBuf) {
      const crack = ac.createBufferSource();
      crack.buffer = whiteNoiseBuf;
      const f = ac.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(2600, now);
      f.frequency.exponentialRampToValueAtTime(420, now + 0.14);
      const cg = ac.createGain();
      cg.gain.setValueAtTime(0.18, now);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      crack.connect(f);
      f.connect(cg);
      cg.connect(shaper);
      crack.start(now, Math.random() * 0.4, 0.16);
    }
  }

  function playVortex() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const out = getSfxOut(ac, 0);

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(95, now);
    osc.frequency.exponentialRampToValueAtTime(310, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(64, now + 0.38);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.42);
  }

  function playMiss() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.085);

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  // Explosão cinematográfica realista em 3 camadas (estalo inicial + combustão saturada + onda de choque subgrave)
  function playExplosion(big = false) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const duration = big ? 0.68 : 0.32;

    const shaper = ac.createWaveShaper();
    shaper.curve = warmDriveCurve;
    shaper.connect(sfxGain);

    // 1. Estalo agudo inicial de ruptura de casco
    if (whiteNoiseBuf) {
      const crack = ac.createBufferSource();
      crack.buffer = whiteNoiseBuf;
      const cf = ac.createBiquadFilter();
      cf.type = 'bandpass';
      cf.frequency.setValueAtTime(big ? 1900 : 2400, now);
      const cg = ac.createGain();
      cg.gain.setValueAtTime(big ? 0.24 : 0.14, now);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      crack.connect(cf);
      cf.connect(cg);
      cg.connect(shaper);
      crack.start(now, Math.random() * 0.4, 0.06);
    }

    // 2. Corpo de combustão com ruído marrom profundo filtrado
    if (brownNoiseBuf) {
      const rumble = ac.createBufferSource();
      rumble.buffer = brownNoiseBuf;
      const rf = ac.createBiquadFilter();
      rf.type = 'lowpass';
      rf.Q.setValueAtTime(1.6, now);
      rf.frequency.setValueAtTime(big ? 1100 : 1350, now);
      rf.frequency.exponentialRampToValueAtTime(85, now + duration);
      const rg = ac.createGain();
      rg.gain.setValueAtTime(big ? 0.34 : 0.2, now);
      rg.gain.exponentialRampToValueAtTime(0.001, now + duration);
      rumble.connect(rf);
      rf.connect(rg);
      rg.connect(shaper);
      rumble.start(now, Math.random() * 0.3, duration + 0.02);
    }

    // 3. Onda de choque subgrave física
    const sub = ac.createOscillator();
    const subGain = ac.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(big ? 132 : 165, now);
    sub.frequency.exponentialRampToValueAtTime(24, now + duration);
    subGain.gain.setValueAtTime(big ? 0.32 : 0.19, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    sub.connect(subGain);
    subGain.connect(sfxGain);
    sub.start(now);
    sub.stop(now + duration + 0.02);
  }

  function playMissileLaunch() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    if (whiteNoiseBuf) {
      const whoosh = ac.createBufferSource();
      whoosh.buffer = whiteNoiseBuf;
      const f = ac.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(600, now);
      f.frequency.exponentialRampToValueAtTime(2400, now + 0.18);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      whoosh.connect(f);
      f.connect(g);
      g.connect(sfxGain);
      whoosh.start(now, Math.random() * 0.3, 0.24);
    }

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.12);
    osc.frequency.exponentialRampToValueAtTime(290, now + 0.22);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  function playBossWarning() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    [0, 0.32].forEach((offset) => {
      const osc = ac.createOscillator();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(142, now + offset);
      osc.frequency.linearRampToValueAtTime(84, now + offset + 0.28);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(700, now + offset);
      gain.gain.setValueAtTime(0.18, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.3);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(sfxGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.31);
    });
  }

  function playBossPhaseBreak() {
    playExplosion(true);
  }

  function playShieldHit() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    // Ressonância cristalina de campo de força
    [640, 965].forEach((freq, idx) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.32, now + 0.34);
      gain.gain.setValueAtTime(idx === 0 ? 0.19 : 0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(now);
      osc.stop(now + 0.37);
    });
  }

  function playEMP() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.7);

    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);

    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.74);
  }

  function playWaveClear() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const notes = [440, 554.37, 659.25, 880];

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.075;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.13, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.28);
    });
  }

  function playUpgrade() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.055;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.28);
    });
  }

  function playShieldGain() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.22);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  function playPickup() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const notes = [587.33, 880];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.06;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.2);
    });
  }

  function playEscapeWarning() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(85, now + 0.22);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  function playWaveBeam() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const shaper = ac.createWaveShaper();
    shaper.curve = warmDriveCurve;
    shaper.connect(sfxGain);

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1180, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.42);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    osc.connect(gain);
    gain.connect(shaper);
    osc.start(now);
    osc.stop(now + 0.46);
  }

  function playForceToggle() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(820, now + 0.09);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  function playAtomicSpecial() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const freqs = [220, 330, 440, 660, 880, 1320];
    freqs.forEach((f, idx) => {
      const t = now + idx * 0.045;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.45, t + 0.45);
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }

  function playGameOver() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const notes = [330, 293.66, 246.94, 185];

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.12;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  function playTestTone() {
    playLaser(12, 'standard', 0);
    setTimeout(() => playExplosion(false), 140);
  }

  return {
    playLaser,
    playWingmanLaser,
    playTeslaArc,
    playRailgun,
    playVortex,
    playMiss,
    playExplosion,
    playMissileLaunch,
    playBossWarning,
    playBossPhaseBreak,
    playShieldHit,
    playEMP,
    playWaveClear,
    playUpgrade,
    playShieldGain,
    playPickup,
    playEscapeWarning,
    playWaveBeam,
    playForceToggle,
    playAtomicSpecial,
    playGameOver,
    playTestTone,
    setMuted,
    isMuted,
    toggleMute,
    toggleMusic,
    setMusicMuted,
    setMasterVolume,
    getMasterVolume,
    setSfxVolume,
    getSfxVolume,
    setMusicVolume,
    getMusicVolume,
    loadCustomAudioFile,
    clearCustomAudio,
    setCustomVolume,
    isMusicMuted,
    startBGM,
    stopBGM
  };
})();
