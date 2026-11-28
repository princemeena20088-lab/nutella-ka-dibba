import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ScrapbookContent } from '../types/scrapbook';
import { FlowerSparkleAccent, GlowingHeartSvg, PinkRibbonBow } from './Illustrations';

interface Future2036Props {
  content: ScrapbookContent;
}

// Temporary wedding target date — update easily here once the exact wedding date is chosen
export const WEDDING_TARGET_DATE = new Date(2036, 9, 1, 0, 0, 0);

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function getCountdown(target: Date, now: Date): CountdownState {
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, reached: false };
}

export const Future2036: React.FC<Future2036Props> = ({ content }) => {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getCountdown(WEDDING_TARGET_DATE, new Date())
  );

  useEffect(() => {
    const update = () => setCountdown(getCountdown(WEDDING_TARGET_DATE, new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ];

  return (
    <section
      id="future"
      className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 py-16 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-pink-300/25 bg-gradient-to-b from-[#1a0f19] via-[#120a11] to-[#170c15] p-7 sm:p-12 md:p-14 shadow-[0_24px_75px_-20px_rgba(244,114,182,0.28)]"
      >
        <div className="flex flex-col items-center text-center">
          <PinkRibbonBow className="w-14 h-9 mb-4" />

          <p className="text-xs sm:text-sm font-medium tracking-[0.2em] text-pink-200/90 uppercase">
            {content.futureBadge}
          </p>

          <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-pink-50">
            {content.futureMonthYear}
          </h2>

          <div className="my-7 flex items-center gap-3">
            <span className="h-px w-16 bg-pink-300/35" />
            <GlowingHeartSvg className="w-7 h-7 animate-heart-pulse" />
            <span className="h-px w-16 bg-pink-300/35" />
          </div>

          <div className="max-w-2xl whitespace-pre-line text-center text-[15px] sm:text-base leading-relaxed text-pink-100/90">
            {content.futureText}
          </div>
        </div>

        {/* Wedding Countdown (Temporary target: 1 October 2036) */}
        <div className="relative mt-11 overflow-hidden rounded-3xl border border-pink-300/30 bg-gradient-to-br from-[#231120] via-[#150b14] to-[#1f0f1c] p-6 sm:p-9 text-center shadow-[0_18px_50px_-15px_rgba(244,114,182,0.28)]">
          <div aria-hidden="true" className="pointer-events-none absolute left-4 top-4 opacity-70">
            <FlowerSparkleAccent className="w-5 h-5 animate-pulse" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute right-4 top-4 opacity-70">
            <FlowerSparkleAccent className="w-5 h-5 animate-pulse" />
          </div>

          <p className="text-xs font-medium tracking-[0.22em] text-pink-200/90 uppercase">
            🌹 Countdown To Our Dream Month 💍
          </p>
          <p className="mt-1.5 text-xs text-pink-300/75">
            Temporary target: 1 October 2036 (until we pick our exact wedding day)
          </p>

          <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="rounded-2xl border border-pink-300/25 bg-[#0e070d]/90 px-3 py-4"
              >
                <span className="block font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-pink-50">
                  {unit.label === 'Days'
                    ? unit.value.toLocaleString()
                    : String(unit.value).padStart(2, '0')}
                </span>
                <span className="mt-1 block text-xs tracking-[0.16em] text-pink-300/80 uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-lg font-display text-base sm:text-lg italic text-pink-100">
            &ldquo;One day, no more goodbyes. Just you, me and our little home. 🥹💗&rdquo;
          </p>
        </div>

        {/* Wedding-Inspired Dream Timeline */}
        <div className="mt-12 border-t border-pink-300/15 pt-10">
          <p className="mb-8 text-center text-xs tracking-[0.22em] text-pink-300/80 uppercase">
            Our Decade Dream
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {content.timeline.map((step, idx) => (
              <div
                key={step.id}
                className="relative flex flex-col justify-between rounded-2xl border border-pink-300/18 bg-[#0e070d]/85 p-6 text-center"
              >
                <div>
                  <span className="text-2xl" aria-hidden="true">
                    {step.emoji}
                  </span>
                  <p className="mt-3 font-mono text-xs tracking-[0.18em] text-pink-300">
                    {step.date}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-pink-50">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-pink-100/75">
                    {step.note}
                  </p>
                </div>
                <p className="mt-5 font-mono text-[11px] text-pink-300/50">
                  Chapter 0{idx + 1}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
