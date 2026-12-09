import {SubjectName, TermId, TextbookUnit} from '../types/textbook';
import {UNIT_B1} from './unitB1';
import {UNIT_B2} from './unitB2';
import {UNIT_B3} from './unitB3';
import {UNIT_B4} from './unitB4';
import {UNIT_C1} from './unitC1';
import {UNIT_C2} from './unitC2';
import {UNIT_C3} from './unitC3';
import {UNIT_C4} from './unitC4';
import {UNIT_P1} from './unitP1';
import {UNIT_P2} from './unitP2';
import {UNIT_P3} from './unitP3';
import {UNIT_WS1} from './unitWS1';

export interface SubjectTheme {
  labelRU: string;
  badge: string;
  accent: string;
  border: string;
  btn: string;
  softBg: string;
}

export const SUBJECT_THEMES: Record<SubjectName, SubjectTheme> = {
  'Working Scientifically': {
    labelRU: 'Научный метод',
    badge: 'bg-teal-50 text-teal-800 border-teal-200',
    accent: 'from-slate-800 to-teal-700',
    border: 'border-teal-300 hover:border-teal-500',
    btn: 'bg-teal-600 hover:bg-teal-700 text-white',
    softBg: 'bg-teal-50/70',
  },
  Biology: {
    labelRU: 'Биология',
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    accent: 'from-emerald-700 to-teal-600',
    border: 'border-emerald-300 hover:border-emerald-500',
    btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    softBg: 'bg-emerald-50/70',
  },
  Chemistry: {
    labelRU: 'Химия',
    badge: 'bg-purple-50 text-purple-800 border-purple-200',
    accent: 'from-purple-700 to-indigo-700',
    border: 'border-purple-300 hover:border-purple-500',
    btn: 'bg-purple-600 hover:bg-purple-700 text-white',
    softBg: 'bg-purple-50/70',
  },
  Physics: {
    labelRU: 'Физика',
    badge: 'bg-blue-50 text-blue-800 border-blue-200',
    accent: 'from-blue-700 to-slate-800',
    border: 'border-blue-300 hover:border-blue-500',
    btn: 'bg-blue-600 hover:bg-blue-700 text-white',
    softBg: 'bg-blue-50/70',
  },
};

export const TERMS_META: {
  id: TermId;
  en: string;
  ru: string;
  weeks: string;
  statusEN: string;
  statusRU: string;
}[] = [
  {
    id: 'Term 1',
    en: 'Term 1: Autumn',
    ru: 'Триместр 1: Осень',
    weeks: 'Weeks 1–12',
    statusEN: 'Full 6-Part Textbook Active',
    statusRU: 'Полный 6-модульный учебник активен',
  },
  {
    id: 'Term 2',
    en: 'Term 2: Spring',
    ru: 'Триместр 2: Весна',
    weeks: 'Weeks 13–24',
    statusEN: 'Full 6-Part Textbook Active',
    statusRU: 'Полный 6-модульный учебник активен',
  },
  {
    id: 'Term 3',
    en: 'Term 3: Summer',
    ru: 'Триместр 3: Лето',
    weeks: 'Weeks 25–36',
    statusEN: 'Full 6-Part Textbook Active',
    statusRU: 'Полный 6-модульный учебник активен',
  },
];

export const ALL_UNITS: TextbookUnit[] = [
  UNIT_WS1,
  UNIT_B1,
  UNIT_C1,
  UNIT_P1,
  UNIT_B2,
  UNIT_B3,
  UNIT_C2,
  UNIT_P2,
  UNIT_B4,
  UNIT_C3,
  UNIT_C4,
  UNIT_P3,
];
