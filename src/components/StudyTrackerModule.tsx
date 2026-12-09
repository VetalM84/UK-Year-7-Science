import {CheckCircle2, Flame} from 'lucide-react';
import {LanguageMode, StudyWeekState, TabId} from '../types/science';
import {BiText} from './BilingualUI';

interface StudyTrackerModuleProps {
  mode: LanguageMode;
  studyWeek: StudyWeekState;
  onToggleDay: (dayKey: 'day1' | 'day2' | 'day3') => void;
  onStartNewWeek: () => void;
  onNavigate: (tab: TabId) => void;
}

const SESSIONS: {
  key: 'day1' | 'day2' | 'day3';
  dayLabel: string;
  titleEN: string;
  titleRU: string;
  tasksEN: string;
  tasksRU: string;
  ctaLabel: string;
  ctaTab: TabId;
}[] = [
  {
    key: 'day1',
    dayLabel: 'Day 1 · 25–30 min',
    titleEN: 'Bilingual Vocabulary & Concept Check',
    titleRU: 'Словарь терминов (EN + RU) и произношение',
    tasksEN:
      'Review 8–10 key flashcards aloud using British English audio and sort them into "Know It" vs "Practice Again".',
    tasksRU:
      'Повторите 8–10 карточек вслух с британским аудио и распределите их по уровню знания.',
    ctaLabel: 'Open Flashcards',
    ctaTab: 'flashcards',
  },
  {
    key: 'day2',
    dayLabel: 'Day 2 · 25–30 min',
    titleEN: 'Theory Review & Interactive Mini-Lab',
    titleRU: 'Повтор теории и интерактивная мини-лаборатория',
    tasksEN:
      'Read one Term Roadmap lesson drawer (practicals + core concepts) and experiment in the Biology, Chemistry, or Physics Mini-Lab.',
    tasksRU:
      'Изучите одну тему в программе (практикумы и теорию) и проведите опыт в мини-лаборатории.',
    ctaLabel: 'Open Science Lab',
    ctaTab: 'lab',
  },
  {
    key: 'day3',
    dayLabel: 'Day 3 · 25–30 min',
    titleEN: 'KS3 Exam-Style Questions Practice',
    titleRU: 'Практика экзаменационных вопросов KS3',
    tasksEN:
      'Complete a topic quiz focusing on UK Command Words (Describe, Explain, Compare). Switch to "UK Exam Mode" for extra challenge!',
    tasksRU:
      'Пройдите тест по теме, обращая внимание на командные слова. Попробуйте режим «UK Exam Mode»!',
    ctaLabel: 'Open Exam Quiz',
    ctaTab: 'quiz',
  },
];

export function StudyTrackerModule({
  mode,
  studyWeek,
  onToggleDay,
  onStartNewWeek,
  onNavigate,
}: StudyTrackerModuleProps) {
  const daysDoneCount = [
    studyWeek.day1,
    studyWeek.day2,
    studyWeek.day3,
  ].filter(Boolean).length;

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              <BiText
                en="Weekly 3-Day Home Study Plan"
                ru="Недельный план: 3 занятия по 25–30 минут"
                mode={mode}
                inline
              />
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              <BiText
                en="Complete all 3 sessions each week to grow your study streak and earn +100 Bonus XP."
                ru="Выполните 3 сессии за неделю, чтобы продлить серию и получить +100 бонусных XP."
                mode={mode}
                inline
              />
            </p>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500" />
            <div>
              <div className="text-[11px] font-bold text-amber-700">
                Weekly Streak
              </div>
              <div className="text-sm font-extrabold font-mono-lab text-slate-900">
                {studyWeek.streak} Weeks
              </div>
            </div>
          </div>
        </div>

        {/* 3-Day Progress Bar */}
        <div className="mt-5">
          <div className="flex justify-between text-xs font-bold mb-1.5">
            <span className="text-slate-600">This Week&apos;s Progress</span>
            <span className="text-teal-700 font-mono-lab">
              {daysDoneCount} / 3 Sessions
            </span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-500"
              style={{width: `${(daysDoneCount / 3) * 100}%`}}
            />
          </div>
        </div>
      </div>

      {/* 3 Session Cards */}
      <div className="grid grid-cols-1 gap-4">
        {SESSIONS.map((s) => {
          const checked = !!studyWeek[s.key];
          return (
            <div
              key={s.key}
              className={`rounded-2xl border-2 p-5 transition-all bg-white shadow-sm ${
                checked
                  ? 'border-emerald-400 bg-emerald-50/30'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    aria-label={`Mark ${s.titleEN} complete`}
                    onClick={() => onToggleDay(s.key)}
                    className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center shrink-0 mt-0.5 transition ${
                      checked
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-white border-slate-300 hover:border-teal-500'
                    }`}
                  >
                    {checked && <CheckCircle2 className="w-4 h-4" />}
                  </button>
                  <div>
                    <div className="text-xs font-bold text-teal-700">
                      {s.dayLabel}
                    </div>
                    <h3
                      className={`text-base font-extrabold mt-1 ${
                        checked
                          ? 'line-through text-slate-400'
                          : 'text-slate-900'
                      }`}
                    >
                      <BiText en={s.titleEN} ru={s.titleRU} mode={mode} inline />
                    </h3>
                    <BiText
                      en={s.tasksEN}
                      ru={s.tasksRU}
                      mode={mode}
                      className="text-xs text-slate-600 mt-1 leading-relaxed"
                      ruClassName="text-xs text-slate-400 mt-1 leading-relaxed"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:shrink-0 pl-10 sm:pl-0">
                  <button
                    type="button"
                    onClick={() => onNavigate(s.ctaTab)}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition whitespace-nowrap shrink-0"
                  >
                    {s.ctaLabel} →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {daysDoneCount === 3 && (
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-5 text-white flex flex-wrap items-center justify-between gap-4 shadow-md">
          <div>
            <h3 className="font-extrabold text-lg">
              Week Complete! (+100 Bonus XP Awarded)
            </h3>
            <p className="text-xs text-emerald-100 mt-0.5">
              Ready for a fresh week of Year 7 Science?
            </p>
          </div>
          <button
            type="button"
            onClick={onStartNewWeek}
            className="px-4 py-2.5 rounded-xl bg-white text-emerald-800 text-xs font-extrabold hover:bg-emerald-50 transition whitespace-nowrap shrink-0"
          >
            Log Week &amp; Start New Week →
          </button>
        </div>
      )}
    </div>
  );
}
