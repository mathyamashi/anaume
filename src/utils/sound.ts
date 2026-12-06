let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {
      // Ignore autoplay restriction errors
    });
  }
  return sharedAudioCtx;
}

export function unlockAudio(): void {
  getAudioContext();
}

/** Plays a bright Japanese quiz-style "ピンポン！" chime */
export function playPinponSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Note 1: "ピン" (B5 ~ 987.77 Hz)
  playChimeTone(ctx, 987.77, now, 0.22, 0.24);
  // Note 2: "ポン" (G#5? Standard Japanese Pin-Pon is B5 -> G5 or E6 -> C6; B5 -> G5 or G5 -> C6 sounds classic!)
  // Classic Japanese quiz chime is high B5 (987.77 Hz) -> G5 (783.99 Hz) or C6 (1046.5 Hz) -> G5 (783.99 Hz),
  // or ascending G5 (783.99 Hz) -> C6 (1046.50 Hz). B5 -> G5 or E6 -> C6? Wait: Japanese doorbell/quiz "ピン・ポン" is literally high-then-lower (e.g. G5 -> E5, or B5 -> G5) OR lower-then-higher (G5 -> C6). Actually Japanese "ピンポーン♪" quiz correct chime is B5 (988Hz) then G5 (784Hz) or E5 (659Hz)! Wait: standard chime is E5 -> C5 or B5 -> G5! Let's check: "ピン" (high: 1046.5 Hz C6) -> "ポーン" (lower warm bell: 783.99 Hz G5, longer sustain 0.45s)! That sounds unmistakably like Japanese "ピンポーン♪"!
  playChimeTone(ctx, 783.99, now + 0.16, 0.48, 0.28);
}

function playChimeTone(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  peakGain: number
): void {
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const gain = ctx.createGain();
  const overtoneGain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);

  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 2, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  overtoneGain.gain.setValueAtTime(0.001, startTime);
  overtoneGain.gain.exponentialRampToValueAtTime(peakGain * 0.2, startTime + 0.01);
  overtoneGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.6);

  osc.connect(gain);
  overtone.connect(overtoneGain);
  overtoneGain.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  overtone.start(startTime);
  osc.stop(startTime + duration + 0.02);
  overtone.stop(startTime + duration + 0.02);
}

/** Gentle soft low pop for wrong answer so kids stay encouraged */
export function playTryAgainSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(175, now + 0.14);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.16, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.18);
}
