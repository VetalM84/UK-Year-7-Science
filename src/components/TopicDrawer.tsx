import {CheckCircle2, Microscope, X} from 'lucide-react';
import {SUBJECTS} from '../data/curriculum';
import {LanguageMode, Topic} from '../types/science';
import {BiText, SpeakBtn} from './BilingualUI';

interface TopicDrawerProps {
  topic: Topic | null;
  mode: LanguageMode;
  isCompleted: boolean;
  onToggleComplete: (topicId: string) => void;
  onClose: () => void;
  onJumpFlashcards: (topicId: string) => void;
  onJumpQuiz: (topicId: string) => void;
}

export function TopicDrawer({
  topic,
  mode,
  isCompleted,
  onToggleComplete,
  onClose,
  onJumpFlashcards,
  onJumpQuiz,
}: TopicDrawerProps) {
  if (!topic) return null;
  const subj = SUBJECTS[topic.subject];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="topic-drawer-title"
        className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className={`bg-gradient-to-r ${subj.accent} p-6 text-white sticky top-0 z-10`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold opacity-90 mb-1">
                <span>{topic.term}</span>
                <span aria-hidden="true">·</span>
                <span>{topic.subject}</span>
              </div>
              <h2
                id="topic-drawer-title"
                className="text-xl sm:text-2xl font-extrabold"
              >
                {topic.titleEN}
              </h2>
              {mode !== 'EN_ONLY' && (
                <div className="text-sm text-white/90 font-medium mt-0.5">
                  {topic.titleRU}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lesson"
              className="p-2 rounded-full bg-white/15 hover:bg-white/25 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Core Concept */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-slate-500">
                Core Concept / Основная теория
              </h3>
              <SpeakBtn text={topic.conceptEN} />
            </div>
            <div
              className={`p-4 rounded-2xl border ${subj.softBg} border-slate-200`}
            >
              <BiText
                en={topic.conceptEN}
                ru={topic.conceptRU}
                mode={mode}
                className="text-sm text-slate-800 font-medium leading-relaxed"
                ruClassName="text-xs text-slate-600 mt-2 leading-relaxed border-t border-slate-200/70 pt-2"
              />
            </div>
          </div>

          {/* Lab Practicals */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 mb-2">
              Lab Practicals &amp; Skills / Практическая работа
            </h3>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
              <span className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 shrink-0">
                <Microscope className="w-5 h-5" />
              </span>
              <BiText
                en={topic.practicalsEN}
                ru={topic.practicalsRU}
                mode={mode}
                className="text-sm text-slate-800 font-medium leading-relaxed"
                ruClassName="text-xs text-slate-500 mt-1.5 leading-relaxed"
              />
            </div>
          </div>

          {/* Key Bilingual Vocabulary */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 mb-2.5">
              Key Bilingual Vocabulary ({topic.vocab.length} terms)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {topic.vocab.map((v, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white border border-slate-200 hover:border-teal-300 transition"
                >
                  <div className="min-w-0">
                    <BiText
                      en={v.en}
                      ru={v.ru}
                      mode={mode}
                      className="text-xs font-bold text-slate-900"
                      ruClassName="text-[11px] text-slate-500 mt-0.5"
                    />
                  </div>
                  <SpeakBtn text={v.en} />
                </div>
              ))}
            </div>
          </div>

          {/* Actions Footer */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onJumpFlashcards(topic.id)}
                className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition whitespace-nowrap shrink-0"
              >
                Practice Flashcards
              </button>
              <button
                type="button"
                onClick={() => onJumpQuiz(topic.id)}
                className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition whitespace-nowrap shrink-0"
              >
                Take Topic Quiz
              </button>
            </div>

            <button
              type="button"
              onClick={() => onToggleComplete(topic.id)}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 transition shadow-sm whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : `${subj.btn}`
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {isCompleted
                  ? 'Topic Completed ✓'
                  : 'Mark Topic Complete (+50 XP)'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
