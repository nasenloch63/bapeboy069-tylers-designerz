/**
 * 069 Tape-Deck Web Audio Synthesizer — Zero External Assets, Zero Copyright Risk
 * 3 original atmospheric dark-streetwear / lo-fi loops:
 *  01 · 069 NIGHT DRIVE (Deep Sub 808 + Minor-9th Pads + Crisp Hi-Hat)
 *  02 · HARAJUKU VHS   (Warm Vinyl Crackle + Dusty Rhodes Chords + Boom-Bap)
 *  03 · HERITAGE LOUNGE (Slow Dub Chord + Warm Sub Pulse)
 */

const TRACKS = [
  {
    id: 'night-drive',
    title: '01 · 069 NIGHT DRIVE',
    bpm: 118,
    chords: [
      [146.83, 174.61, 220.0, 261.63, 329.63], // Dm9
      [116.54, 146.83, 174.61, 220.0, 261.63], // Bbmaj9
      [130.81, 164.81, 196.0, 246.94, 293.66], // Cmaj9
      [110.0, 130.81, 164.81, 196.0, 246.94],  // Am9
    ],
    bass: [55.0, 58.27, 65.41, 49.0],
    hatPattern: [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0],
    kickPattern: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  },
  {
    id: 'harajuku-vhs',
    title: '02 · HARAJUKU VHS',
    bpm: 92,
    chords: [
      [164.81, 196.0, 246.94, 293.66, 369.99], // Em9
      [130.81, 164.81, 196.0, 246.94, 293.66], // Cmaj9
      [123.47, 146.83, 185.0, 220.0, 277.18],  // Bm9
      [110.0, 130.81, 164.81, 196.0, 246.94],  // Am9
    ],
    bass: [41.2, 65.41, 61.74, 55.0],
    hatPattern: [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0],
    kickPattern: [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
  },
  {
    id: 'heritage-lounge',
    title: '03 · HERITAGE LOUNGE',
    bpm: 84,
    chords: [
      [138.59, 164.81, 207.65, 246.94, 311.13], // C#m9
      [110.0, 138.59, 164.81, 207.65, 246.94],  // Amaj9
      [123.47, 155.56, 185.0, 220.0, 277.18],   // B9
      [103.83, 123.47, 155.56, 185.0, 233.08],  // G#m9
    ],
    bass: [69.3, 55.0, 61.74, 51.91],
    hatPattern: [1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0],
    kickPattern: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  },
];

export function initVhsAudioPlayer() {
  const players = document.querySelectorAll('[data-music-toggle]');
  const nextBtns = document.querySelectorAll('[data-music-next]');
  const titleEls = document.querySelectorAll('[data-music-title]');
  const widgets = document.querySelectorAll('[data-music-widget]');

  let ctx = null;
  let masterGain = null;
  let vinylNode = null;
  let isPlaying = false;
  let trackIdx = 0;
  let step = 0;
  let timerId = null;

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.24;

    // Warm VHS tape lowpass filter
    const tapeFilter = ctx.createBiquadFilter();
    tapeFilter.type = 'lowpass';
    tapeFilter.frequency.value = 3400;
    tapeFilter.Q.value = 0.7;

    masterGain.connect(tapeFilter);
    tapeFilter.connect(ctx.destination);
    return ctx;
  }

  function startVinylHiss() {
    if (!ctx || vinylNode) return;
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      // Soft analog tape hiss + occasional warm micro-crackle
      const crackle = Math.random() > 0.9992 ? (Math.random() - 0.5) * 0.45 : 0;
      data[i] = (Math.random() * 2 - 1) * 0.014 + crackle;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1800;

    const g = ctx.createGain();
    g.gain.value = 0.22;

    src.connect(bp);
    bp.connect(g);
    g.connect(masterGain);
    src.start();
    vinylNode = src;
  }

  function stopVinylHiss() {
    if (vinylNode) {
      try {
        vinylNode.stop();
      } catch {
        // ignore
      }
      vinylNode = null;
    }
  }

  function triggerChord(freqs, time, dur) {
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      // Subtle VHS pitch wow/flutter detune
      osc.frequency.setValueAtTime(f, time);
      osc.detune.setValueAtTime((idx - 2) * 3.5, time);

      g.gain.setValueAtTime(0.0001, time);
      g.gain.exponentialRampToValueAtTime(0.055, time + 0.09);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      osc.connect(g);
      g.connect(masterGain);
      osc.start(time);
      osc.stop(time + dur + 0.04);
    });
  }

  function triggerKick(time) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(125, time);
    osc.frequency.exponentialRampToValueAtTime(38, time + 0.14);

    g.gain.setValueAtTime(0.32, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.24);

    osc.connect(g);
    g.connect(masterGain);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  function triggerBass(freq, time, dur) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    g.gain.setValueAtTime(0.001, time);
    g.gain.exponentialRampToValueAtTime(0.18, time + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(time);
    osc.stop(time + dur + 0.03);
  }

  function triggerHat(time) {
    const len = Math.floor(ctx.sampleRate * 0.032);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 5200;
    const g = ctx.createGain();
    g.gain.value = 0.07;
    src.connect(hp);
    hp.connect(g);
    g.connect(masterGain);
    src.start(time);
  }

  function tickStep() {
    if (!isPlaying || !ctx) return;
    const track = TRACKS[trackIdx];
    const stepDur = 60 / track.bpm / 4; // 16th note
    const now = ctx.currentTime + 0.02;
    const barIdx = Math.floor(step / 16) % track.chords.length;
    const beatInBar = step % 16;

    if (beatInBar === 0) {
      triggerChord(track.chords[barIdx], now, stepDur * 15.2);
      triggerBass(track.bass[barIdx], now, stepDur * 14);
    }
    if (track.kickPattern[beatInBar]) triggerKick(now);
    if (track.hatPattern[beatInBar]) triggerHat(now);

    step = (step + 1) % (16 * track.chords.length);
  }

  function syncUi() {
    const track = TRACKS[trackIdx];
    titleEls.forEach((el) => {
      el.textContent = track.title;
    });
    widgets.forEach((w) => w.classList.toggle('is-playing', isPlaying));
    players.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isPlaying));
      btn.setAttribute('aria-label', isPlaying ? 'Musik pausieren' : '069 Tape abspielen');
    });
  }

  function start() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    isPlaying = true;
    startVinylHiss();
    const track = TRACKS[trackIdx];
    const intervalMs = Math.round((60 / track.bpm / 4) * 1000);
    clearInterval(timerId);
    tickStep();
    timerId = setInterval(tickStep, intervalMs);
    syncUi();
  }

  function stop() {
    isPlaying = false;
    clearInterval(timerId);
    timerId = null;
    stopVinylHiss();
    syncUi();
  }

  function nextTrack() {
    trackIdx = (trackIdx + 1) % TRACKS.length;
    step = 0;
    syncUi();
    if (isPlaying) start();
  }

  players.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (isPlaying) stop();
      else start();
    });
  });

  nextBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      nextTrack();
    });
  });

  syncUi();

  return {
    toggle: () => (isPlaying ? stop() : start()),
    next: nextTrack,
    isPlaying: () => isPlaying,
  };
}
