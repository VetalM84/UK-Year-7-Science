import {useState} from 'react';
import {AlertOctagon, BarChart3, CheckCircle2, Network} from 'lucide-react';
import {LanguageMode} from '../../types/textbook';
import {BiText} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

type ScenarioMode = 'balanced' | 'no_fleas' | 'no_minnows' | 'ddt_toxin';

export function UnitB4Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  const [scenario, setScenario] = useState<ScenarioMode>('balanced');
  const [testedCascade, setTestedCascade] = useState<boolean>(false);
  const [testedToxin, setTestedToxin] = useState<boolean>(false);
  const [varType, setVarType] = useState<'continuous' | 'discontinuous'>('continuous');

  const handleSelectScenario = (next: ScenarioMode) => {
    setScenario(next);
    const didCasc = testedCascade || next === 'no_fleas' || next === 'no_minnows';
    const didTox = testedToxin || next === 'ddt_toxin';
    if (next === 'no_fleas' || next === 'no_minnows') setTestedCascade(true);
    if (next === 'ddt_toxin') setTestedToxin(true);
    if (didCasc && didTox && !isLabDone) {
      onCompleteLab();
    }
  };

  const scenarioState = {
    balanced: {
      algae: 100,
      fleas: 100,
      snails: 100,
      minnows: 100,
      herons: 100,
      ppm: {algae: '0.00', fleas: '0.00', minnows: '0.00', heron: '0.00'},
      noteEN: 'Balanced Freshwater Web: Producers convert sunlight; energy flows along arrows (approx. 10% per trophic step).',
      noteRU: 'Сбалансированная сеть: продуценты улавливают свет, энергия течёт по стрелкам (~10% на уровень).',
    },
    no_fleas: {
      algae: 145,
      fleas: 0,
      snails: 120,
      minnows: 45,
      herons: 65,
      ppm: {algae: '0.00', fleas: '0.00', minnows: '0.00', heron: '0.00'},
      noteEN: 'Water Fleas Wiped Out: Pondweed/algae booms (less grazing), snails rise slightly, but Minnows drop sharply—forcing Herons to decline or eat more snails/frogs!',
      noteRU: 'Исчезли дафнии: водоросли бурно разрастаются, мальки резко падают от голода, численность цапель снижается.',
    },
    no_minnows: {
      algae: 72,
      fleas: 165,
      snails: 105,
      minnows: 0,
      herons: 30,
      ppm: {algae: '0.00', fleas: '0.00', minnows: '0.00', heron: '0.00'},
      noteEN: 'Minnows Removed: Water fleas multiply rapidly (fewer predators), over-grazing algae down, while Herons starve without their main fish prey!',
      noteRU: 'Убрали мальков: дафнии размножаются и объедают водоросли, а хищные цапли резко сокращаются без пищи.',
    },
    ddt_toxin: {
      algae: 95,
      fleas: 85,
      snails: 88,
      minnows: 55,
      herons: 18,
      ppm: {algae: '0.04', fleas: '0.50', minnows: '4.20', heron: '28.5'},
      noteEN: 'Bioaccumulation Cascade: Non-biodegradable DDT starts at 0.04 ppm in algae, magnifies up each level because predators eat huge biomass, and reaches lethal 28.5 ppm in Herons!',
      noteRU: 'Биоаккумуляция ДДТ: стойкий яд усиливается с 0.04 ppm в водорослях до смертельных 28.5 ppm в тканях высших хищников (цапель)!',
    },
  }[scenario];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Food Web SVG */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
                <Network className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">
                  <BiText
                    en="Food Web & Bioaccumulation Cascade Simulator"
                    ru="Симулятор пищевой сети и биоаккумуляции"
                    mode={mode}
                    inline
                  />
                </h3>
                <p className="text-xs text-slate-500">
                  Test both a species removal AND the DDT toxin cascade to complete lab (+25 XP).
                </p>
              </div>
            </div>

            {isLabDone && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Lab Done
              </span>
            )}
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-3">
            <svg viewBox="0 0 430 265" className="w-full h-auto select-none">
              <defs>
                <marker id="fw-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e" />
                </marker>
              </defs>

              {/* Energy Flow Arrows (Bottom -> Top) */}
              <line x1="215" y1="208" x2="128" y2="168" stroke="#0f766e" strokeWidth="2.5" markerEnd="url(#fw-arrow)" />
              <line x1="215" y1="208" x2="305" y2="168" stroke="#0f766e" strokeWidth="2.5" markerEnd="url(#fw-arrow)" />
              <line x1="120" y1="128" x2="185" y2="96" stroke="#0f766e" strokeWidth="2.5" markerEnd="url(#fw-arrow)" />
              <line x1="305" y1="128" x2="235" y2="96" stroke="#0f766e" strokeWidth="2.5" markerEnd="url(#fw-arrow)" />
              <line x1="215" y1="62" x2="215" y2="42" stroke="#0f766e" strokeWidth="2.5" markerEnd="url(#fw-arrow)" />
              <path d="M325,128 Q372,72 288,26" fill="none" stroke="#0f766e" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#fw-arrow)" />

              {/* Top Apex Predator: Heron */}
              <g transform="translate(145, 6)">
                <rect
                  x="0"
                  y="0"
                  width="140"
                  height="34"
                  rx="10"
                  fill={scenario === 'ddt_toxin' ? '#fee2e2' : '#fef3c7'}
                  stroke={scenario === 'ddt_toxin' ? '#dc2626' : '#d97706'}
                  strokeWidth="2.5"
                />
                <text x="70" y="15" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">
                  Heron ({scenarioState.herons}%)
                </text>
                <text x="70" y="28" textAnchor="middle" fill={scenario === 'ddt_toxin' ? '#b91c1c' : '#78350f'} fontSize="9" fontWeight="700">
                  {scenario === 'ddt_toxin' ? `Toxin: ${scenarioState.ppm.heron} ppm!` : 'Tertiary Consumer'}
                </text>
              </g>

              {/* Secondary Consumer: Minnows */}
              <g transform="translate(145, 62)">
                <rect
                  x="0"
                  y="0"
                  width="140"
                  height="34"
                  rx="10"
                  fill={scenarioState.minnows === 0 ? '#e2e8f0' : '#dbeafe'}
                  stroke={scenario === 'ddt_toxin' ? '#ea580c' : '#2563eb'}
                  strokeWidth="2"
                />
                <text x="70" y="15" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">
                  Minnows ({scenarioState.minnows}%)
                </text>
                <text x="70" y="28" textAnchor="middle" fill="#1e40af" fontSize="9" fontWeight="700">
                  {scenario === 'ddt_toxin' ? `Toxin: ${scenarioState.ppm.minnows} ppm` : 'Secondary Consumer'}
                </text>
              </g>

              {/* Primary Consumers: Water Fleas & Pond Snails */}
              <g transform="translate(45, 130)">
                <rect
                  x="0"
                  y="0"
                  width="140"
                  height="36"
                  rx="10"
                  fill={scenarioState.fleas === 0 ? '#e2e8f0' : '#ccfbf1'}
                  stroke="#0d9488"
                  strokeWidth="2"
                />
                <text x="70" y="15" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">
                  Water Fleas ({scenarioState.fleas}%)
                </text>
                <text x="70" y="29" textAnchor="middle" fill="#0f766e" fontSize="9" fontWeight="700">
                  {scenario === 'ddt_toxin' ? `Toxin: ${scenarioState.ppm.fleas} ppm` : 'Primary Consumer'}
                </text>
              </g>

              <g transform="translate(245, 130)">
                <rect x="0" y="0" width="140" height="36" rx="10" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2" />
                <text x="70" y="15" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">
                  Pond Snails ({scenarioState.snails}%)
                </text>
                <text x="70" y="29" textAnchor="middle" fill="#0f766e" fontSize="9" fontWeight="700">
                  Primary Consumer
                </text>
              </g>

              {/* Producer: Pondweed / Algae */}
              <g transform="translate(135, 208)">
                <rect x="0" y="0" width="160" height="38" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.5" />
                <text x="80" y="16" textAnchor="middle" fill="#14532d" fontSize="11" fontWeight="800">
                  Pondweed &amp; Algae ({scenarioState.algae}%)
                </text>
                <text x="80" y="30" textAnchor="middle" fill="#15803d" fontSize="9" fontWeight="700">
                  {scenario === 'ddt_toxin' ? `Absorbs ${scenarioState.ppm.algae} ppm DDT` : 'Producer (Photosynthesis)'}
                </text>
              </g>

              <text x="215" y="260" textAnchor="middle" fill="#64748b" fontSize="9.5" fontWeight="600">
                Arrows ALWAYS show direction of ENERGY FLOW (and toxin transfer!)
              </text>
            </svg>
          </div>
        </div>

        {/* Right Panel: Simulation Triggers + Population Meters */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div className="text-xs font-extrabold text-slate-700">
              Trigger Ecosystem Disturbance:
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSelectScenario('balanced')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                  scenario === 'balanced'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                Restore Balanced Web
              </button>
              <button
                type="button"
                onClick={() => handleSelectScenario('no_fleas')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                  scenario === 'no_fleas'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                Remove Water Fleas
              </button>
              <button
                type="button"
                onClick={() => handleSelectScenario('no_minnows')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                  scenario === 'no_minnows'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                Remove Minnows
              </button>
              <button
                type="button"
                onClick={() => handleSelectScenario('ddt_toxin')}
                className={`py-2 px-3 rounded-xl text-xs font-extrabold border flex items-center justify-center gap-1 transition ${
                  scenario === 'ddt_toxin'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100'
                }`}
              >
                <AlertOctagon className="w-3.5 h-3.5" />
                <span>Add DDT Toxin</span>
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <BiText
                en={scenarioState.noteEN}
                ru={scenarioState.noteRU}
                mode={mode}
                className="text-xs font-semibold text-slate-800 leading-relaxed"
                ruClassName="text-xs text-slate-600 mt-1"
              />
            </div>

            {/* Population Bars */}
            <div className="space-y-2 pt-1">
              {[
                {label: 'Algae (Producer)', val: scenarioState.algae, cls: 'bg-emerald-500'},
                {label: 'Water Fleas (1°)', val: scenarioState.fleas, cls: 'bg-teal-500'},
                {label: 'Minnows (2°)', val: scenarioState.minnows, cls: 'bg-blue-500'},
                {label: 'Herons (Apex 3°)', val: scenarioState.herons, cls: 'bg-amber-500'},
              ].map((b) => (
                <div key={b.label} className="text-[11px]">
                  <div className="flex justify-between font-bold text-slate-700 mb-0.5">
                    <span>{b.label}</span>
                    <span className="font-mono-lab">{b.val}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      style={{width: `${Math.min(100, (b.val / 170) * 100)}%`}}
                      className={`h-full ${b.cls} transition-all duration-300`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Continuous vs Discontinuous Variation Visual Comparison */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-teal-600" />
            <h3 className="font-bold text-slate-900 text-sm">
              <BiText
                en="Continuous vs. Discontinuous Variation Graph Comparison"
                ru="Сравнение графиков непрерывной и прерывистой изменчивости"
                mode={mode}
                inline
              />
            </h3>
          </div>
          <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setVarType('continuous')}
              className={`px-3 py-1 rounded-lg text-xs font-bold ${
                varType === 'continuous' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-600'
              }`}
            >
              Continuous (Height cm)
            </button>
            <button
              type="button"
              onClick={() => setVarType('discontinuous')}
              className={`px-3 py-1 rounded-lg text-xs font-bold ${
                varType === 'discontinuous' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-600'
              }`}
            >
              Discontinuous (Blood Group)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-3">
            {varType === 'continuous' ? (
              <svg viewBox="0 0 320 120" className="w-full h-28">
                <line x1="25" y1="100" x2="300" y2="100" stroke="#475569" strokeWidth="2" />
                {[18, 36, 62, 82, 60, 34, 16].map((h, i) => (
                  <rect key={i} x={45 + i * 32} y={100 - h} width="32" height={h} fill="#99f6e4" stroke="#0d9488" strokeWidth="1" />
                ))}
                <path d="M40,94 Q100,80 157,16 Q215,80 278,94" fill="none" stroke="#0f766e" strokeWidth="3" />
                <text x="160" y="114" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">
                  Height Range (cm) — Smooth Bell Curve Histogram (No Gaps)
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 320 120" className="w-full h-28">
                <line x1="25" y1="100" x2="300" y2="100" stroke="#475569" strokeWidth="2" />
                {[
                  {label: 'O', h: 78, x: 48},
                  {label: 'A', h: 66, x: 112},
                  {label: 'B', h: 28, x: 176},
                  {label: 'AB', h: 14, x: 240},
                ].map((bar) => (
                  <g key={bar.label}>
                    <rect x={bar.x} y={100 - bar.h} width="34" height={bar.h} fill="#6ee7b7" stroke="#059669" strokeWidth="1.5" />
                    <text x={bar.x + 17} y="113" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="800">
                      {bar.label}
                    </text>
                  </g>
                ))}
                <text x="160" y="14" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">
                  Distinct Categories — Bar Chart WITH Gaps
                </text>
              </svg>
            )}
          </div>
          <BiText
            en={
              varType === 'continuous'
                ? 'Continuous variation covers an unbroken numeric spectrum (height, mass, leaf length). Controlled by many genes + environment; bars touch to form a symmetrical bell curve.'
                : 'Discontinuous variation falls into fixed discrete categories (ABO blood group, eye colour, earlobes). Controlled purely by genes; bars NEVER touch!'
            }
            ru={
              varType === 'continuous'
                ? 'Непрерывная изменчивость (рост, вес) имеет плавные значения без разрывов — столбцы касаются друг друга и образуют колоколообразную кривую.'
                : 'Прерывистая изменчивость делится на чёткие категории без промежутков (группы крови O, A, B, AB) — столбцы строятся с промежутками.'
            }
            mode={mode}
            className="text-xs font-medium text-slate-700 leading-relaxed"
            ruClassName="text-xs text-slate-500 mt-1"
          />
        </div>
      </div>
    </div>
  );
}
