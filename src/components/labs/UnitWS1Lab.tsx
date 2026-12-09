import {useState} from 'react';
import {AlertTriangle, CheckCircle2, Flame, ShieldAlert} from 'lucide-react';
import {LanguageMode} from '../../types/textbook';
import {BiText, SpeakBtn} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

const HAZARDS = [
  {
    id: 'corrosive',
    nameEN: 'Corrosive',
    nameRU: 'Едкое вещество',
    glyph: '⚗️',
    descEN: 'Destroys skin, eyes, and metals on contact (e.g. hydrochloric acid). Wear goggles and rinse spills immediately.',
    descRU: 'Разрушает кожу, глаза и металлы при контакте (например, соляная кислота). Носите очки и сразу смывайте капли.',
  },
  {
    id: 'toxic',
    nameEN: 'Toxic',
    nameRU: 'Токсично (Яд)',
    glyph: '☠️',
    descEN: 'Can cause serious poisoning or death if swallowed, breathed in, or absorbed through skin.',
    descRU: 'Вызывает тяжёлое отравление при проглатывании, вдыхании или попадании на кожу.',
  },
  {
    id: 'flammable',
    nameEN: 'Flammable',
    nameRU: 'Огнеопасно',
    glyph: '🔥',
    descEN: 'Catches fire easily near sparks or naked flames (e.g. ethanol). Heat using a hot water bath, never a Bunsen burner.',
    descRU: 'Легко загорается рядом с огнём (например, этанол). Нагревайте только на водяной бане.',
  },
  {
    id: 'oxidising',
    nameEN: 'Oxidising',
    nameRU: 'Окислитель',
    glyph: '⭕',
    descEN: 'Releases oxygen that makes nearby flammable materials burn much more fiercely.',
    descRU: 'Выделяет кислород, резко усиливая горение других материалов.',
  },
  {
    id: 'irritant',
    nameEN: 'Irritant / Harmful',
    nameRU: 'Раздражающее',
    glyph: '❗',
    descEN: 'Causes skin itching, redness, or eye irritation; wash hands after handling.',
    descRU: 'Вызывает покраснение кожи и раздражение глаз; после работы вымойте руки.',
  },
  {
    id: 'biohazard',
    nameEN: 'Biohazard',
    nameRU: 'Биологическая опасность',
    glyph: '☣️',
    descEN: 'Contains harmful bacteria or viruses that can cause infection; disinfect benches and wear gloves.',
    descRU: 'Содержит бактерии или вирусы; обрабатывайте стол дезинфектором и работайте в перчатках.',
  },
];

