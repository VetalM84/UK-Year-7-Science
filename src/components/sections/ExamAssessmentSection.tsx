import {useState} from 'react';
import {Award, CheckCircle2, FileText} from 'lucide-react';
import {
  ExtendedResponseQuestion,
  LanguageMode,
  TieredMcqQuestion,
} from '../../types/textbook';
import {BiText, SpeakBtn} from '../BilingualUI';

interface ExamAssessmentSectionProps {
  mode: LanguageMode;
  level1: TieredMcqQuestion[];
  level2: TieredMcqQuestion[];
  level3: ExtendedResponseQuestion;
  examMarks: Record<string, number>;
  rubricChecks: Record<string, string[]>;
  extendedDrafts: Record<string, string>;
  onScoreMcq: (questionId: string, marks: number) => void;
  onToggleRubricPoint: (questionId: string, pointId: string, totalPoints: number) => void;
  onUpdateDraft: (questionId: string, text: string) => void;
}

export function ExamAssessmentSection({
  mode,
  level1,
  level2,
  level3,
  examMarks,
  rubricChecks,
  extendedDrafts,
  onScoreMcq,
  onToggleRubricPoint,
  onUpdateDraft,
}: ExamAssessmentSectionProps) {
  const [pickedMcq, setPickedMcq] = useState<Record<string, number>>({});
  const [showModel, setShowModel] = useState<boolean>(false);

  const allMcqs = [...level1, ...level2];
  const checkedRubric = rubricChecks[level3.id] || [];
  const totalPossible =
    allMcqs.reduce((acc, q) => acc + q.marks, 0) + level3.marks;
  const totalEarned =
    allMcqs.reduce((acc, q) => acc + (examMarks[q.id] || 0), 0) +
    checkedRubric.length;

  const handlePick = (q: TieredMcqQuestion, idx: number) => {
    if (pickedMcq[q.id] !== undefined) return;
    setPickedMcq((prev) => ({...prev, [q.id]: idx}));
    onScoreMcq(q.id, idx === q.correct ? q.marks : 0);
  };

  const renderMcqBlock = (titleEN: string, titleRU: string, qs: TieredMcqQuestion[]) => (
    <div className="space-y-4">
      <h3 className="text-base font-extrabold text-slate-900">
        <BiText en={titleEN} ru={titleRU} mode={mode} inline />
      </h3>
      {qs.map((q, idx) => {
        const chosen = pickedMcq[q.id];
        const isAnswered = chosen !== undefined;
        return (
          <div
            key={q.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono-lab font-bold text-slate-500">
                  Q{idx + 1}
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="font-extrabold text-indigo-700">
                  Command: {q.command}
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="font-mono-lab font-bold text-slate-700">
                  [{q.marks} {q.marks === 1 ? 'mark' : 'marks'}]
                </span>
              </div>
              <SpeakBtn text={q.qEN} />
            </div>

            <BiText
              en={q.qEN}
              ru={q.qRU}
              mode={mode}
              className="text-sm font-bold text-slate-900 leading-snug"
              ruClassName="text-xs text-slate-500 mt-1"
            />

            <div className="space-y-2">
              {q.options.map((opt, oIdx) => {
                let cls =
                  'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800';
                if (isAnswered) {
                  if (oIdx === q.correct) {
                    cls =
                      'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                  } else if (chosen === oIdx) {
                    cls = 'bg-rose-50 border-rose-400 text-rose-900';
                  } else {
                    cls = 'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
                  }
                }
                return (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handlePick(q, oIdx)}
                    className={`w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 ${cls}`}
                  >
                    <span className="font-mono-lab text-xs font-bold w-5 h-5 rounded bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <div className="flex-1 text-xs sm:text-sm">
                      <BiText en={opt.en} ru={opt.ru} mode={mode} />
                    </div>
                    {isAnswered && oIdx === q.correct && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="p-3.5 rounded-xl bg-slate-900 text-white text-xs">
                <div className="font-bold text-teal-300 mb-1">
                  UK Mark Scheme ({chosen === q.correct ? `${q.marks}/${q.marks}` : `0/${q.marks}`} marks):
                </div>
                <BiText
                  en={q.markSchemeEN}
                  ru={q.markSchemeRU}
                  mode={mode}
                  ruClassName="text-slate-300 mt-1"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Unit Assessment Score Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="p-2.5 rounded-xl bg-indigo-100 text-indigo-700">
            <Award className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              <BiText
                en="Tiered UK KS3 Exam Assessment (1–6 Marks)"
                ru="Экзамен в формате UK KS3 (от 1 до 6 баллов)"
                mode={mode}
                inline
              />
            </h2>
            <p className="text-xs text-slate-500">
              Progress from 1–2 mark recall to 3–4 mark application and a 6-mark extended response.
            </p>
          </div>
        </div>
        <div className="px-4 py-2 rounded-xl bg-slate-900 text-white font-mono-lab text-sm font-bold">
          Unit Score: {totalEarned} / {totalPossible} marks
        </div>
      </div>

      {/* Level 1 */}
      {renderMcqBlock(
        'Level 1 (1–2 Marks): Recall, State & Identify',
        'Уровень 1 (1–2 балла): Базовые знания и термины',
        level1,
      )}

      {/* Level 2 */}
      {renderMcqBlock(
        'Level 2 (3–4 Marks): Application, Calculations & Explain/Compare',
        'Уровень 2 (3–4 балла): Расчёты и объяснение процессов',
        level2,
      )}

      {/* Level 3: 6-Mark Extended Response */}
      <div className="bg-white rounded-2xl border-2 border-indigo-200 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              Level 3: 6-Mark Extended Response
            </h3>
          </div>
          <span className="font-mono-lab text-xs font-bold px-3 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200">
            Self-Marked: {checkedRubric.length} / 6 marks
          </span>
        </div>

        <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-indigo-800">
              Command: {level3.command}
            </span>
            <SpeakBtn text={level3.promptEN} />
          </div>
          <BiText
            en={level3.promptEN}
            ru={level3.promptRU}
            mode={mode}
            className="text-sm font-bold text-slate-900 leading-relaxed"
            ruClassName="text-xs text-slate-600 mt-1.5 leading-relaxed"
          />
          <div className="pt-2 border-t border-indigo-200/70 text-xs text-indigo-900">
            <BiText
              en={level3.guidanceEN}
              ru={level3.guidanceRU}
              mode={mode}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={`ext-${level3.id}`}
            className="block text-xs font-bold text-slate-700 mb-1.5"
          >
            Your Extended Answer (Draft in English before checking the Mark Scheme):
          </label>
          <textarea
            id={`ext-${level3.id}`}
            rows={5}
            value={extendedDrafts[level3.id] || ''}
            onChange={(e) => onUpdateDraft(level3.id, e.target.value)}
            placeholder="Write 4–6 clear scientific sentences covering every bullet point..."
            className="w-full rounded-xl border border-slate-300 p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Interactive 6-Point Mark Scheme Rubric */}
        <div className="space-y-2.5">
          <div className="text-xs font-extrabold text-slate-700">
            Interactive Mark Scheme Checklist (Tick each point you included — 1 mark each):
          </div>
          {level3.rubricPoints.map((pt, idx) => {
            const isChecked = checkedRubric.includes(pt.id);
            return (
              <button
                key={pt.id}
                type="button"
                onClick={() =>
                  onToggleRubricPoint(level3.id, pt.id, level3.rubricPoints.length)
                }
                className={`w-full text-left p-3 rounded-xl border transition flex items-start gap-3 ${
                  isChecked
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                    isChecked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-slate-300'
                  }`}
                >
                  {isChecked ? '✓' : idx + 1}
                </span>
                <div className="text-xs flex-1">
                  <BiText
                    en={pt.pointEN}
                    ru={pt.pointRU}
                    mode={mode}
                    className="font-semibold"
                    ruClassName="text-[11px] opacity-80 mt-0.5"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Model Band 3 Answer */}
        <div>
          <button
            type="button"
            onClick={() => setShowModel((m) => !m)}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
          >
            {showModel ? 'Hide Model Band 3 Answer' : 'Reveal Model Band 3 (6/6) Answer'}
          </button>

          {showModel && (
            <div className="mt-3 p-4 rounded-xl bg-slate-900 text-white space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-emerald-400">
                  Band 3 Model Response (6/6 Marks)
                </span>
                <SpeakBtn text={level3.modelAnswerEN} />
              </div>
              <BiText
                en={level3.modelAnswerEN}
                ru={level3.modelAnswerRU}
                mode={mode}
                className="text-xs sm:text-sm text-slate-100 leading-relaxed"
                ruClassName="text-xs text-slate-300 mt-2 pt-2 border-t border-white/10 leading-relaxed"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
