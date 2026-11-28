import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { GateQuestion } from '../types/scrapbook';
import { launchRomanticConfetti } from '../utils/confetti';
import { soundFx } from '../utils/soundFx';
import { CuteTeddyBear, GlowingHeartSvg, PinkRibbonBow } from './Illustrations';

interface QuestionGateProps {
  questionData: GateQuestion;
  questionIndex: number;
  totalQuestions: number;
  isAlreadySolved: boolean;
  muted: boolean;
  onSolved: () => void;
  onNextPage: () => void;
  nextPageLabel: string;
}

export const QuestionGate: React.FC<QuestionGateProps> = ({
  questionData,
  questionIndex,
  totalQuestions,
  isAlreadySolved,
  muted,
  onSolved,
  onNextPage,
  nextPageLabel,
}) => {
  const [selectedWrongIdx, setSelectedWrongIdx] = useState<number | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [solvedNow, setSolvedNow] = useState(isAlreadySolved);
  const [feedback, setFeedback] = useState<string | null>(
    isAlreadySolved ? questionData.correctMessage : null
  );

  useEffect(() => {
    setSelectedWrongIdx(null);
    setSolvedNow(isAlreadySolved);
    setFeedback(isAlreadySolved ? questionData.correctMessage : null);
  }, [questionData.id, questionData.correctMessage, isAlreadySolved]);

  const handlePickOption = (idx: number) => {
    if (solvedNow) return;
    if (idx === questionData.correctIndex) {
      setSolvedNow(true);
      setSelectedWrongIdx(null);
      setFeedback(questionData.correctMessage);
      soundFx.victory(muted);
      launchRomanticConfetti('normal');
      onSolved();
    } else {
      setSelectedWrongIdx(idx);
      setFeedback(questionData.wrongMessage);
      setShakeKey((k) => k + 1);
      soundFx.wrong(muted);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-3xl px-4 sm:px-6 pb-8">
      <motion.div
        key={`${questionData.id}-${shakeKey}`}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={`relative overflow-hidden rounded-3xl border border-pink-300/30 bg-gradient-to-br from-[#21101d]/95 via-[#160b14]/95 to-[#1f0f1c]/95 p-6 sm:p-9 shadow-[0_20px_65px_-20px_rgba(244,114,182,0.3)] ${
          shakeKey > 0 && !solvedNow ? 'animate-gentle-shake' : ''
        }`}
      >
        {/* Floating decorative teddy & hearts */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <GlowingHeartSvg className="w-5 h-5 animate-heart-pulse" />
            <span className="font-mono text-xs tracking-[0.18em] text-pink-200/90 uppercase">
              QUESTION {questionIndex + 1}/{totalQuestions}
            </span>
          </div>
          <PinkRibbonBow className="w-11 h-7 opacity-85" />
        </div>

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-pink-300 uppercase">
              {questionData.numberLabel}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-pink-50">
              {questionData.question}
            </h3>
          </div>

          <div className="hidden md:flex justify-center">
            <CuteTeddyBear
              variant={questionIndex % 2 === 0 ? 'pink' : 'caramel'}
              className="w-24 h-24 animate-teddy-bounce"
            />
          </div>
        </div>

        {/* Options */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {questionData.options.map((opt, idx) => {
            const isCorrectPick = solvedNow && idx === questionData.correctIndex;
            const isWrongPick = !solvedNow && selectedWrongIdx === idx;

            return (
              <button
                key={opt}
                type="button"
                onClick={() => handlePickOption(idx)}
                disabled={solvedNow}
                className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm sm:text-base font-medium transition-all duration-150 min-h-[50px] ${
                  isCorrectPick
                    ? 'border-pink-200 bg-gradient-to-r from-pink-400/35 to-rose-400/30 text-pink-50 shadow-[0_0_24px_rgba(244,114,182,0.35)]'
                    : isWrongPick
                    ? 'border-rose-400/55 bg-rose-500/15 text-rose-100'
                    : solvedNow
                    ? 'border-pink-300/10 bg-[#120910] text-pink-100/45'
                    : 'border-pink-300/25 bg-[#190e17] text-pink-100 hover:border-pink-300/55 hover:bg-pink-400/15 hover:scale-[1.01]'
                }`}
              >
                <span>{opt}</span>
                {isCorrectPick && (
                  <span className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-pink-300 text-[#1a0a14]">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-5 rounded-2xl border p-4 ${
              solvedNow
                ? 'border-pink-300/40 bg-pink-400/15 text-pink-50'
                : 'border-rose-300/35 bg-rose-500/15 text-rose-100'
            }`}
          >
            <p className="whitespace-pre-line text-sm sm:text-base leading-relaxed font-medium">
              {feedback}
            </p>
          </motion.div>
        )}

        {/* NEXT PAGE button — visible ONLY after correct answer */}
        {solvedNow && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 flex justify-end"
          >
            <button
              type="button"
              onClick={onNextPage}
              className="pink-glow-btn inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-pink-400 via-pink-300 to-rose-300 px-7 py-3.5 text-sm font-semibold text-[#1a0a14] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4" />
              <span>NEXT PAGE: {nextPageLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