const SCENARIOS = [
  {
    id: 's1',
    titleEN: '1. Sugar Dissolving Speed',
    titleRU: '1. Скорость растворения сахара',
    promptEN:
      'A student tests how water temperature (20 °C, 40 °C, 60 °C) affects the time taken for 5 g of sugar to dissolve in 100 cm³ of water.',
    promptRU:
      'Ученик проверяет, как температура воды (20, 40, 60 °C) влияет на время растворения 5 г сахара в 100 см³ воды.',
    ivOptions: ['Water temperature (°C)', 'Time to dissolve (s)', 'Volume of water (100 cm³)'],
    ivCorrect: 0,
    dvOptions: ['Mass of sugar (5 g)', 'Time taken to dissolve (s)', 'Type of beaker'],
    dvCorrect: 1,
    cvOptions: ['Volume of water & mass of sugar', 'Water temperature', 'Time taken to dissolve'],
    cvCorrect: 0,
  },
  {
    id: 's2',
    titleEN: '2. Parachute Descent Time',
    titleRU: '2. Время спуска парашюта',
    promptEN:
      'A class drops paper parachutes of different canopy areas (100 cm², 200 cm², 400 cm²) from a 3.0 m balcony and times how long each takes to hit the floor.',
    promptRU:
      'Класс сбрасывает бумажные парашюты разной площади (100, 200, 400 см²) с высоты 3.0 м и замеряет время падения.',
    ivOptions: ['Drop height (3.0 m)', 'Canopy surface area (cm²)', 'Time to reach floor (s)'],
    ivCorrect: 1,
    dvOptions: ['Time taken to fall (s)', 'Canopy surface area (cm²)', 'Mass of paperclip weight'],
    dvCorrect: 0,
    cvOptions: ['Drop height (3.0 m) & attached mass', 'Canopy surface area', 'Descent time'],
    cvCorrect: 0,
  },
  {
    id: 's3',
    titleEN: '3. Friction on Different Ramps',
    titleRU: '3. Трение на разных поверхностях',
    promptEN:
      'A student pulls a 500 g wooden block across wood, carpet, and sandpaper using a Newton meter at steady speed.',
    promptRU:
      'Ученик равномерно тянет деревянный брусок массой 500 г по дереву, ковру и наждачной бумаге с помощью динамометра.',
    ivOptions: ['Type of surface', 'Pulling force (N)', 'Mass of block (500 g)'],
    ivCorrect: 0,
    dvOptions: ['Type of surface', 'Pulling force / Friction (N)', 'Length of string'],
    dvCorrect: 1,
    cvOptions: ['Mass of block (500 g) & steady speed', 'Type of surface', 'Newton meter reading'],
    cvCorrect: 0,
  },
  {
    id: 's4',
    titleEN: '4. Acid & Magnesium Gas Speed',
    titleRU: '4. Скорость реакции кислоты и магния',
    promptEN:
      'A student drops identical 2 cm magnesium strips into 25 cm³ of acid of different concentrations (0.5 M, 1.0 M, 2.0 M) and measures gas volume produced in 30 s.',
    promptRU:
      'Ученик опускает одинаковые полоски магния (2 см) в 25 см³ кислоты разной концентрации и измеряет объём газа за 30 с.',
    ivOptions: ['Volume of gas in 30 s', 'Acid concentration (M)', 'Length of magnesium (2 cm)'],
    ivCorrect: 1,
    dvOptions: ['Volume of hydrogen gas produced (cm³)', 'Acid concentration (M)', 'Acid volume (25 cm³)'],
    dvCorrect: 0,
    cvOptions: ['2 cm magnesium strip & 25 cm³ acid volume', 'Acid concentration', 'Gas volume produced'],
    cvCorrect: 0,
  },
  {
    id: 's5',
    titleEN: '5. Plant Growth & Light Colour',
    titleRU: '5. Рост растений при разном свете',
    promptEN:
      'Three identical cress seedlings receive equal water and soil under red, green, or white lamps for 14 days, then their stem height (mm) is measured.',
    promptRU:
      'Три одинаковых ростка кресс-салата с равным поливом выращивают 14 дней под красной, зелёной и белой лампами, затем измеряют высоту (мм).',
    ivOptions: ['Colour of light', 'Stem height after 14 days (mm)', 'Volume of water given'],
    ivCorrect: 0,
    dvOptions: ['Colour of light', 'Seedling stem height (mm)', 'Soil type'],
    dvCorrect: 1,
    cvOptions: ['Water volume, soil type & 14-day duration', 'Colour of light', 'Final stem height'],
    cvCorrect: 0,
  },
];

