/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {ChangeEvent, useEffect, useRef, useState} from 'react';
import {
  BookOpen,
  Brain,
  Calendar,
  ChevronRight,
  Compass,
  Dna,
  Download,
  FlaskConical,
  Microscope,
  Sparkles,
  Upload,
  Zap,
} from 'lucide-react';
import {BiText} from './components/BilingualUI';
import {FlashcardsModule} from './components/FlashcardsModule';
import {MiniScienceLab} from './components/MiniScienceLab';
import {QuizModule} from './components/QuizModule';
import {StudyTrackerModule} from './components/StudyTrackerModule';
import {TopicDrawer} from './components/TopicDrawer';
import {SUBJECTS, TERMS, TOPICS} from './data/curriculum';
import {
  CardStatus,
  LanguageMode,
  ProgressState,
  SubjectName,
  TabId,
  TermId,
  Topic,
} from './types/science';

const STORAGE_KEY = 'ks3_year7_science_progress_v1';

const DEFAULT_STATE: ProgressState = {
  langMode: 'EN_RU',
  xp: 0,
  completedTopics: [],
  cardMastery: {},
  quizScores: {},
  studyWeek: {
    day1: false,
    day2: false,
    day3: false,
    streak: 0,
    bonusClaimed: false,
  },
};

function SubjectIcon({subject}: {subject: SubjectName}) {
  switch (subject) {
    case 'Working Scientifically':
      return <Microscope className="w-3.5 h-3.5" />;
    case 'Biology':
      return <Dna className="w-3.5 h-3.5" />;
    case 'Chemistry':
      return <FlaskConical className="w-3.5 h-3.5" />;
    case 'Physics':
      return <Zap className="w-3.5 h-3.5" />;
  }
}

