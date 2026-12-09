import {useState} from 'react';
import {CheckCircle2, Droplets, Filter, Play, RotateCcw} from 'lucide-react';
import {LanguageMode} from '../../types/textbook';
import {BiText} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

interface SeparationScenario {
  id: string;
  mixtureEN: string;
  mixtureRU: string;
  goalEN: string;
  goalRU: string;
  correctMethod:
    | 'filtration'
    | 'crystallisation'
    | 'simple_distillation'
    | 'fractional_distillation';
  reasonEN: string;
  reasonRU: string;
}

const SEPARATION_SCENARIOS: SeparationScenario[] = [
  {
    id: 'sep1',
    mixtureEN: 'Muddy River Water (Insoluble Silt + Water)',
    mixtureRU: 'Мутная речная вода (нерастворимый ил + вода)',
    goalEN: 'Remove the insoluble silt grains to collect clear water filtrate.',
    goalRU: 'Отделить нерастворимые частицы ила и получить прозрачный фильтрат.',
    correctMethod: 'filtration',
    reasonEN:
      'Filtration traps large insoluble silt grains on filter paper (residue) while water passes through as filtrate.',
    reasonRU:
      'Фильтрование задерживает крупные нерастворимые частицы ила на фильтре, пропуская воду в колбу.',
  },
  {
    id: 'sep2',
    mixtureEN: 'Blue Copper Sulfate Solution (Soluble Solid + Water)',
    mixtureRU: 'Раствор медного купороса (растворимая соль + вода)',
    goalEN: 'Obtain pure dry blue copper sulfate crystals (water can evaporate).',
    goalRU: 'Выделить чистые синие кристаллы медного купороса (воду можно испарить).',
    correctMethod: 'crystallisation',
    reasonEN:
      'Gently evaporating part of the water over a steam bath and cooling grows pure crystals without thermally decomposing them.',
    reasonRU:
      'Осторожное упаривание на водяной бане и охлаждение дают крупные чистые кристаллы соли без их разрушения.',
  },
  {
    id: 'sep3',
    mixtureEN: 'Salty Seawater (Need Pure Drinking Water)',
    mixtureRU: 'Морская солёная вода (нужна чистая питьевая вода)',
    goalEN: 'Recover pure liquid drinking water from dissolved salt.',
    goalRU: 'Получить чистую жидкую пресную воду, отделив её от соли.',
    correctMethod: 'simple_distillation',
    reasonEN:
      'Simple distillation boils pure water at 100 °C and cools the steam back into liquid inside a Liebig condenser, leaving salt behind.',
    reasonRU:
      'Простая дистилляция выпаривает воду при 100 °C и охлаждает пар в холодильнике Либиха обратно в чистую жидкость.',
  },
  {
    id: 'sep4',
    mixtureEN: 'Ethanol (bp 78 °C) + Water (bp 100 °C)',
    mixtureRU: 'Спирт (кипит 78 °C) + Вода (кипит 100 °C)',
    goalEN: 'Separate two miscible liquids with close boiling points.',
    goalRU: 'Разделить две полностью смешавшиеся жидкости с разными температурами кипения.',
    correctMethod: 'fractional_distillation',
    reasonEN:
      'Fractional distillation uses a tall glass bead column so lower-boiling ethanol (78 °C) reaches the condenser cleanly before water.',
    reasonRU:
      'Фракционная перегонка с колонкой позволяет сначала отогнать более легкокипящий этанол (78 °C), оставив воду.',
  },
];

const METHOD_OPTIONS: {
  id: SeparationScenario['correctMethod'];
  labelEN: string;
  labelRU: string;
}[] = [
  {id: 'filtration', labelEN: 'Filtration', labelRU: 'Фильтрование'},
  {id: 'crystallisation', labelEN: 'Evaporation & Crystallisation', labelRU: 'Выпаривание и кристаллизация'},
  {id: 'simple_distillation', labelEN: 'Simple Distillation (Liebig)', labelRU: 'Простая дистилляция'},
  {id: 'fractional_distillation', labelEN: 'Fractional Distillation', labelRU: 'Фракционная перегонка'},
];

