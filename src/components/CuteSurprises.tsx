import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { soundFx } from '../utils/soundFx';

interface CuteSurprisesProps {
  muted: boolean;
}

export const CuteSurprises: React.FC<CuteSurprisesProps> = ({ muted }) => {
  const [floatingThoughtVisible, setFloatingThoughtVisible] = useState(false);
  const [activeNote, setActiveNote] = useState<'heart' | 'teddy' | null>(null);

  // Surprise 1: Occasionally show subtle floating message
  useEffect(() => {
    let hideTimer: number | undefined;
    const initialTimer = window.setTimeout(() => {
      setFloatingThoughtVisible(true);
      hideTimer = window.setTimeout(() => setFloatingThoughtVisible(false), 5500);
    }, 8000);

    const interval = window.setInterval(() => {
      setFloatingThoughtVisible(true);
      if (hideTimer) window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setFloatingThoughtVisible(false), 5500);
    }, 32000);

    return () => {
      window.clearTimeout(initialTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
      window.clearInterval(interval);
    };
  }, []);

  const toggleNote = (which: 'heart' | 'teddy') => {
    soundFx.heartPop(muted);
    setActiveNote((curr) => (curr === which ? null : which));
  };

  return (
    <>
      {/* Surprise 1: Occasional subtle floating thought */}
      <AnimatePresence>
        {floatingThoughtVisible && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="fixed right-3 top-16 sm:right-5 sm:top-20 z-20 max-w-[270px]"
          >
            <button
              type="button"
              onClick={() => setFloatingThoughtVisible(false)}
              className="flex items-center gap-2 rounded-full border border-pink-300/35 bg-[#170d15]/92 px-4 py-2 text-left text-xs text-pink-100 shadow-[0_10px_30px_-8px_rgba(244,114,182,0.4)] backdrop-blur-md hover:border-pink-300/60"
            >
              <span>Someone is thinking about you right now. 🥺💗</span>
              <X className="w-3 h-3 shrink-0 text-pink-300/70" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Surprises 2 & 3: Subtle clickable Heart & Teddy in bottom-left */}
      <div className="fixed bottom-16 left-3 sm:bottom-4 sm:left-5 z-20 flex flex-col items-start gap-2 pointer-events-none">
        <AnimatePresence>
          {activeNote && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto max-w-[260px] rounded-2xl border border-pink-300/35 bg-[#190e17]/95 px-4 py-3 text-xs sm:text-sm text-pink-50 shadow-[0_14px_38px_-10px_rgba(244,114,182,0.45)] backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="leading-relaxed">
                  {activeNote === 'heart'
                    ? "Reminder: You're loved more than you know, my baby. 🧸❤️"
                    : 'Sending you unlimited mwaaahhh!! 💋😭'}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveNote(null)}
                  aria-label="Close cute note"
                  className="rounded-full p-0.5 text-pink-300/70 hover:text-pink-100"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleNote('heart')}
            aria-label="Cute heart reminder"
            title="Tap for a little reminder"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-transform hover:scale-110 active:scale-95 ${
              activeNote === 'heart'
                ? 'border-pink-200 bg-pink-400/30 shadow-[0_0_16px_rgba(244,114,182,0.5)]'
                : 'border-pink-300/30 bg-[#140b12]/90 hover:border-pink-300/55'
            }`}
          >
            <span className="text-base" aria-hidden="true">
              💗
            </span>
          </button>

          <button
            type="button"
            onClick={() => toggleNote('teddy')}
            aria-label="Cute teddy kiss surprise"
            title="Tap the teddy bear"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-transform hover:scale-110 active:scale-95 ${
              activeNote === 'teddy'
                ? 'border-pink-200 bg-pink-400/30 shadow-[0_0_16px_rgba(244,114,182,0.5)]'
                : 'border-pink-300/30 bg-[#140b12]/90 hover:border-pink-300/55'
            }`}
          >
            <span className="text-base" aria-hidden="true">
              🧸
            </span>
          </button>
        </div>
      </div>
    </>
  );
};
