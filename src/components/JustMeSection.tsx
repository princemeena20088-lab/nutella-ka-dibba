import React from 'react';
import { motion } from 'motion/react';
import { ScrapbookContent } from '../types/scrapbook';
import { CuteTeddyBear, GlowingHeartSvg, PinkRibbonBow } from './Illustrations';

interface JustMeSectionProps {
  content: ScrapbookContent;
}

export const JustMeSection: React.FC<JustMeSectionProps> = ({ content }) => {
  return (
    <section
      id="just-me"
      className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 py-16 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-pink-300/20 bg-gradient-to-br from-[#190f18] via-[#130a12] to-[#1a0d17] p-7 sm:p-12 shadow-[0_20px_60px_-20px_rgba(244,114,182,0.24)]"
      >
        {/* Corner cute decorations */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <PinkRibbonBow className="w-12 h-8 opacity-90" />
          <div className="flex items-center gap-2">
            <GlowingHeartSvg className="w-6 h-6 animate-heart-pulse" />
            <GlowingHeartSvg className="w-5 h-5 animate-heart-pulse opacity-80" />
          </div>
        </div>

        <h2 className="font-display text-2xl sm:text-4xl font-semibold text-pink-50 text-center">
          {content.justMeHeading}
        </h2>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 md:grid-cols-[auto_1fr]">
          <div className="flex justify-center">
            <CuteTeddyBear
              variant="caramel"
              className="w-32 h-32 sm:w-40 sm:h-40 animate-teddy-bounce"
            />
          </div>

          <div className="rounded-2xl border border-pink-200/15 bg-[#0c070b]/80 p-6 sm:p-8">
            <p className="whitespace-pre-line text-base sm:text-lg leading-relaxed text-pink-50 font-medium">
              {content.justMeText}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
