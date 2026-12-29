// Sintetizador de efeitos sonoros espaciais HD via Web Audio API
// Inclui Amplificador / Boost até 300% com Compressor Dinâmico anti-clipping (ideal para PCs com som baixo)
window.ZTypeAudio = (() => {
  const AUDIO_PREFS_KEY = 'ztype_br_audio_prefs_v2';

  let ctx = null;
  let masterGain = null;
  let sfxGain = null;
  let musicGain = null;
  let compressor = null;

  let muted = false;
  let musicMuted = false;
  let bgmTimer = null;
  let bgmStep = 0;
  let currentMood = 'none'; // 'none' | 'stage' | 'boss' | 'echo'

  let customAudio = null;
  let customAudioUrl = null;
  let customSourceNode = null;
  let customAudioGain = null;

  // Carrega volumes salvos (0.0 a 3.0 = 0% a 300%)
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
    } catch {
      // ignora erro de storage
    }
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
    } catch {
      // ignora erro de storage
    }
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

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();

      // Compressor dinâmico atuando como limitador suave para permitir boost até 300% sem distorção áspera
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

  // Compatibilidade com chamada antiga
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

  // Trilha sonora Synthwave 16-bit HD com baixo encorpado, caixa (snare), bumbo e arpejo
  const SYNTH_STAGE_BASS = [65.41, 130.81, 73.42, 146.83, 65.41, 130.81, 98.0, 82.41, 55.0, 110.0, 65.41, 73.42, 58.27, 116.54, 73.42, 82.41];
  const SYNTH_STAGE_ARP = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 392.0, 220.0, 261.63, 329.63, 440.0, 293.66, 349.23, 440.0, 523.25];
  const SYNTH_BOSS_BASS = [55.0, 110.0, 61.74, 55.0, 65.41, 130.81, 73.42, 61.74];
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

    const tempoMs = mood === 'echo' ? 112 : mood === 'boss' ? 126 : 152;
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

      // Baixo encorpado com filtro passa-baixa
      const bass = ac.createOscillator();
      const bFilter = ac.createBiquadFilter();
      const bGain = ac.createGain();
      bass.type = 'sawtooth';
      bass.frequency.setValueAtTime(bFreq, now);
      bFilter.type = 'lowpass';
      bFilter.frequency.setValueAtTime(mood === 'boss' ? 540 : 420, now);
      bGain.gain.setValueAtTime(0.055, now);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      bass.connect(bFilter);
      bFilter.connect(bGain);
      bGain.connect(musicGain);
      bass.start(now);
      bass.stop(now + 0.15);

      // Lead synth arpejado
      const arp = ac.createOscillator();
      const aGain = ac.createGain();
      arp.type = mood === 'echo' ? 'square' : 'triangle';
      arp.frequency.setValueAtTime(aFreq, now);
      aGain.gain.setValueAtTime(0.036, now);
      aGain.gain.exponentialRampToValueAtTime(0.001, now + 0.125);
      arp.connect(aGain);
      aGain.connect(musicGain);
      arp.start(now);
      arp.stop(now + 0.135);

      // Pad harmônico suave a cada 8 tempos
      if (step % 8 === 0) {
        const pad = ac.createOscillator();
        const pGain = ac.createGain();
        pad.type = 'sine';
        pad.frequency.setValueAtTime(bFreq * 2, now);
        pGain.gain.setValueAtTime(0.028, now);
        pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
        pad.connect(pGain);
        pGain.connect(musicGain);
        pad.start(now);
        pad.stop(now + 0.58);
      }

      // Bumbo (Kick) nos tempos fortes 0, 4, 8, 12
      if (step % 4 === 0) {
        const kick = ac.createOscillator();
        const kGain = ac.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(148, now);
        kick.frequency.exponentialRampToValueAtTime(34, now + 0.1);
        kGain.gain.setValueAtTime(0.115, now);
        kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        kick.connect(kGain);
        kGain.connect(musicGain);
        kick.start(now);
        kick.stop(now + 0.12);
      }

      // Caixa (Snare) nos tempos 4 e 12
      if (step % 8 === 4) {
        const sLen = Math.floor(ac.sampleRate * 0.065);
        const sBuf = ac.createBuffer(1, sLen, ac.sampleRate);
        const sData = sBuf.getChannelData(0);
        for (let i = 0; i < sLen; i++) {
          sData[i] = (Math.random() * 2 - 1) * (1 - i / sLen);
        }
        const snare = ac.createBufferSource();
        snare.buffer = sBuf;
        const sFilter = ac.createBiquadFilter();
        sFilter.type = 'highpass';
        sFilter.frequency.setValueAtTime(1100, now);
        const sGain = ac.createGain();
        sGain.gain.setValueAtTime(0.042, now);
        sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
        snare.connect(sFilter);
        sFilter.connect(sGain);
        sGain.connect(musicGain);
        snare.start(now);
        snare.stop(now + 0.07);
      }

      // Hi-hat metálico nos contratempos ímpares
      if (step % 2 === 1) {
        const hat = ac.createOscillator();
        const hGain = ac.createGain();
        hat.type = 'square';
        hat.frequency.setValueAtTime(mood === 'boss' ? 4600 : 3800, now);
        hGain.gain.setValueAtTime(0.012, now);
        hGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.035);
        hat.connect(hGain);
        hGain.connect(musicGain);
        hat.start(now);
        hat.stop(now + 0.04);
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

    // Camada principal (ataque rápido e claro)
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = weaponMode === 'vortex' ? 'triangle' : 'sawtooth';

    const baseFreq = 540 + Math.min(combo, 35) * 15;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(135, now + 0.09);

    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.1);

    // Sub-harmônico para corpo sonoro em alto-falantes de notebook/PC
    const sub = ac.createOscillator();
    const subGain = ac.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(baseFreq * 0.5, now);
    sub.frequency.exponentialRampToValueAtTime(90, now + 0.07);
    subGain.gain.setValueAtTime(0.06, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    sub.connect(subGain);
    subGain.connect(out);
    sub.start(now);
    sub.stop(now + 0.08);
  }

  function playWingmanLaser(combo = 0, pan = 0.35) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const out = getSfxOut(ac, pan);

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    const baseFreq = 680 + Math.min(combo, 25) * 12;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.075);

    gain.gain.setValueAtTime(0.085, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.085);
  }

  function playTeslaArc(pan = 0) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const out = getSfxOut(ac, pan);

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1450, now);
    osc.frequency.setValueAtTime(880, now + 0.025);
    osc.frequency.setValueAtTime(1820, now + 0.05);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.12);

    gain.gain.setValueAtTime(0.095, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  function playRailgun(pan = 0) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const out = getSfxOut(ac, pan);

    const sub = ac.createOscillator();
    const subGain = ac.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(210, now);
    sub.frequency.exponentialRampToValueAtTime(38, now + 0.18);
    subGain.gain.setValueAtTime(0.18, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    sub.connect(subGain);
    subGain.connect(out);
    sub.start(now);
    sub.stop(now + 0.2);

    const crack = ac.createOscillator();
    const cGain = ac.createGain();
    crack.type = 'sawtooth';
    crack.frequency.setValueAtTime(1900, now);
    crack.frequency.exponentialRampToValueAtTime(260, now + 0.12);
    cGain.gain.setValueAtTime(0.11, now);
    cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    crack.connect(cGain);
    cGain.connect(out);
    crack.start(now);
    crack.stop(now + 0.14);
  }

  function playVortex() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const out = getSfxOut(ac, 0);

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.36);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  function playMiss() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(72, now + 0.085);

    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  function playExplosion(big = false) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const duration = big ? 0.56 : 0.27;

    const bufferSize = Math.floor(ac.sampleRate * duration);
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.55);
    }

    const noise = ac.createBufferSource();
    noise.buffer = buffer;

    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(big ? 1300 : 1550, now);
    filter.frequency.exponentialRampToValueAtTime(115, now + duration);

    const gain = ac.createGain();
    gain.gain.setValueAtTime(big ? 0.3 : 0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(sfxGain);
    noise.start(now);
    noise.stop(now + duration);

    const sub = ac.createOscillator();
    const subGain = ac.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(big ? 140 : 185, now);
    sub.frequency.exponentialRampToValueAtTime(30, now + duration);

    subGain.gain.setValueAtTime(big ? 0.28 : 0.16, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    sub.connect(subGain);
    subGain.connect(sfxGain);
    sub.start(now);
    sub.stop(now + duration);
  }

  function playMissileLaunch() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.12);
    osc.frequency.exponentialRampToValueAtTime(310, now + 0.22);

    gain.gain.setValueAtTime(0.08, now);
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

    [0, 0.28].forEach((offset) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(148, now + offset);
      osc.frequency.linearRampToValueAtTime(90, now + offset + 0.24);

      gain.gain.setValueAtTime(0.15, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.26);

      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.27);
    });
  }

  function playBossPhaseBreak() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.28);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.31);
  }

  function playShieldHit() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(175, now + 0.32);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.35);
  }

  function playEMP() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(46, now + 0.65);

    gain.gain.setValueAtTime(0.26, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);

    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.7);
  }

  function playWaveClear() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const notes = [440, 554.37, 659.25, 880];

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.07;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.24);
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
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.26);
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
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.2);

    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.25);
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
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.19);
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
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1120, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.36);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(gain);
    gain.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  function playForceToggle() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.09);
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
    playUpgrade();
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
