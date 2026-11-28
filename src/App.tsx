import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Lock, X } from 'lucide-react';
import {
  DEFAULT_MEMORIES,
  DEFAULT_UPLOADED_SONG,
  GATE_QUESTIONS,
} from './data/defaultContent';
import { GameProgress, MemorySlot, ScrapbookContent, StoredSong } from './types/scrapbook';
import {
  loadContent,
  loadMaxUnlockedPage,
  loadMemories,
  loadProgress,
  loadSong,
  saveContent,
  saveMaxUnlockedPage,
  saveMemorySlot,
  saveProgress,
  saveSong,
} from './utils/storage';
import { soundFx } from './utils/soundFx';
import {
  AmbientPetalsAndHearts,
  CursorSparkles,
  LoadingCurtain,
} from './components/Atmosphere';
import { Navbar, SCRAPBOOK_PAGES } from './components/Navbar';
import { HeroWelcome } from './components/HeroWelcome';
import { OurBeginning } from './components/OurBeginning';
import { MemoriesGallery } from './components/MemoriesGallery';
import { JustMeSection } from './components/JustMeSection';
import { CutieCards } from './components/CutieCards';
import { GameZone } from './components/GameZone';
import { SpecialReward } from './components/SpecialReward';
import { Future2036 } from './components/Future2036';
import { OpenWhenLetters } from './components/OpenWhenLetters';
import { MusicPlayer } from './components/MusicPlayer';
import { FinalLetter } from './components/FinalLetter';
import { QuestionGate } from './components/QuestionGate';
import { PersonalLoveMessage } from './components/PersonalLoveMessage';
import { CuteSurprises } from './components/CuteSurprises';
import { SitePasswordGate } from './components/SitePasswordGate';
import { launchRomanticConfetti } from './utils/confetti';

