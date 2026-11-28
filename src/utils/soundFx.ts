// Lightweight synthesized Web Audio API sound effects (no external audio assets needed)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  delay = 0,
  volume = 0.08
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const soundFx = {
  tap(muted: boolean) {
    if (muted) return;
    playTone(587.33, 0.09, 'sine', 0, 0.05);
  },
  heartPop(muted: boolean) {
    if (muted) return;
    playTone(523.25, 0.12, 'triangle', 0, 0.06);
    playTone(783.99, 0.16, 'sine', 0.06, 0.06);
  },
  correct(muted: boolean) {
    if (muted) return;
    playTone(523.25, 0.14, 'sine', 0, 0.07);
    playTone(659.25, 0.14, 'sine', 0.08, 0.07);
    playTone(783.99, 0.22, 'sine', 0.16, 0.08);
  },
  wrong(muted: boolean) {
    if (muted) return;
    playTone(260, 0.14, 'triangle', 0, 0.06);
    playTone(210, 0.18, 'triangle', 0.09, 0.06);
  },
  victory(muted: boolean) {
    if (muted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.25, 'sine', idx * 0.09, 0.08);
    });
  },
  giftOpen(muted: boolean) {
    if (muted) return;
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((n, idx) => {
      playTone(n, 0.32, 'triangle', idx * 0.085, 0.085);
    });
  },
};
