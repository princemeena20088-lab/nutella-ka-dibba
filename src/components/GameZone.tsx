import React, { useCallback, useEffect, useState } from 'react';
import { Check, Eye, RotateCcw, Shuffle, Volume2, VolumeX } from 'lucide-react';
import {
  DateTile,
  GameProgress,
  ScrapbookContent,
} from '../types/scrapbook';
import { soundFx } from '../utils/soundFx';
import { launchRomanticConfetti } from '../utils/confetti';
import { TeddyCoupleArtwork } from './Illustrations';

interface GameZoneProps {
  content: ScrapbookContent;
  progress: GameProgress;
  muted: boolean;
  onToggleMute: () => void;
  onCompleteGame: (gameKey: keyof Omit<GameProgress, 'rewardClaimed'>) => void;
}

type GameTab = 'trivia' | 'datePuzzle' | 'picturePuzzle' | 'secretWord';

const TABS: { key: GameTab; label: string; shortLabel: string }[] = [
  { key: 'trivia', label: '1. Love Trivia', shortLabel: 'Trivia' },
  { key: 'datePuzzle', label: '2. Date Puzzle', shortLabel: 'Dates' },
  { key: 'picturePuzzle', label: '3. Picture Puzzle', shortLabel: 'Picture' },
  { key: 'secretWord', label: '4. Secret Word', shortLabel: 'Word' },
];

