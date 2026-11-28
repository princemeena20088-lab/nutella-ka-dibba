import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ScrapbookContent } from '../types/scrapbook';
import { GlowingHeartSvg, PinkRibbonBow } from './Illustrations';

interface OurBeginningProps {
  content: ScrapbookContent;
  onRevealEasterEgg?: () => void;
}

// Official relationship start: 13 October 2026, 2:58 PM
const RELATIONSHIP_START = new Date(2026, 9, 13, 14, 58, 0);

interface ElapsedTime {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateElapsed(start: Date, now: Date): ElapsedTime {
  if (now.getTime() <= start.getTime()) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();
  let minutes = now.getMinutes() - start.getMinutes();
  let seconds = now.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    hours: Math.max(0, hours),
    minutes: Math.max(0, minutes),
    seconds: Math.max(0, seconds),
  };
}

export const OurBeginning: React.FC<OurBeginningProps> = ({
  content,
  onRevealEasterEgg,
}) => {
  const [elapsed, setElapsed] = useState<ElapsedTime>(() =>
    calculateElapsed(RELATIONSHIP_START, new Date())
  );

  useEffect(() => {
    const update = () => setElapsed(calculateElapsed(RELATIONSHIP_START, new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const timerUnits = [
    { label: 'Years', value: elapsed.years },
    { label: 'Months', value: elapsed.months },
    { label: 'Days', value: elapsed.days },
    { label: 'Hours', value: elapsed.hours },
    { label: 'Minutes', value: elapsed.minutes },
    { label: 'Seconds', value: elapsed.seconds },
  ];

  return (
    <section
      id="beginning"
      className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 py-16 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl border border-pink-300/15 bg-[#120b10]/90 p-7 sm:p-12 shadow-[0_16px_55px_-20px_rgba(244,114,182,0.18)]"
      >
        <div className="flex flex-col items-center text-center">
          <div className="animate-heart-pulse mb-4">
            <GlowingHeartSvg className="w-11 h-11 drop-shadow-[0_0_16px_rgba(244,114,182,0.5)]" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 font-mono tabular-nums text-xs sm:text-sm tracking-[0.22em] text-pink-200/90">
            <span>{content.beginningDate}</span>
            <span aria-hidden="true" className="text-pink-400">·</span>
            <button
              type="button"
              onClick={() => onRevealEasterEgg?.()}
              className="font-mono tabular-nums tracking-[0.22em] text-pink-200/90 hover:text-pink-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 rounded px-1"
            >
              {content.beginningTime}
            </button>
          </div>

          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-pink-50">
            {content.beginningHeading}
          </h2>

          <div className="my-6 h-px w-24 bg-gradient-to-r from-transparent via-pink-300/45 to-transparent" />

          <div className="max-w-2xl whitespace-pre-line text-center text-[15px] sm:text-base leading-relaxed text-pink-100/90">
            {content.beginningText}
          </div>

          {/* Live Relationship Timer */}
          <div className="mt-10 w-full rounded-2xl border border-pink-300/25 bg-gradient-to-b from-pink-400/10 to-[#0d070c]/90 p-5 sm:p-7">
            <p className="text-xs font-medium tracking-[0.2em] text-pink-200/90 uppercase">
              Together Since 13 October 2026 · 2:58 PM 💗
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3">
              {timerUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-xl border border-pink-300/20 bg-[#140b12] px-2 py-3 text-center"
                >
                  <span className="block font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-pink-100">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="mt-1 block text-[11px] tracking-wider text-pink-300/80 uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <PinkRibbonBow className="mt-8 w-12 h-8 opacity-85" />
        </div>
      </motion.div>
    </section>
  );
};
