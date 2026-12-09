import {useState} from 'react';
import {CheckCircle2, Lightbulb, Zap} from 'lucide-react';
import {LanguageMode} from '../../types/textbook';
import {BiText} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

interface ApplianceSpec {
  id: string;
  nameEN: string;
  nameRU: string;
  watts: number;
  efficiencyPct: number;
}

const APPLIANCES: ApplianceSpec[] = [
  {id: 'led', nameEN: 'LED Ceiling Bulb', nameRU: 'Светодиодная лампа (LED)', watts: 10, efficiencyPct: 80},
  {id: 'filament', nameEN: 'Old Filament Bulb', nameRU: 'Лампа накаливания', watts: 60, efficiencyPct: 10},
  {id: 'laptop', nameEN: 'Laptop Charger', nameRU: 'Зарядка ноутбука', watts: 65, efficiencyPct: 85},
  {id: 'hairdryer', nameEN: 'Hairdryer', nameRU: 'Фен для волос', watts: 1800, efficiencyPct: 75},
  {id: 'kettle', nameEN: 'Electric Kettle', nameRU: 'Электрочайник', watts: 2400, efficiencyPct: 82},
];

export function UnitP2Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  // Circuit Builder
  const [circuitType, setCircuitType] = useState<'series' | 'parallel'>('series');
  const [bulbCount, setBulbCount] = useState<1 | 2 | 3>(2);
  const [bulb1Blown, setBulb1Blown] = useState<boolean>(false);
  const [testedParallel, setTestedParallel] = useState<boolean>(false);

  // Home kWh & Sankey Efficiency Lab
  const [applianceId, setApplianceId] = useState<string>('kettle');
  const [minutesUsed, setMinutesUsed] = useState<number>(30);
  const [unitPriceP, setUnitPriceP] = useState<number>(28);
  const [testedKwh, setTestedKwh] = useState<boolean>(false);

  const supplyVolts = 6.0;
  // Each identical 12-ohm lamp draws 0.50 A at 6.0 V
  const singleLampResistance = 12;

  let supplyAmps = 0;
  let voltsPerLitBulb = 0;
  let allOut = false;

  if (circuitType === 'series') {
    if (bulb1Blown) {
      supplyAmps = 0;
      voltsPerLitBulb = 0;
      allOut = true;
    } else {
      const totalR = singleLampResistance * bulbCount;
      supplyAmps = Number((supplyVolts / totalR).toFixed(2));
      voltsPerLitBulb = Number((supplyVolts / bulbCount).toFixed(1));
    }
  } else {
    // Parallel: each intact branch gets full 6.0 V and draws 0.50 A independently
    const activeBranches = bulb1Blown ? bulbCount - 1 : bulbCount;
    supplyAmps = Number((activeBranches * (supplyVolts / singleLampResistance)).toFixed(2));
    voltsPerLitBulb = supplyVolts;
    allOut = activeBranches === 0;
  }

  const checkCompletion = (didParallel: boolean, didKwh: boolean) => {
    if (didParallel && didKwh && !isLabDone) {
      onCompleteLab();
    }
  };

  const handleCircuitSwitch = (next: 'series' | 'parallel') => {
    setCircuitType(next);
    const didP = testedParallel || next === 'parallel';
    if (next === 'parallel') setTestedParallel(true);
    checkCompletion(didP, testedKwh);
  };

  const handleApplianceChange = (id: string) => {
    setApplianceId(id);
    setTestedKwh(true);
    checkCompletion(testedParallel, true);
  };

  const appliance = APPLIANCES.find((a) => a.id === applianceId) || APPLIANCES[0];
  const powerKw = appliance.watts / 1000;
  const hours = minutesUsed / 60;
  const kwhUsed = powerKw * hours;
  const costP = kwhUsed * unitPriceP;
  const usefulW = Math.round((appliance.watts * appliance.efficiencyPct) / 100);
  const wastedW = appliance.watts - usefulW;

  return (
    <div className="space-y-6">
      {/* Lab 1: Series vs Parallel Circuit Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-blue-100 text-blue-700">
                <Lightbulb className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">
                  <BiText
                    en="Series vs. Parallel Circuit & Meter Simulator"
                    ru="Симулятор последовательных и параллельных цепей"
                    mode={mode}
                    inline
                  />
                </h3>
                <p className="text-xs text-slate-500">
                  Test Parallel mode &amp; change an appliance below to complete lab (+25 XP).
                </p>
              </div>
            </div>

            {isLabDone && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Lab Done
              </span>
            )}
          </div>

          <div className="bg-slate-900 rounded-2xl p-4 flex justify-center">
            <svg viewBox="0 0 430 245" className="w-full max-w-md h-auto select-none">
              {/* Battery at top */}
              <rect x="175" y="16" width="80" height="24" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
              <text x="215" y="32" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
                6.0 V Cell
              </text>

              {/* Main Supply Ammeter at left */}
              <circle cx="48" cy="110" r="18" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
              <text x="48" y="108" textAnchor="middle" fill="#34d399" fontSize="9.5" fontWeight="800">
                A
              </text>
              <text x="48" y="120" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700">
                {supplyAmps.toFixed(2)}A
              </text>

              {circuitType === 'series' ? (
                <g>
                  {/* Single continuous series loop */}
                  <polyline
                    points="175,28 48,28 48,92"
                    fill="none"
                    stroke={allOut ? '#475569' : '#38bdf8'}
                    strokeWidth="3.5"
                  />
                  <polyline
                    points="48,128 48,192 382,192 382,28 255,28"
                    fill="none"
                    stroke={allOut ? '#475569' : '#38bdf8'}
                    strokeWidth="3.5"
                  />

                  {Array.from({length: bulbCount}).map((_, idx) => {
                    const bx = bulbCount === 1 ? 215 : bulbCount === 2 ? 150 + idx * 130 : 115 + idx * 100;
                    const isBlown = idx === 0 && bulb1Blown;
                    const lit = !allOut && !isBlown;
                    const glowAlpha = bulbCount === 1 ? 0.95 : bulbCount === 2 ? 0.58 : 0.35;
                    return (
                      <g key={idx}>
                        {lit && (
                          <circle cx={bx} cy="192" r="24" fill="#facc15" fillOpacity={glowAlpha * 0.45} />
                        )}
                        <circle
                          cx={bx}
                          cy="192"
                          r="16"
                          fill={isBlown ? '#334155' : lit ? '#fef08a' : '#1e293b'}
                          stroke={isBlown ? '#f43f5e' : '#facc15'}
                          strokeWidth="2.5"
                        />
                        <text x={bx} y="196" textAnchor="middle" fill={lit ? '#713f12' : '#f43f5e'} fontSize="10" fontWeight="800">
                          {isBlown ? '✕' : `L${idx + 1}`}
                        </text>
                        {/* Parallel Voltmeter across bulb */}
                        <path d={`M${bx - 16},192 L${bx - 16},152 L${bx + 16},152 L${bx + 16},192`} fill="none" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3 2" />
                        <rect x={bx - 18} y="138" width="36" height="16" rx="4" fill="#3b0764" stroke="#c084fc" strokeWidth="1.2" />
                        <text x={bx} y="149" textAnchor="middle" fill="#e9d5ff" fontSize="8.5" fontWeight="700">
                          {lit ? `${voltsPerLitBulb}V` : '0V'}
                        </text>
                      </g>
                    );
                  })}
                </g>
              ) : (
                <g>
                  {/* Parallel rails */}
                  <polyline points="175,28 48,28 48,92" fill="none" stroke="#38bdf8" strokeWidth="3.5" />
                  <line x1="48" y1="128" x2="48" y2="210" stroke="#38bdf8" strokeWidth="3.5" />
                  <line x1="382" y1="28" x2="382" y2="210" stroke="#38bdf8" strokeWidth="3.5" />
                  <line x1="255" y1="28" x2="382" y2="28" stroke="#38bdf8" strokeWidth="3.5" />

                  {Array.from({length: bulbCount}).map((_, idx) => {
                    const y = 92 + idx * 54;
                    const isBlown = idx === 0 && bulb1Blown;
                    const branchAmps = isBlown ? '0.00A' : '0.50A';
                    return (
                      <g key={idx}>
                        <line
                          x1="48"
                          y1={y}
                          x2="382"
                          y2={y}
                          stroke={isBlown ? '#475569' : '#38bdf8'}
                          strokeWidth="3"
                        />
                        {/* Branch ammeter */}
                        <rect x="92" y={y - 10} width="46" height="20" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
                        <text x="115" y={y + 3} textAnchor="middle" fill="#34d399" fontSize="8.5" fontWeight="700">
                          {branchAmps}
                        </text>

                        {!isBlown && (
                          <circle cx="215" cy={y} r="22" fill="#facc15" fillOpacity="0.4" />
                        )}
                        <circle
                          cx="215"
                          cy={y}
                          r="15"
                          fill={isBlown ? '#334155' : '#fef08a'}
                          stroke={isBlown ? '#f43f5e' : '#facc15'}
                          strokeWidth="2.5"
                        />
                        <text x="215" y={y + 3.5} textAnchor="middle" fill={isBlown ? '#f43f5e' : '#713f12'} fontSize="9.5" fontWeight="800">
                          {isBlown ? '✕' : `L${idx + 1}`}
                        </text>

                        {/* Branch Voltage */}
                        <rect x="285" y={y - 10} width="48" height="20" rx="5" fill="#3b0764" stroke="#c084fc" strokeWidth="1.5" />
                        <text x="309" y={y + 3} textAnchor="middle" fill="#e9d5ff" fontSize="8.5" fontWeight="700">
                          {isBlown ? '0.0 V' : '6.0 V'}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Circuit Controls */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div>
            <div className="text-xs font-extrabold text-slate-700 mb-2">
              1. Circuit Layout
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleCircuitSwitch('series')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                  circuitType === 'series'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                Series Loop
              </button>
              <button
                type="button"
                onClick={() => handleCircuitSwitch('parallel')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                  circuitType === 'parallel'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                Parallel Branches
              </button>
            </div>
          </div>

          <div>
            <div className="text-xs font-extrabold text-slate-700 mb-2">
              2. Number of Identical Lamps
            </div>
            <div className="grid grid-cols-3 gap-2">
              {([1, 2, 3] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setBulbCount(n)}
                  className={`py-2 rounded-xl font-mono-lab text-xs font-bold border transition ${
                    bulbCount === n
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {n} {n === 1 ? 'Lamp' : 'Lamps'}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setBulb1Blown((b) => !b)}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold border transition ${
              bulb1Blown
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
            }`}
          >
            {bulb1Blown ? 'Fix Lamp 1 Filament' : 'Simulate Blown Bulb (Break Lamp 1)'}
          </button>

          <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200">
            <BiText
              en={
                circuitType === 'series'
                  ? `SERIES: Current (${supplyAmps.toFixed(2)} A) is the same everywhere, voltage shares (${voltsPerLitBulb} V each), and breaking Lamp 1 breaks the whole loop!`
                  : `PARALLEL: Every working branch gets full 6.0 V (bright!), battery current splits (${supplyAmps.toFixed(2)} A total), and breaking Lamp 1 leaves other lamps lit!`
              }
              ru={
                circuitType === 'series'
                  ? `ПОСЛЕДОВАТЕЛЬНО: Ток (${supplyAmps.toFixed(2)} А) везде одинаков, напряжение делится (по ${voltsPerLitBulb} В), а обрыв лампы L1 гасит всю цепь!`
                  : `ПАРАЛЛЕЛЬНО: Каждая ветка получает полные 6.0 В (максимум яркости!), токи складываются (всего ${supplyAmps.toFixed(2)} А), а обрыв L1 не мешает другим веткам!`
              }
              mode={mode}
              className="text-xs font-semibold text-slate-800 leading-relaxed"
              ruClassName="text-xs text-slate-600 mt-1"
            />
          </div>
        </div>
      </div>

      {/* Lab 2: Home Electricity Cost (kWh) & Efficiency Sankey Simulator */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-amber-100 text-amber-700">
              <Zap className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-slate-900">
                <BiText
                  en="Domestic kWh Electricity Cost & Sankey Efficiency Lab"
                  ru="Калькулятор счёта за свет (кВт·ч) и диаграмма КПД (Сэнки)"
                  mode={mode}
                  inline
                />
              </h3>
              <p className="text-xs text-slate-500">
                Compare appliance power ratings, wasted thermal dissipation, and electricity bills
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {APPLIANCES.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => handleApplianceChange(app.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  applianceId === app.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {app.nameEN} ({app.watts} W)
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 flex justify-between mb-1">
                <span>Running Time:</span>
                <span className="font-mono-lab text-blue-700">
                  {minutesUsed} min ({hours.toFixed(2)} h)
                </span>
              </label>
              <input
                type="range"
                min="6"
                max="180"
                step="6"
                value={minutesUsed}
                aria-label="Appliance usage time in minutes"
                onChange={(e) => {
                  setMinutesUsed(Number(e.target.value));
                  setTestedKwh(true);
                  checkCompletion(testedParallel, true);
                }}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 flex justify-between mb-1">
                <span>UK Unit Tariff Price:</span>
                <span className="font-mono-lab text-blue-700">{unitPriceP} p / kWh</span>
              </label>
              <input
                type="range"
                min="15"
                max="45"
                step="1"
                value={unitPriceP}
                aria-label="Electricity tariff in pence per kWh"
                onChange={(e) => setUnitPriceP(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-900 text-white font-mono-lab text-xs grid grid-cols-3 gap-2">
              <div>
                <div className="text-[10px] text-slate-400">Power (kW)</div>
                <div className="text-sm font-bold text-white">{powerKw.toFixed(3)} kW</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Energy Used</div>
                <div className="text-sm font-bold text-teal-300">{kwhUsed.toFixed(3)} kWh</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Cost</div>
                <div className="text-sm font-bold text-amber-300">
                  {costP.toFixed(1)} p (£{(costP / 100).toFixed(2)})
                </div>
              </div>
            </div>
          </div>

          {/* Scaled Sankey Efficiency Visual */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
              <span>Scaled Sankey Diagram</span>
              <span className="font-mono-lab text-emerald-700">
                Efficiency = {appliance.efficiencyPct}%
              </span>
            </div>
            <svg viewBox="0 0 360 140" className="w-full h-auto">
              {/* Total Input bar (height 80) */}
              <rect x="10" y="25" width="90" height="80" fill="#3b82f6" rx="4" />
              <text x="55" y="68" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">
                In: {appliance.watts} W
              </text>

              {/* Useful Straight Arrow proportional to efficiencyPct */}
              <rect
                x="100"
                y="25"
                width="210"
                height={Math.max(8, (appliance.efficiencyPct / 100) * 80)}
                fill="#10b981"
              />
              <polygon
                points={`310,20 342,${25 + ((appliance.efficiencyPct / 100) * 80) / 2} 310,${30 + (appliance.efficiencyPct / 100) * 80}`}
                fill="#10b981"
              />
              <text
                x="205"
                y={25 + ((appliance.efficiencyPct / 100) * 80) / 2 + 4}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="10"
                fontWeight="800"
              >
                Useful: {usefulW} W ({appliance.efficiencyPct}%)
              </text>

              {/* Wasted Downward Arrow */}
              <path
                d={`M100,${25 + (appliance.efficiencyPct / 100) * 80} Q155,${25 + (appliance.efficiencyPct / 100) * 80} 165,122 L205,122 Q195,${25 + (appliance.efficiencyPct / 100) * 80} 145,${25 + (appliance.efficiencyPct / 100) * 80} Z`}
                fill="#f59e0b"
              />
              <text x="235" y="130" fill="#b45309" fontSize="9.5" fontWeight="800">
                Wasted Heat: {wastedW} W ({100 - appliance.efficiencyPct}%)
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
