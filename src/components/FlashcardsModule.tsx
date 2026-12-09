import {useEffect, useMemo, useState} from 'react';
import {Shuffle} from 'lucide-react';
import {FLASHCARDS, SUBJECTS, TOPICS} from '../data/curriculum';
import {CardStatus, LanguageMode} from '../types/science';
import {BiText, SpeakBtn} from './BilingualUI';

interface FlashcardsModuleProps {
  mode: LanguageMode;
  cardMastery: Record<string, CardStatus>;
  onRateCard: (cardId: string, status: CardStatus) => void;
  initialTopicId: string | null;
}

export function FlashcardsModule({
  mode,
  cardMastery,
  onRateCard,
  initialTopicId,
}: FlashcardsModuleProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>(
    initialTopicId || 'all',
  );
  const [onlyPractice, setOnlyPractice] = useState<boolean>(false);
  const [flipped, setFlipped] = useState<boolean>(false);
  const [index, setIndex] = useState<number>(0);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);

  useEffect(() => {
    if (initialTopicId) {
      setSelectedTopic(initialTopicId);
      setIndex(0);
      setFlipped(false);
    }
  }, [initialTopicId]);

  const deck = useMemo(() => {
    let list = FLASHCARDS.filter(
      (c) => selectedTopic === 'all' || c.topicId === selectedTopic,
    );
    if (onlyPractice) {
      list = list.filter((c) => cardMastery[c.id] !== 'mastered');
    }
    if (shuffleSeed > 0) {
      list = [...list].sort(() => Math.random() - 0.5);
    }
    return list;
  }, [selectedTopic, onlyPractice, cardMastery, shuffleSeed]);

  const currentCard = deck[index] || deck[0];
  const topicMeta = currentCard
    ? TOPICS.find((t) => t.id === currentCard.topicId)
    : undefined;
  const subjStyle = topicMeta
    ? SUBJECTS[topicMeta.subject]
    : SUBJECTS['Working Scientifically'];

  const masteredCount = FLASHCARDS.filter(
    (c) => cardMastery[c.id] === 'mastered',
  ).length;
  const practiceCount = FLASHCARDS.filter(
    (c) => cardMastery[c.id] === 'practice',
  ).length;

  const handleRate = (status: CardStatus) => {
    if (!currentCard) return;
    onRateCard(currentCard.id, status);
    setFlipped(false);
    window.setTimeout(() => {
      setIndex((prev) => (prev + 1 >= deck.length ? 0 : prev + 1));
    }, 150);
  };

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Header & Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              <BiText
                en="Bilingual Flashcards & Pronunciation"
                ru="Двуязычные карточки и произношение"
                mode={mode}
                inline
              />
            </h2>
            <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs font-mono-lab">
              <span className="text-emerald-700 font-bold">
                ✓ Mastered: {masteredCount}/{FLASHCARDS.length}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-amber-600 font-bold">
                ↻ Practice Again: {practiceCount}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedTopic}
              aria-label="Filter flashcards by topic"
              onChange={(e) => {
                setSelectedTopic(e.target.value);
                setIndex(0);
                setFlipped(false);
              }}
              className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">
                All Topics ({FLASHCARDS.length} cards)
              </option>
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.term}: {t.titleEN}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                setOnlyPractice(!onlyPractice);
                setIndex(0);
                setFlipped(false);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition whitespace-nowrap shrink-0 ${
                onlyPractice
                  ? 'bg-amber-100 text-amber-800 border-amber-300'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Needs Practice Only
            </button>
            <button
              type="button"
              onClick={() => {
                setShuffleSeed((s) => s + 1);
                setIndex(0);
                setFlipped(false);
              }}
              className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-600"
              title="Shuffle Deck"
              aria-label="Shuffle Deck"
            >
              <Shuffle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Card Stage */}
      {deck.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">
            All cards in this filter are mastered!
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Turn off &quot;Needs Practice Only&quot; to review the full deck.
          </p>
          <button
            type="button"
            onClick={() => setOnlyPractice(false)}
            className="mt-4 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition"
          >
            Show All Cards
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-1">
            <span className="font-mono-lab">
              Card {Math.min(index + 1, deck.length)} of {deck.length}
            </span>
            <span>Click card to flip · Click speaker for UK audio</span>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped(!flipped)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="perspective-1000 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-3xl"
          >
            <div
              className={`relative w-full min-h-[290px] transition-transform duration-500 transform-style-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT */}
              <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-slate-200 shadow-md p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-600">
                    {topicMeta?.subject} · {topicMeta?.term}
                  </span>
                  {cardMastery[currentCard.id] === 'mastered' && (
                    <span className="font-bold text-emerald-700">
                      ✓ Mastered
                    </span>
                  )}
                  {cardMastery[currentCard.id] === 'practice' && (
                    <span className="font-bold text-amber-700">
                      ↻ Practice
                    </span>
                  )}
                </div>

                <div className="text-center my-auto py-4">
                  <div className="text-xs font-bold text-slate-400 mb-2">
                    English Scientific Term
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                    {currentCard.en}
                  </h3>
                  <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 px-4 py-2 rounded-full">
                    <SpeakBtn text={currentCard.en} size="md" />
                    <span className="text-xs font-bold text-teal-800">
                      Listen (en-GB)
                    </span>
                  </div>
                </div>

                <div className="text-center text-xs text-slate-400 font-medium">
                  Tap anywhere to reveal translation &amp; explanation →
                </div>
              </div>

              {/* BACK */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl border-2 border-slate-700 shadow-lg p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-teal-300">
                    {currentCard.en} · {subjStyle.labelRU}
                  </span>
                  <SpeakBtn text={`${currentCard.en}. ${currentCard.defEN}`} />
                </div>

                <div className="my-auto py-3 text-center">
                  {mode === 'EN_ONLY' ? (
                    <div>
                      <div className="text-xs text-teal-300 font-bold mb-2">
                        UK Exam Definition
                      </div>
                      <p className="text-lg sm:text-xl font-semibold text-white leading-relaxed">
                        {currentCard.defEN}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="text-xs text-teal-300 font-bold mb-1">
                        Russian Translation
                      </div>
                      {mode === 'EN_HINTS' ? (
                        <div className="mb-3">
                          <BiText
                            en={currentCard.en}
                            ru={currentCard.ru}
                            mode={mode}
                            className="text-xl font-bold text-white"
                            inline
                          />
                        </div>
                      ) : (
                        <h3 className="text-2xl font-extrabold text-teal-300 mb-3">
                          {currentCard.ru}
                        </h3>
                      )}
                      <div className="bg-white/10 rounded-2xl p-4 text-left space-y-2 border border-white/10">
                        <p className="text-sm text-white font-medium leading-relaxed">
                          {currentCard.defEN}
                        </p>
                        {mode === 'EN_RU' && (
                          <p className="text-xs text-slate-300 leading-relaxed border-t border-white/10 pt-2">
                            {currentCard.defRU}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="text-center text-xs text-slate-400">
                  Tap to flip back
                </div>
              </div>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setIndex((i) => (i - 1 + deck.length) % deck.length);
              }}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              ← Previous
            </button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleRate('practice')}
                className="px-5 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-extrabold transition active:scale-95 whitespace-nowrap shrink-0"
              >
                ↻ Practice Again (+2 XP)
              </button>
              <button
                type="button"
                onClick={() => handleRate('mastered')}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition active:scale-95 whitespace-nowrap shrink-0"
              >
                ✓ Know It (+10 XP)
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setIndex((i) => (i + 1) % deck.length);
              }}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
