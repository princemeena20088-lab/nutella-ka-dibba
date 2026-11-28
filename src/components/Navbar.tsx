import React, { useRef, useState } from 'react';
import { Lock, Menu, X } from 'lucide-react';

export interface PageMeta {
  index: number;
  navLabel: string;
  fullTitle: string;
}

export const SCRAPBOOK_PAGES: PageMeta[] = [
  { index: 0, navLabel: 'Welcome', fullTitle: 'Welcome' },
  { index: 1, navLabel: 'Beginning', fullTitle: 'Our Beginning & Just Me' },
  { index: 2, navLabel: 'Memories', fullTitle: 'Our Memories' },
  { index: 3, navLabel: 'Cutie Cards', fullTitle: 'Cutie Cards' },
  { index: 4, navLabel: 'Games', fullTitle: "Baby's Game Zone & Reward" },
  { index: 5, navLabel: '2036', fullTitle: 'October 2036' },
  { index: 6, navLabel: 'Letters', fullTitle: 'Open When & Final Letter' },
];

interface NavbarProps {
  currentPage: number;
  maxUnlockedPage: number;
  onSelectPage: (index: number) => void;
  onTriggerEasterEgg?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  maxUnlockedPage,
  onSelectPage,
  onTriggerEasterEgg,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);

  const handleBrandClick = () => {
    onSelectPage(0);
    tapCountRef.current += 1;
    if (tapTimerRef.current) {
      window.clearTimeout(tapTimerRef.current);
    }
    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0;
      onTriggerEasterEgg?.();
      return;
    }
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 1400);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-pink-300/12 bg-[#090609]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-3">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={handleBrandClick}
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-pink-100 hover:text-pink-200 transition-colors whitespace-nowrap shrink-0 text-left"
        >
          Priyansh &amp; Ishika ♡
        </button>

        {/* Zone 2: Unlocked Page Switcher */}
        <nav
          aria-label="Primary page navigation"
          className="hidden lg:flex items-center gap-4 text-xs sm:text-sm font-medium"
        >
          {SCRAPBOOK_PAGES.slice(1).map((page) => {
            const isUnlocked = page.index <= maxUnlockedPage;
            const isCurrent = currentPage === page.index;
            return (
              <button
                key={page.index}
                type="button"
                disabled={!isUnlocked}
                onClick={() => onSelectPage(page.index)}
                title={
                  isUnlocked
                    ? `Go to ${page.fullTitle}`
                    : 'Answer the question to unlock this page'
                }
                className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 ${
                  isCurrent
                    ? 'text-pink-200 underline underline-offset-4'
                    : isUnlocked
                    ? 'text-pink-100/75 hover:text-pink-200'
                    : 'text-pink-100/30 cursor-not-allowed'
                }`}
              >
                <span>{page.navLabel}</span>
                {!isUnlocked && <Lock className="w-3 h-3 opacity-60" />}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0 lg:hidden">
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-full border border-pink-300/20 p-2 text-pink-100 hover:bg-pink-400/15 transition-colors min-h-[40px] min-w-[40px]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile page navigation"
          className="lg:hidden border-t border-pink-300/10 bg-[#120b10]/95 px-4 py-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm"
        >
          {SCRAPBOOK_PAGES.map((page) => {
            const isUnlocked = page.index <= maxUnlockedPage;
            const isCurrent = currentPage === page.index;
            return (
              <button
                key={page.index}
                type="button"
                disabled={!isUnlocked}
                onClick={() => {
                  onSelectPage(page.index);
                  setMobileOpen(false);
                }}
                className={`inline-flex items-center gap-1 py-1.5 whitespace-nowrap ${
                  isCurrent
                    ? 'text-pink-200 font-semibold underline underline-offset-4'
                    : isUnlocked
                    ? 'text-pink-100/80 hover:text-pink-200'
                    : 'text-pink-100/30 cursor-not-allowed'
                }`}
              >
                <span>{page.navLabel}</span>
                {!isUnlocked && <Lock className="w-3 h-3" />}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
