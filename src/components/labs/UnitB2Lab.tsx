import {useState} from 'react';
import {Activity, CheckCircle2, Dumbbell, Wind} from 'lucide-react';
import {LanguageMode} from '../../types/textbook';
import {BiText, SpeakBtn} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

type LungCondition = 'rest' | 'exercise' | 'smoker';

export function UnitB2Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  // Antagonistic Arm Simulator
  const [armAction, setArmAction] = useState<'flex' | 'extend'>('flex');
  const [loadN, setLoadN] = useState<number>(20);
  const [testedExtend, setTestedExtend] = useState<boolean>(false);

  // Alveoli Gas Exchange & Bell-Jar State
  const [condition, setCondition] = useState<LungCondition>('rest');
  const [testedConditions, setTestedConditions] = useState<LungCondition[]>(['rest']);
  const [bellPullDown, setBellPullDown] = useState<boolean>(true);

  const checkCompletion = (didExtend: boolean, nextConds: LungCondition[]) => {
    if (didExtend && nextConds.length >= 2 && !isLabDone) {
      onCompleteLab();
    }
  };

  const handleArmToggle = (next: 'flex' | 'extend') => {
    setArmAction(next);
    const didExt = testedExtend || next === 'extend';
    if (next === 'extend') setTestedExtend(true);
    checkCompletion(didExt, testedConditions);
  };

  const handleCondition = (next: LungCondition) => {
    setCondition(next);
    const updated = testedConditions.includes(next)
      ? testedConditions
      : [...testedConditions, next];
    setTestedConditions(updated);
    checkCompletion(testedExtend, updated);
  };

  // Lever calculation: biceps tendon ~4 cm from elbow, hand ~32 cm (8x leverage ratio)
  const bicepsPull = armAction === 'flex' ? loadN * 8 : 0;
  const tricepsPull = armAction === 'extend' ? Math.round(loadN * 2.5) : 0;

  const condMeta: Record<
    LungCondition,
    {
      labelEN: string;
      labelRU: string;
      breathsPerMin: number;
      o2DiffuseRate: string;
      statusEN: string;
      statusRU: string;
      wallFill: string;
      tarOpacity: number;
      o2Count: number;
    }
  > = {
    rest: {
      labelEN: 'Normal Rest',
      labelRU: 'Покой (норма)',
      breathsPerMin: 14,
      o2DiffuseRate: '100% Normal Baseline',
      statusEN:
        '1-cell thick clean alveoli + rich capillary flow keep steep O₂ and CO₂ concentration gradients.',
      statusRU:
        'Чистые стенки толщиной в 1 клетку и быстрый кровоток поддерживают высокий градиент диффузии O₂ и CO₂.',
      wallFill: '#fda4af',
      tarOpacity: 0,
      o2Count: 5,
    },
    exercise: {
      labelEN: 'Sprint Exercise',
      labelRU: 'Бег (нагрузка)',
      breathsPerMin: 32,
      o2DiffuseRate: '220% Rapid Diffusion',
      statusEN:
        'Deeper, faster ventilation refreshes O₂ rapidly and clears extra CO₂ from vigorously respiring muscles.',
      statusRU:
        'Частое глубокое дыхание быстро обновляет O₂ и выводит избыток CO₂ из активно работающих мышц.',
      wallFill: '#fb7185',
      tarOpacity: 0,
      o2Count: 8,
    },
    smoker: {
      labelEN: 'Heavy Smoker',
      labelRU: 'Курение (повреждение)',
      breathsPerMin: 22,
      o2DiffuseRate: '42% Severely Reduced',
      statusEN:
        'Sticky tar thickens the diffusion barrier, emphysema destroys alveoli walls (less surface area), and CO blocks haemoglobin.',
      statusRU:
        'Смола утолщает барьер, эмфизема разрушает стенки альвеол (падает площадь), а угарный газ CO блокирует гемоглобин.',
      wallFill: '#78716c',
      tarOpacity: 0.72,
      o2Count: 2,
    },
  };

  const activeCond = condMeta[condition];

  // Arm SVG geometry
  const forearmAngle = armAction === 'flex' ? -68 : 10;

  return (
    <div className="space-y-6">
      {/* Lab 1: Antagonistic Arm Muscle Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
                <Dumbbell className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">
                  <BiText
                    en="Interactive Antagonistic Arm Muscle Simulator"
                    ru="Симулятор мышц-антагонистов руки (бицепс и трицепс)"
                    mode={mode}
                    inline
                  />
                </h3>
                <p className="text-xs text-slate-500">
                  Test both Flex &amp; Extend plus an alveoli condition below to complete lab (+25 XP).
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
            <svg viewBox="0 0 420 270" className="w-full max-w-md h-auto select-none">
              {/* Shoulder socket */}
              <circle cx="95" cy="52" r="22" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.5" />
              <text x="95" y="24" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
                Ball &amp; Socket (Shoulder)
              </text>

              {/* Humerus bone (vertical upper arm) */}
              <rect x="85" y="52" width="20" height="126" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="2.5" />
              <text x="58" y="122" textAnchor="end" fill="#475569" fontSize="10" fontWeight="700">
                Humerus
              </text>

              {/* Biceps muscle (front/right of humerus) */}
              <ellipse
                cx={armAction === 'flex' ? 124 : 117}
                cy="112"
                rx={armAction === 'flex' ? 22 : 13}
                ry={armAction === 'flex' ? 40 : 48}
                fill={armAction === 'flex' ? '#e11d48' : '#fda4af'}
                stroke={armAction === 'flex' ? '#9f1239' : '#f43f5e'}
                strokeWidth="2.5"
              />
              {/* Biceps Tendon pulling radius */}
              <line
                x1={armAction === 'flex' ? 124 : 117}
                y1="150"
                x2={95 + Math.cos((forearmAngle * Math.PI) / 180) * 32}
                y2={178 + Math.sin((forearmAngle * Math.PI) / 180) * 32}
                stroke="#f8fafc"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <line
                x1={armAction === 'flex' ? 124 : 117}
                y1="150"
                x2={95 + Math.cos((forearmAngle * Math.PI) / 180) * 32}
                y2={178 + Math.sin((forearmAngle * Math.PI) / 180) * 32}
                stroke="#cbd5e1"
                strokeWidth="2"
                strokeDasharray="3 2"
              />

              {/* Triceps muscle (back/left of humerus) */}
              <ellipse
                cx={armAction === 'extend' ? 68 : 74}
                cy="115"
                rx={armAction === 'extend' ? 20 : 12}
                ry={armAction === 'extend' ? 42 : 48}
                fill={armAction === 'extend' ? '#2563eb' : '#93c5fd'}
                stroke={armAction === 'extend' ? '#1e40af' : '#3b82f6'}
                strokeWidth="2.5"
              />

              {/* Rotating Forearm (Radius/Ulna) + Dumbbell */}
              <g transform={`translate(95, 178) rotate(${forearmAngle})`}>
                <rect x="0" y="-9" width="138" height="18" rx="8" fill="#f8fafc" stroke="#475569" strokeWidth="2.5" />
                <text x="72" y="4" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="700">
                  Radius / Ulna
                </text>
                {/* Dumbbell */}
                <circle cx="144" cy="0" r={12 + loadN * 0.25} fill="#0f172a" stroke="#334155" strokeWidth="2" />
                <text x="144" y="3.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">
                  {loadN}N
                </text>
              </g>

              {/* Elbow Hinge Joint */}
              <circle cx="95" cy="178" r="14" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
              <text x="95" y="210" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="700">
                Elbow Hinge Joint (Cartilage + Ligaments)
              </text>

              {/* Legend Callouts */}
              <g transform="translate(235, 36)">
                <rect x="0" y="0" width="172" height="106" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
                <circle cx="16" cy="22" r="6" fill={armAction === 'flex' ? '#e11d48' : '#fda4af'} />
                <text x="28" y="26" fill="#0f172a" fontSize="11" fontWeight="700">
                  Biceps: {armAction === 'flex' ? 'CONTRACTED' : 'Relaxed'}
                </text>
                <circle cx="16" cy="48" r="6" fill={armAction === 'extend' ? '#2563eb' : '#93c5fd'} />
                <text x="28" y="52" fill="#0f172a" fontSize="11" fontWeight="700">
                  Triceps: {armAction === 'extend' ? 'CONTRACTED' : 'Relaxed'}
                </text>
                <text x="12" y="76" fill="#475569" fontSize="10" fontWeight="600">
                  Tendon attaches muscle → bone
                </text>
                <text x="12" y="94" fill="#0f766e" fontSize="10" fontWeight="700">
                  {armAction === 'flex'
                    ? `Biceps Pull ≈ ${bicepsPull} N`
                    : `Triceps Pull ≈ ${tricepsPull} N`}
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Arm Controls + Bell Jar Model */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-700">
                1. Muscle Movement Control
              </span>
              <SpeakBtn text="Antagonistic muscles work in pairs: when the biceps contracts to bend the arm, the triceps relaxes." />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleArmToggle('flex')}
                className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition ${
                  armAction === 'flex'
                    ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Bend Arm (Flex)
              </button>
              <button
                type="button"
                onClick={() => handleArmToggle('extend')}
                className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition ${
                  armAction === 'extend'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Straighten (Extend)
              </button>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 flex justify-between mb-1">
                <span>Dumbbell Weight Load:</span>
                <span className="font-mono-lab text-emerald-700">{loadN} N</span>
              </label>
              <input
                type="range"
                min="10"
                max="50"
                step="5"
                value={loadN}
                aria-label="Dumbbell weight load in Newtons"
                onChange={(e) => setLoadN(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
              <BiText
                en={
                  armAction === 'flex'
                    ? `Biceps CONTRACTS (shortens & bulges) pulling the radius upward via its tendon. Triceps RELAXES long.`
                    : `Triceps CONTRACTS pulling the forearm straight downward. Biceps RELAXES—remember muscles only pull, never push!`
                }
                ru={
                  armAction === 'flex'
                    ? `Бицепс СОКРАЩАЕТСЯ и тянет предплечье вверх за сухожилие. Трицепс в этот момент РАССЛАБЛЕН.`
                    : `Трицепс СОКРАЩАЕТСЯ, выпрямляя руку вниз. Бицепс РАССЛАБЛЯЕТСЯ — мышцы умеют только тянуть!`
                }
                mode={mode}
                className="text-xs font-semibold text-slate-800 leading-relaxed"
                ruClassName="text-xs text-slate-600 mt-1"
              />
            </div>
          </div>

          {/* Mini Bell-Jar Lung Pressure Switch */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5">
                <Wind className="w-4 h-4 text-teal-600" />
                Bell-Jar Lung Model
              </span>
              <button
                type="button"
                onClick={() => setBellPullDown((v) => !v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  bellPullDown
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-200 text-slate-800'
                }`}
              >
                {bellPullDown ? 'Inhale (Sheet Pulled Down)' : 'Exhale (Sheet Pushed Up)'}
              </button>
            </div>
            <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <svg viewBox="0 0 120 110" className="w-24 h-24 shrink-0">
                <path d="M45,8 L75,8 L98,42 L98,86 L22,86 L22,42 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
                <line x1="60" y1="4" x2="60" y2="34" stroke="#475569" strokeWidth="4" />
                <line x1="60" y1="34" x2="42" y2="48" stroke="#475569" strokeWidth="3" />
                <line x1="60" y1="34" x2="78" y2="48" stroke="#475569" strokeWidth="3" />
                <ellipse cx="42" cy="58" rx={bellPullDown ? 15 : 8} ry={bellPullDown ? 20 : 12} fill="#fb7185" />
                <ellipse cx="78" cy="58" rx={bellPullDown ? 15 : 8} ry={bellPullDown ? 20 : 12} fill="#fb7185" />
                <path
                  d={bellPullDown ? 'M22,86 Q60,106 98,86' : 'M22,86 Q60,72 98,86'}
                  fill="none"
                  stroke="#0f766e"
                  strokeWidth="4"
                />
              </svg>
              <BiText
                en={
                  bellPullDown
                    ? 'Diaphragm flattens down → chest volume INCREASES → pressure drops below atmospheric air → balloons inflate!'
                    : 'Diaphragm domes upward → chest volume DECREASES → pressure rises above outside air → air forced out!'
                }
                ru={
                  bellPullDown
                    ? 'Диафрагма опускается → объём растёт → давление падает ниже наружного → шарики (лёгкие) надуваются!'
                    : 'Диафрагма поднимается куполом → объём падает → давление растёт → воздух выталкивается наружу!'
                }
                mode={mode}
                className="text-xs font-medium text-slate-700 leading-relaxed"
                ruClassName="text-[11px] text-slate-500 mt-1"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Lab 2: Alveoli Gas Exchange & Smoking/Exercise Explorer */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-rose-100 text-rose-700">
              <Activity className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-slate-900">
                <BiText
                  en="Alveoli Gas Exchange, Exercise & Smoking Impact Explorer"
                  ru="Газообмен в альвеолах: влияние спорта и табачного дыма"
                  mode={mode}
                  inline
                />
              </h3>
              <p className="text-xs text-slate-500">
                Compare O₂ &amp; CO₂ diffusion across a 1-cell thick alveolar wall
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['rest', 'exercise', 'smoker'] as LungCondition[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => handleCondition(c)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition ${
                  condition === c
                    ? c === 'smoker'
                      ? 'bg-stone-800 text-white border-stone-800'
                      : c === 'exercise'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-teal-600 text-white border-teal-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {condMeta[c].labelEN}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-3">
            <svg viewBox="0 0 460 220" className="w-full h-auto select-none">
              {/* Capillary vessel below */}
              <path
                d="M20,165 Q230,185 440,165 L440,202 Q230,222 20,202 Z"
                fill="#fee2e2"
                stroke="#ef4444"
                strokeWidth="3"
              />
              {/* Alveolus Sac */}
              <path
                d="M195,18 L195,55 C120,62 95,120 135,152 C175,180 285,180 325,152 C365,120 340,62 265,55 L265,18"
                fill="#fff1f2"
                stroke={activeCond.wallFill}
                strokeWidth={condition === 'smoker' ? '11' : '6'}
              />
              {/* Tar coating for smoker */}
              {condition === 'smoker' && (
                <path
                  d="M140,145 C175,170 285,170 320,145"
                  fill="none"
                  stroke="#44403c"
                  strokeWidth="9"
                  strokeOpacity={activeCond.tarOpacity}
                  strokeLinecap="round"
                />
              )}

              {/* Label Alveolus */}
              <text x="230" y="92" textAnchor="middle" fill="#881337" fontSize="12" fontWeight="800">
                Alveolus Air Space ({activeCond.breathsPerMin} breaths/min)
              </text>
              <text x="230" y="110" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="600">
                {condition === 'smoker'
                  ? 'Tar coating + broken walls reduce surface area'
                  : 'Moist 1-cell thick wall (short diffusion distance)'}
              </text>

              {/* O2 molecules diffusing DOWN into blood */}
              {Array.from({length: activeCond.o2Count}).map((_, idx) => {
                const x = 155 + idx * (150 / Math.max(1, activeCond.o2Count - 1));
                return (
                  <g key={idx} transform={`translate(${x}, 144)`}>
                    <circle cx="0" cy="0" r="6" fill="#0284c7" />
                    <text x="0" y="2.5" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="800">
                      O₂
                    </text>
                    <path d="M0,8 L0,20" stroke="#0284c7" strokeWidth="1.8" />
                  </g>
                );
              })}

              {/* Red Blood Cells flowing left -> right */}
              {[75, 165, 255, 345, 410].map((rx, idx) => (
                <g key={idx} transform={`translate(${rx}, 186)`}>
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="14"
                    ry="8"
                    fill={condition === 'smoker' && idx % 2 === 0 ? '#78350f' : '#dc2626'}
                  />
                  <text x="0" y="3" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="700">
                    {condition === 'smoker' && idx % 2 === 0 ? 'CO' : idx >= 2 ? 'O₂' : 'RBC'}
                  </text>
                </g>
              ))}

              <text x="230" y="216" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="700">
                Blood Capillary Flow → (Deoxygenated in → Oxygenated out)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 rounded-xl bg-slate-900 text-white grid grid-cols-2 gap-3 font-mono-lab">
              <div>
                <div className="text-[11px] text-slate-400">Breathing Rate</div>
                <div className="text-lg font-extrabold text-teal-300">
                  {activeCond.breathsPerMin} /min
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">O₂ Diffusion Rate</div>
                <div className="text-sm font-extrabold text-emerald-300">
                  {activeCond.o2DiffuseRate}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-extrabold text-slate-900 mb-1">
                <BiText en={activeCond.labelEN} ru={activeCond.labelRU} mode={mode} inline />
              </div>
              <BiText
                en={activeCond.statusEN}
                ru={activeCond.statusRU}
                mode={mode}
                className="text-xs text-slate-700 leading-relaxed"
                ruClassName="text-xs text-slate-500 mt-1"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
