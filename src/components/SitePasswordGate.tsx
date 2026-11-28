import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, Lock, Sparkles } from 'lucide-react';
import { launchRomanticConfetti } from '../utils/confetti';
import { soundFx } from '../utils/soundFx';
import { AmbientPetalsAndHearts, CursorSparkles } from './Atmosphere';
import { CuteTeddyBear, FlowerSparkleAccent, GlowingHeartSvg, PinkRibbonBow } from './Illustrations';

interface SitePasswordGateProps {
  onUnlock: () => void;
}

const SITE_PASSWORD = 'mwaah';

export const SitePasswordGate: React.FC<SitePasswordGateProps> = ({ onUnlock }) => {
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === SITE_PASSWORD) {
      setErrorMsg(null);
      soundFx.giftOpen(false);
      launchRomanticConfetti('grand');
      onUnlock();
    } else {
      setErrorMsg('HEHEHE, WRONG PASSWORD!! 😭🎀 TRY AGAIN, MY CUTIE!!');
      setShakeKey((k) => k + 1);
      soundFx.wrong(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#090609] px-4 py-10 text-[#fdf2f8]">
      <AmbientPetalsAndHearts />
      <CursorSparkles />

      <motion.div
        key={`entry-gate-${shakeKey}`}
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-pink-300/30 bg-gradient-to-b from-[#1a0f18]/95 to-[#0f080e]/95 p-7 sm:p-10 text-center shadow-[0_24px_80px_-20px_rgba(244,114,182,0.34)] ${
          shakeKey > 0 ? 'animate-gentle-shake' : ''
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute left-5 top-5 opacity-75">
          <GlowingHeartSvg className="w-6 h-6 animate-heart-pulse" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-5 top-5 opacity-75">
          <FlowerSparkleAccent className="w-5 h-5 animate-pulse" />
        </div>

        <PinkRibbonBow className="mx-auto w-14 h-9 mb-4 animate-float-slow" />

        <CuteTeddyBear
          variant="pink"
          className="mx-auto w-24 h-24 sm:w-28 sm:h-28 mb-4 animate-teddy-bounce"
        />

        <div className="mx-auto mb-3 inline-flex items-center gap-1.5 text-xs tracking-[0.2em] text-pink-300/80 uppercase">
          <Lock className="w-3.5 h-3.5" />
          <span>Private Entry</span>
        </div>

        <h1 className="whitespace-pre-line font-display text-xl sm:text-2xl md:text-[1.7rem] leading-snug font-semibold text-pink-50">
          {`WAITTT, MY BABYYYY!! 🥺🎀
THIS LITTLE WORLD IS JUST FOR YOU!
FIRST, TELL ME OUR SECRET PASSWORD!! 💗`}
        </h1>

        <p className="mt-3 text-xs sm:text-sm text-pink-200/80">
          Hint: A little sound of love... 💋
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={passwordInput}
              onChange={(e) => {
                setPasswordInput(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="Enter our secret password..."
              aria-label="Secret website password"
              autoComplete="off"
              autoFocus
              className="w-full rounded-full border border-pink-300/30 bg-[#0b060a] px-5 py-3.5 pr-12 text-center text-sm sm:text-base text-pink-50 placeholder:text-pink-200/40 focus:border-pink-300 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-pink-200/70 hover:text-pink-100"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {errorMsg && (
            <p className="rounded-2xl border border-rose-300/35 bg-rose-500/15 px-4 py-2.5 text-xs sm:text-sm font-medium text-rose-100">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="pink-glow-btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-400 via-pink-300 to-rose-300 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#1a0a14] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4" />
            <span>UNLOCK MY WORLD 💌</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
};