export function UnitC2Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  // Paper Chromatography Rf Simulator
  const [solvent, setSolvent] = useState<'water' | 'ethanol'>('water');
  const [solventFrontCm, setSolventFrontCm] = useState<number>(8.0);
  const [hasRun, setHasRun] = useState<boolean>(false);
  const [selectedSpotId, setSelectedSpotId] = useState<'yellow' | 'blue' | 'red' | 'charcoal'>('blue');

  // Mixture Separation Decision Simulator
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [pickedMethod, setPickedMethod] = useState<string | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  const checkCompletion = (ranChrom: boolean, nextSolved: string[]) => {
    if (ranChrom && nextSolved.length >= 3 && !isLabDone) {
      onCompleteLab();
    }
  };

  const handleRunChrom = () => {
    setHasRun(true);
    checkCompletion(true, solvedIds);
  };

  // Spot Rf profiles depend on solvent!
  const spotProfiles = {
    yellow: {
      nameEN: 'Yellow Dye (E102)',
      nameRU: 'Жёлтый краситель (E102)',
      rf: solvent === 'water' ? 0.45 : 0.72,
      color: '#eab308',
      inMystery: true,
    },
    blue: {
      nameEN: 'Blue Dye (E133)',
      nameRU: 'Синий краситель (E133)',
      rf: solvent === 'water' ? 0.80 : 0.55,
      color: '#2563eb',
      inMystery: true,
    },
    red: {
      nameEN: 'Red Dye (E129)',
      nameRU: 'Красный краситель (E129)',
      rf: solvent === 'water' ? 0.25 : 0.64,
      color: '#dc2626',
      inMystery: false,
    },
    charcoal: {
      nameEN: 'Permanent Pigment',
      nameRU: 'Водостойкий пигмент',
      rf: solvent === 'water' ? 0.0 : 0.88,
      color: '#1e293b',
      inMystery: false,
    },
  };

  const activeSpot = spotProfiles[selectedSpotId];
  const activeSpotDist = (activeSpot.rf * solventFrontCm).toFixed(2);

  // Baseline y = 215, max travel = 150 px -> maps 0..10 cm
  const baselineY = 215;
  const pxPerCm = 16;
  const frontY = hasRun ? baselineY - solventFrontCm * pxPerCm : baselineY;

  const activeScenario = SEPARATION_SCENARIOS[scenarioIdx];

  const handlePickMethod = (methodId: string) => {
    setPickedMethod(methodId);
    if (methodId === activeScenario.correctMethod) {
      const next = solvedIds.includes(activeScenario.id)
        ? solvedIds
        : [...solvedIds, activeScenario.id];
      setSolvedIds(next);
      checkCompletion(hasRun, next);
    }
  };

  return (
    <div className="space-y-6">
      {/* Lab 1: Virtual Paper Chromatography & Rf Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-purple-100 text-purple-700">
                <Droplets className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">
                  <BiText
                    en="Virtual Paper Chromatography & Rf Lab"
                    ru="Виртуальная хроматография и расчёт Rf"
                    mode={mode}
                    inline
                  />
                </h3>
                <p className="text-xs text-slate-500">
                  Run chromatography &amp; solve 3 separation tasks below to complete lab (+25 XP).
                </p>
              </div>
            </div>

            {isLabDone && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Lab Done
              </span>
            )}
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-3 flex justify-center">
            <svg viewBox="0 0 430 260" className="w-full max-w-md h-auto select-none">
              {/* Glass Beaker */}
              <rect x="65" y="18" width="300" height="232" rx="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2.5" />
              {/* Liquid Solvent at bottom (STRICTLY BELOW pencil line y=215!) */}
              <rect
                x="68"
                y="224"
                width="294"
                height="24"
                rx="4"
                fill={solvent === 'water' ? '#bae6fd' : '#e9d5ff'}
              />
              <text x="215" y="240" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="700">
                Mobile Phase ({solvent === 'water' ? 'Water' : 'Ethanol'}) — Below Pencil Line!
              </text>

              {/* Chromatography Paper */}
              <rect x="100" y="28" width="230" height="202" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />

              {/* Rising Wet Solvent Zone */}
              {hasRun && (
                <rect
                  x="100"
                  y={frontY}
                  width="230"
                  height={230 - frontY}
                  fill={solvent === 'water' ? '#e0f2fe' : '#f3e8ff'}
                  fillOpacity="0.45"
                />
              )}

              {/* Solvent Front dashed line */}
              {hasRun && (
                <g>
                  <line
                    x1="96"
                    y1={frontY}
                    x2="334"
                    y2={frontY}
                    stroke="#0284c7"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                  />
                  <text x="338" y={frontY + 4} fill="#0369a1" fontSize="9" fontWeight="800">
                    Front ({solventFrontCm.toFixed(1)} cm)
                  </text>
                </g>
              )}

              {/* Pencil Start Line (y=215) */}
              <line x1="100" y1={baselineY} x2="330" y2={baselineY} stroke="#475569" strokeWidth="1.8" />
              <text x="95" y={baselineY + 3} textAnchor="end" fill="#475569" fontSize="8.5" fontWeight="700">
                Pencil
              </text>

              {/* Columns: Mystery (x=140), Yellow (x=190), Blue (x=240), Red (x=285), Pigment (x=315) */}
              {/* Mystery Ink separates into Yellow + Blue */}
              <g>
                <text x="140" y="226" textAnchor="middle" fill="#334155" fontSize="8.5" fontWeight="700">
                  Mix
                </text>
                {!hasRun ? (
                  <circle cx="140" cy={baselineY} r="7" fill="#15803d" />
                ) : (
                  <>
                    <circle
                      cx="140"
                      cy={baselineY - spotProfiles.yellow.rf * solventFrontCm * pxPerCm}
                      r="7"
                      fill={spotProfiles.yellow.color}
                      className="cursor-pointer"
                      onClick={() => setSelectedSpotId('yellow')}
                    />
                    <circle
                      cx="140"
                      cy={baselineY - spotProfiles.blue.rf * solventFrontCm * pxPerCm}
                      r="7"
                      fill={spotProfiles.blue.color}
                      className="cursor-pointer"
                      onClick={() => setSelectedSpotId('blue')}
                    />
                  </>
                )}
              </g>

              {(
                [
                  {id: 'yellow', x: 190, label: 'Y'},
                  {id: 'blue', x: 235, label: 'B'},
                  {id: 'red', x: 278, label: 'R'},
                  {id: 'charcoal', x: 312, label: 'P'},
                ] as const
              ).map((col) => {
                const prof = spotProfiles[col.id];
                const cy = hasRun
                  ? baselineY - prof.rf * solventFrontCm * pxPerCm
                  : baselineY;
                const isSel = selectedSpotId === col.id;
                return (
                  <g
                    key={col.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedSpotId(col.id)}
                  >
                    <text x={col.x} y="226" textAnchor="middle" fill="#334155" fontSize="8.5" fontWeight="700">
                      {col.label}
                    </text>
                    <circle
                      cx={col.x}
                      cy={cy}
                      r={isSel ? 8.5 : 6.5}
                      fill={prof.color}
                      stroke={isSel ? '#0f172a' : 'none'}
                      strokeWidth="2.5"
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Chromatography Controls & Rf Readout */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div>
              <div className="text-xs font-extrabold text-slate-700 mb-2">
                1. Choose Mobile Phase Solvent
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSolvent('water')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                    solvent === 'water'
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  Distilled Water
                </button>
                <button
                  type="button"
                  onClick={() => setSolvent('ethanol')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                    solvent === 'ethanol'
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  Ethanol
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 flex justify-between mb-1">
                <span>Solvent Front Height:</span>
                <span className="font-mono-lab text-purple-700">{solventFrontCm.toFixed(1)} cm</span>
              </label>
              <input
                type="range"
                min="6.0"
                max="10.0"
                step="0.5"
                value={solventFrontCm}
                aria-label="Solvent front height in centimetres"
                onChange={(e) => setSolventFrontCm(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleRunChrom}
                className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{hasRun ? 'Re-Run Chromatogram' : 'Run Chromatogram'}</span>
              </button>
              <button
                type="button"
                onClick={() => setHasRun(false)}
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                aria-label="Reset chromatogram"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-md space-y-2.5">
            <div className="text-xs font-bold text-purple-300">
              Live Rf Calculator (Click any dye spot)
            </div>
            <div className="text-sm font-extrabold">
              <BiText en={activeSpot.nameEN} ru={activeSpot.nameRU} mode={mode} inline />
            </div>
            <div className="font-mono-lab text-xs bg-slate-800 rounded-xl p-3 border border-slate-700 space-y-1">
              <div>
                Spot Distance = {hasRun ? `${activeSpotDist} cm` : '0.00 cm (Click Run)'}
              </div>
              <div>Solvent Front = {solventFrontCm.toFixed(1)} cm</div>
              <div className="text-sm font-extrabold text-emerald-400 pt-1">
                Rf = {activeSpotDist} ÷ {solventFrontCm.toFixed(1)} = {activeSpot.rf.toFixed(2)}
              </div>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              {activeSpot.rf === 0
                ? 'Rf = 0: Insoluble in water! Switch solvent to Ethanol to make this waterproof pigment travel.'
                : 'Notice that changing solvent changes Rf, while Rf stays identical for the same dye in the same solvent!'}
            </p>
          </div>
        </div>
      </div>

      {/* Lab 2: Mixture Separation Decision Simulator */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700">
              <Filter className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-slate-900">
                <BiText
                  en="Mixture Separation Method Decision Simulator"
                  ru="Тренажёр выбора метода разделения смесей"
                  mode={mode}
                  inline
                />
              </h3>
              <p className="text-xs text-slate-500">
                Solved: {solvedIds.length} / {SEPARATION_SCENARIOS.length} lab mixtures
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SEPARATION_SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setScenarioIdx(idx);
                  setPickedMethod(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  scenarioIdx === idx
                    ? 'bg-slate-900 text-white border-slate-900'
                    : solvedIds.includes(sc.id)
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                Mixture {idx + 1} {solvedIds.includes(sc.id) ? '✓' : ''}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200">
          <div className="text-sm font-extrabold text-slate-900">
            <BiText en={activeScenario.mixtureEN} ru={activeScenario.mixtureRU} mode={mode} inline />
          </div>
          <BiText
            en={`Goal: ${activeScenario.goalEN}`}
            ru={`Задача: ${activeScenario.goalRU}`}
            mode={mode}
            className="text-xs text-slate-700 mt-1 font-medium"
            ruClassName="text-xs text-slate-500 mt-0.5"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {METHOD_OPTIONS.map((opt) => {
            const isPicked = pickedMethod === opt.id;
            const isRight = opt.id === activeScenario.correctMethod;
            let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
            if (pickedMethod !== null) {
              if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 ring-2 ring-emerald-400/40';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            }
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handlePickMethod(opt.id)}
                className={`p-3.5 rounded-xl border text-left text-xs font-bold transition ${cls}`}
              >
                <BiText en={opt.labelEN} ru={opt.labelRU} mode={mode} inline />
              </button>
            );
          })}
        </div>

        {pickedMethod && (
          <div
            className={`p-4 rounded-xl border text-xs ${
              pickedMethod === activeScenario.correctMethod
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-extrabold mb-1">
              {pickedMethod === activeScenario.correctMethod
                ? '✓ Correct Technique Chosen!'
                : '✗ Not optimal for this mixture — check physical properties:'}
            </div>
            <BiText en={activeScenario.reasonEN} ru={activeScenario.reasonRU} mode={mode} inline />
          </div>
        )}
      </div>
    </div>
  );
}
