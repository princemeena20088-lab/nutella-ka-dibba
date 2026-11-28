import confetti from 'canvas-confetti';

export function launchRomanticConfetti(intensity: 'normal' | 'grand' = 'normal') {
  if (typeof window === 'undefined') return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const colors = ['#f9a8d4', '#f472b6', '#fbcfe8', '#ffffff', '#fb7185'];

  if (intensity === 'normal') {
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.65 },
      colors,
      disableForReducedMotion: true,
    });
    return;
  }

  confetti({
    particleCount: 85,
    angle: 60,
    spread: 65,
    origin: { x: 0.15, y: 0.65 },
    colors,
    disableForReducedMotion: true,
  });
  confetti({
    particleCount: 85,
    angle: 120,
    spread: 65,
    origin: { x: 0.85, y: 0.65 },
    colors,
    disableForReducedMotion: true,
  });
}
