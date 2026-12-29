// Sintetizador de efeitos sonoros espaciais via Web Audio API (sem arquivos externos)
window.ZTypeAudio = (() => {
  let ctx = null;
  let muted = false;
  let musicMuted = false;
  let bgmTimer = null;
  let bgmStep = 0;
  let currentMood = 'none'; // 'none' | 'stage' | 'boss' | 'echo'
  let customAudio = null;
  let customAudioUrl = null;
  let customVolume = 0.65;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function setMuted(value) {
    muted = Boolean(value);
  }

  function isMuted() {
    return muted;
  }

  function toggleMute() {
    muted = !muted;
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
    if (musicMuted) {
      stopBGM();
      if (customAudio) customAudio.pause();
    } else if (!muted && currentMood !== 'none') {
      startBGM(currentMood);
    }
  }

  function loadCustomAudioFile(file) {
    if (!file) return false;
    if (customAudio) {
      customAudio.pause();
      customAudio = null;
    }
    if (customAudioUrl) {
      URL.revokeObjectURL(customAudioUrl);
    }
    customAudioUrl = URL.createObjectURL(file);
    customAudio = new Audio(customAudioUrl);
    customAudio.loop = true;
    customAudio.volume = customVolume;
    musicMuted = false;
    stopBGM();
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
    if (customAudioUrl) {
      URL.revokeObjectURL(customAudioUrl);
      customAudioUrl = null;
    }
    if (!muted && !musicMuted && currentMood !== 'none') {
      startBGM(currentMood);
    }
  }

  function setCustomVolume(vol) {
    customVolume = Math.max(0, Math.min(1, vol));
    if (customAudio) customAudio.volume = customVolume;
  }

  function isMusicMuted() {
    return musicMuted;
  }

  // Trilha sonora Synthwave 16-bit com bateria sintetizada (muda por fase, chefe e Eco Global)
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

    // Se o jogador carregou uma trilha local (.mp3/.ogg/.wav), toca ela em loop!
    if (customAudio) {
      stopBGM();
      if (customAudio.paused) customAudio.play().catch(() => {});
      return;
    }

    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }

    const tempoMs = mood === 'echo' ? 115 : mood === 'boss' ? 130 : 158;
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

      // Baixo em oitavas
      const bass = ac.createOscillator();
      const bGain = ac.createGain();
      bass.type = 'sawtooth';
      bass.frequency.setValueAtTime(bFreq, now);
      bGain.gain.setValueAtTime(0.028, now);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      bass.connect(bGain);
      bGain.connect(ac.destination);
      bass.start(now);
      bass.stop(now + 0.14);

      // Lead synth arpejado
      const arp = ac.createOscillator();
      const aGain = ac.createGain();
      arp.type = mood === 'echo' ? 'square' : 'triangle';
      arp.frequency.setValueAtTime(aFreq, now);
      aGain.gain.setValueAtTime(0.022, now);
      aGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      arp.connect(aGain);
      aGain.connect(ac.destination);
      arp.start(now);
      arp.stop(now + 0.13);

      // Bumbo (Kick) nos tempos fortes 0, 4, 8, 12
      if (step % 4 === 0) {
        const kick = ac.createOscillator();
        const kGain = ac.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(135, now);
        kick.frequency.exponentialRampToValueAtTime(36, now + 0.09);
        kGain.gain.setValueAtTime(0.075, now);
        kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        kick.connect(kGain);
        kGain.connect(ac.destination);
        kick.start(now);
        kick.stop(now + 0.11);
      }

      // Hi-hat metálico nos contratempo ímpares
      if (step % 2 === 1) {
        const hat = ac.createOscillator();
        const hGain = ac.createGain();
        hat.type = 'square';
        hat.frequency.setValueAtTime(mood === 'boss' ? 4200 : 3400, now);
        hGain.gain.setValueAtTime(0.008, now);
        hGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.035);
        hat.connect(hGain);
        hGain.connect(ac.destination);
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

  function playLaser(combo = 0) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sawtooth';

    const baseFreq = 520 + Math.min(combo, 30) * 14;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.085);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  function playMiss() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.08);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  function playExplosion(big = false) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const duration = big ? 0.5 : 0.24;

    const bufferSize = Math.floor(ac.sampleRate * duration);
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.7);
    }

    const noise = ac.createBufferSource();
    noise.buffer = buffer;

    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(big ? 950 : 1200, now);
    filter.frequency.exponentialRampToValueAtTime(110, now + duration);

    const gain = ac.createGain();
    gain.gain.setValueAtTime(big ? 0.24 : 0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    noise.start(now);
    noise.stop(now + duration);

    const sub = ac.createOscillator();
    const subGain = ac.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(big ? 125 : 170, now);
    sub.frequency.exponentialRampToValueAtTime(32, now + duration);

    subGain.gain.setValueAtTime(big ? 0.22 : 0.12, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    sub.connect(subGain);
    subGain.connect(ac.destination);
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
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.12);
    osc.frequency.exponentialRampToValueAtTime(310, now + 0.22);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);

    osc.connect(gain);
    gain.connect(ac.destination);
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
      osc.frequency.setValueAtTime(140, now + offset);
      osc.frequency.linearRampToValueAtTime(92, now + offset + 0.24);

      gain.gain.setValueAtTime(0.11, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.26);

      osc.connect(gain);
      gain.connect(ac.destination);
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
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.28);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(gain);
    gain.connect(ac.destination);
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
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.32);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    osc.connect(gain);
    gain.connect(ac.destination);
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
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.65);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);

    osc.connect(gain);
    gain.connect(ac.destination);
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
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(ac.destination);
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
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(ac.destination);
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
    osc.frequency.exponentialRampToValueAtTime(740, now + 0.2);

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(gain);
    gain.connect(ac.destination);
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
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(gain);
      gain.connect(ac.destination);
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
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(85, now + 0.22);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(ac.destination);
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
    osc.frequency.setValueAtTime(1080, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.36);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(gain);
    gain.connect(ac.destination);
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
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.09);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ac.destination);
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
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
      osc.connect(gain);
      gain.connect(ac.destination);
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
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  return {
    playLaser,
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
    setMuted,
    isMuted,
    toggleMute,
    toggleMusic,
    setMusicMuted,
    loadCustomAudioFile,
    clearCustomAudio,
    setCustomVolume,
    isMusicMuted,
    startBGM,
    stopBGM
  };
})();