export function UnitWS1Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  const [gasOn, setGasOn] = useState(true);
  const [airHole, setAirHole] = useState<'closed' | 'half' | 'open'>('closed');
  const [selectedHazard, setSelectedHazard] = useState(HAZARDS[0]);

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [ivPick, setIvPick] = useState<number | null>(null);
  const [dvPick, setDvPick] = useState<number | null>(null);
  const [cvPick, setCvPick] = useState<number | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  const scenario = SCENARIOS[scenarioIdx];
  const allPicked = ivPick !== null && dvPick !== null && cvPick !== null;
  const allCorrect =
    ivPick === scenario.ivCorrect &&
    dvPick === scenario.dvCorrect &&
    cvPick === scenario.cvCorrect;

  const handleCheckScenario = () => {
    if (allCorrect && !solvedIds.includes(scenario.id)) {
      const next = [...solvedIds, scenario.id];
      setSolvedIds(next);
      if (next.length >= 3 && !isLabDone) {
        onCompleteLab();
      }
    }
  };

  const flameTemp = !gasOn
    ? '22 °C (Off)'
    : airHole === 'closed'
      ? '~300 °C (Yellow Safety)'
      : airHole === 'half'
        ? '~900 °C (Gentle Blue)'
        : '~1,500 °C (Roaring Blue)';

  return (
    <div className="space-y-6">
      {/* Part 1: Virtual Bunsen Burner & Hazard Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Bunsen Burner */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
                <Flame className="w-4 h-4" />
              </span>
              <BiText
                en="Virtual Bunsen Burner & Collar Control"
                ru="Виртуальная горелка Бунзена"
                mode={mode}
                inline
              />
            </h3>
            <span className="font-mono-lab text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
              {flameTemp}
            </span>
          </div>

          <div className="bg-slate-900 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-5 text-white">
            {/* Bunsen SVG */}
            <svg viewBox="0 0 180 220" className="w-40 h-48 shrink-0">
              {/* Flame */}
              {gasOn && airHole === 'closed' && (
                <g>
                  <path
                    d="M90,18 C112,55 114,92 90,104 C66,92 68,55 90,18 Z"
                    fill="#facc15"
                    opacity="0.92"
                  />
                  <path
                    d="M90,45 C102,70 100,92 90,100 C80,92 78,70 90,45 Z"
                    fill="#fef08a"
                  />
                </g>
              )}
              {gasOn && airHole === 'half' && (
                <g>
                  <path
                    d="M90,26 C106,60 107,92 90,104 C73,92 74,60 90,26 Z"
                    fill="#3b82f6"
                    opacity="0.82"
                  />
                  <path
                    d="M90,58 C97,75 97,94 90,102 C83,94 83,75 90,58 Z"
                    fill="#93c5fd"
                  />
                </g>
              )}
              {gasOn && airHole === 'open' && (
                <g>
                  <path
                    d="M90,14 C108,54 106,92 90,104 C74,92 72,54 90,14 Z"
                    fill="#2563eb"
                    opacity="0.88"
                  />
                  <path
                    d="M90,46 L100,102 L80,102 Z"
                    fill="#38bdf8"
                    opacity="0.95"
                  />
                  <circle cx="90" cy="46" r="3" fill="#e0f2fe" />
                </g>
              )}
              {/* Chimney / Barrel */}
              <rect x="81" y="102" width="18" height="72" rx="2" fill="#94a3b8" />
              {/* Collar */}
              <rect x="77" y="150" width="26" height="18" rx="3" fill="#475569" />
              {/* Air Hole indicator */}
              {airHole !== 'closed' && (
                <ellipse
                  cx="90"
                  cy="159"
                  rx={airHole === 'open' ? 7 : 4}
                  ry={airHole === 'open' ? 5 : 3}
                  fill="#0f172a"
                />
              )}
              {/* Gas Tube & Base */}
              <rect x="42" y="175" width="40" height="8" rx="3" fill="#64748b" />
              <path d="M55,188 L125,188 L135,204 L45,204 Z" fill="#334155" />
              <text
                x="90"
                y="216"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="10"
              >
                Heatproof Mat
              </text>
            </svg>

            <div className="flex-1 space-y-3 w-full">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-300">
                  Bench Gas Tap:
                </span>
                <button
                  type="button"
                  onClick={() => setGasOn((g) => !g)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
                    gasOn
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-700 text-slate-200'
                  }`}
                >
                  {gasOn ? 'Gas ON' : 'Gas OFF'}
                </button>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-300 mb-1.5">
                  Collar Air Hole Position:
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      {id: 'closed', label: 'Closed'},
                      {id: 'half', label: 'Half Open'},
                      {id: 'open', label: 'Fully Open'},
                    ] as const
                  ).map((pos) => (
                    <button
                      key={pos.id}
                      type="button"
                      onClick={() => setAirHole(pos.id)}
                      className={`py-2 px-2 rounded-lg text-xs font-bold border transition ${
                        airHole === pos.id
                          ? 'bg-teal-500 text-slate-950 border-teal-400'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {pos.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-xs leading-relaxed text-slate-200">
                {!gasOn ? (
                  <BiText
                    en="Gas tap closed. Always close the air hole BEFORE lighting with a splint."
                    ru="Кран закрыт. Перед поджигом всегда закрывайте воздушное отверстие."
                    mode={mode}
                  />
                ) : airHole === 'closed' ? (
                  <BiText
                    en="Incomplete combustion: bright yellow safety flame (~300 °C) leaves black carbon soot on glassware."
                    ru="Неполное сгорание: яркое жёлтое пламя (~300 °C), оставляет чёрную копоть."
                    mode={mode}
                  />
                ) : airHole === 'half' ? (
                  <BiText
                    en="Medium blue flame (~900 °C): steady gentle heating without soot."
                    ru="Среднее синее пламя (~900 °C): спокойный нагрев без копоти."
                    mode={mode}
                  />
                ) : (
                  <BiText
                    en="Complete combustion: roaring blue flame (~1,500 °C)! Hottest point is just above the bright inner blue cone."
                    ru="Полное сгорание: горячее синее пламя (~1 500 °C)! Самая горячая точка — над вершиной внутреннего конуса."
                    mode={mode}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Hazard Diamond Inspector */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-rose-100 text-rose-700">
                <ShieldAlert className="w-4 h-4" />
              </span>
              <BiText
                en="CLP/GHS Hazard Symbol Inspector"
                ru="Знаки опасности в лаборатории"
                mode={mode}
                inline
              />
            </h3>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-4">
            {HAZARDS.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setSelectedHazard(h)}
                className={`p-2.5 rounded-xl border-2 flex flex-col items-center gap-1 transition ${
                  selectedHazard.id === h.id
                    ? 'border-rose-600 bg-rose-50 shadow-sm'
                    : 'border-slate-200 bg-slate-50 hover:border-rose-300'
                }`}
              >
                <span className="w-9 h-9 rotate-45 border-2 border-rose-600 bg-white flex items-center justify-center rounded-sm my-1">
                  <span className="-rotate-45 text-base">{h.glyph}</span>
                </span>
                <span className="text-[11px] font-bold text-slate-800 text-center leading-tight">
                  {h.nameEN.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="font-extrabold text-slate-900 text-base">
                <BiText
                  en={selectedHazard.nameEN}
                  ru={selectedHazard.nameRU}
                  mode={mode}
                  inline
                />
              </div>
              <SpeakBtn text={`${selectedHazard.nameEN}. ${selectedHazard.descEN}`} />
            </div>
            <BiText
              en={selectedHazard.descEN}
              ru={selectedHazard.descRU}
              mode={mode}
              className="text-xs text-slate-800 font-medium leading-relaxed"
              ruClassName="text-xs text-slate-600 mt-1.5 leading-relaxed"
            />
          </div>
        </div>
      </div>

      {/* Part 2: 5-Scenario Fair Test Variable Identifier */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-teal-600" />
              <BiText
                en="Fair Test Variable Identifier Lab (5 Scenarios)"
                ru="Тренажёр переменных: определите IV, DV и CV (5 сценариев)"
                mode={mode}
                inline
              />
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Solve at least 3 scenarios accurately to mark this Virtual Lab complete (+25 XP).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono-lab text-xs font-bold text-teal-700">
              Solved: {solvedIds.length}/{SCENARIOS.length}
            </span>
            {isLabDone && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Lab Done
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                setScenarioIdx(idx);
                setIvPick(null);
                setDvPick(null);
                setCvPick(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition whitespace-nowrap shrink-0 ${
                scenarioIdx === idx
                  ? 'bg-slate-900 text-white border-slate-900'
                  : solvedIds.includes(sc.id)
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {sc.titleEN} {solvedIds.includes(sc.id) ? '✓' : ''}
            </button>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-4">
          <BiText
            en={scenario.promptEN}
            ru={scenario.promptRU}
            mode={mode}
            className="text-sm font-semibold text-slate-900"
            ruClassName="text-xs text-slate-600 mt-1"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              label: 'Independent Variable (What we change)',
              options: scenario.ivOptions,
              pick: ivPick,
              setPick: setIvPick,
              correct: scenario.ivCorrect,
            },
            {
              label: 'Dependent Variable (What we measure)',
              options: scenario.dvOptions,
              pick: dvPick,
              setPick: setDvPick,
              correct: scenario.dvCorrect,
            },
            {
              label: 'Control Variables (Kept constant)',
              options: scenario.cvOptions,
              pick: cvPick,
              setPick: setCvPick,
              correct: scenario.cvCorrect,
            },
          ].map((col, cIdx) => (
            <div
              key={cIdx}
              className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2"
            >
              <div className="text-xs font-extrabold text-slate-700">
                {col.label}
              </div>
              {col.options.map((opt, oIdx) => {
                const isSelected = col.pick === oIdx;
                const showResult = allPicked;
                let cls =
                  'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';
                if (isSelected && !showResult) {
                  cls = 'bg-teal-50 border-teal-500 text-teal-900 font-bold';
                } else if (showResult && oIdx === col.correct) {
                  cls =
                    'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                } else if (showResult && isSelected && oIdx !== col.correct) {
                  cls = 'bg-rose-50 border-rose-400 text-rose-900';
                }
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => col.setPick(oIdx)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {allPicked ? (
            <div
              className={`text-xs font-bold ${
                allCorrect ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {allCorrect
                ? '✓ Perfect fair test setup! Click Save Check or try the next scenario.'
                : '✗ Check the highlighted green answers above and review why each variable fits.'}
            </div>
          ) : (
            <div className="text-xs text-slate-500">
              Select IV, DV, and Control Variables above to check your answer.
            </div>
          )}
          <button
            type="button"
            disabled={!allCorrect}
            onClick={handleCheckScenario}
            className="px-4 py-2 rounded-xl bg-teal-600 disabled:bg-slate-200 disabled:text-slate-400 hover:bg-teal-700 text-white text-xs font-bold transition whitespace-nowrap shrink-0"
          >
            Record Correct Scenario
          </button>
        </div>
      </div>
    </div>
  );
}
