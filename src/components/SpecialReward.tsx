import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { GameProgress, ScrapbookContent } from '../types/scrapbook';
import { launchRomanticConfetti } from '../utils/confetti';
import { soundFx } from '../utils/soundFx';
import { GlowingHeartSvg, PinkRibbonBow } from './Illustrations';

interface SpecialRewardProps {
  content: ScrapbookContent;
  progress: GameProgress;
  muted: boolean;
  onClaimReward: () => void;
}

const LIFETIME_PERKS = [
  {
    emoji: '🥘',
    title: 'UNLIMITED COOKING',
    description: "I'll cook for you whenever you want, my cutie! 🧑🏻🍳💗",
  },
  {
    emoji: '🥟',
    title: 'UNLIMITED MOMOS',
    description: 'As many momos as my baby wants. No limits!! 😭🥟',
  },
  {
    emoji: '💋',
    title: 'UNLIMITED KISSES',
    description: 'Mwaaaaaahhh! As many kisses as you want! 😘💋',
  },
  {
    emoji: '🧸',
    title: 'UNLIMITED LOVE & CUDDLES',
    description: 'A lifetime supply of love, care and affection. 🥹❤️',
  },
];

export const SpecialReward: React.FC<SpecialRewardProps> = ({
  content,
  progress,
  muted,
  onClaimReward,
}) => {
  const isUnlocked =
    progress.trivia &&
    progress.datePuzzle &&
    progress.picturePuzzle &&
    progress.secretWord;

  const [boxOpen, setBoxOpen] = useState(progress.rewardClaimed);
  const [passClaimed, setPassClaimed] = useState(progress.rewardClaimed);

  const handleOpenBox = () => {
    if (!isUnlocked) return;
    setBoxOpen(true);
    soundFx.giftOpen(muted);
    launchRomanticConfetti('grand');
  };

  const handleClaimPass = () => {
    setPassClaimed(true);
    soundFx.victory(muted);
    launchRomanticConfetti('grand');
    onClaimReward();
  };

  const remainingList = [
    !progress.trivia && 'Love Trivia',
    !progress.datePuzzle && 'Date Puzzle',
    !progress.picturePuzzle && 'Picture Puzzle',
    !progress.secretWord && 'Secret Word',
  ].filter(Boolean) as string[];

  return (
    <section
      id="reward"
      className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16"
    >
      <div className="rounded-3xl border border-pink-300/20 bg-gradient-to-b from-[#170e16]/95 to-[#100910]/95 p-6 sm:p-11 text-center shadow-[0_20px_60px_-20px_rgba(244,114,182,0.22)]">
        <p className="text-xs tracking-[0.22em] text-pink-300/80 uppercase">
          Special Surprise
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-pink-50">
          Your Special Reward 🎁💗
        </h2>

        {!isUnlocked ? (
          <div className="mt-8 flex flex-col items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-pink-300/20 bg-pink-400/10 text-pink-200">
              <Lock className="w-8 h-8" />
            </div>
            <p className="mt-5 max-w-md text-sm sm:text-base text-pink-100/80">
              Complete all 4 mini-games in Baby&apos;s Game Zone above to unlock your gift box!
            </p>
            <p className="mt-2 text-xs text-pink-300/75">
              Still waiting: {remainingList.join(' · ')}
            </p>
            <a
              href="#games"
              className="mt-6 inline-flex items-center rounded-full border border-pink-300/30 bg-pink-400/15 px-6 py-2.5 text-sm font-medium text-pink-100 hover:bg-pink-400/25 transition-colors"
            >
              Back to Game Zone ↑
            </a>
          </div>
        ) : !boxOpen ? (
          <div className="mt-8 flex flex-col items-center">
            <p className="mb-6 text-sm sm:text-base text-pink-100/85">
              Yay!! All 4 puzzles completed! Tap the gift box to reveal your Lifetime Pass ♡
            </p>

            <motion.button
              type="button"
              onClick={handleOpenBox}
              whileHover={{ scale: 1.05, rotate: [-1, 1, -1, 0] }}
              whileTap={{ scale: 0.96 }}
              className="group relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 rounded-3xl p-4"
              aria-label="Open your special gift box"
            >
              <svg
                viewBox="0 0 180 180"
                className="w-40 h-40 sm:w-48 sm:h-48 drop-shadow-[0_14px_30px_rgba(244,114,182,0.35)]"
              >
                <rect x="30" y="76" width="120" height="84" rx="12" fill="#f472b6" />
                <rect x="80" y="76" width="20" height="84" fill="#fdf2f8" />
                <g className="origin-bottom-left transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-3">
                  <rect x="22" y="54" width="136" height="26" rx="8" fill="#f9a8d4" />
                  <rect x="80" y="54" width="20" height="26" fill="#fdf2f8" />
                  <path
                    d="M88 54 C66 26, 44 36, 56 54 Z"
                    fill="#fbcfe8"
                    stroke="#fdf2f8"
                    strokeWidth="2"
                  />
                  <path
                    d="M92 54 C114 26, 136 36, 124 54 Z"
                    fill="#fbcfe8"
                    stroke="#fdf2f8"
                    strokeWidth="2"
                  />
                  <circle cx="90" cy="52" r="7" fill="#fdf2f8" />
                </g>
              </svg>
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-pink-300 px-5 py-2.5 text-xs font-semibold text-[#1a0a14] pink-glow-btn">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tap to Open Gift</span>
              </span>
            </motion.button>
          </div>
        ) : (
          /* 3D Interactive Lifetime Pass Card Reveal */
          <div className="mt-8" style={{ perspective: '1200px' }}>
            <motion.div
              initial={{ opacity: 0, rotateY: -65, scale: 0.9 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ rotateX: 2, rotateY: -2, y: -4 }}
              className="relative overflow-hidden rounded-3xl border border-pink-300/45 bg-gradient-to-br from-[#231120] via-[#150b14] to-[#261123] p-6 sm:p-10 text-center shadow-[0_24px_70px_-15px_rgba(244,114,182,0.4)]"
            >
              {/* Floating hearts accents */}
              <div aria-hidden="true" className="pointer-events-none absolute right-5 top-5 opacity-70">
                <GlowingHeartSvg className="w-7 h-7 animate-heart-pulse" />
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute left-5 top-5 opacity-70">
                <GlowingHeartSvg className="w-6 h-6 animate-heart-pulse" />
              </div>

              <PinkRibbonBow className="mx-auto w-14 h-9 mb-3" />

              <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-pink-200 uppercase">
                🎀 CONGRATULATIONS, MY BABYYYY!! 🎀
              </p>

              <h3 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-pink-50">
                💗 YOUR UNLIMITED LIFETIME PASS 💗
              </h3>

              {/* 4 Unlimited Perks */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 text-left">
                {LIFETIME_PERKS.map((perk) => (
                  <div
                    key={perk.title}
                    className="rounded-2xl border border-pink-300/20 bg-[#0d070c]/85 p-4 transition-transform duration-200 hover:-translate-y-0.5 hover:border-pink-300/40"
                  >
                    <p className="font-display text-sm sm:text-base font-semibold text-pink-100">
                      <span className="mr-1.5" aria-hidden="true">
                        {perk.emoji}
                      </span>
                      {perk.title}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-pink-100/80">
                      {perk.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Special Conditions & Valid / Issued */}
              <div className="mt-6 rounded-2xl border border-pink-300/25 bg-pink-400/10 p-5">
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-pink-100">
                  NO ARGUMENTS. NO EXPIRY. NO CANCELLATIONS. 😭🤚🏻
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 border-t border-pink-300/15 pt-4 text-xs sm:text-sm">
                  <div>
                    <span className="block text-[11px] tracking-[0.18em] text-pink-300/75 uppercase">
                      VALID FOR:
                    </span>
                    <span className="mt-0.5 block font-display font-semibold text-pink-50">
                      MY FUTURE WIFE — ISHIKA 💍
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] tracking-[0.18em] text-pink-300/75 uppercase">
                      ISSUED BY:
                    </span>
                    <span className="mt-0.5 block font-display font-semibold text-pink-50">
                      YOUR FUTURE HUSBAND — PRIYANSH ❤️
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Message */}
              <p className="mx-auto mt-6 max-w-xl whitespace-pre-line text-sm sm:text-base leading-relaxed font-medium text-pink-100">
                {content.rewardText}
              </p>

              {/* CLAIM MY LIFETIME PASS button */}
              <div className="mt-7 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleClaimPass}
                  className={`pink-glow-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] ${
                    passClaimed
                      ? 'bg-gradient-to-r from-emerald-300 via-pink-200 to-pink-300 text-[#1a0a14]'
                      : 'bg-gradient-to-r from-pink-400 via-pink-300 to-rose-300 text-[#1a0a14]'
                  }`}
                >
                  {passClaimed ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>LIFETIME PASS CLAIMED!! 💗🎉</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>CLAIM MY LIFETIME PASS</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};
