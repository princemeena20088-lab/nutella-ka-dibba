import {
  DEFAULT_CONTENT,
  DEFAULT_MEMORIES,
  DEFAULT_UPLOADED_SONG,
} from '../data/defaultContent';
import { GameProgress, MemorySlot, ScrapbookContent, StoredSong } from '../types/scrapbook';

const CONTENT_STORAGE_KEY = 'priyansh_ishika_scrapbook_content_v1';
const PROGRESS_STORAGE_KEY = 'priyansh_ishika_game_progress_v1';
const UNLOCKED_PAGE_STORAGE_KEY = 'priyansh_ishika_unlocked_page_v1';
const IDB_NAME = 'DecadeToForeverMediaDB';
const IDB_VERSION = 1;
const STORE_MEMORIES = 'memories';
const STORE_SONG = 'song';

export const DEFAULT_PROGRESS: GameProgress = {
  trivia: false,
  datePuzzle: false,
  picturePuzzle: false,
  secretWord: false,
  rewardClaimed: false,
};

function openMediaDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(IDB_NAME, IDB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_MEMORIES)) {
        db.createObjectStore(STORE_MEMORIES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_SONG)) {
        db.createObjectStore(STORE_SONG, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function loadContent(): ScrapbookContent {
  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return DEFAULT_CONTENT;
    const parsed = JSON.parse(raw) as Partial<ScrapbookContent>;

    const defaultSadLetter = DEFAULT_CONTENT.openWhenLetters.find((l) => l.id === 'sad');
    // Ensure birthday letter is never retained and sad letter uses the updated message
    const cleanedLetters = (
      parsed.openWhenLetters?.length
        ? parsed.openWhenLetters
        : DEFAULT_CONTENT.openWhenLetters
    )
      .filter((l) => l.id !== 'birthday' && !l.prompt.toLowerCase().includes('birthday'))
      .map((l) => (l.id === 'sad' && defaultSadLetter ? defaultSadLetter : l));

    return {
      ...DEFAULT_CONTENT,
      ...parsed,
      // Keep updated song title/subtitle if still set to old placeholder
      customSongTitle:
        !parsed.customSongTitle || parsed.customSongTitle === 'Our Special Melody'
          ? DEFAULT_CONTENT.customSongTitle
          : parsed.customSongTitle,
      customSongSubtitle:
        !parsed.customSongSubtitle ||
        parsed.customSongSubtitle === 'Upload the song that belongs only to us'
          ? DEFAULT_CONTENT.customSongSubtitle
          : parsed.customSongSubtitle,
      cutieCards: parsed.cutieCards?.length ? parsed.cutieCards : DEFAULT_CONTENT.cutieCards,
      triviaQuestions: parsed.triviaQuestions?.length
        ? parsed.triviaQuestions
        : DEFAULT_CONTENT.triviaQuestions,
      datePuzzleTiles: parsed.datePuzzleTiles?.length
        ? parsed.datePuzzleTiles
        : DEFAULT_CONTENT.datePuzzleTiles,
      secretWords: parsed.secretWords?.length ? parsed.secretWords : DEFAULT_CONTENT.secretWords,
      timeline: parsed.timeline?.length ? parsed.timeline : DEFAULT_CONTENT.timeline,
      openWhenLetters: cleanedLetters.length ? cleanedLetters : DEFAULT_CONTENT.openWhenLetters,
    };
  } catch {
    return DEFAULT_CONTENT;
  }
}

export function saveContent(content: ScrapbookContent): void {
  try {
    localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function loadProgress(): GameProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: GameProgress): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadMaxUnlockedPage(): number {
  try {
    const raw = localStorage.getItem(UNLOCKED_PAGE_STORAGE_KEY);
    const num = raw ? Number(raw) : 0;
    return Number.isFinite(num) && num >= 0 && num <= 6 ? num : 0;
  } catch {
    return 0;
  }
}

export function saveMaxUnlockedPage(pageIdx: number): void {
  try {
    localStorage.setItem(UNLOCKED_PAGE_STORAGE_KEY, String(pageIdx));
  } catch {
    // Ignore storage quota errors
  }
}

export async function loadMemories(): Promise<MemorySlot[]> {
  try {
    const db = await openMediaDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_MEMORIES, 'readonly');
      const store = tx.objectStore(STORE_MEMORIES);
      const req = store.getAll();
      req.onsuccess = () => {
        const stored = (req.result as MemorySlot[]) || [];
        if (!stored.length) {
          resolve(DEFAULT_MEMORIES);
          return;
        }
        const merged = DEFAULT_MEMORIES.map((def) => {
          const found = stored.find((s) => s.id === def.id);
          if (!found) return def;
          return {
            ...def,
            ...found,
            // Fill empty slots with the uploaded default photographs
            imageDataUrl: found.imageDataUrl ?? def.imageDataUrl,
          };
        });
        resolve(merged.slice(0, 5));
      };
      req.onerror = () => resolve(DEFAULT_MEMORIES);
    });
  } catch {
    return DEFAULT_MEMORIES;
  }
}

export async function saveMemorySlot(slot: MemorySlot): Promise<void> {
  try {
    const db = await openMediaDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_MEMORIES, 'readwrite');
      tx.objectStore(STORE_MEMORIES).put(slot);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Graceful fallback if IndexedDB disabled
  }
}

export async function loadSong(): Promise<StoredSong | null> {
  try {
    const db = await openMediaDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_SONG, 'readonly');
      const req = tx.objectStore(STORE_SONG).get('our_song');
      req.onsuccess = () => {
        if (req.result && req.result.dataUrl) {
          resolve({ dataUrl: req.result.dataUrl, fileName: req.result.fileName });
        } else {
          resolve(DEFAULT_UPLOADED_SONG);
        }
      };
      req.onerror = () => resolve(DEFAULT_UPLOADED_SONG);
    });
  } catch {
    return DEFAULT_UPLOADED_SONG;
  }
}

export async function saveSong(song: StoredSong | null): Promise<void> {
  try {
    const db = await openMediaDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_SONG, 'readwrite');
      const store = tx.objectStore(STORE_SONG);
      if (song) {
        store.put({ key: 'our_song', ...song });
      } else {
        store.delete('our_song');
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore errors
  }
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