export default function App() {
  const [content, setContent] = useState<ScrapbookContent>(() => loadContent());
  const [memories, setMemories] = useState<MemorySlot[]>(DEFAULT_MEMORIES);
  const [song, setSong] = useState<StoredSong | null>(DEFAULT_UPLOADED_SONG);
  const [progress, setProgress] = useState<GameProgress>(() => loadProgress());
  const [isSiteUnlocked, setIsSiteUnlocked] = useState(false);
  const [muted, setMuted] = useState(false);
  const [easterEggOpen, setEasterEggOpen] = useState(false);

  // Page-by-page unlocking state (Pages 0..6, separated by 6 Questions)
  const [currentPage, setCurrentPage] = useState(0);
  const [maxUnlockedPage, setMaxUnlockedPage] = useState<number>(() =>
    loadMaxUnlockedPage()
  );
  const questionGateRef = useRef<HTMLDivElement | null>(null);

  // Load persisted photos & audio from IndexedDB
  useEffect(() => {
    loadMemories().then((loaded) => setMemories(loaded));
    loadSong().then((loadedSong) => setSong(loadedSong));
  }, []);

  const handleUpdateContent = (next: ScrapbookContent) => {
    setContent(next);
    saveContent(next);
  };

  const handleUpdateMemorySlot = (updatedSlot: MemorySlot) => {
    setMemories((prev) =>
      prev.map((slot) => (slot.id === updatedSlot.id ? updatedSlot : slot))
    );
    saveMemorySlot(updatedSlot);
  };

  const handleSaveSong = (nextSong: StoredSong | null) => {
    setSong(nextSong);
    saveSong(nextSong);
  };

  const handleCompleteGame = (gameKey: keyof Omit<GameProgress, 'rewardClaimed'>) => {
    setProgress((prev) => {
      if (prev[gameKey]) return prev;
      const next = { ...prev, [gameKey]: true };
      saveProgress(next);
      return next;
    });
  };

  const handleClaimReward = () => {
    setProgress((prev) => {
      if (prev.rewardClaimed) return prev;
      const next = { ...prev, rewardClaimed: true };
      saveProgress(next);
      return next;
    });
  };

  const goToPage = (pageIndex: number) => {
    if (pageIndex < 0 || pageIndex >= SCRAPBOOK_PAGES.length) return;
    if (pageIndex > maxUnlockedPage) return;
    soundFx.tap(muted);
    setCurrentPage(pageIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnlockNext = (gateIndex: number) => {
    const nextPage = gateIndex + 1;
    if (nextPage > maxUnlockedPage) {
      setMaxUnlockedPage(nextPage);
      saveMaxUnlockedPage(nextPage);
    }
  };

  const handleAdvanceFromGate = (gateIndex: number) => {
    const nextPage = gateIndex + 1;
    const updatedMax = Math.max(maxUnlockedPage, nextPage);
    if (updatedMax !== maxUnlockedPage) {
      setMaxUnlockedPage(updatedMax);
      saveMaxUnlockedPage(updatedMax);
    }
    soundFx.heartPop(muted);
    setCurrentPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeGateQuestion =
    currentPage < GATE_QUESTIONS.length ? GATE_QUESTIONS[currentPage] : null;
  const nextPageMeta =
    currentPage + 1 < SCRAPBOOK_PAGES.length
      ? SCRAPBOOK_PAGES[currentPage + 1]
      : null;

  if (!isSiteUnlocked) {
    return (
      <SitePasswordGate
        onUnlock={() => {
          setCurrentPage(0);
          setIsSiteUnlocked(true);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-[#090609] text-[#fdf2f8] pb-24">
      <LoadingCurtain />
      <AmbientPetalsAndHearts />
      <CursorSparkles />

      <Navbar
        currentPage={currentPage}
        maxUnlockedPage={maxUnlockedPage}
        onSelectPage={goToPage}
        onTriggerEasterEgg={() => {
          soundFx.giftOpen(muted);
          launchRomanticConfetti('normal');
          setEasterEggOpen(true);
        }}
      />

      {/* Page Progress Stepper Strip */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-pink-300/15 bg-[#120b10]/85 px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2">
            {currentPage > 0 && (
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                className="inline-flex items-center gap-1 rounded-full border border-pink-300/20 px-3 py-1 text-pink-200 hover:bg-pink-400/15 transition-colors"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Previous</span>
              </button>
            )}
            <span className="font-mono text-pink-200/85">
              Page {currentPage + 1} / {SCRAPBOOK_PAGES.length} ·{' '}
              <span className="text-pink-100 font-semibold">
                {SCRAPBOOK_PAGES[currentPage].fullTitle}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {SCRAPBOOK_PAGES.map((p) => {
              const unlocked = p.index <= maxUnlockedPage;
              const active = p.index === currentPage;
              return (
                <button
                  key={p.index}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => goToPage(p.index)}
                  title={unlocked ? p.fullTitle : 'Locked'}
                  aria-label={`Page ${p.index + 1}: ${p.fullTitle}`}
                  className={`flex h-6 min-w-[24px] items-center justify-center rounded-full px-1.5 font-mono text-[10px] transition-colors ${
                    active
                      ? 'bg-pink-300 text-[#1a0a14] font-bold'
                      : unlocked
                      ? 'bg-pink-400/20 text-pink-100 hover:bg-pink-400/35'
                      : 'bg-pink-950/50 text-pink-300/35 cursor-not-allowed'
                  }`}
                >
                  {unlocked ? p.index + 1 : <Lock className="w-2.5 h-2.5" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Screen Single Page View with Smooth Transitions */}
      <main className="relative z-10 min-h-[calc(100vh-180px)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`page-${currentPage}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === 0 && (
              <HeroWelcome
                content={content}
                onStartClick={() => {
                  soundFx.heartPop(muted);
                  questionGateRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
              />
            )}

            {currentPage === 1 && (
              <div>
                <OurBeginning
                  content={content}
                  onRevealEasterEgg={() => {
                    soundFx.giftOpen(muted);
                    launchRomanticConfetti('normal');
                    setEasterEggOpen(true);
                  }}
                />
                <JustMeSection content={content} />
                <PersonalLoveMessage />
              </div>
            )}

            {currentPage === 2 && (
              <MemoriesGallery
                content={content}
                memories={memories}
                onUpdateSlot={handleUpdateMemorySlot}
                onSoundTap={() => soundFx.heartPop(muted)}
              />
            )}

            {currentPage === 3 && (
              <CutieCards
                content={content}
                onCardClick={() => soundFx.heartPop(muted)}
              />
            )}

            {currentPage === 4 && (
              <div>
                <GameZone
                  content={content}
                  progress={progress}
                  muted={muted}
                  onToggleMute={() => setMuted((m) => !m)}
                  onCompleteGame={handleCompleteGame}
                />
                <SpecialReward
                  content={content}
                  progress={progress}
                  muted={muted}
                  onClaimReward={handleClaimReward}
                />
              </div>
            )}

            {currentPage === 5 && <Future2036 content={content} />}

            {currentPage === 6 && (
              <div>
                <OpenWhenLetters
                  content={content}
                  onOpenLetter={() => soundFx.heartPop(muted)}
                />
                <FinalLetter
                  content={content}
                  onBackToStart={() => goToPage(0)}
                />
              </div>
            )}

            {/* Question-Based Page Unlocking Card Between Pages */}
            {activeGateQuestion && nextPageMeta && (
              <div ref={questionGateRef}>
                <QuestionGate
                  questionData={activeGateQuestion}
                  questionIndex={currentPage}
                  totalQuestions={GATE_QUESTIONS.length}
                  isAlreadySolved={maxUnlockedPage > currentPage}
                  muted={muted}
                  onSolved={() => handleUnlockNext(currentPage)}
                  onNextPage={() => handleAdvanceFromGate(currentPage)}
                  nextPageLabel={nextPageMeta.navLabel}
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Hidden Easter Egg Secret Note Modal */}
      <AnimatePresence>
        {easterEggOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEasterEggOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-pink-300/45 bg-gradient-to-b from-[#231120] to-[#120a11] p-7 text-center text-pink-50 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setEasterEggOpen(false)}
                aria-label="Close secret note"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-pink-400/20 text-pink-100 hover:bg-pink-400/35"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-2xl mb-2">🥹✨💗</p>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-300">
                Secret Easter Egg Found!
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-pink-50">
                Hehe, You Found My Hidden Note!!
              </h3>
              <p className="mt-4 whitespace-pre-line text-sm sm:text-base leading-relaxed text-pink-100/90">
                {`Psst, Ishika... even in all the little hidden corners of this website, every single thing leads right back to you.

2:58 PM was just the first second of our forever. I love you beyond words, my future Mrs. Priyansh! 💍🧸💋`}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Small Cute Surprises */}
      <CuteSurprises muted={muted} />

      {/* Persistent Music Player Accessible Across All Pages */}
      <MusicPlayer
        content={content}
        song={song}
        onSaveSong={handleSaveSong}
        onUpdateSongMeta={(title, subtitle) =>
          handleUpdateContent({
            ...content,
            customSongTitle: title,
            customSongSubtitle: subtitle,
          })
        }
      />
    </div>
  );
}
