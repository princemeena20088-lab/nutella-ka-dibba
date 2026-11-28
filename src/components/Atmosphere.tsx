import React, { useEffect, useState } from 'react';
import { GlowingHeartSvg } from './Illustrations';

export const LoadingCurtain: React.FC<{ onDone?: () => void }> = ({ onDone }) => {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fadeTimer = window.setTimeout(() => setFading(true), reduced ? 150 : 850);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, reduced ? 300 : 1350);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [onDone]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090609] transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-live="polite"
    >
      <div className="animate-heart-pulse mb-5">
        <GlowingHeartSvg className="w-16 h-16 drop-shadow-[0_0_24px_rgba(244,114,182,0.65)]" />
      </div>
      <p className="font-display text-2xl sm:text-3xl text-pink-100 tracking-wide">
        A Decade to Forever ♡
      </p>
      <p className="mt-2 text-xs tracking-[0.22em] text-pink-300/75 uppercase">
        Priyansh &amp; Ishika
      </p>
      <button
        type="button"
        onClick={() => {
          setFading(true);
          window.setTimeout(() => {
            setVisible(false);
            onDone?.();
          }, 200);
        }}
        className="mt-6 text-xs text-pink-300/60 hover:text-pink-200 underline underline-offset-4 transition-colors"
      >
        Enter now
      </button>
    </div>
  );
};

interface ParticleSpec {
  id: number;
  left: string;
  duration: string;
  delay: string;
  size: number;
}

const PETALS: ParticleSpec[] = [
  { id: 1, left: '6%', duration: '14s', delay: '0s', size: 12 },
  { id: 2, left: '17%', duration: '17s', delay: '3s', size: 10 },
  { id: 3, left: '29%', duration: '15s', delay: '6s', size: 14 },
  { id: 4, left: '43%', duration: '19s', delay: '1.5s', size: 11 },
  { id: 5, left: '58%', duration: '16s', delay: '5s', size: 13 },
  { id: 6, left: '72%', duration: '18s', delay: '2s', size: 10 },
  { id: 7, left: '84%', duration: '14.5s', delay: '7s', size: 13 },
  { id: 8, left: '93%', duration: '16.5s', delay: '4s', size: 11 },
];

const FLOATING_HEARTS: ParticleSpec[] = [
  { id: 1, left: '10%', duration: '16s', delay: '1s', size: 14 },
  { id: 2, left: '24%', duration: '21s', delay: '5s', size: 12 },
  { id: 3, left: '49%', duration: '18s', delay: '3s', size: 16 },
  { id: 4, left: '68%', duration: '20s', delay: '8s', size: 12 },
  { id: 5, left: '88%', duration: '17s', delay: '2s', size: 15 },
];

export const AmbientPetalsAndHearts: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Falling soft pastel petals */}
      {PETALS.map((p) => (
        <span
          key={`petal-${p.id}`}
          style={{
            left: p.left,
            animationDuration: p.duration,
            animationDelay: p.delay,
            width: p.size,
            height: p.size * 0.72,
          }}
          className="absolute -top-8 rounded-tl-full rounded-br-full bg-gradient-to-br from-pink-200/55 to-pink-400/35 animate-petal-fall"
        />
      ))}

      {/* Rising subtle glowing hearts */}
      {FLOATING_HEARTS.map((h) => (
        <span
          key={`heart-${h.id}`}
          style={{
            left: h.left,
            animationDuration: h.duration,
            animationDelay: h.delay,
            fontSize: `${h.size}px`,
          }}
          className="absolute -bottom-8 text-pink-300/35 drop-shadow-[0_0_8px_rgba(244,114,182,0.35)] animate-heart-rise select-none"
        >
          ♡
        </span>
      ))}
    </div>
  );
};

interface SparklePoint {
  id: number;
  x: number;
  y: number;
  char: string;
}

export const CursorSparkles: React.FC = () => {
  const [sparkles, setSparkles] = useState<SparklePoint[]>([]);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    let lastTime = 0;
    let counter = 0;
    const chars = ['✦', '♡', '✧', '✿'];

    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastTime < 55) return;
      lastTime = now;
      counter += 1;
      const point: SparklePoint = {
        id: counter,
        x: e.clientX,
        y: e.clientY,
        char: chars[counter % chars.length],
      };
      setSparkles((prev) => [...prev.slice(-10), point]);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    if (!sparkles.length) return;
    const timer = window.setTimeout(() => {
      setSparkles((prev) => prev.slice(1));
    }, 620);
    return () => window.clearTimeout(timer);
  }, [sparkles]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40" aria-hidden="true">
      {sparkles.map((s) => (
        <span
          key={s.id}
          style={{ left: s.x, top: s.y }}
          className="fixed text-xs text-pink-200 drop-shadow-[0_0_6px_rgba(244,114,182,0.8)] animate-sparkle-fade select-none"
        >
          {s.char}
        </span>
      ))}
    </div>
  );
};
