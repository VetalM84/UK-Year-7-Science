export type LanguageMode = 'EN_RU' | 'EN_HINTS' | 'EN_ONLY';

export type SubjectName =
  | 'Working Scientifically'
  | 'Biology'
  | 'Chemistry'
  | 'Physics';

export type TermId = 'Term 1' | 'Term 2' | 'Term 3';

export type LessonTabId =
  | 'concept'
  | 'lab'
  | 'formulas'
  | 'practical'
  | 'glossary'
  | 'exam';

export type UnitId =
  | 'ws1'
  | 'b1'
  | 'c1'
  | 'p1'
  | 'b2'
  | 'b3'
  | 'c2'
  | 'p2'
  | 'b4'
  | 'c3'
  | 'c4'
  | 'p3';

export interface BiString {
  en: string;
  ru: string;
}

export interface ConceptParagraph {
  headingEN: string;
  headingRU: string;
  bodyEN: string;
  bodyRU: string;
  exampleEN?: string;
  exampleRU?: string;
}

export interface MisconceptionAlert {
  wrongIdeaEN: string;
  wrongIdeaRU: string;
  correctionEN: string;
  correctionRU: string;
}

export interface FormulaCardItem {
  nameEN: string;
  nameRU: string;
  equation: string;
  unitsEN: string;
  unitsRU: string;
  conversionNoteEN?: string;
  conversionNoteRU?: string;
}

export interface WorkedExample {
  titleEN: string;
  titleRU: string;
  problemEN: string;
  problemRU: string;
  steps: {
    labelEN: string;
    labelRU: string;
    detailEN: string;
    detailRU: string;
  }[];
  answerEN: string;
  answerRU: string;
}

export interface PracticalDataQuestion {
  id: string;
  qEN: string;
  qRU: string;
  options: BiString[];
  correct: number;
  expEN: string;
  expRU: string;
}

export interface PracticalSpec {
  titleEN: string;
  titleRU: string;
  aimEN: string;
  aimRU: string;
  apparatus: BiString[];
  methodSteps: BiString[];
  iv: BiString;
  dv: BiString;
  cv: BiString[];
  safety: BiString[];
  tableTitleEN: string;
  tableTitleRU: string;
  tableHeaders: BiString[];
  tableRows: string[][];
  dataQuestions: PracticalDataQuestion[];
}

export interface GlossaryEntry {
  id: string;
  termEN: string;
  termRU: string;
  partOfSpeech: string;
  definitionEN: string;
  definitionRU: string;
  contextEN: string;
  contextRU: string;
}

export interface TieredMcqQuestion {
  id: string;
  tier: 1 | 2;
  marks: number;
  command: 'State' | 'Identify' | 'Describe' | 'Explain' | 'Calculate' | 'Compare';
  qEN: string;
  qRU: string;
  options: BiString[];
  correct: number;
  markSchemeEN: string;
  markSchemeRU: string;
}

export interface ExtendedResponseQuestion {
  id: string;
  marks: 6;
  command: string;
  promptEN: string;
  promptRU: string;
  guidanceEN: string;
  guidanceRU: string;
  rubricPoints: {
    id: string;
    pointEN: string;
    pointRU: string;
  }[];
  modelAnswerEN: string;
  modelAnswerRU: string;
}

export interface TextbookUnit {
  id: UnitId;
  code: string;
  term: TermId;
  weeks: string;
  subject: SubjectName;
  titleEN: string;
  titleRU: string;
  subtitleEN: string;
  subtitleRU: string;
  isPopulated: boolean;
  plannedTopicsSummaryEN?: string;
  plannedTopicsSummaryRU?: string;
  plannedTopicsList?: BiString[];
  plannedLabTitleEN?: string;
  plannedLabTitleRU?: string;
  // Populated 6-part content (Term 1)
  concepts?: {
    paragraphs: ConceptParagraph[];
    misconception: MisconceptionAlert;
  };
  formulas?: {
    cards: FormulaCardItem[];
    workedExamples: WorkedExample[];
  };
  practical?: PracticalSpec;
  glossary?: GlossaryEntry[];
  exam?: {
    level1: TieredMcqQuestion[];
    level2: TieredMcqQuestion[];
    level3: ExtendedResponseQuestion;
  };
}

export interface TextbookProgressState {
  langMode: LanguageMode;
  xp: number;
  // Completed sections keyed by `${unitId}:${tabId}`
  completedSections: string[];
  // Completed lab experiments keyed by lab identifier
  completedLabs: string[];
  // Formula drill stats: { [unitId]: { correct: number; attempts: number } }
  formulaStats: Record<string, {correct: number; attempts: number}>;
  // Exam question scores: { [questionId]: number (marks earned) }
  examMarks: Record<string, number>;
  // Checked rubric items for 6-mark extended responses: { [questionId]: string[] }
  rubricChecks: Record<string, string[]>;
  // Student draft extended response text: { [questionId]: string }
  extendedDrafts: Record<string, string>;
  // Glossary mastery: { [termId]: 'mastered' | 'practice' }
  glossaryMastery: Record<string, 'mastered' | 'practice'>;
}
