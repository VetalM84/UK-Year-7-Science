import {useEffect, useMemo, useState} from 'react';
import {Award, CheckCircle2, RotateCcw} from 'lucide-react';
import {COMMAND_WORDS, QUIZ_QUESTIONS, TOPICS} from '../data/curriculum';
import {LanguageMode, QuizScore} from '../types/science';
import {BiText, SpeakBtn} from './BilingualUI';

interface QuizModuleProps {
  mode: LanguageMode;
  quizScores: Record<string, QuizScore>;
  onSaveQuizScore: (topicId: string, score: number, total: number) => void;
  onEarnXP: (amount: number) => void;
  initialTopicId: string | null;
}

export function QuizModule({
  mode,
  quizScores,
  onSaveQuizScore,
  onEarnXP,
  initialTopicId,
}: QuizModuleProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>(
    initialTopicId || 't1-ws',
  );
  const [qIndex, setQIndex] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);
  const [showCommandTrainer, setShowCommandTrainer] = useState<boolean>(true);

  const resetQuiz = () => {
    setQIndex(0);
    setSelectedOpt(null);
    setSessionCorrect(0);
    setFinished(false);
  };

  useEffect(() => {
    if (initialTopicId) {
      setSelectedTopic(initialTopicId);
      resetQuiz();
    }
  }, [initialTopicId]);

  const questions = useMemo(() => {
    if (selectedTopic === 'mock') return QUIZ_QUESTIONS.slice(0, 10);
    return QUIZ_QUESTIONS.filter((q) => q.topicId === selectedTopic);
  }, [selectedTopic]);

  const currentQ = questions[qIndex];

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null || !currentQ) return;
    setSelectedOpt(idx);
    if (idx === currentQ.correct) {
      setSessionCorrect((c) => c + 1);
      onEarnXP(15);
    }
  };

  const handleNext = () => {
    if (qIndex + 1 >= questions.length) {
      setFinished(true);
      onSaveQuizScore(selectedTopic, sessionCorrect, questions.length);
    } else {
      setQIndex((i) => i + 1);
      setSelectedOpt(null);
    }
  };

  const cmdMeta = currentQ
    ? COMMAND_WORDS.find((c) => c.word === currentQ.command)
    : undefined;

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* UK Exam Command Words Trainer */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700">
              <Award className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                <BiText
                  en="UK Exam Command Words Trainer"
                  ru="Тренировка экзаменационных команд (UK KS3)"
                  mode={mode}
                  inline
                />
              </h2>
              <p className="text-xs text-slate-500">
                <BiText
                  en="Master Describe, Explain, and Compare to win full marks in British tests"
                  ru="Различайте Describe, Explain и Compare для максимального балла"
                  mode={mode}
                  inline
                />
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowCommandTrainer(!showCommandTrainer)}
            className="text-xs font-bold text-indigo-600 hover:underline px-2 py-1 whitespace-nowrap shrink-0"
          >
            {showCommandTrainer ? 'Hide Guide' : 'Show Guide'}
          </button>
        </div>

        {showCommandTrainer && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
            {COMMAND_WORDS.map((cw) => (
              <div
                key={cw.word}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs font-extrabold px-2.5 py-0.5 rounded-lg border ${cw.color}`}
                  >
                    {cw.word}
                  </span>
                  {mode !== 'EN_ONLY' && (
                    <span className="text-xs font-bold text-slate-500">
                      {cw.ru}
                    </span>
                  )}
                </div>
                <BiText
                  en={cw.ruleEN}
                  ru={cw.ruleRU}
                  mode={mode}
                  className="text-xs text-slate-800 font-semibold leading-snug"
                  ruClassName="text-[11px] text-slate-500 mt-1"
                />
                <div className="mt-2 pt-2 border-t border-slate-200 text-[11px] italic text-slate-600">
                  <BiText en={cw.exampleEN} ru={cw.exampleRU} mode={mode} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quiz Selector */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <label
            htmlFor="topic-quiz-select"
            className="text-xs font-bold text-slate-500"
          >
            Topic Quiz:
          </label>
          <select
            id="topic-quiz-select"
            value={selectedTopic}
            onChange={(e) => {
              setSelectedTopic(e.target.value);
              resetQuiz();
            }}
            className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.term} — {t.titleEN}{' '}
                {quizScores[t.id]
                  ? `(Best: ${quizScores[t.id].best}/${quizScores[t.id].total})`
                  : ''}
              </option>
            ))}
            <option value="mock">Mixed KS3 Mock Exam (10 Qs)</option>
          </select>
        </div>
        <button
          type="button"
          onClick={resetQuiz}
          className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restart Quiz</span>
        </button>
      </div>

      {/* Active Question or Finished Summary */}
      {finished ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900 font-mono-lab">
            Quiz Complete! {sessionCorrect} / {questions.length}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            You earned +{sessionCorrect * 15} XP in this practice session.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={resetQuiz}
              className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold"
            >
              Try Again
            </button>
          </div>
        </div>
      ) : currentQ ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-mono-lab font-bold text-slate-500">
                Question {qIndex + 1} / {questions.length}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span
                className={`font-extrabold px-2 py-0.5 rounded-md border ${
                  cmdMeta
                    ? cmdMeta.color
                    : 'bg-amber-100 text-amber-800 border-amber-300'
                }`}
              >
                Command: {currentQ.command}
              </span>
            </div>
            <SpeakBtn text={currentQ.qEN} />
          </div>

          <div className="mb-5">
            <BiText
              en={currentQ.qEN}
              ru={currentQ.qRU}
              mode={mode}
              className="text-base sm:text-lg font-bold text-slate-900 leading-snug"
              ruClassName="text-sm text-slate-500 mt-1.5 leading-snug"
            />
          </div>

          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const isAnswered = selectedOpt !== null;
              const isCorrect = idx === currentQ.correct;
              const isSelected = idx === selectedOpt;

              let btnClass =
                'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800';
              if (isAnswered) {
                if (isCorrect)
                  btnClass =
                    'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500';
                else if (isSelected)
                  btnClass = 'bg-rose-50 border-rose-400 text-rose-900';
                else
                  btnClass =
                    'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3 ${btnClass}`}
                >
                  <span className="font-mono-lab text-xs font-bold w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <div className="flex-1">
                    <BiText
                      en={opt.en}
                      ru={opt.ru}
                      mode={mode}
                      className="text-sm font-semibold"
                      ruClassName="text-xs opacity-80 mt-0.5"
                    />
                  </div>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && (
            <div className="mt-5 p-4 rounded-2xl bg-slate-900 text-white">
              <div className="flex items-center justify-between mb-1">
                <span
                  className={`text-xs font-extrabold tracking-wide ${
                    selectedOpt === currentQ.correct
                      ? 'text-emerald-400'
                      : 'text-amber-400'
                  }`}
                >
                  {selectedOpt === currentQ.correct
                    ? '✓ Correct! (+15 XP)'
                    : '✗ Science Check'}
                </span>
                <SpeakBtn text={currentQ.expEN} />
              </div>
              <BiText
                en={currentQ.expEN}
                ru={currentQ.expRU}
                mode={mode}
                className="text-sm text-slate-100 leading-relaxed"
                ruClassName="text-xs text-slate-300 mt-1.5 leading-relaxed"
              />
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-extrabold transition"
                >
                  {qIndex + 1 >= questions.length
                    ? 'Finish Quiz →'
                    : 'Next Question →'}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
