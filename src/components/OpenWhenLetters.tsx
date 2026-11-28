import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { OpenWhenLetter, ScrapbookContent } from '../types/scrapbook';
import { CuteTeddyBear, FlowerSparkleAccent, GlowingHeartSvg } from './Illustrations';

interface OpenWhenLettersProps {
  content: ScrapbookContent;
  onOpenLetter: () => void;
}

export const OpenWhenLetters: React.FC<OpenWhenLettersProps> = ({
  content,
  onOpenLetter,
}) => {
  const [activeLetter, setActiveLetter] = useState<OpenWhenLetter | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);

  const handleOpen = (letter: OpenWhenLetter) => {
    onOpenLetter();
    setOpeningId(letter.id);
    window.setTimeout(() => {
      setActiveLetter(letter);
      setOpeningId(null);
    }, 260);
  };

  return (
    <section
      id="letters"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24"
    >
      <div className="mb-12 text-center">
        <p className="text-xs tracking-[0.22em] text-pink-300/80 uppercase">
          Sealed With Love
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-pink-50">
          Open When Letters 💌🎀
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-pink-100/75">
          Tap any envelope whenever your heart needs a little piece of mine.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {content.openWhenLetters.map((letter) => {
          const isOpening = openingId === letter.id;

          return (
            <motion.button
              key={letter.id}
              type="button"
              onClick={() => handleOpen(letter)}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex flex-col items-center rounded-2xl border border-pink-300/20 bg-gradient-to-b from-[#1a0f18] to-[#120a10] p-6 text-center transition-colors hover:border-pink-300/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
            >
              {/* Animated SVG Envelope */}
              <div className="relative mb-4 w-28 h-20">
                <svg viewBox="0 0 120 84" className="w-full h-full overflow-visible">
                  {/* Envelope Back */}
                  <rect
                    x="6"
                    y="16"
                    width="108"
                    height="64"
                    rx="10"
                    fill="#fbcfe8"
                    stroke="#f472b6"
                    strokeWidth="2"
                  />
                  {/* Letter peeking out on hover/open */}
                  <rect
                    x="16"
                    y={isOpening ? '4' : '18'}
                    width="88"
                    height="48"
                    rx="6"
                    fill="#fff7fb"
                    className="transition-all duration-200 group-hover:-translate-y-2"
                  />
                  {/* Envelope Pocket Folds */}
                  <path
                    d="M6 20 L60 54 L114 20 L114 70 C114 76 110 80 104 80 L16 80 C10 80 6 76 6 70 Z"
                    fill="#f9a8d4"
                  />
                  {/* Top Flap */}
                  <path
                    d={isOpening ? 'M6 18 L60 -10 L114 18 Z' : 'M6 18 L60 52 L114 18 Z'}
                    fill="#f472b6"
                    className="transition-all duration-200"
                  />
                  {/* Wax Heart Seal */}
                  <circle cx="60" cy="48" r="11" fill="#be185d" />
                  <text
                    x="60"
                    y="52"
                    textAnchor="middle"
                    fill="#fdf2f8"
                    fontSize="11"
                  >
                    ♡
                  </text>
                </svg>
              </div>

              <span className="text-xl mb-1" aria-hidden="true">
                {letter.emoji}
              </span>
              <h3 className="font-display text-base sm:text-lg font-medium text-pink-50">
                {letter.prompt}
              </h3>
              <span className="mt-2 text-xs text-pink-300/70 group-hover:text-pink-200 transition-colors">
                Open envelope →
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Opened Letter Modal */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLetter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-pink-300/60 bg-gradient-to-b from-[#fff5fa] via-[#ffeef6] to-[#ffe4f2] p-7 sm:p-10 text-[#26111c] shadow-2xl"
            >
              {/* Subtle floating hearts & sparkles */}
              <div aria-hidden="true" className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 opacity-75">
                <GlowingHeartSvg className="w-5 h-5 animate-heart-pulse" />
                <FlowerSparkleAccent className="w-4 h-4 text-pink-400" />
              </div>

              <button
                type="button"
                onClick={() => setActiveLetter(null)}
                aria-label="Close letter"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-pink-200/80 text-[#26111c] hover:bg-pink-300 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mt-4 mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-pink-600">
                <span>{activeLetter.emoji}</span>
                <span>{activeLetter.prompt}</span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#2a0f1e]">
                {activeLetter.salutation}
              </h3>

              <div className="my-5 h-px w-full bg-pink-200" />

              <p className="whitespace-pre-line text-[15px] sm:text-base leading-relaxed text-[#3a1a2b]">
                {activeLetter.body}
              </p>

              <div className="mt-7 flex items-end justify-between gap-4">
                <p className="whitespace-pre-line font-display text-base font-semibold italic text-pink-700">
                  {activeLetter.signoff}
                </p>
                <CuteTeddyBear variant="pink" className="w-14 h-14 shrink-0 animate-teddy-bounce opacity-90" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