export default function App() {
  const [state, setState] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return {...DEFAULT_STATE, ...JSON.parse(raw)};
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_STATE;
  });

  const [activeTab, setActiveTab] = useState<TabId>('roadmap');
  const [termFilter, setTermFilter] = useState<'All' | TermId>('All');
  const [subjectFilter, setSubjectFilter] = useState<'All' | SubjectName>('All');
  const [drawerTopic, setDrawerTopic] = useState<Topic | null>(null);
  const [jumpTopicId, setJumpTopicId] = useState<string | null>(null);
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
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800);
  };

  const addXP = (amount: number) => {
    setState((prev) => ({...prev, xp: prev.xp + amount}));
  };

  const handleToggleTopicComplete = (topicId: string) => {
    setState((prev) => {
      const exists = prev.completedTopics.includes(topicId);
      if (exists) {
        return {
          ...prev,
          completedTopics: prev.completedTopics.filter((id) => id !== topicId),
          xp: Math.max(0, prev.xp - 50),
        };
      }
      showToast('Topic Complete! +50 XP');
      return {
        ...prev,
        completedTopics: [...prev.completedTopics, topicId],
        xp: prev.xp + 50,
      };
    });
  };

  const handleRateCard = (cardId: string, status: CardStatus) => {
    setState((prev) => {
      const prevStatus = prev.cardMastery[cardId];
      let xpGain = 0;
      if (status === 'mastered' && prevStatus !== 'mastered') xpGain = 10;
      else if (status === 'practice') xpGain = 2;
      if (xpGain > 0) showToast(`+${xpGain} XP`);
      return {
        ...prev,
        xp: prev.xp + xpGain,
        cardMastery: {...prev.cardMastery, [cardId]: status},
      };
    });
  };

  const handleSaveQuizScore = (
    topicId: string,
    score: number,
    total: number,
  ) => {
    setState((prev) => {
      const old = prev.quizScores[topicId];
      const best = old ? Math.max(old.best, score) : score;
      return {
        ...prev,
        quizScores: {...prev.quizScores, [topicId]: {best, total}},
      };
    });
  };

  const handleToggleStudyDay = (dayKey: 'day1' | 'day2' | 'day3') => {
    setState((prev) => {
      const nextWeek = {...prev.studyWeek, [dayKey]: !prev.studyWeek[dayKey]};
      const allThree = nextWeek.day1 && nextWeek.day2 && nextWeek.day3;
      let xpAdd = 0;
      if (allThree && !nextWeek.bonusClaimed) {
        nextWeek.bonusClaimed = true;
        xpAdd = 100;
        showToast('Weekly 3-Day Goal Met! +100 Bonus XP');
      }
      return {...prev, xp: prev.xp + xpAdd, studyWeek: nextWeek};
    });
  };

  const handleStartNewWeek = () => {
    setState((prev) => ({
      ...prev,
      studyWeek: {
        day1: false,
        day2: false,
        day3: false,
        streak: prev.studyWeek.streak + 1,
        bonusClaimed: false,
      },
    }));
    showToast('New week started! Streak increased');
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ks3-science-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Progress exported as JSON');
  };

  const handleImportJSON = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const result = evt.target?.result;
        if (typeof result !== 'string') {
          showToast('Could not read JSON file.', true);
          return;
        }
        const parsed = JSON.parse(result) as Partial<ProgressState>;
        if (
          typeof parsed.xp === 'number' &&
          Array.isArray(parsed.completedTopics)
        ) {
          setState({...DEFAULT_STATE, ...parsed});
          showToast('Progress imported successfully!');
        } else {
          showToast('Invalid KS3 Science progress file.', true);
        }
      } catch {
        showToast('Could not read JSON file.', true);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const level = Math.floor(state.xp / 150) + 1;
  const levelTitles = [
    'Lab Novice',
    'Junior Researcher',
    'Apprentice Chemist',
    'KS3 Explorer',
    'Science Scholar',
    'Lead Investigator',
  ];
  const rankTitle =
    levelTitles[Math.min(level - 1, levelTitles.length - 1)];

  const filteredTopics = TOPICS.filter(
    (t) =>
      (termFilter === 'All' || t.term === termFilter) &&
      (subjectFilter === 'All' || t.subject === subjectFilter),
  );

  const navTabs: {
    id: TabId;
    labelEN: string;
    labelRU: string;
    icon: typeof Compass;
  }[] = [
    {
      id: 'roadmap',
      labelEN: 'Curriculum Roadmap',
      labelRU: 'Программа',
      icon: Compass,
    },
    {
      id: 'flashcards',
      labelEN: 'Flashcards',
      labelRU: 'Карточки',
      icon: BookOpen,
    },
    {
      id: 'lab',
      labelEN: 'Mini Science Lab',
      labelRU: 'Лаборатория',
      icon: Microscope,
    },
    {
      id: 'quiz',
      labelEN: 'KS3 Exam Quiz',
      labelRU: 'Тесты KS3',
      icon: Brain,
    },
    {
      id: 'study',
      labelEN: '3-Day Study Plan',
      labelRU: 'План недели',
      icon: Calendar,
    },
  ];

  const langModes: {id: LanguageMode; label: string}[] = [
    {id: 'EN_RU', label: 'EN + RU'},
    {id: 'EN_HINTS', label: 'EN Hints'},
    {id: 'EN_ONLY', label: 'UK Exam (EN)'},
  ];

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

      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('roadmap');
            }}
            className="font-display font-extrabold text-slate-900 tracking-tight text-base sm:text-lg whitespace-nowrap shrink-0 flex items-center gap-2.5"
          >
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-600 to-slate-800 text-white flex items-center justify-center shadow-sm">
              <FlaskConical className="w-4 h-4" />
            </span>
            <span>KS3 Year 7 Science Lab</span>
          </a>

          <nav
            aria-label="Primary modules"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600"
          >
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  activeTab === tab.id
                    ? 'text-slate-900 border-teal-600'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                {tab.labelEN}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExportJSON}
              title="Export Progress (JSON)"
              className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Import Progress (JSON)"
              className="px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import</span>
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

      {/* Secondary Workspace Controls Bar (Mobile tabs + Bilingual Switcher + Level Status) */}
      <div className="bg-white/80 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Compact Level & Curriculum Info */}
          <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
            <span className="font-bold text-slate-800">
              UK National Curriculum
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              Level <span className="font-mono-lab font-bold">{level}</span> (
              {rankTitle})
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="font-mono-lab font-bold text-teal-700">
              {state.xp} XP
            </span>
          </div>

          {/* Bilingual Mode Segmented Control */}
          <div
            className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200"
            role="group"
            aria-label="Bilingual Mode"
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

        {/* Tablet/Mobile Navigation Strip */}
        <div className="lg:hidden max-w-7xl mx-auto px-4 sm:px-6 pb-2.5 flex items-center gap-1.5 overflow-x-auto">
          {navTabs.map((tab) => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition ${
                  activeTab === tab.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <TabIcon className="w-3.5 h-3.5" />
                <span>{tab.labelEN}</span>
                {state.langMode === 'EN_RU' && (
                  <span className="opacity-70 font-normal">
                    ({tab.labelRU})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {state.langMode === 'EN_ONLY' && (
          <div className="mb-5 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold flex flex-wrap items-center justify-between gap-2">
            <span>
              UK Exam Mode Active — Russian translations hidden to simulate
              British school assessments.
            </span>
            <button
              type="button"
              onClick={() => setState((p) => ({...p, langMode: 'EN_RU'}))}
              className="underline text-teal-300 whitespace-nowrap shrink-0"
            >
              Switch to EN+RU
            </button>
          </div>
        )}

        {/* TAB 1: CURRICULUM ROADMAP */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            {/* Summary & Filters */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-balance">
                    <BiText
                      en="Year 7 Science Curriculum Roadmap"
                      ru="Дорожная карта: 7-й класс (KS3)"
                      mode={state.langMode}
                      inline
                    />
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    <BiText
                      en="Click any topic card to study core concepts, practicals, and British English vocabulary."
                      ru="Нажмите на любую тему для изучения теории, практикумов и словаря."
                      mode={state.langMode}
                      inline
                    />
                  </p>
                </div>

                <div className="flex items-center gap-4 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200">
                  <div className="text-center">
                    <div className="text-[11px] font-bold text-slate-500">
                      Topics Done
                    </div>
                    <div className="text-base font-extrabold font-mono-lab text-teal-700">
                      {state.completedTopics.length} / {TOPICS.length}
                    </div>
                  </div>
                  <div className="h-7 w-px bg-slate-200" />
                  <div className="text-center">
                    <div className="text-[11px] font-bold text-slate-500">
                      Streak
                    </div>
                    <div className="text-base font-extrabold font-mono-lab text-amber-600">
                      {state.studyWeek.streak} wk
                    </div>
                  </div>
                </div>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['All', 'Term 1', 'Term 2', 'Term 3'] as const).map(
                    (term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setTermFilter(term)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 ${
                          termFilter === term
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {term === 'All' ? 'All Terms' : term}
                      </button>
                    ),
                  )}
                </div>

                <div className="h-4 w-px bg-slate-200 hidden sm:block" />

                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      'All',
                      'Working Scientifically',
                      'Biology',
                      'Chemistry',
                      'Physics',
                    ] as const
                  ).map((subj) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => setSubjectFilter(subj)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition whitespace-nowrap shrink-0 ${
                        subjectFilter === subj
                          ? 'bg-teal-600 text-white border-teal-600'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {subj === 'All' ? 'All Subjects' : subj}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Term Sections */}
            {TERMS.filter(
              (tm) => termFilter === 'All' || termFilter === tm.id,
            ).map((tm) => {
              const termTopics = filteredTopics.filter(
                (t) => t.term === tm.id,
              );
              if (termTopics.length === 0) return null;
              return (
                <section key={tm.id} className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-extrabold text-slate-900">
                        <BiText
                          en={tm.en}
                          ru={tm.ru}
                          mode={state.langMode}
                          inline
                        />
                      </h2>
                      <span className="text-xs font-mono-lab text-slate-500">
                        ({tm.months})
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {termTopics.map((topic) => {
                      const s = SUBJECTS[topic.subject];
                      const done = state.completedTopics.includes(topic.id);
                      const bestQuiz = state.quizScores[topic.id];
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => setDrawerTopic(topic)}
                          className={`group text-left bg-white rounded-2xl border-2 p-5 transition-all shadow-sm hover:shadow-md ${
                            done ? 'border-emerald-300 bg-emerald-50/20' : s.border
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2.5 text-xs">
                            <span className="inline-flex items-center gap-1.5 font-bold text-slate-600">
                              <SubjectIcon subject={topic.subject} />
                              <span>{topic.subject}</span>
                            </span>
                            <div className="flex items-center gap-2 font-mono-lab">
                              {bestQuiz && (
                                <span className="font-bold text-slate-600">
                                  Quiz {bestQuiz.best}/{bestQuiz.total}
                                </span>
                              )}
                              {done && (
                                <span className="font-bold text-emerald-700">
                                  ✓ Done
                                </span>
                              )}
                            </div>
                          </div>

                          <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-teal-700 transition">
                            {topic.titleEN}
                          </h3>
                          {state.langMode !== 'EN_ONLY' && (
                            <div className="text-xs font-semibold text-slate-500 mt-0.5">
                              {topic.titleRU}
                            </div>
                          )}

                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mt-2">
                            {topic.conceptEN}
                          </p>

                          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-teal-700">
                            <span>
                              {topic.vocab.length} Key Terms · Practicals
                            </span>
                            <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
                              <span>Open Lesson</span>
                              <ChevronRight className="w-4 h-4" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* TAB 2: FLASHCARDS */}
        {activeTab === 'flashcards' && (
          <FlashcardsModule
            mode={state.langMode}
            cardMastery={state.cardMastery}
            onRateCard={handleRateCard}
            initialTopicId={jumpTopicId}
          />
        )}

        {/* TAB 3: MINI SCIENCE LAB */}
        {activeTab === 'lab' && <MiniScienceLab mode={state.langMode} />}

        {/* TAB 4: KS3 QUIZ & COMMAND WORDS */}
        {activeTab === 'quiz' && (
          <QuizModule
            mode={state.langMode}
            quizScores={state.quizScores}
            onSaveQuizScore={handleSaveQuizScore}
            onEarnXP={addXP}
            initialTopicId={jumpTopicId}
          />
        )}

        {/* TAB 5: 3-DAY STUDY TRACKER */}
        {activeTab === 'study' && (
          <StudyTrackerModule
            mode={state.langMode}
            studyWeek={state.studyWeek}
            onToggleDay={handleToggleStudyDay}
            onStartNewWeek={handleStartNewWeek}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        )}
      </main>

      {/* Lesson Drawer Modal */}
      <TopicDrawer
        topic={drawerTopic}
        mode={state.langMode}
        isCompleted={
          drawerTopic ? state.completedTopics.includes(drawerTopic.id) : false
        }
        onToggleComplete={handleToggleTopicComplete}
        onClose={() => setDrawerTopic(null)}
        onJumpFlashcards={(topicId) => {
          setJumpTopicId(topicId);
          setDrawerTopic(null);
          setActiveTab('flashcards');
        }}
        onJumpQuiz={(topicId) => {
          setJumpTopicId(topicId);
          setDrawerTopic(null);
          setActiveTab('quiz');
        }}
      />
    </div>
  );
}
