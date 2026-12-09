import {useState} from 'react';
import {CheckCircle2, FlaskConical, Mountain} from 'lucide-react';
import {LanguageMode} from '../../types/textbook';
import {BiText} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

const PH_COLOURS: {
  maxPh: number;
  hex: string;
  labelEN: string;
  labelRU: string;
}[] = [
  {maxPh: 2, hex: '#ef4444', labelEN: 'Strong Acid (Red)', labelRU: 'Сильная кислота (Красный)'},
  {maxPh: 4, hex: '#f97316', labelEN: 'Moderate Acid (Orange)', labelRU: 'Кислая среда (Оранжевый)'},
  {maxPh: 6, hex: '#eab308', labelEN: 'Weak Acid (Yellow)', labelRU: 'Слабая кислота (Жёлтый)'},
  {maxPh: 7, hex: '#22c55e', labelEN: 'NEUTRAL (Green, pH 7)', labelRU: 'НЕЙТРАЛЬНО (Зелёный, pH 7)'},
  {maxPh: 10, hex: '#06b6d4', labelEN: 'Weak Alkali (Blue-Teal)', labelRU: 'Слабая щёлочь (Голубой)'},
  {maxPh: 12, hex: '#3b82f6', labelEN: 'Moderate Alkali (Blue)', labelRU: 'Щёлочь (Синий)'},
  {maxPh: 14, hex: '#7c3aed', labelEN: 'Strong Alkali (Purple)', labelRU: 'Сильная щёлочь (Фиолетовый)'},
];

const ROCK_NODES = [
  {
    id: 'igneous',
    titleEN: 'Igneous Rocks (Granite / Basalt)',
    titleRU: 'Магматические породы (Гранит / Базальт)',
    descEN:
      'Formed by melting into magma/lava and cooling/crystallising. Slow underground cooling → large crystals (granite); fast surface cooling → tiny crystals (basalt). Hard, non-porous, zero fossils.',
    descRU:
      'Образуются при остывании магмы/лавы: медленно под землёй → крупные кристаллы (гранит); быстро на поверхности → мелкие (базальт). Без окаменелостей.',
  },
  {
    id: 'sedimentary',
    titleEN: 'Sedimentary Rocks (Limestone / Sandstone)',
    titleRU: 'Осадочные породы (Известняк / Песчаник)',
    descEN:
      'Formed from weathered fragments transported by rivers, deposited in layers, compacted under weight, and cemented by minerals. Porous grains & often contain fossils!',
    descRU:
      'Формируются из осадков: перенос → осаждение слоями → уплотнение → цементация. Пористые и содержат окаменелости!',
  },
  {
    id: 'metamorphic',
    titleEN: 'Metamorphic Rocks (Marble / Slate)',
    titleRU: 'Метаморфические породы (Мрамор / Сланец)',
    descEN:
      'Existing rocks altered deep underground by intense heat and crushing pressure STRICTLY WITHOUT MELTING! Limestone → marble; mudstone → flat-layered slate.',
    descRU:
      'Изменяются на глубине под действием жара и давления СТРОГО БЕЗ РАСПЛАВЛЕНИЯ! Известняк → мрамор; глина → сланец.',
  },
  {
    id: 'layers',
    titleEN: "Earth's 4 Layers (Crust → Inner Core)",
    titleRU: '4 слоя Земли (Кора → Внутреннее ядро)',
    descEN:
      '1) Thin solid Crust (5–70 km); 2) Thick convecting Mantle (~2,900 km); 3) Molten LIQUID Outer Core (makes magnetic field); 4) SOLID iron-nickel Inner Core (>5,000 °C kept solid by immense pressure).',
    descRU:
      '1) Тонкая твёрдая кора; 2) Конвективная мантия; 3) ЖИДКОЕ внешнее ядро (магнитное поле); 4) ТВЁРДОЕ внутреннее ядро из Fe/Ni под чудовищным давлением.',
  },
] as const;

