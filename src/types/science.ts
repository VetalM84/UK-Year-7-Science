export type LanguageMode = 'EN_RU' | 'EN_HINTS' | 'EN_ONLY';

export type SubjectName =
  | 'Working Scientifically'
  | 'Biology'
  | 'Chemistry'
  | 'Physics';

export type TermId = 'Term 1' | 'Term 2' | 'Term 3';

export type TabId = 'roadmap' | 'flashcards' | 'lab' | 'quiz' | 'study';

export type CardStatus = 'mastered' | 'practice';

export interface VocabItem {
  en: string;
  ru: string;
}

export interface Topic {
  id: string;
  term: TermId;
  subject: SubjectName;
  titleEN: string;
  titleRU: string;
  conceptEN: string;
  conceptRU: string;
  practicalsEN: string;
  practicalsRU: string;
  vocab: VocabItem[];
}

export interface Flashcard {
  id: string;
  topicId: string;
  en: string;
  ru: string;
  defEN: string;
  defRU: string;
}

export interface QuizOption {
  en: string;
  ru: string;
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  command: 'Describe' | 'Explain' | 'Compare' | 'State / Calculate';
  qEN: string;
  qRU: string;
  options: QuizOption[];
  correct: number;
  expEN: string;
  expRU: string;
}

export interface CommandWordGuide {
  word: string;
  ru: string;
  color: string;
  ruleEN: string;
  ruleRU: string;
  exampleEN: string;
  exampleRU: string;
}

export interface OrganelleInfo {
  id: string;
  nameEN: string;
  nameRU: string;
  inAnimal: boolean;
  inPlant: boolean;
  color: string;
  fnEN: string;
  fnRU: string;
}

export interface PhLiquid {
  nameEN: string;
  nameRU: string;
  ph: number;
  color: string;
  typeEN: string;
  typeRU: string;
}

export interface QuizScore {
  best: number;
  total: number;
}

export interface StudyWeekState {
  day1: boolean;
  day2: boolean;
  day3: boolean;
  streak: number;
  bonusClaimed: boolean;
}

export interface ProgressState {
  langMode: LanguageMode;
  xp: number;
  completedTopics: string[];
  cardMastery: Record<string, CardStatus>;
  quizScores: Record<string, QuizScore>;
  studyWeek: StudyWeekState;
}
