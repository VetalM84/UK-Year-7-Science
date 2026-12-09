import {useState} from 'react';
import {CheckCircle2, ClipboardList, FlaskConical, ShieldAlert} from 'lucide-react';
import {LanguageMode, PracticalSpec} from '../../types/textbook';
import {BiText} from '../BilingualUI';

interface PracticalSectionProps {
  mode: LanguageMode;
  practical: PracticalSpec;
  onEarnXP: (xp: number) => void;
}

export function PracticalSection({
  mode,
  practical,
  onEarnXP,
}: PracticalSectionProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const handleSelect = (qId: string, idx: number, correctIdx: number) => {
    if (answers[qId] !== undefined) return;
    setAnswers((prev) => ({...prev, [qId]: idx}));
    if (idx === correctIdx) {
      onEarnXP(10);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Aim */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="p-2.5 rounded-xl bg-teal-100 text-teal-700 shrink-0">
            <FlaskConical className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              <BiText
                en={practical.titleEN}
                ru={practical.titleRU}
                mode={mode}
                inline
              />
            </h3>
            <div className="mt-2">
              <span className="text-xs font-extrabold text-teal-700">
                Aim:{' '}
              </span>
              <BiText
                en={practical.aimEN}
                ru={practical.aimRU}
                mode={mode}
                className="text-sm text-slate-700 inline"
                ruClassName="text-xs text-slate-500 mt-1"
                inline={mode === 'EN_ONLY'}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Variables Breakdown (IV / DV / CV) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="text-xs font-extrabold text-sky-700 mb-1.5">
            Independent Variable (IV — Change)
          </div>
          <BiText
            en={practical.iv.en}
            ru={practical.iv.ru}
            mode={mode}
            className="text-sm font-semibold text-slate-900"
            ruClassName="text-xs text-slate-500 mt-1"
          />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="text-xs font-extrabold text-purple-700 mb-1.5">
            Dependent Variable (DV — Measure)
          </div>
          <BiText
            en={practical.dv.en}
            ru={practical.dv.ru}
            mode={mode}
            className="text-sm font-semibold text-slate-900"
            ruClassName="text-xs text-slate-500 mt-1"
          />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="text-xs font-extrabold text-emerald-700 mb-1.5">
            Control Variables (CV — Keep Same)
          </div>
          <ul className="space-y-1.5">
            {practical.cv.map((item, i) => (
              <li key={i} className="text-xs text-slate-800">
                <BiText
                  en={`• ${item.en}`}
                  ru={item.ru}
                  mode={mode}
                  className="font-semibold"
                  ruClassName="text-[11px] text-slate-500"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Apparatus, Method, and Safety */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h4 className="font-bold text-slate-900 text-sm mb-3 flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-teal-600" />
              <span>Apparatus List</span>
            </h4>
            <ul className="space-y-2">
              {practical.apparatus.map((item, idx) => (
                <li
                  key={idx}
                  className="text-xs text-slate-800 pb-2 border-b border-slate-100 last:border-none last:pb-0"
                >
                  <BiText
                    en={item.en}
                    ru={item.ru}
                    mode={mode}
                    className="font-semibold"
                    ruClassName="text-[11px] text-slate-500 mt-0.5"
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-rose-50/70 rounded-2xl border border-rose-200 p-5">
            <h4 className="font-bold text-rose-900 text-sm mb-2.5 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>Safety Precautions</span>
            </h4>
            <ul className="space-y-2">
              {practical.safety.map((s, idx) => (
                <li key={idx} className="text-xs text-rose-900">
                  <BiText
                    en={`• ${s.en}`}
                    ru={s.ru}
                    mode={mode}
                    className="font-medium leading-relaxed"
                    ruClassName="text-[11px] text-rose-700 mt-0.5"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h4 className="font-bold text-slate-900 text-sm mb-3">
            Step-by-Step Practical Method
          </h4>
          <ol className="space-y-3">
            {practical.methodSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-slate-900 text-white font-mono-lab text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <BiText
                    en={step.en}
                    ru={step.ru}
                    mode={mode}
                    className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed"
                    ruClassName="text-xs text-slate-500 mt-1 leading-relaxed"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Sample Results Table & Data Analysis Questions */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
        <div>
          <h4 className="font-bold text-slate-900 text-sm mb-3">
            <BiText
              en={practical.tableTitleEN}
              ru={practical.tableTitleRU}
              mode={mode}
              inline
            />
          </h4>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200">
                  {practical.tableHeaders.map((h, i) => (
                    <th key={i} className="px-4 py-2.5 font-bold text-slate-700">
                      <BiText en={h.en} ru={h.ru} mode={mode} inline />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {practical.tableRows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b border-slate-100 last:border-none hover:bg-slate-50"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-2.5 ${
                          cIdx === 0 || !Number.isNaN(Number(cell))
                            ? 'font-mono-lab font-semibold text-slate-900'
                            : 'text-slate-700'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Graph & Data Questions */}
        <div className="space-y-4">
          <h4 className="font-bold text-slate-900 text-sm">
            Data &amp; Graph Interpretation Questions
          </h4>
          {practical.dataQuestions.map((dq, idx) => {
            const picked = answers[dq.id];
            const isAnswered = picked !== undefined;
            return (
              <div
                key={dq.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <BiText
                  en={`${idx + 1}. ${dq.qEN}`}
                  ru={dq.qRU}
                  mode={mode}
                  className="text-xs sm:text-sm font-bold text-slate-900"
                  ruClassName="text-xs text-slate-500 mt-1"
                />
                <div className="space-y-2">
                  {dq.options.map((opt, oIdx) => {
                    let cls =
                      'bg-white border-slate-200 text-slate-800 hover:bg-slate-100';
                    if (isAnswered) {
                      if (oIdx === dq.correct)
                        cls =
                          'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                      else if (picked === oIdx)
                        cls = 'bg-rose-50 border-rose-400 text-rose-900';
                      else cls = 'bg-white border-slate-200 text-slate-400';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelect(dq.id, oIdx, dq.correct)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs transition flex items-center justify-between gap-2 ${cls}`}
                      >
                        <BiText
                          en={opt.en}
                          ru={opt.ru}
                          mode={mode}
                          inline
                        />
                        {isAnswered && oIdx === dq.correct && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <div className="p-3 rounded-lg bg-slate-900 text-white text-xs">
                    <BiText
                      en={dq.expEN}
                      ru={dq.expRU}
                      mode={mode}
                      ruClassName="text-slate-300 mt-1"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
