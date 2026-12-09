import {useState} from 'react';
import {BookOpen, RotateCcw} from 'lucide-react';
import {GlossaryEntry, LanguageMode} from '../../types/textbook';
import {BiText, SpeakBtn} from '../BilingualUI';

interface GlossarySectionProps {
  mode: LanguageMode;
  entries: GlossaryEntry[];
  mastery: Record<string, 'mastered' | 'practice'>;
  onRateTerm: (termId: string, status: 'mastered' | 'practice') => void;
}

export function GlossarySection({
  mode,
  entries,
  mastery,
  onRateTerm,
}: GlossarySectionProps) {
  const [viewMode, setViewMode] = useState<'list' | 'cards'>('list');
  const [cardIdx, setCardIdx] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  const activeCard = entries[cardIdx] || entries[0];
  const masteredCount = entries.filter((e) => mastery[e.id] === 'mastered').length;

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-teal-600" />
            <BiText
              en="Contextual Bilingual Glossary"
              ru="Словарь терминов в контексте"
              mode={mode}
              inline
            />
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 font-mono-lab">
            {masteredCount} / {entries.length} terms mastered · Tap speaker for British English (en-GB)
          </p>
        </div>

        <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'list'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            Context List
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode('cards');
              setFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === 'cards'
                ? 'bg-white text-teal-700 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            Flip-Card Drill
          </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {entries.map((entry) => {
            const status = mastery[entry.id];
            return (
              <div
                key={entry.id}
                className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between ${
                  status === 'mastered'
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-extrabold text-slate-900">
                          {entry.termEN}
                        </h4>
                        <span className="text-[11px] italic text-slate-400">
                          {entry.partOfSpeech}
                        </span>
                      </div>
                      {mode !== 'EN_ONLY' && (
                        <div className="text-xs font-bold text-teal-700 mt-0.5">
                          <BiText en={entry.termRU} mode={mode === 'EN_HINTS' ? 'EN_HINTS' : 'EN_RU'} ru={mode === 'EN_HINTS' ? entry.termRU : undefined} />
                        </div>
                      )}
                    </div>
                    <SpeakBtn
                      text={`${entry.termEN}. ${entry.definitionEN} ${entry.contextEN}`}
                    />
                  </div>

                  <BiText
                    en={entry.definitionEN}
                    ru={entry.definitionRU}
                    mode={mode}
                    className="text-xs text-slate-700 font-medium leading-relaxed"
                    ruClassName="text-xs text-slate-500 mt-1 leading-relaxed"
                  />

                  <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="text-[11px] font-bold text-slate-400 mb-0.5">
                      In Context
                    </div>
                    <BiText
                      en={`"${entry.contextEN}"`}
                      ru={entry.contextRU}
                      mode={mode}
                      className="text-xs italic text-slate-800 leading-relaxed"
                      ruClassName="text-[11px] text-slate-500 mt-1"
                    />
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onRateTerm(entry.id, 'practice')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                      status === 'practice'
                        ? 'bg-amber-100 text-amber-800 border-amber-300'
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    ↻ Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => onRateTerm(entry.id, 'mastered')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                      status === 'mastered'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-emerald-50'
                    }`}
                  >
                    ✓ Know It
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : activeCard ? (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex justify-between text-xs font-mono-lab text-slate-500">
            <span>
              Card {cardIdx + 1} / {entries.length}
            </span>
            <span>Tap card to flip</span>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="perspective-1000 cursor-pointer select-none"
          >
            <div
              className={`relative w-full min-h-[270px] transition-transform duration-500 transform-style-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-slate-200 p-8 flex flex-col justify-between shadow-md">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span>{activeCard.partOfSpeech}</span>
                  <SpeakBtn text={activeCard.termEN} size="md" />
                </div>
                <div className="text-center my-auto">
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {activeCard.termEN}
                  </h4>
                </div>
                <div className="text-center text-xs text-slate-400">
                  Tap to reveal Russian translation &amp; context →
                </div>
              </div>

              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-900 text-white rounded-3xl border-2 border-slate-700 p-7 flex flex-col justify-between shadow-lg">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-teal-300">
                    {activeCard.termEN}
                  </span>
                  <SpeakBtn
                    text={`${activeCard.definitionEN}. ${activeCard.contextEN}`}
                  />
                </div>
                <div className="my-auto space-y-3">
                  {mode !== 'EN_ONLY' && (
                    <div className="text-xl font-extrabold text-teal-300 text-center">
                      {activeCard.termRU}
                    </div>
                  )}
                  <p className="text-sm text-slate-100 leading-relaxed">
                    {activeCard.definitionEN}
                  </p>
                  <p className="text-xs italic text-slate-300 border-t border-white/10 pt-2">
                    &ldquo;{activeCard.contextEN}&rdquo;
                  </p>
                </div>
                <div className="text-center text-xs text-slate-400">
                  <RotateCcw className="w-3 h-3 inline mr-1" /> Tap to flip back
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i - 1 + entries.length) % entries.length);
              }}
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600"
            >
              ← Prev
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onRateTerm(activeCard.id, 'practice');
                  setFlipped(false);
                  setCardIdx((i) => (i + 1) % entries.length);
                }}
                className="px-4 py-2 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold"
              >
                ↻ Practice Again
              </button>
              <button
                type="button"
                onClick={() => {
                  onRateTerm(activeCard.id, 'mastered');
                  setFlipped(false);
                  setCardIdx((i) => (i + 1) % entries.length);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                ✓ Know It (+5 XP)
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i + 1) % entries.length);
              }}
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600"
            >
              Next →
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
