/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {ChangeEvent, useEffect, useRef, useState} from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Download,
  FlaskConical,
  Menu,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import {LessonWorkspace} from './components/LessonWorkspace';
import {ALL_UNITS, SUBJECT_THEMES, TERMS_META} from './data/curriculumMap';
import {
  LanguageMode,
  LessonTabId,
  TextbookProgressState,
  UnitId,
} from './types/textbook';

const STORAGE_KEY = 'ks3_year7_textbook_v2';

const DEFAULT_PROGRESS: TextbookProgressState = {
  langMode: 'EN_RU',
  xp: 0,
  completedSections: [],
  completedLabs: [],
  formulaStats: {},
  examMarks: {},
  rubricChecks: {},
  extendedDrafts: {},
  glossaryMastery: {},
};

export default function App() {
  const [state, setState] = useState<TextbookProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return {...DEFAULT_PROGRESS, ...JSON.parse(raw)};
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_PROGRESS;
  });

  const [selectedUnitId, setSelectedUnitId] = useState<UnitId>('ws1');
  const [activeTab, setActiveTab] = useState<LessonTabId>('concept');
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<{text: string; isError?: boolean} | null>(
    null,
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors
    }
  }, [state]);

  const showToast = (text: string, isError = false) => {
    setToast({text, isError});
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  const earnXP = (amount: number, message?: string) => {
    setState((prev) => ({...prev, xp: prev.xp + amount}));
    if (message) showToast(message);
  };

  const handleToggleSectionDone = (sectionKey: string) => {
    setState((prev) => {
      const exists = prev.completedSections.includes(sectionKey);
      if (exists) {
        return {
          ...prev,
          completedSections: prev.completedSections.filter(
            (k) => k !== sectionKey,
          ),
          xp: Math.max(0, prev.xp - 20),
        };
      }
      showToast('Section Complete! +20 XP');
      return {
        ...prev,
        completedSections: [...prev.completedSections, sectionKey],
        xp: prev.xp + 20,
      };
    });
  };

  const handleCompleteLab = (unitId: string) => {
    setState((prev) => {
      if (prev.completedLabs.includes(unitId)) return prev;
      showToast('Virtual Lab Complete! +25 XP');
      return {
        ...prev,
        completedLabs: [...prev.completedLabs, unitId],
        xp: prev.xp + 25,
      };
    });
  };

  const handleRecordFormulaDrill = (unitId: string, correct: boolean) => {
    setState((prev) => {
      const prevStat = prev.formulaStats[unitId] || {correct: 0, attempts: 0};
      if (correct) showToast('+10 XP');
      return {
        ...prev,
        xp: prev.xp + (correct ? 10 : 0),
        formulaStats: {
          ...prev.formulaStats,
          [unitId]: {
            correct: prevStat.correct + (correct ? 1 : 0),
            attempts: prevStat.attempts + 1,
          },
        },
      };
    });
  };

  const handleRateGlossaryTerm = (
    termId: string,
    status: 'mastered' | 'practice',
  ) => {
    setState((prev) => {
      const prevStatus = prev.glossaryMastery[termId];
      const gain = status === 'mastered' && prevStatus !== 'mastered' ? 5 : 0;
      if (gain > 0) showToast('+5 XP');
      return {
        ...prev,
        xp: prev.xp + gain,
        glossaryMastery: {...prev.glossaryMastery, [termId]: status},
      };
    });
  };

  const handleScoreMcq = (questionId: string, marks: number) => {
    setState((prev) => {
      const gain = marks * 5;
      if (gain > 0) showToast(`+${gain} XP (${marks} marks)`);
      return {
        ...prev,
        xp: prev.xp + gain,
        examMarks: {...prev.examMarks, [questionId]: marks},
      };
    });
  };

  const handleToggleRubricPoint = (
    questionId: string,
    pointId: string,
    totalPoints: number,
  ) => {
    setState((prev) => {
      const existing = prev.rubricChecks[questionId] || [];
      const has = existing.includes(pointId);
      const next = has
        ? existing.filter((p) => p !== pointId)
        : [...existing, pointId];
      const delta = has ? -5 : 5;
      if (!has && next.length === totalPoints) {
        showToast('Band 3 (6/6) Checklist Complete!');
      }
      return {
        ...prev,
        xp: Math.max(0, prev.xp + delta),
        rubricChecks: {...prev.rubricChecks, [questionId]: next},
      };
    });
  };

  const handleUpdateDraft = (questionId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      extendedDrafts: {...prev.extendedDrafts, [questionId]: text},
    }));
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ks3-year7-textbook-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Textbook progress exported as JSON');
  };

  const handleImportJSON = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const raw = evt.target?.result;
        if (typeof raw !== 'string') {
          showToast('Could not read JSON file.', true);
          return;
        }
        const parsed = JSON.parse(raw) as Partial<TextbookProgressState>;
        if (
          typeof parsed.xp === 'number' &&
          Array.isArray(parsed.completedSections)
        ) {
          setState({...DEFAULT_PROGRESS, ...parsed});
          showToast('Progress imported successfully!');
        } else {
          showToast('Invalid KS3 Textbook progress file.', true);
        }
      } catch {
        showToast('Could not read JSON file.', true);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const currentUnit =
    ALL_UNITS.find((u) => u.id === selectedUnitId) || ALL_UNITS[0];
  const level = Math.floor(state.xp / 150) + 1;
  const levelTitles = [
    'Year 7 Novice',
    'Lab Apprentice',
    'Young Investigator',
    'KS3 Explorer',
    'Science Scholar',
    'Honours Scientist',
  ];
  const rankTitle = levelTitles[Math.min(level - 1, levelTitles.length - 1)];

  const langModes: {id: LanguageMode; label: string}[] = [
    {id: 'EN_RU', label: 'Dual Textbook (EN + RU)'},
    {id: 'EN_HINTS', label: 'EN + Tap Hints'},
    {id: 'EN_ONLY', label: 'UK Exam (EN Only)'},
  ];

  const renderCurriculumTree = () => (
    <div className="space-y-5">
      <div className="px-1">
        <div className="text-xs font-extrabold text-slate-500">
          36-Week Curriculum Map (12 Units)
        </div>
        <div className="text-[11px] text-slate-400 mt-0.5">
          England &amp; Wales KS3 Year 7
        </div>
      </div>

      {TERMS_META.map((term) => {
        const units = ALL_UNITS.filter((u) => u.term === term.id);
        return (
          <div key={term.id} className="space-y-2">
            <div className="px-2 flex items-center justify-between text-xs">
              <span className="font-extrabold text-slate-800">
                {state.langMode === 'EN_ONLY' ? term.en : `${term.en} · ${term.ru.split(': ')[1]}`}
              </span>
              <span className="font-mono-lab text-[11px] text-slate-400">
                {term.weeks}
              </span>
            </div>

            <div className="space-y-1.5">
              {units.map((u) => {
                const isSelected = u.id === selectedUnitId;
                const theme = SUBJECT_THEMES[u.subject];
                const sectionsDone = state.completedSections.filter((s) =>
                  s.startsWith(`${u.id}:`),
                ).length;

                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      setSelectedUnitId(u.id);
                      setActiveTab('concept');
                      setMobileNavOpen(false);
                      window.scrollTo({top: 0, behavior: 'smooth'});
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition flex items-start justify-between gap-2 ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : u.isPopulated
                          ? 'bg-white border-slate-200 hover:border-teal-400 text-slate-800'
                          : 'bg-slate-50/80 border-slate-200/80 hover:bg-white text-slate-500'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono-lab">
                        <span
                          className={`font-bold ${
                            isSelected ? 'text-teal-300' : 'text-teal-700'
                          }`}
                        >
                          {u.code}
                        </span>
                        <span aria-hidden="true" className="opacity-50">
                          ·
                        </span>
                        <span className="opacity-75">{u.weeks}</span>
                      </div>
                      <div className="text-xs font-bold leading-snug mt-0.5 truncate">
                        {u.titleEN}
                      </div>
                      {state.langMode !== 'EN_ONLY' && (
                        <div
                          className={`text-[11px] truncate mt-0.5 ${
                            isSelected ? 'text-slate-300' : 'text-slate-400'
                          }`}
                        >
                          {u.titleRU}
                        </div>
                      )}
                      {u.isPopulated ? (
                        <div className="mt-1.5 flex items-center gap-1.5 text-[10px] font-mono-lab">
                          <span
                            className={`px-1.5 py-0.5 rounded border ${
                              isSelected
                                ? 'bg-white/10 border-white/20 text-white'
                                : theme.badge
                            }`}
                          >
                            {u.subject}
                          </span>
                          <span
                            className={
                              isSelected ? 'text-emerald-300' : 'text-emerald-700'
                            }
                          >
                            {sectionsDone}/6 parts
                          </span>
                        </div>
                      ) : (
                        <div className="mt-1 text-[10px] italic opacity-75">
                          Syllabus outline
                        </div>
                      )}
                    </div>
                    {sectionsDone === 6 ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    ) : (
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 mt-1 ${
                          isSelected ? 'text-teal-300' : 'text-slate-300'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-2xl shadow-xl border text-xs font-bold flex items-center gap-2 ${
            toast.isError
              ? 'bg-rose-900 text-white border-rose-700'
              : 'bg-slate-900 text-white border-slate-700'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toast.text}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open curriculum navigation"
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-600 to-slate-900 text-white flex items-center justify-center shrink-0 shadow-sm">
                <FlaskConical className="w-4 h-4" />
              </span>
              <span className="font-display font-extrabold text-slate-900 text-sm sm:text-base truncate">
                KS3 Year 7 Science Textbook &amp; Virtual Lab
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs font-medium text-slate-600 whitespace-nowrap">
            <BookOpen className="w-4 h-4 text-teal-600" />
            <span>
              Level <strong className="font-mono-lab text-slate-900">{level}</strong> ({rankTitle})
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="font-mono-lab font-bold text-teal-700">
              {state.xp} XP
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExportJSON}
              title="Export Progress JSON"
              className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Import Progress JSON"
              className="px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition"
            >
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Import</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImportJSON}
              className="hidden"
            />
          </div>
        </div>
      </header>

      {/* Bilingual Learning Mode Bar */}
      <div className="bg-white/85 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-semibold text-slate-600">
            Active Chapter:{' '}
            <span className="font-bold text-slate-900">
              {currentUnit.code} — {currentUnit.titleEN}
            </span>
          </div>

          <div
            className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200 overflow-x-auto max-w-full"
            role="group"
            aria-label="Bilingual Learning Mode"
          >
            {langModes.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setState((prev) => ({...prev, langMode: m.id}))}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap shrink-0 ${
                  state.langMode === m.id
                    ? m.id === 'EN_ONLY'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white text-teal-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main 2-Column Textbook Shell */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Sidebar Curriculum Tree */}
        <aside className="hidden lg:block lg:col-span-3 bg-white/90 rounded-2xl border border-slate-200 p-4 shadow-sm sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto">
          {renderCurriculumTree()}
        </aside>

        {/* Main 6-Part Lesson Workspace */}
        <main className="lg:col-span-9 min-w-0">
          {state.langMode === 'EN_ONLY' && (
            <div className="mb-4 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold flex flex-wrap items-center justify-between gap-2">
              <span>
                UK Exam Simulation Mode — All Russian translations hidden to
                match British Year 7 assessments.
              </span>
              <button
                type="button"
                onClick={() => setState((p) => ({...p, langMode: 'EN_RU'}))}
                className="underline text-teal-300 whitespace-nowrap shrink-0"
              >
                Switch to Dual Textbook (EN + RU)
              </button>
            </div>
          )}

          <LessonWorkspace
            unit={currentUnit}
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            state={state}
            onToggleSectionDone={handleToggleSectionDone}
            onCompleteLab={handleCompleteLab}
            onRecordFormulaDrill={handleRecordFormulaDrill}
            onRateGlossaryTerm={handleRateGlossaryTerm}
            onScoreMcq={handleScoreMcq}
            onToggleRubricPoint={handleToggleRubricPoint}
            onUpdateDraft={handleUpdateDraft}
            onEarnXP={(amt) => earnXP(amt, `+${amt} XP`)}
            onJumpToTerm1={() => {
              setSelectedUnitId('ws1');
              setActiveTab('concept');
            }}
          />
        </main>
      </div>

      {/* Mobile Drawer Curriculum Tree */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm lg:hidden flex"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
              <span className="font-display font-extrabold text-slate-900 text-sm">
                Curriculum Map
              </span>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close menu"
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderCurriculumTree()}
          </div>
        </div>
      )}
    </div>
  );
}
