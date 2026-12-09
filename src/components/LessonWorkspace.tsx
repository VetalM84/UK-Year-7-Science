import {
  AlertTriangle,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  FlaskConical,
  Lightbulb,
  Microscope,
  Sparkles,
} from 'lucide-react';
import {SUBJECT_THEMES} from '../data/curriculumMap';
import {
  LanguageMode,
  LessonTabId,
  TextbookProgressState,
  TextbookUnit,
} from '../types/textbook';
import {BiText, SpeakBtn} from './BilingualUI';
import {UnitB1Lab} from './labs/UnitB1Lab';
import {UnitB2Lab} from './labs/UnitB2Lab';
import {UnitB3Lab} from './labs/UnitB3Lab';
import {UnitB4Lab} from './labs/UnitB4Lab';
import {UnitC1Lab} from './labs/UnitC1Lab';
import {UnitC2Lab} from './labs/UnitC2Lab';
import {UnitC3Lab} from './labs/UnitC3Lab';
import {UnitC4Lab} from './labs/UnitC4Lab';
import {UnitP1Lab} from './labs/UnitP1Lab';
import {UnitP2Lab} from './labs/UnitP2Lab';
import {UnitP3Lab} from './labs/UnitP3Lab';
import {UnitWS1Lab} from './labs/UnitWS1Lab';
import {ExamAssessmentSection} from './sections/ExamAssessmentSection';
import {FormulaDrillSection} from './sections/FormulaDrillSection';
import {GlossarySection} from './sections/GlossarySection';
import {PracticalSection} from './sections/PracticalSection';

interface LessonWorkspaceProps {
  unit: TextbookUnit;
  activeTab: LessonTabId;
  onChangeTab: (tab: LessonTabId) => void;
  state: TextbookProgressState;
  onToggleSectionDone: (sectionKey: string) => void;
  onCompleteLab: (unitId: string) => void;
  onRecordFormulaDrill: (unitId: string, correct: boolean) => void;
  onRateGlossaryTerm: (termId: string, status: 'mastered' | 'practice') => void;
  onScoreMcq: (questionId: string, marks: number) => void;
  onToggleRubricPoint: (
    questionId: string,
    pointId: string,
    totalPoints: number,
  ) => void;
  onUpdateDraft: (questionId: string, text: string) => void;
  onEarnXP: (amount: number) => void;
  onJumpToTerm1: () => void;
}

const LESSON_TABS: {
  id: LessonTabId;
  num: string;
  labelEN: string;
  labelRU: string;
  icon: typeof Lightbulb;
}[] = [
  {
    id: 'concept',
    num: '1',
    labelEN: 'Deep Concept',
    labelRU: 'Теория',
    icon: Lightbulb,
  },
  {
    id: 'lab',
    num: '2',
    labelEN: 'Virtual Lab',
    labelRU: 'Симулятор',
    icon: Microscope,
  },
  {
    id: 'formulas',
    num: '3',
    labelEN: 'Formulas & Drill',
    labelRU: 'Формулы и задачи',
    icon: Calculator,
  },
  {
    id: 'practical',
    num: '4',
    labelEN: 'UK Practical',
    labelRU: 'Лабораторная',
    icon: FlaskConical,
  },
  {
    id: 'glossary',
    num: '5',
    labelEN: 'Glossary',
    labelRU: 'Термины',
    icon: BookOpen,
  },
  {
    id: 'exam',
    num: '6',
    labelEN: 'KS3 Exam (1–6m)',
    labelRU: 'Экзамен',
    icon: Award,
  },
];

