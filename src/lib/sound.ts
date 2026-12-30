let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  durationSec: number,
  delaySec = 0,
  type: OscillatorType = "triangle",
  gainPeak = 0.08
) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

/**
 * Synthesizes an authentic warm metallic Bavarian brass cowbell (Kuhglocke)
 * with detuned alpine bell partials and a gentle mountain valley echo.
 */
export function playCowbellSound(muted = false, gentle = false) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;

  const ring = (delaySec: number, volScale: number, pitchShift = 1) => {
    const now = ctx.currentTime + delaySec;
    const partials: Array<[number, OscillatorType, number, number]> = [
      [524 * pitchShift, "triangle", 0.58, 0.085 * volScale],
      [786 * pitchShift, "sine", 0.44, 0.055 * volScale],
      [1192 * pitchShift, "triangle", 0.24, 0.032 * volScale],
      [1640 * pitchShift, "sine", 0.14, 0.016 * volScale],
    ];

    partials.forEach(([freq, type, dur, peak]) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(freq, now);
      filter.Q.setValueAtTime(2.6, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    });
  };

  if (gentle) {
    ring(0, 0.55, 1.0);
  } else {
    ring(0, 1.0, 1.0);
    ring(0.24, 0.72, 0.94);
    ring(0.56, 0.22, 1.0);
  }
}

/**
 * Plays a warm major pentatonic alpine chime (level 1-6).
 */
export function playAlpineChime(level: 1 | 2 | 3 | 4 | 5 | 6 = 4, muted = false) {
  if (muted) return;
  const chords: Record<1 | 2 | 3 | 4 | 5 | 6, number[]> = {
    1: [392.0, 493.88],
    2: [440.0, 554.37],
    3: [493.88, 587.33, 739.99],
    4: [523.25, 659.25, 783.99],
    5: [587.33, 739.99, 880.0, 1174.66],
    6: [523.25, 659.25, 783.99, 1046.5, 1318.5],
  };
  chords[level].forEach((f, i) => {
    playTone(f, level >= 5 ? 0.36 : 0.22, i * 0.065, "triangle", 0.075);
  });
  if (level >= 5) {
    playCowbellSound(muted, true);
  }
}

/**
 * Plays a soft non-harsh alpine timber knock for validation feedback.
 */
export function playWoodenKnock(muted = false) {
  if (muted) return;
  playTone(175, 0.09, 0, "sine", 0.055);
  playTone(145, 0.11, 0.05, "sine", 0.045);
}
