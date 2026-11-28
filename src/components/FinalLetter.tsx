import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { ScrapbookContent } from '../types/scrapbook';
import { CuteTeddyBear, GlowingHeartSvg, PinkRibbonBow } from './Illustrations';

interface FinalLetterProps {
  content: ScrapbookContent;
  onBackToStart?: () => void;
}

export const FinalLetter: React.FC<FinalLetterProps> = ({ content, onBackToStart }) => {
  return (
    <section
      id="final-letter"
      className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 pt-12 pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-pink-300/22 bg-gradient-to-b from-[#1a0f18]/95 to-[#0f080e]/95 p-7 sm:p-12 md:p-14 shadow-[0_24px_80px_-24px_rgba(244,114,182,0.28)]"
      >
        <div className="flex flex-col items-center text-center">
          <PinkRibbonBow className="w-14 h-9 mb-4" />
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-pink-50">
            {content.finalLetterHeading}
          </h2>
          <div className="my-6 h-px w-24 bg-gradient-to-r from-transparent via-pink-300/45 to-transparent" />
        </div>

        <div className="mx-auto max-w-2xl whitespace-pre-line text-[15px] sm:text-base leading-relaxed text-pink-100/90">
          {content.finalLetterText}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <CuteTeddyBear variant="pink" className="w-20 h-20 animate-teddy-bounce" />
            <GlowingHeartSvg className="w-8 h-8 animate-heart-pulse" />
            <CuteTeddyBear variant="caramel" className="w-20 h-20 animate-teddy-bounce" />
          </div>

          <button
            type="button"
            onClick={() => {
              if (onBackToStart) {
                onBackToStart();
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-pink-300/25 bg-pink-400/10 px-5 py-2.5 text-xs font-medium text-pink-100 hover:bg-pink-400/20 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to Page 1 ♡</span>
          </button>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/919057780565"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/25 bg-pink-400/15 px-4 py-2 text-xs font-medium text-pink-100 hover:bg-pink-400/25 transition-colors"
            >
              <span>Text Me on WhatsApp 💬</span>
            </a>
            <a
              href="https://www.instagram.com/shouko.0i?avpt=b3c0bmM0MTQyN3Fi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/25 bg-pink-400/15 px-4 py-2 text-xs font-medium text-pink-100 hover:bg-pink-400/25 transition-colors"
            >
              <span>Instagram (@shouko.0i) 📸</span>
            </a>
          </div>
        </div>
      </motion.div>

      <footer className="mt-14 text-center text-xs text-pink-200/55">
        <p>
          {content.siteTitle} · {content.coupleNames}
        </p>
      </footer>
    </section>
  );
};