export function LessonWorkspace({
  unit,
  activeTab,
  onChangeTab,
  state,
  onToggleSectionDone,
  onCompleteLab,
  onRecordFormulaDrill,
  onRateGlossaryTerm,
  onScoreMcq,
  onToggleRubricPoint,
  onUpdateDraft,
  onEarnXP,
  onJumpToTerm1,
}: LessonWorkspaceProps) {
  const mode: LanguageMode = state.langMode;
  const theme = SUBJECT_THEMES[unit.subject];

  // Term 2 & Term 3 structured syllabus preview
  if (!unit.isPopulated) {
    return (
      <div className="space-y-6">
        <div
          className={`rounded-3xl bg-gradient-to-r ${theme.accent} p-6 sm:p-8 text-white shadow-md`}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold opacity-90 mb-2">
            <span>{unit.term}</span>
            <span aria-hidden="true">·</span>
            <span>{unit.weeks}</span>
            <span aria-hidden="true">·</span>
            <span>{unit.subject}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-balance">
            {unit.code}: {unit.titleEN}
          </h1>
          {mode !== 'EN_ONLY' && (
            <div className="text-sm text-white/90 font-medium mt-1">
              {unit.titleRU}
            </div>
          )}
          <p className="text-xs sm:text-sm text-white/85 mt-3 max-w-3xl leading-relaxed">
            {unit.subtitleEN}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-slate-900">
              <BiText
                en="Curriculum Unit Syllabus Preview (Scheduled Module)"
                ru="Структура модуля учебной программы (следующий этап)"
                mode={mode}
                inline
              />
            </h2>
            <span className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
              {unit.weeks}
            </span>
          </div>

          {unit.plannedTopicsSummaryEN && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <BiText
                en={unit.plannedTopicsSummaryEN}
                ru={unit.plannedTopicsSummaryRU}
                mode={mode}
                className="text-sm text-slate-800 leading-relaxed font-medium"
                ruClassName="text-xs text-slate-600 mt-1.5 leading-relaxed"
              />
            </div>
          )}

          {unit.plannedTopicsList && (
            <div>
              <div className="text-xs font-bold text-slate-500 mb-2.5">
                Planned 6-Part Textbook Topics in {unit.code}:
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {unit.plannedTopicsList.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl border border-slate-200 bg-white text-xs"
                  >
                    <div className="font-mono-lab font-bold text-teal-700 mb-1">
                      Topic {idx + 1}
                    </div>
                    <BiText
                      en={item.en}
                      ru={item.ru}
                      mode={mode}
                      className="font-semibold text-slate-800"
                      ruClassName="text-slate-500 mt-1"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {unit.plannedLabTitleEN && (
            <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-extrabold text-teal-800">
                  Planned Virtual Lab Simulator
                </div>
                <BiText
                  en={unit.plannedLabTitleEN}
                  ru={unit.plannedLabTitleRU}
                  mode={mode}
                  className="text-sm font-bold text-slate-900 mt-0.5"
                  ruClassName="text-xs text-slate-600"
                />
              </div>
              <button
                type="button"
                onClick={onJumpToTerm1}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition whitespace-nowrap shrink-0"
              >
                Study Active Term 1 Units →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const sectionKey = `${unit.id}:${activeTab}`;
  const isSectionDone = state.completedSections.includes(sectionKey);
  const completedCountInUnit = LESSON_TABS.filter((t) =>
    state.completedSections.includes(`${unit.id}:${t.id}`),
  ).length;

  return (
    <div className="space-y-6">
      {/* Chapter Hero Banner */}
      <div
        className={`rounded-3xl bg-gradient-to-r ${theme.accent} p-6 sm:p-7 text-white shadow-md`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold opacity-90 mb-1.5">
              <span>{unit.term}</span>
              <span aria-hidden="true">·</span>
              <span>{unit.weeks}</span>
              <span aria-hidden="true">·</span>
              <span>{unit.subject}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-balance">
              {unit.code}: {unit.titleEN}
            </h1>
            {mode !== 'EN_ONLY' && (
              <div className="text-sm text-white/90 font-medium mt-1">
                {unit.titleRU}
              </div>
            )}
            <p className="text-xs sm:text-sm text-white/85 mt-2.5 leading-relaxed">
              {unit.subtitleEN}
            </p>
          </div>

          <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 text-right shrink-0">
            <div className="text-[11px] font-bold opacity-85">
              Chapter Progress
            </div>
            <div className="font-mono-lab text-xl font-extrabold">
              {completedCountInUnit} / 6 parts
            </div>
          </div>
        </div>
      </div>

      {/* 6-Part Lesson Navigation Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-sm flex items-center gap-1.5 overflow-x-auto">
        {LESSON_TABS.map((tab) => {
          const TabIcon = tab.icon;
          const active = activeTab === tab.id;
          const done = state.completedSections.includes(`${unit.id}:${tab.id}`);
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 transition ${
                active
                  ? 'bg-slate-900 text-white shadow-sm'
                  : done
                    ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <TabIcon className="w-3.5 h-3.5 shrink-0" />
              <span>
                {tab.num}. {tab.labelEN}
              </span>
              {mode === 'EN_RU' && (
                <span className="opacity-70 font-normal hidden xl:inline">
                  ({tab.labelRU})
                </span>
              )}
              {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
            </button>
          );
        })}
      </div>

      {/* SECTION 1: DEEP CONCEPT EXPLANATION */}
      {activeTab === 'concept' && unit.concepts && (
        <div className="space-y-5">
          {unit.concepts.paragraphs.map((p, idx) => (
            <article
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    {p.headingEN}
                  </h2>
                  {mode !== 'EN_ONLY' && (
                    <div className="text-xs font-bold text-teal-700 mt-0.5">
                      {p.headingRU}
                    </div>
                  )}
                </div>
                <SpeakBtn text={`${p.headingEN}. ${p.bodyEN}`} />
              </div>

              <BiText
                en={p.bodyEN}
                ru={p.bodyRU}
                mode={mode}
                sideBySide={mode === 'EN_RU'}
                className="text-sm sm:text-[15px] text-slate-800 leading-relaxed"
                ruClassName="text-sm text-slate-600 leading-relaxed"
              />

              {p.exampleEN && (
                <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200/80 text-xs">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <BiText
                      en={p.exampleEN}
                      ru={p.exampleRU}
                      mode={mode}
                      className="font-semibold text-teal-950 leading-relaxed"
                      ruClassName="text-teal-800/80 mt-1 leading-relaxed"
                    />
                  </div>
                </div>
              )}
            </article>
          ))}

          {/* Common Misconception Alert */}
          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/80 p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm sm:text-base">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>
                <BiText
                  en="Common Misconception Alert — Check Before Your Exam!"
                  ru="Типичная ошибка учеников — обратите внимание!"
                  mode={mode}
                  inline
                />
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white border border-rose-200">
                <div className="text-xs font-extrabold text-rose-700 mb-1">
                  ✗ What students often get wrong:
                </div>
                <BiText
                  en={unit.concepts.misconception.wrongIdeaEN}
                  ru={unit.concepts.misconception.wrongIdeaRU}
                  mode={mode}
                  className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed"
                  ruClassName="text-xs text-slate-500 mt-1.5 leading-relaxed"
                />
              </div>
              <div className="p-4 rounded-xl bg-white border border-emerald-200">
                <div className="text-xs font-extrabold text-emerald-700 mb-1">
                  ✓ The true scientific mechanism:
                </div>
                <BiText
                  en={unit.concepts.misconception.correctionEN}
                  ru={unit.concepts.misconception.correctionRU}
                  mode={mode}
                  className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed"
                  ruClassName="text-xs text-slate-500 mt-1.5 leading-relaxed"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: VIRTUAL LAB SIMULATOR */}
      {activeTab === 'lab' && (
        <div>
          {unit.id === 'ws1' && (
            <UnitWS1Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('ws1')}
              onCompleteLab={() => onCompleteLab('ws1')}
            />
          )}
          {unit.id === 'b1' && (
            <UnitB1Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('b1')}
              onCompleteLab={() => onCompleteLab('b1')}
            />
          )}
          {unit.id === 'c1' && (
            <UnitC1Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('c1')}
              onCompleteLab={() => onCompleteLab('c1')}
            />
          )}
          {unit.id === 'p1' && (
            <UnitP1Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('p1')}
              onCompleteLab={() => onCompleteLab('p1')}
            />
          )}
          {unit.id === 'b2' && (
            <UnitB2Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('b2')}
              onCompleteLab={() => onCompleteLab('b2')}
            />
          )}
          {unit.id === 'b3' && (
            <UnitB3Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('b3')}
              onCompleteLab={() => onCompleteLab('b3')}
            />
          )}
          {unit.id === 'c2' && (
            <UnitC2Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('c2')}
              onCompleteLab={() => onCompleteLab('c2')}
            />
          )}
          {unit.id === 'p2' && (
            <UnitP2Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('p2')}
              onCompleteLab={() => onCompleteLab('p2')}
            />
          )}
          {unit.id === 'b4' && (
            <UnitB4Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('b4')}
              onCompleteLab={() => onCompleteLab('b4')}
            />
          )}
          {unit.id === 'c3' && (
            <UnitC3Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('c3')}
              onCompleteLab={() => onCompleteLab('c3')}
            />
          )}
          {unit.id === 'c4' && (
            <UnitC4Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('c4')}
              onCompleteLab={() => onCompleteLab('c4')}
            />
          )}
          {unit.id === 'p3' && (
            <UnitP3Lab
              mode={mode}
              isLabDone={state.completedLabs.includes('p3')}
              onCompleteLab={() => onCompleteLab('p3')}
            />
          )}
        </div>
      )}

      {/* SECTION 3: FORMULAS & WORKED EXAMPLES */}
      {activeTab === 'formulas' && unit.formulas && (
        <FormulaDrillSection
          unitId={unit.id}
          mode={mode}
          cards={unit.formulas.cards}
          workedExamples={unit.formulas.workedExamples}
          stats={state.formulaStats[unit.id] || {correct: 0, attempts: 0}}
          onRecordDrill={(ok) => onRecordFormulaDrill(unit.id, ok)}
        />
      )}

      {/* SECTION 4: UK LAB PRACTICAL */}
      {activeTab === 'practical' && unit.practical && (
        <PracticalSection
          mode={mode}
          practical={unit.practical}
          onEarnXP={onEarnXP}
        />
      )}

      {/* SECTION 5: CONTEXTUAL GLOSSARY */}
      {activeTab === 'glossary' && unit.glossary && (
        <GlossarySection
          mode={mode}
          entries={unit.glossary}
          mastery={state.glossaryMastery}
          onRateTerm={onRateGlossaryTerm}
        />
      )}

      {/* SECTION 6: TIERED UK KS3 EXAM */}
      {activeTab === 'exam' && unit.exam && (
        <ExamAssessmentSection
          mode={mode}
          level1={unit.exam.level1}
          level2={unit.exam.level2}
          level3={unit.exam.level3}
          examMarks={state.examMarks}
          rubricChecks={state.rubricChecks}
          extendedDrafts={state.extendedDrafts}
          onScoreMcq={onScoreMcq}
          onToggleRubricPoint={onToggleRubricPoint}
          onUpdateDraft={onUpdateDraft}
        />
      )}

      {/* Bottom Section Completion Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-600 font-medium">
          Finished studying{' '}
          <strong className="text-slate-900">
            {LESSON_TABS.find((t) => t.id === activeTab)?.labelEN}
          </strong>{' '}
          for {unit.code}?
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleSectionDone(sectionKey)}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition whitespace-nowrap shrink-0 ${
              isSectionDone
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : `${theme.btn}`
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {isSectionDone
                ? 'Section Complete ✓'
                : 'Mark Section Complete (+20 XP)'}
            </span>
          </button>

          {activeTab !== 'exam' && (
            <button
              type="button"
              onClick={() => {
                const idx = LESSON_TABS.findIndex((t) => t.id === activeTab);
                if (idx >= 0 && idx + 1 < LESSON_TABS.length) {
                  onChangeTab(LESSON_TABS[idx + 1].id);
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition whitespace-nowrap shrink-0"
            >
              Next Part →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