export function UnitC4Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  const [acidType, setAcidType] = useState<'Hydrochloric' | 'Sulfuric' | 'Nitric'>('Hydrochloric');
  const [alkaliType, setAlkaliType] = useState<'Sodium hydroxide' | 'Potassium hydroxide'>('Sodium hydroxide');
  const [alkaliAddedCm3, setAlkaliAddedCm3] = useState<number>(10);
  const [hitNeutral, setHitNeutral] = useState<boolean>(false);

  const [rockNodeId, setRockNodeId] = useState<'igneous' | 'sedimentary' | 'metamorphic' | 'layers'>('igneous');
  const [inspectedRocks, setInspectedRocks] = useState<string[]>(['igneous']);

  // 25 cm3 acid neutralises cleanly at 25 cm3 alkali
  const ph =
    alkaliAddedCm3 < 25
      ? Math.max(1, Math.round(1 + (alkaliAddedCm3 / 25) * 5))
      : alkaliAddedCm3 === 25
        ? 7
        : Math.min(14, Math.round(8 + ((alkaliAddedCm3 - 25) / 25) * 6));

  const phMeta =
    PH_COLOURS.find((c) => ph <= c.maxPh) || PH_COLOURS[PH_COLOURS.length - 1];

  const metalName = alkaliType.split(' ')[0];
  const saltEnding =
    acidType === 'Hydrochloric'
      ? 'chloride'
      : acidType === 'Sulfuric'
        ? 'sulfate'
        : 'nitrate';
  const saltName = `${metalName} ${saltEnding}`;

  const checkCompletion = (neutralOk: boolean, rocks: string[]) => {
    if (neutralOk && rocks.length >= 2 && !isLabDone) {
      onCompleteLab();
    }
  };

  const handleAlkaliSlider = (val: number) => {
    setAlkaliAddedCm3(val);
    const didHit = hitNeutral || val === 25;
    if (val === 25) setHitNeutral(true);
    checkCompletion(didHit, inspectedRocks);
  };

  const handleSelectRock = (id: 'igneous' | 'sedimentary' | 'metamorphic' | 'layers') => {
    setRockNodeId(id);
    const next = inspectedRocks.includes(id)
      ? inspectedRocks
      : [...inspectedRocks, id];
    setInspectedRocks(next);
    checkCompletion(hitNeutral, next);
  };

  const activeRock =
    ROCK_NODES.find((r) => r.id === rockNodeId) || ROCK_NODES[0];

  return (
    <div className="space-y-6">
      {/* Lab 1: Neutralisation Titration & Universal Indicator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-purple-100 text-purple-700">
                <FlaskConical className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">
                  <BiText
                    en="Virtual Neutralisation Titration & Universal Indicator Lab"
                    ru="Лаборатория нейтрализации и шкала pH (Универсальный индикатор)"
                    mode={mode}
                    inline
                  />
                </h3>
                <p className="text-xs text-slate-500">
                  Add alkali cleanly to hit pH 7 (green) &amp; inspect 2 rock/Earth cards below (+25 XP).
                </p>
              </div>
            </div>

            {isLabDone && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Lab Done
              </span>
            )}
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-4">
            {/* pH 1-14 Colour Bar */}
            <div>
              <div className="text-[11px] font-bold text-slate-500 mb-1.5 flex justify-between">
                <span>Universal Indicator Spectrum (pH 1–14)</span>
                <span className="font-mono-lab font-extrabold text-slate-900">Current: pH {ph}</span>
              </div>
              <div className="grid grid-cols-14 gap-0.5 rounded-lg overflow-hidden border border-slate-300">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((n) => {
                  const col =
                    n <= 2
                      ? '#ef4444'
                      : n <= 4
                        ? '#f97316'
                        : n <= 6
                          ? '#eab308'
                          : n === 7
                            ? '#22c55e'
                            : n <= 10
                              ? '#06b6d4'
                              : n <= 12
                                ? '#3b82f6'
                                : '#7c3aed';
                  return (
                    <div
                      key={n}
                      style={{backgroundColor: col}}
                      className={`h-7 flex items-center justify-center text-[10px] font-mono-lab font-extrabold text-white ${
                        ph === n ? 'ring-2 ring-slate-900 scale-110 z-10 shadow' : 'opacity-80'
                      }`}
                    >
                      {n}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Burette + Beaker SVG */}
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <svg viewBox="0 0 180 180" className="w-44 h-44 shrink-0">
                {/* Burette dripping */}
                <rect x="82" y="6" width="16" height="58" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
                <rect x="84" y="20" width="12" height="42" fill="#bae6fd" />
                <circle cx="90" cy="74" r="3.5" fill="#0284c7" />
                {/* Flask */}
                <path d="M72,88 L108,88 L138,156 A10,10 0 0 1 129,168 L51,168 A10,10 0 0 1 42,156 Z" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
                {/* Coloured Solution */}
                <path
                  d="M54,132 L126,132 L135,156 A8,8 0 0 1 128,165 L52,165 A8,8 0 0 1 45,156 Z"
                  fill={phMeta.hex}
                  fillOpacity="0.85"
                />
                <text x="90" y="153" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">
                  pH {ph}
                </text>
              </svg>

              <div className="flex-1 space-y-2.5 w-full">
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-xs font-extrabold text-slate-900">
                    <BiText en={phMeta.labelEN} ru={phMeta.labelRU} mode={mode} inline />
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    25 cm³ {acidType} acid + {alkaliAddedCm3} cm³ {alkaliType}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 text-white text-xs space-y-1">
                  <div className="text-purple-300 font-bold">Word Equation &amp; Salt Formed:</div>
                  <div className="font-mono-lab font-bold text-emerald-300">
                    {acidType} acid + {alkaliType} → {saltName} + water
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Titration Controls */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div>
            <div className="text-xs font-extrabold text-slate-700 mb-2">
              1. Choose Acid (25 cm³ in flask)
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(['Hydrochloric', 'Sulfuric', 'Nitric'] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAcidType(a)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition ${
                    acidType === a
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-extrabold text-slate-700 mb-2">
              2. Choose Alkali (in burette)
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(['Sodium hydroxide', 'Potassium hydroxide'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setAlkaliType(k)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                    alkaliType === k
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <label className="text-xs font-bold text-slate-700 flex justify-between">
              <span>Alkali Added from Burette:</span>
              <span className="font-mono-lab text-purple-700">{alkaliAddedCm3} cm³</span>
            </label>
            <input
              type="range"
              min="0"
              max="50"
              step="1"
              value={alkaliAddedCm3}
              aria-label="Volume of alkali added in cm3"
              onChange={(e) => handleAlkaliSlider(Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => handleAlkaliSlider(25)}
                className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold"
              >
                Hit Exact End-Point (25 cm³ → pH 7)
              </button>
              <span className="text-[11px] text-slate-500">Target: pH 7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Lab 2: Interactive Rock Cycle & Earth Layers Explorer */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-amber-100 text-amber-700">
              <Mountain className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-slate-900">
                <BiText
                  en="Interactive Rock Cycle & Earth's Structure Explorer"
                  ru="Интерактивный круговорот горных пород и слои Земли"
                  mode={mode}
                  inline
                />
              </h3>
              <p className="text-xs text-slate-500">
                Click any rock family or Earth's 4-layer cross-section ({inspectedRocks.length}/4 inspected)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {ROCK_NODES.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => handleSelectRock(node.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  rockNodeId === node.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {node.titleEN.split(' (')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 bg-slate-50 rounded-2xl border border-slate-200 p-3 flex justify-center">
            {rockNodeId === 'layers' ? (
              <svg viewBox="0 0 260 220" className="w-56 h-auto select-none">
                <circle cx="130" cy="110" r="96" fill="#78350f" />
                <circle cx="130" cy="110" r="88" fill="#ea580c" />
                <circle cx="130" cy="110" r="46" fill="#facc15" />
                <circle cx="130" cy="110" r="22" fill="#fef08a" stroke="#ffffff" strokeWidth="2" />
                <text x="130" y="21" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="800">Crust (Solid)</text>
                <text x="130" y="52" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">Mantle (Convects)</text>
                <text x="130" y="84" textAnchor="middle" fill="#78350f" fontSize="8.5" fontWeight="800">Liquid Outer Core</text>
                <text x="130" y="113" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="800">Solid Inner</text>
              </svg>
            ) : (
              <svg viewBox="0 0 380 200" className="w-full max-w-sm h-auto select-none">
                <defs>
                  <marker id="rc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
                  </marker>
                </defs>
                {/* Cycle Arrows */}
                <path d="M105,64 Q190,15 275,64" fill="none" stroke="#64748b" strokeWidth="2.5" markerEnd="url(#rc-arr)" />
                <text x="190" y="28" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="700">Weathering + Compaction</text>

                <path d="M300,104 Q295,152 245,165" fill="none" stroke="#64748b" strokeWidth="2.5" markerEnd="url(#rc-arr)" />
                <text x="310" y="148" textAnchor="middle" fill="#b45309" fontSize="8.5" fontWeight="700">Heat &amp; Pressure (No Melt!)</text>

                <path d="M135,165 Q85,152 80,104" fill="none" stroke="#64748b" strokeWidth="2.5" markerEnd="url(#rc-arr)" />
                <text x="72" y="148" textAnchor="middle" fill="#dc2626" fontSize="8.5" fontWeight="700">Melting → Cooling</text>

                {/* Igneous */}
                <g className="cursor-pointer" onClick={() => handleSelectRock('igneous')}>
                  <rect x="24" y="64" width="110" height="38" rx="10" fill={rockNodeId === 'igneous' ? '#dc2626' : '#fee2e2'} stroke="#dc2626" strokeWidth="2.5" />
                  <text x="79" y="87" textAnchor="middle" fill={rockNodeId === 'igneous' ? '#ffffff' : '#7f1d1d'} fontSize="11" fontWeight="800">Igneous</text>
                </g>

                {/* Sedimentary */}
                <g className="cursor-pointer" onClick={() => handleSelectRock('sedimentary')}>
                  <rect x="246" y="64" width="110" height="38" rx="10" fill={rockNodeId === 'sedimentary' ? '#0284c7' : '#e0f2fe'} stroke="#0284c7" strokeWidth="2.5" />
                  <text x="301" y="87" textAnchor="middle" fill={rockNodeId === 'sedimentary' ? '#ffffff' : '#0c4a6e'} fontSize="11" fontWeight="800">Sedimentary</text>
                </g>

                {/* Metamorphic */}
                <g className="cursor-pointer" onClick={() => handleSelectRock('metamorphic')}>
                  <rect x="135" y="145" width="110" height="38" rx="10" fill={rockNodeId === 'metamorphic' ? '#7c3aed' : '#f3e8ff'} stroke="#7c3aed" strokeWidth="2.5" />
                  <text x="190" y="168" textAnchor="middle" fill={rockNodeId === 'metamorphic' ? '#ffffff' : '#4c1d95'} fontSize="11" fontWeight="800">Metamorphic</text>
                </g>
              </svg>
            )}
          </div>

          <div className="lg:col-span-6 p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
            <h4 className="font-extrabold text-base text-slate-900">
              <BiText en={activeRock.titleEN} ru={activeRock.titleRU} mode={mode} inline />
            </h4>
            <BiText
              en={activeRock.descEN}
              ru={activeRock.descRU}
              mode={mode}
              className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium"
              ruClassName="text-xs text-slate-600 mt-1"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
