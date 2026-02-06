
export enum AppView {
  HOME = 'HOME',
  ALPHABET = 'ALPHABET',
  VOCABULARY = 'VOCABULARY',
  GRAMMAR = 'GRAMMAR',
  AI_TUTOR = 'AI_TUTOR',
  LEVELS = 'LEVELS',
  CULTURE = 'CULTURE'
}

export interface TurkishLetter {
  char: string;
  pronunciation: string;
  example: string;
  exampleTranslation: string;
}

export interface VocabularyCategory {
  id: string;
  title: string;
  icon: string;
  words: { tr: string; ar: string; pron: string }[];
}

export interface Progress {
  xp: number;
  level: string;
  completedLessons: string[];
}