export const GameZone: React.FC<GameZoneProps> = ({
  content,
  progress,
  muted,
  onToggleMute,
  onCompleteGame,
}) => {
  const [activeTab, setActiveTab] = useState<GameTab>('trivia');

  const completedCount = [
    progress.trivia,
    progress.datePuzzle,
    progress.picturePuzzle,
    progress.secretWord,
  ].filter(Boolean).length;

  return (
    <section
      id="games"
      className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 py-16 sm:py-24"
    >
      <div className="mb-10 flex flex-col items-center text-center">
        <p className="text-xs tracking-[0.22em] text-pink-300/80 uppercase">
          Play &amp; Unlock Your Surprise
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-pink-50">
          Baby&apos;s Game Zone 🎮💗
        </h2>
        <p className="mt-2.5 max-w-xl text-sm sm:text-base text-pink-100/75">
          Finish all 4 little games to unlock your special reward waiting below!
        </p>

        {/* Overall Progress + Sound Mute Control */}
        <div className="mt-6 flex w-full max-w-xl flex-col gap-3 rounded-2xl border border-pink-300/15 bg-[#120b10]/90 p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="text-left">
              <span className="text-xs text-pink-200/75">Puzzle Progress</span>
              <p className="font-mono tabular-nums text-sm font-semibold text-pink-100">
                {completedCount} / 4 Completed
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleMute}
              className="inline-flex items-center gap-2 rounded-full border border-pink-300/20 bg-pink-400/10 px-3.5 py-2 text-xs font-medium text-pink-100 hover:bg-pink-400/20 transition-colors min-h-[40px]"
            >
              {muted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-pink-300" />
                  <span>Sound Off</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-pink-300" />
                  <span>Sound On</span>
                </>
              )}
            </button>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-pink-950/60">
            <div
              className="h-full rounded-full bg-gradient-to-r from-pink-400 to-rose-300 transition-all duration-300"
              style={{ width: `${(completedCount / 4) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Game Selector Tabs */}
      <div
        role="tablist"
        aria-label="Mini games"
        className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4 rounded-2xl border border-pink-300/15 bg-[#110a10] p-1.5"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          const isDone = progress[tab.key];
          return (
            <button
              key={tab.key}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => {
                soundFx.tap(muted);
                setActiveTab(tab.key);
              }}
              className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors min-h-[44px] ${
                isActive
                  ? 'bg-pink-400/25 text-pink-50 border border-pink-300/35'
                  : 'text-pink-100/70 hover:text-pink-100 hover:bg-pink-400/10 border border-transparent'
              }`}
            >
              <span className="truncate">{tab.label}</span>
              {isDone && (
                <span
                  aria-label="Completed"
                  className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-pink-400 text-[#1a0a14]"
                >
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Game Container */}
      <div className="rounded-3xl border border-pink-300/18 bg-[#120b10]/95 p-5 sm:p-9 shadow-[0_18px_60px_-20px_rgba(244,114,182,0.2)]">
        {activeTab === 'trivia' && (
          <TriviaQuizGame
            content={content}
            muted={muted}
            completed={progress.trivia}
            onWin={() => onCompleteGame('trivia')}
          />
        )}
        {activeTab === 'datePuzzle' && (
          <DatePuzzleGame
            tiles={content.datePuzzleTiles}
            muted={muted}
            completed={progress.datePuzzle}
            onWin={() => onCompleteGame('datePuzzle')}
          />
        )}
        {activeTab === 'picturePuzzle' && (
          <PicturePuzzleGame
            muted={muted}
            completed={progress.picturePuzzle}
            onWin={() => onCompleteGame('picturePuzzle')}
          />
        )}
        {activeTab === 'secretWord' && (
          <SecretWordGame
            challenges={content.secretWords}
            muted={muted}
            completed={progress.secretWord}
            onWin={() => onCompleteGame('secretWord')}
          />
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   GAME 1: RELATIONSHIP TRIVIA QUIZ
   ============================================================================ */
const TriviaQuizGame: React.FC<{
  content: ScrapbookContent;
  muted: boolean;
  completed: boolean;
  onWin: () => void;
}> = ({ content, muted, completed, onWin }) => {
  const questions = content.triviaQuestions;
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = questions[index];

  const handleChoose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const isRight = optIdx === currentQ.correctIndex;
    if (isRight) {
      soundFx.correct(muted);
      setScore((s) => s + 1);
    } else {
      soundFx.wrong(muted);
    }
  };

  const handleNext = () => {
    soundFx.tap(muted);
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
      soundFx.victory(muted);
      launchRomanticConfetti('normal');
      onWin();
    }
  };

  const handleReset = () => {
    soundFx.tap(muted);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="py-6 text-center">
        <p className="text-3xl mb-3">🥹💗</p>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-pink-50">
          Trivia Complete!
        </h3>
        <p className="mt-2 font-mono tabular-nums text-sm text-pink-200">
          You scored {score} out of {questions.length}
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm text-pink-100/80">
          {score === questions.length
            ? '100%!! You really know every little piece of my heart, baby girl!'
            : 'Hehe, still the cutest girlfriend ever! Progress unlocked ♡'}
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-pink-300/30 bg-pink-400/15 px-5 py-2.5 text-sm font-medium text-pink-100 hover:bg-pink-400/25 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Play Again</span>
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-pink-200/80">
        <span className="font-mono tabular-nums">
          Question {index + 1} of {questions.length}
        </span>
        <span className="font-mono tabular-nums">
          Score: {score} {completed ? '· Cleared ✓' : ''}
        </span>
      </div>

      <h3 className="font-display text-xl sm:text-2xl font-medium text-pink-50">
        {currentQ.question}
      </h3>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {currentQ.options.map((opt, optIdx) => {
          const isPicked = selected === optIdx;
          const isCorrect = optIdx === currentQ.correctIndex;
          let btnClass =
            'border-pink-300/18 bg-[#191018] text-pink-100 hover:border-pink-300/40 hover:bg-[#211320]';

          if (selected !== null) {
            if (isCorrect) {
              btnClass = 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100';
            } else if (isPicked) {
              btnClass = 'border-rose-400/60 bg-rose-500/15 text-rose-100';
            } else {
              btnClass = 'border-pink-300/10 bg-[#140c13] text-pink-100/50';
            }
          }

          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleChoose(optIdx)}
              disabled={selected !== null}
              className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm sm:text-base font-medium transition-colors min-h-[48px] ${btnClass}`}
            >
              <span>{opt}</span>
              {selected !== null && isCorrect && (
                <span className="text-xs font-semibold text-emerald-300 ml-2">✓</span>
              )}
              {selected !== null && isPicked && !isCorrect && (
                <span className="text-xs font-semibold text-rose-300 ml-2">✕</span>
              )}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-pink-300/20 bg-pink-400/10 p-4">
          <p className="text-sm text-pink-100">{currentQ.reaction}</p>
          <button
            type="button"
            onClick={handleNext}
            className="shrink-0 rounded-full bg-pink-300 px-5 py-2 text-xs sm:text-sm font-semibold text-[#1a0a14] hover:bg-pink-200 transition-colors"
          >
            {index + 1 < questions.length ? 'Next Question →' : 'Finish Quiz 💗'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   GAME 2: DATE-ARRANGING PUZZLE
   ============================================================================ */
function shuffleNotSolved(items: DateTile[]): DateTile[] {
  const arr = [...items];
  for (let attempt = 0; attempt < 10; attempt++) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.some((tile, idx) => tile.correctOrder !== idx)) {
      return arr;
    }
  }
  return arr.reverse();
}

const DatePuzzleGame: React.FC<{
  tiles: DateTile[];
  muted: boolean;
  completed: boolean;
  onWin: () => void;
}> = ({ tiles, muted, completed, onWin }) => {
  const [order, setOrder] = useState<DateTile[]>(() => shuffleNotSolved(tiles));
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [solved, setSolved] = useState(false);

  const checkSolved = useCallback(
    (nextOrder: DateTile[]) => {
      const isDone = nextOrder.every((tile, idx) => tile.correctOrder === idx);
      if (isDone) {
        setSolved(true);
        soundFx.victory(muted);
        launchRomanticConfetti('normal');
        onWin();
      }
    },
    [muted, onWin]
  );

  const handleTileClick = (idx: number) => {
    if (solved) return;
    if (pickedIndex === null) {
      soundFx.tap(muted);
      setPickedIndex(idx);
      return;
    }
    if (pickedIndex === idx) {
      setPickedIndex(null);
      return;
    }

    const next = [...order];
    [next[pickedIndex], next[idx]] = [next[idx], next[pickedIndex]];
    setOrder(next);
    setPickedIndex(null);
    setMoves((m) => m + 1);
    soundFx.heartPop(muted);
    checkSolved(next);
  };

  const resetPuzzle = () => {
    soundFx.tap(muted);
    setOrder(shuffleNotSolved(tiles));
    setPickedIndex(null);
    setMoves(0);
    setSolved(false);
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-medium text-pink-50">
            Arrange Our Special Dates in Order
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-pink-100/75">
            Tap any two cards to swap them until our story reads chronologically from start to dream wedding.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono tabular-nums text-xs text-pink-200">
            Moves: {moves} {completed ? '· Cleared ✓' : ''}
          </span>
          <button
            type="button"
            onClick={resetPuzzle}
            className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/25 px-3.5 py-1.5 text-xs text-pink-100 hover:bg-pink-400/15 transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Reshuffle</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
        {order.map((tile, idx) => {
          const isPicked = pickedIndex === idx;
          const isInRightSpot = tile.correctOrder === idx;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => handleTileClick(idx)}
              className={`flex flex-col items-center justify-center rounded-2xl border p-4 text-center transition-all duration-150 min-h-[116px] ${
                isPicked
                  ? 'border-pink-300 bg-pink-400/25 scale-[1.03] shadow-[0_0_20px_rgba(244,114,182,0.3)]'
                  : isInRightSpot && solved
                  ? 'border-emerald-400/60 bg-emerald-500/15'
                  : isInRightSpot
                  ? 'border-pink-300/40 bg-[#1d101b]'
                  : 'border-pink-300/15 bg-[#160c15] hover:border-pink-300/35'
              }`}
            >
              <span className="font-mono text-[11px] text-pink-300/70">Slot {idx + 1}</span>
              <span className="mt-2 font-display text-lg font-semibold text-pink-50">
                {tile.label}
              </span>
              <span className="mt-1 text-xs text-pink-200/75">{tile.sublabel}</span>
              {isInRightSpot && (
                <span className="mt-2 text-[11px] text-pink-300">♡ Right spot</span>
              )}
            </button>
          );
        })}
      </div>

      {solved && (
        <div className="mt-6 rounded-2xl border border-pink-300/30 bg-pink-400/15 p-4 text-center">
          <p className="font-display text-lg text-pink-50">
            13 OCTOBER 2026 · 2:58 PM → OCTOBER 2036 💍💗
          </p>
          <p className="mt-1 text-xs sm:text-sm text-pink-100/85">
            Every milestone right where it belongs! You solved it in {moves} moves.
          </p>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   GAME 3: CUTE 3x3 PICTURE PUZZLE
   ============================================================================ */
function createSolvableSlidingBoard(): number[] {
  // Start from solved [0,1,2,3,4,5,6,7,8] where 8 is blank, make 60 valid random moves
  const board = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  let blank = 8;
  let prevBlank = -1;

  for (let step = 0; step < 65; step++) {
    const r = Math.floor(blank / 3);
    const c = blank % 3;
    const neighbors: number[] = [];
    if (r > 0) neighbors.push(blank - 3);
    if (r < 2) neighbors.push(blank + 3);
    if (c > 0) neighbors.push(blank - 1);
    if (c < 2) neighbors.push(blank + 1);

    const filtered = neighbors.filter((n) => n !== prevBlank);
    const pick = filtered[Math.floor(Math.random() * filtered.length)];
    [board[blank], board[pick]] = [board[pick], board[blank]];
    prevBlank = blank;
    blank = pick;
  }

  // Ensure not accidentally already solved
  if (board.every((val, idx) => val === idx)) {
    [board[7], board[8]] = [board[8], board[7]];
  }
  return board;
}

const PicturePuzzleGame: React.FC<{
  muted: boolean;
  completed: boolean;
  onWin: () => void;
}> = ({ muted, completed, onWin }) => {
  const [board, setBoard] = useState<number[]>(() => createSolvableSlidingBoard());
  const [moves, setMoves] = useState(0);
  const [solved, setSolved] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const isAdjacent = (a: number, b: number) => {
    const ar = Math.floor(a / 3);
    const ac = a % 3;
    const br = Math.floor(b / 3);
    const bc = b % 3;
    return Math.abs(ar - br) + Math.abs(ac - bc) === 1;
  };

  const handleTileClick = (idx: number) => {
    if (solved) return;
    const blankIdx = board.indexOf(8);
    if (!isAdjacent(idx, blankIdx)) return;

    const next = [...board];
    [next[idx], next[blankIdx]] = [next[blankIdx], next[idx]];
    setBoard(next);
    setMoves((m) => m + 1);
    soundFx.tap(muted);

    if (next.every((val, pos) => val === pos)) {
      setSolved(true);
      soundFx.victory(muted);
      launchRomanticConfetti('normal');
      onWin();
    }
  };

  const handleReset = () => {
    soundFx.tap(muted);
    setBoard(createSolvableSlidingBoard());
    setMoves(0);
    setSolved(false);
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-medium text-pink-50">
            Cute Picture Sliding Puzzle
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-pink-100/75">
            Slide the pieces to bring our two teddy bears back together!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono tabular-nums text-xs text-pink-200 mr-1">
            Moves: {moves} {completed ? '· Cleared ✓' : ''}
          </span>
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/25 px-3 py-1.5 text-xs text-pink-100 hover:bg-pink-400/15 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showPreview ? 'Hide Peek' : 'Peek Picture'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/25 px-3 py-1.5 text-xs text-pink-100 hover:bg-pink-400/15 transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-center">
        {/* 3x3 Sliding Grid */}
        <div className="grid w-full max-w-[330px] aspect-square grid-cols-3 gap-1.5 rounded-2xl border border-pink-300/25 bg-[#0b060a] p-2 shadow-inner">
          {board.map((tileValue, gridIndex) => {
            const blankIndex = board.indexOf(8);
            const movable = isAdjacent(gridIndex, blankIndex) && !solved;

            if (tileValue === 8 && !solved) {
              return (
                <div
                  key={`blank-${gridIndex}`}
                  className="flex items-center justify-center rounded-lg border border-dashed border-pink-300/20 bg-pink-950/20 text-xs text-pink-300/40"
                >
                  ♡
                </div>
              );
            }

            const origRow = Math.floor(tileValue / 3);
            const origCol = tileValue % 3;

            return (
              <button
                key={`tile-${tileValue}`}
                type="button"
                onClick={() => handleTileClick(gridIndex)}
                disabled={!movable}
                aria-label={`Puzzle piece ${tileValue + 1}`}
                className={`relative overflow-hidden rounded-lg border transition-transform duration-150 ${
                  movable
                    ? 'border-pink-300/55 cursor-pointer hover:scale-[0.98] ring-1 ring-pink-300/20'
                    : 'border-pink-300/15 cursor-default'
                }`}
              >
                <div className="relative h-full w-full overflow-hidden">
                  <div
                    className="absolute"
                    style={{
                      width: '300%',
                      height: '300%',
                      left: `${-origCol * 100}%`,
                      top: `${-origRow * 100}%`,
                    }}
                  >
                    <TeddyCoupleArtwork className="h-full w-full" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Peek Preview */}
        {showPreview && (
          <div className="w-full max-w-[200px] rounded-2xl border border-pink-300/20 bg-[#170e16] p-3 text-center">
            <p className="mb-2 text-xs text-pink-200/80">Target Picture</p>
            <div className="aspect-square w-full overflow-hidden rounded-xl">
              <TeddyCoupleArtwork className="h-full w-full" />
            </div>
          </div>
        )}
      </div>

      {solved && (
        <div className="mt-6 rounded-2xl border border-pink-300/30 bg-pink-400/15 p-4 text-center">
          <p className="font-display text-lg text-pink-50">
            Picture Complete!! 📸💗
          </p>
          <p className="mt-1 text-xs sm:text-sm text-pink-100/85">
            Solved cleanly in {moves} moves!
          </p>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   GAME 4: SECRET-WORD GUESSING GAME
   ============================================================================ */
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const MAX_LIVES = 6;

const SecretWordGame: React.FC<{
  challenges: ScrapbookContent['secretWords'];
  muted: boolean;
  completed: boolean;
  onWin: () => void;
}> = ({ challenges, muted, completed, onWin }) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  const challenge = challenges[roundIdx] ?? challenges[0];
  const targetWord = challenge.word.toUpperCase().replace(/[^A-Z]/g, '');

  const wrongGuesses = guessedLetters.filter((l) => !targetWord.includes(l));
  const livesLeft = Math.max(0, MAX_LIVES - wrongGuesses.length);
  const isWordSolved = targetWord
    .split('')
    .every((ch) => guessedLetters.includes(ch));
  const isRoundLost = livesLeft === 0 && !isWordSolved;

  const guessLetter = useCallback(
    (letter: string) => {
      if (isWordSolved || isRoundLost) return;
      if (guessedLetters.includes(letter)) return;

      const next = [...guessedLetters, letter];
      setGuessedLetters(next);

      if (targetWord.includes(letter)) {
        soundFx.heartPop(muted);
        const nowSolved = targetWord.split('').every((ch) => next.includes(ch));
        if (nowSolved) {
          soundFx.victory(muted);
          launchRomanticConfetti('normal');
          onWin();
        }
      } else {
        soundFx.wrong(muted);
      }
    },
    [guessedLetters, isRoundLost, isWordSolved, muted, onWin, targetWord]
  );

  // Physical keyboard support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      const key = e.key.toUpperCase();
      if (/^[A-Z]$/.test(key)) {
        guessLetter(key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guessLetter]);

  const handleNextOrRetry = (nextRound?: number) => {
    soundFx.tap(muted);
    if (typeof nextRound === 'number') {
      setRoundIdx(nextRound % challenges.length);
    }
    setGuessedLetters([]);
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-medium text-pink-50">
            Guess My Secret Word
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-pink-100/75">
            Hint: {challenge.hint}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="font-mono tabular-nums text-pink-200">
            Word {roundIdx + 1} / {challenges.length} {completed ? '· Cleared ✓' : ''}
          </span>
          <div className="flex items-center gap-1" aria-label={`${livesLeft} hearts remaining`}>
            {Array.from({ length: MAX_LIVES }).map((_, i) => (
              <span
                key={i}
                className={`text-sm transition-opacity ${
                  i < livesLeft ? 'opacity-100' : 'opacity-20'
                }`}
              >
                💗
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Letter Boxes */}
      <div className="my-7 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {targetWord.split('').map((char, idx) => {
          const revealed = guessedLetters.includes(char) || isRoundLost;
          return (
            <div
              key={`${char}-${idx}`}
              className={`flex h-12 w-10 sm:h-14 sm:w-12 items-center justify-center rounded-xl border font-mono text-xl sm:text-2xl font-bold transition-colors ${
                revealed
                  ? isRoundLost && !guessedLetters.includes(char)
                    ? 'border-rose-400/50 bg-rose-500/15 text-rose-200'
                    : 'border-pink-300/50 bg-pink-400/20 text-pink-50'
                  : 'border-pink-300/20 bg-[#180e16] text-transparent'
              }`}
            >
              {revealed ? char : '_'}
            </div>
          );
        })}
      </div>

      {/* Result Banner */}
      {(isWordSolved || isRoundLost) && (
        <div
          className={`mb-6 rounded-2xl border p-4 text-center ${
            isWordSolved
              ? 'border-pink-300/35 bg-pink-400/15'
              : 'border-rose-300/30 bg-rose-500/15'
          }`}
        >
          <p className="font-display text-lg text-pink-50">
            {isWordSolved ? challenge.sweetNote : `Aww, the secret word was ${targetWord}!`}
          </p>
          <div className="mt-3 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => handleNextOrRetry()}
              className="rounded-full border border-pink-300/30 px-4 py-1.5 text-xs font-medium text-pink-100 hover:bg-pink-400/20"
            >
              Retry Word
            </button>
            <button
              type="button"
              onClick={() => handleNextOrRetry(roundIdx + 1)}
              className="rounded-full bg-pink-300 px-4 py-1.5 text-xs font-semibold text-[#1a0a14] hover:bg-pink-200"
            >
              Next Secret Word →
            </button>
          </div>
        </div>
      )}

      {/* A-Z On-screen Keyboard */}
      <div className="mx-auto flex max-w-xl flex-wrap justify-center gap-1.5 sm:gap-2">
        {ALPHABET.map((letter) => {
          const isUsed = guessedLetters.includes(letter);
          const isHit = isUsed && targetWord.includes(letter);
          const isMiss = isUsed && !targetWord.includes(letter);

          return (
            <button
              key={letter}
              type="button"
              disabled={isUsed || isWordSolved || isRoundLost}
              onClick={() => guessLetter(letter)}
              className={`h-10 w-9 sm:h-11 sm:w-10 rounded-lg border font-mono text-sm font-semibold transition-colors ${
                isHit
                  ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-100'
                  : isMiss
                  ? 'border-pink-300/10 bg-[#10090f] text-pink-100/25'
                  : 'border-pink-300/20 bg-[#1a1019] text-pink-100 hover:border-pink-300/45 hover:bg-pink-400/20'
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>
    </div>
  );
};
