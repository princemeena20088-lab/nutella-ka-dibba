import React from 'react';
import { motion } from 'motion/react';
import { ScrapbookContent } from '../types/scrapbook';
import { CuteTeddyBear, FlowerSparkleAccent, PinkRibbonBow } from './Illustrations';

interface HeroWelcomeProps {
  content: ScrapbookContent;
  onStartClick: () => void;
}

export const HeroWelcome: React.FC<HeroWelcomeProps> = ({ content, onStartClick }) => {
  return (
    <section
      id="welcome"
      className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 pt-12 pb-20 sm:pt-20 sm:pb-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl border border-pink-300/18 bg-gradient-to-b from-[#170e16]/95 to-[#100910]/95 p-7 sm:p-12 md:p-16 shadow-[0_20px_70px_-20px_rgba(244,114,182,0.22)]"
      >
        {/* Subtle ambient pink glow behind teddy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-pink-400/10 blur-3xl"
        />

        <div className="flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-3 text-xs sm:text-sm tracking-[0.2em] text-pink-200/80 uppercase">
            <span>{content.siteTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{content.coupleNames}</span>
          </div>

          <PinkRibbonBow className="w-16 h-10 mb-5 animate-float-slow" />

          <h1 className="font-display text-3xl sm:text-5xl md:text-[3.4rem] leading-[1.12] font-semibold text-pink-50 max-w-3xl">
            {content.welcomeHeading}
          </h1>

          <div className="mt-8 grid w-full max-w-3xl grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto]">
            <div className="whitespace-pre-line text-left text-[15px] sm:text-base leading-relaxed text-pink-100/90">
              {content.welcomeText}
            </div>

            <div className="flex flex-col items-center justify-center md:pl-4">
              <div className="relative">
                <FlowerSparkleAccent className="w-5 h-5 absolute -top-2 -left-3 opacity-80 animate-pulse" />
                <CuteTeddyBear
                  variant="pink"
                  className="w-36 h-36 sm:w-44 sm:h-44 animate-teddy-bounce drop-shadow-[0_12px_25px_rgba(244,114,182,0.25)]"
                />
                <FlowerSparkleAccent className="w-4 h-4 absolute bottom-3 -right-2 opacity-75 animate-pulse" />
              </div>
              <p className="mt-2 text-xs text-pink-300/75 font-display italic">
                Made with all my heart
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={onStartClick}
              className="pink-glow-btn inline-flex items-center justify-center rounded-full bg-gradient-to-r from-pink-400 via-pink-300 to-rose-300 px-8 py-3.5 text-sm sm:text-base font-semibold tracking-wide text-[#1a0a14] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap"
            >
              {content.welcomeButton}
            </button>
            <p className="text-xs text-pink-200/70">
              Psst — tap Play on Inaam below before you start 🎧💗
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
