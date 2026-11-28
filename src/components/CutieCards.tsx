import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ScrapbookContent } from '../types/scrapbook';
import { GlowingHeartSvg } from './Illustrations';

interface CutieCardsProps {
  content: ScrapbookContent;
  onCardClick: () => void;
}

const LOVE_JAR_REASONS = [
  'Your smile literally resets my entire mood in half a second. 🥹💗',
  'Mera cutu sa baccha, even when you act all grumpy with me. 😭🧸',
  '2:58 PM on 13 October 2026 became my favourite minute on Earth. ❤️',
  'Ek din ghr me sirf Nutella ke dibbe pade honge, sirf aapke liye! 🍫😭',
  'Because with you, even sitting quietly feels like my safest home. 🧿',
  'The way you make ordinary days feel like little memories I want to keep forever. 🎀',
  'Because I already know I want to grow old annoying you every day until October 2036 and beyond. 💍',
  'You are the prettiest girl in every room and my favourite human alive. 💋',
];

export const CutieCards: React.FC<CutieCardsProps> = ({ content, onCardClick }) => {
  const [openedIds, setOpenedIds] = useState<Record<string, boolean>>({});
  const [burstId, setBurstId] = useState<string | null>(null);
  const [jarIndex, setJarIndex] = useState<number | null>(null);
  const [jarWiggle, setJarWiggle] = useState(0);

  const toggleCard = (id: string) => {
    onCardClick();
    setOpenedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    setBurstId(id);
    window.setTimeout(() => {
      setBurstId((curr) => (curr === id ? null : curr));
    }, 650);
  };

  const handleTapJar = () => {
    onCardClick();
    setJarWiggle((w) => w + 1);
    setJarIndex((prev) => {
      let next = Math.floor(Math.random() * LOVE_JAR_REASONS.length);
      if (prev !== null && LOVE_JAR_REASONS.length > 1 && next === prev) {
        next = (prev + 1) % LOVE_JAR_REASONS.length;
      }
      return next;
    });
  };

  return (
    <section
      id="cutie-cards"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24"
    >
      <div className="mb-12 text-center">
        <p className="text-xs tracking-[0.22em] text-pink-300/80 uppercase">
          Little Notes For You
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-pink-50">
          What You Are To Me 💗
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-pink-100/75">
          Tap any card to flip open a tiny secret note inside.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {content.cutieCards.map((card, idx) => {
          const isFlipped = Boolean(openedIds[card.id]);
          const isBursting = burstId === card.id;

          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => toggleCard(card.id)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative flex min-h-[196px] flex-col justify-between rounded-2xl border p-6 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 ${
                isFlipped
                  ? 'border-pink-300/45 bg-gradient-to-br from-pink-400/18 via-[#1b0e18] to-[#130a12]'
                  : 'border-pink-300/15 bg-[#120b10]/90 hover:border-pink-300/35 hover:bg-[#190f17]'
              }`}
            >
              {/* Tiny heart burst on click */}
              {isBursting && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 text-sm text-pink-300 animate-ping"
                >
                  💗
                </span>
              )}

              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-2xl" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <span className="text-xs text-pink-300/65 group-hover:text-pink-200 transition-colors">
                    {isFlipped ? 'Tap to close' : 'Tap to open ♡'}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold tracking-wide text-pink-50">
                  {card.title}
                </h3>

                {!isFlipped ? (
                  <p className="mt-2 text-sm leading-relaxed text-pink-100/80">
                    “{card.subtitle}”
                  </p>
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-pink-100">
                    {card.secretNote}
                  </p>
                )}
              </div>

              <div className="mt-5 h-px w-full bg-gradient-to-r from-pink-300/25 via-pink-300/10 to-transparent" />
            </motion.button>
          );
        })}
      </div>

      {/* Tap for a Reason I Love You Jar */}
      <div className="mx-auto mt-12 max-w-xl rounded-3xl border border-pink-300/22 bg-gradient-to-b from-[#180e16]/95 to-[#100910]/95 p-6 sm:p-8 text-center shadow-[0_18px_50px_-20px_rgba(244,114,182,0.22)]">
        <p className="text-xs tracking-[0.2em] text-pink-300/80 uppercase">
          Reason I Love You Jar
        </p>
        <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-pink-50">
          Need an Instant Smile? 🍯💗
        </h3>

        <div className="mt-5 flex flex-col items-center">
          <motion.button
            key={jarWiggle}
            type="button"
            onClick={handleTapJar}
            whileHover={{ scale: 1.06, rotate: [-2, 2, 0] }}
            whileTap={{ scale: 0.94 }}
            aria-label="Tap glass jar for a random reason I love you"
            className="group relative flex flex-col items-center rounded-2xl p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
          >
            {/* Cute Pastel Glass Jar SVG */}
            <svg viewBox="0 0 110 124" className="w-24 h-28 drop-shadow-[0_10px_22px_rgba(244,114,182,0.28)]">
              {/* Jar Lid */}
              <rect x="30" y="10" width="50" height="14" rx="5" fill="#f9a8d4" stroke="#fdf2f8" strokeWidth="2" />
              {/* Ribbon on neck */}
              <rect x="27" y="24" width="56" height="6" rx="3" fill="#f472b6" />
              {/* Glass Body */}
              <path
                d="M28 32 C20 38, 18 48, 18 62 L18 100 C18 110, 26 116, 36 116 L74 116 C84 116, 92 110, 92 100 L92 62 C92 48, 90 38, 82 32 Z"
                fill="rgba(251, 207, 232, 0.14)"
                stroke="#fbcfe8"
                strokeWidth="2.5"
              />
              {/* Little hearts inside jar */}
              <text x="34" y="98" fontSize="16">💗</text>
              <text x="58" y="95" fontSize="15">💖</text>
              <text x="46" y="78" fontSize="16">🥹</text>
              <text x="64" y="68" fontSize="13">♡</text>
              <text x="32" y="66" fontSize="13">♡</text>
              {/* Glass shine */}
              <path d="M27 46 L27 98" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-pink-300 px-4 py-1.5 text-xs font-semibold text-[#1a0a14] pink-glow-btn">
              Tap Jar for a Reason 💗
            </span>
          </motion.button>

          {jarIndex !== null && (
            <motion.div
              key={`reason-${jarIndex}-${jarWiggle}`}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-2xl border border-pink-300/30 bg-pink-400/12 px-5 py-4"
            >
              <GlowingHeartSvg className="w-5 h-5 shrink-0" />
              <p className="font-display text-sm sm:text-base text-pink-50">
                {LOVE_JAR_REASONS[jarIndex]}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
