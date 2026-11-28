export interface MemorySlot {
  id: number;
  imageDataUrl: string | null;
  caption: string;
  dateLabel: string;
}

export interface CutieCardItem {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  secretNote: string;
}

export interface TriviaQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  reaction: string;
}

export interface DateTile {
  id: string;
  label: string;
  sublabel: string;
  correctOrder: number;
}

export interface SecretWordChallenge {
  id: string;
  word: string;
  hint: string;
  sweetNote: string;
}

export interface OpenWhenLetter {
  id: string;
  emoji: string;
  prompt: string;
  salutation: string;
  body: string;
  signoff: string;
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  emoji: string;
  note: string;
}

export interface GateQuestion {
  id: string;
  numberLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  correctMessage: string;
  wrongMessage: string;
}

export interface ScrapbookContent {
  siteTitle: string;
  coupleNames: string;
  welcomeHeading: string;
  welcomeText: string;
  welcomeButton: string;
  beginningDate: string;
  beginningTime: string;
  beginningHeading: string;
  beginningText: string;
  memoriesHeading: string;
  memoriesSubtext: string;
  justMeHeading: string;
  justMeText: string;
  cutieCards: CutieCardItem[];
  triviaQuestions: TriviaQuestion[];
  datePuzzleTiles: DateTile[];
  secretWords: SecretWordChallenge[];
  rewardText: string;
  futureBadge: string;
  futureMonthYear: string;
  futureText: string;
  timeline: TimelineItem[];
  openWhenLetters: OpenWhenLetter[];
  songSectionTitle: string;
  customSongTitle: string;
  customSongSubtitle: string;
  finalLetterHeading: string;
  finalLetterText: string;
}

export interface GameProgress {
  trivia: boolean;
  datePuzzle: boolean;
  picturePuzzle: boolean;
  secretWord: boolean;
  rewardClaimed: boolean;
}

export interface StoredSong {
  dataUrl: string;
  fileName: string;
}
