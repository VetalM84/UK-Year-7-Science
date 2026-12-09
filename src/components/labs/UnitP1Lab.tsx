import {useState} from 'react';
import {CheckCircle2, Globe, SlidersHorizontal, TrendingUp} from 'lucide-react';
import {LanguageMode} from '../../types/textbook';
import {BiText} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

const PLANETS = [
  {id: 'earth', nameEN: 'Earth', nameRU: 'Земля', g: 10.0},
  {id: 'moon', nameEN: 'Moon', nameRU: 'Луна', g: 1.6},
  {id: 'mars', nameEN: 'Mars', nameRU: 'Марс', g: 3.7},
  {id: 'jupiter', nameEN: 'Jupiter', nameRU: 'Юпитер', g: 24.8},
];

export function UnitP1Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  // Forces & Motion
  const [leftForce, setLeftForce] = useState<number>(300);
  const [rightForce, setRightForce] = useState<number>(500);
  const [motionState, setMotionState] = useState<'stationary' | 'moving'>(
    'moving',
  );

  // Mass vs Weight
  const [massKg, setMassKg] = useState<number>(60);
  const [planetIdx, setPlanetIdx] = useState<number>(0);
  const planet = PLANETS[planetIdx];
  const weightN = (massKg * planet.g).toFixed(1);

  // Distance-Time Graph Builder (3 legs)
  const [leg1Dist, setLeg1Dist] = useState<number>(120);
  const [leg1Time, setLeg1Time] = useState<number>(20);
  const [pauseTime, setPauseTime] = useState<number>(15);
  const [leg3Dist, setLeg3Dist] = useState<number>(180);
  const [leg3Time, setLeg3Time] = useState<number>(25);

  const [interactedCount, setInteractedCount] = useState<number>(0);

  const markTouch = () => {
    setInteractedCount((c) => {
      const next = c + 1;
      if (next >= 3 && !isLabDone) {
        onCompleteLab();
      }
      return next;
    });
  };

  const diff = rightForce - leftForce;
  const resultant = Math.abs(diff);
  const isBalanced = resultant === 0;
  const cartOffset = Math.max(-36, Math.min(36, diff * 0.08));

  const speed1 = (leg1Dist / leg1Time).toFixed(1);
  const speed3 = (leg3Dist / leg3Time).toFixed(1);
  const totalDist = leg1Dist + leg3Dist;
  const totalTime = leg1Time + pauseTime + leg3Time;
  const avgSpeed = (totalDist / totalTime).toFixed(2);

  // SVG scaling for Distance-Time graph (W: 320, H: 180)
  const maxT = Math.max(60, totalTime);
  const maxD = Math.max(300, totalDist);
  const x1 = 30 + (leg1Time / maxT) * 260;
  const y1 = 155 - (leg1Dist / maxD) * 130;
  const x2 = 30 + ((leg1Time + pauseTime) / maxT) * 260;
  const y2 = y1;
  const x3 = 30 + (totalTime / maxT) * 260;
  const y3 = 155 - (totalDist / maxD) * 130;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resultant Force Visualizer */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
                <SlidersHorizontal className="w-4 h-4" />
              </span>
              <BiText
                en="Resultant Force & Newton's 1st Law Lab"
                ru="Равнодействующая сила и 1-й закон Ньютона"
                mode={mode}
                inline
              />
            </h3>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                isBalanced
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : 'bg-amber-100 text-amber-800 border-amber-300'
              }`}
            >
              {isBalanced ? 'Balanced (0 N)' : `${resultant} N Unbalanced`}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-3 text-xs">
            <span className="font-bold text-slate-500">Initial state:</span>
            <button
              type="button"
              onClick={() => setMotionState('stationary')}
              className={`px-2.5 py-1 rounded-lg font-bold border ${
                motionState === 'stationary'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              Initially Stationary
            </button>
            <button
              type="button"
              onClick={() => setMotionState('moving')}
              className={`px-2.5 py-1 rounded-lg font-bold border ${
                motionState === 'moving'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              Already Moving Right
            </button>
          </div>

          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 mb-4">
            <div className="flex items-center justify-center h-28 relative overflow-hidden">
              <div
                className="flex items-center transition-transform duration-500 ease-out"
                style={{transform: `translateX(${cartOffset}px)`}}
              >
                <div className="flex items-center">
                  <div className="text-xs font-mono-lab font-bold text-rose-600 mr-1">
                    {leftForce}N
                  </div>
                  <div
                    className="h-2.5 bg-rose-500 rounded-l-full relative transition-all"
                    style={{width: `${Math.max(12, leftForce / 10)}px`}}
                  >
                    <span className="absolute -left-2 -top-2 text-rose-600 font-bold text-sm">
                      ◀
                    </span>
                  </div>
                </div>
                <div className="w-16 h-14 bg-slate-800 text-white rounded-xl flex flex-col items-center justify-center shadow-md mx-1 z-10 border-2 border-slate-600">
                  <span className="text-[10px] text-slate-400">Cart</span>
                  <span className="text-xs font-mono-lab font-bold">20 kg</span>
                </div>
                <div className="flex items-center">
                  <div
                    className="h-2.5 bg-blue-500 rounded-r-full relative transition-all"
                    style={{width: `${Math.max(12, rightForce / 10)}px`}}
                  >
                    <span className="absolute -right-2 -top-2 text-blue-600 font-bold text-sm">
                      ▶
                    </span>
                  </div>
                  <div className="text-xs font-mono-lab font-bold text-blue-600 ml-1">
                    {rightForce}N
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center text-xs font-mono-lab font-bold text-slate-700">
              Resultant = {resultant} N{' '}
              {diff > 0 ? 'Right →' : diff < 0 ? '← Left' : '(Balanced)'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs font-bold text-rose-700 block mb-1">
                Drag / Left Force:{' '}
                <span className="font-mono-lab">{leftForce} N</span>
              </label>
              <input
                type="range"
                min="0"
                max="800"
                step="50"
                value={leftForce}
                aria-label="Left opposing force in Newtons"
                onChange={(e) => {
                  setLeftForce(Number(e.target.value));
                  markTouch();
                }}
                className="w-full accent-rose-600 cursor-pointer"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-blue-700 block mb-1">
                Thrust / Right Force:{' '}
                <span className="font-mono-lab">{rightForce} N</span>
              </label>
              <input
                type="range"
                min="0"
                max="800"
                step="50"
                value={rightForce}
                aria-label="Right forward force in Newtons"
                onChange={(e) => {
                  setRightForce(Number(e.target.value));
                  markTouch();
                }}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>
          </div>

          <div
            className={`p-3 rounded-xl border text-xs leading-relaxed ${
              isBalanced
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            {isBalanced ? (
              motionState === 'stationary' ? (
                <BiText
                  en="Balanced (0 N) + Stationary → The cart stays completely still (0 m/s)."
                  ru="Уравновешены (0 Н) + Покой → Тележка остаётся на месте (0 м/с)."
                  mode={mode}
                />
              ) : (
                <BiText
                  en="Balanced (0 N) + Already Moving → The cart keeps moving right at CONSTANT SPEED (it does NOT stop!)."
                  ru="Уравновешены (0 Н) + Движение → Тележка продолжает ехать вправо с ПОСТОЯННОЙ СКОРОСТЬЮ!"
                  mode={mode}
                />
              )
            ) : (
              <BiText
                en={`Unbalanced (${resultant} N ${diff > 0 ? 'Right' : 'Left'}) → The cart ${
                  motionState === 'moving' && diff < 0
                    ? 'DECELERATES (slows down)'
                    : 'ACCELERATES'
                } in the direction of the resultant force!`}
                ru={`Неуравновешены (${resultant} Н ${diff > 0 ? 'вправо' : 'влево'}) → Тележка ${
                  motionState === 'moving' && diff < 0
                    ? 'ТОРМОЗИТ'
                    : 'УСКОРЯЕТСЯ'
                } по направлению равнодействующей силы!`}
                mode={mode}
              />
            )}
          </div>
        </div>

        {/* Mass vs Weight Solar System Explorer */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700">
                  <Globe className="w-4 h-4" />
                </span>
                <BiText
                  en="Mass (kg) vs. Weight (W = m × g) Explorer"
                  ru="Масса (кг) и Вес (W = m × g) на планетах"
                  mode={mode}
                  inline
                />
              </h3>
              {isLabDone && (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Lab Done
                </span>
              )}
            </div>

            <div className="mb-4">
              <label className="text-xs font-bold text-slate-600 block mb-1">
                Astronaut Mass (m):{' '}
                <span className="font-mono-lab text-indigo-700">{massKg} kg</span>
              </label>
              <input
                type="range"
                min="20"
                max="120"
                step="5"
                value={massKg}
                aria-label="Astronaut mass in kilograms"
                onChange={(e) => {
                  setMassKg(Number(e.target.value));
                  markTouch();
                }}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              {PLANETS.map((pl, idx) => (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => {
                    setPlanetIdx(idx);
                    markTouch();
                  }}
                  className={`p-2.5 rounded-xl border text-center transition ${
                    planetIdx === idx
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50'
                  }`}
                >
                  <div className="text-xs font-bold">
                    {pl.nameEN}
                    {mode !== 'EN_ONLY' ? ` (${pl.nameRU})` : ''}
                  </div>
                  <div className="font-mono-lab text-[11px] opacity-80">
                    g = {pl.g} N/kg
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 text-white font-mono-lab space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Mass (stays constant):</span>
              <span className="text-emerald-400 font-bold">{massKg} kg</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Gravity on {planet.nameEN}:</span>
              <span>{planet.g} N/kg</span>
            </div>
            <div className="pt-2 border-t border-slate-700 flex justify-between text-sm">
              <span className="text-indigo-300">Weight (W = m × g):</span>
              <span className="text-amber-300 font-extrabold">
                {massKg} × {planet.g} = {weightN} N
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Distance-Time Graph Builder */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-100 text-blue-700">
              <TrendingUp className="w-4 h-4" />
            </span>
            <BiText
              en="Interactive Distance–Time Graph & Gradient Speed Lab"
              ru="Конструктор графика «Путь–Время» и расчёт скорости"
              mode={mode}
              inline
            />
          </h3>
          <span className="font-mono-lab text-xs font-bold px-3 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
            Overall Average Speed = {avgSpeed} m/s
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 bg-slate-50 rounded-xl border border-slate-200 p-3">
            <svg
              viewBox="0 0 320 185"
              className="w-full h-auto bg-white rounded-lg border border-slate-200"
            >
              <line x1="30" y1="15" x2="30" y2="155" stroke="#64748b" strokeWidth="1.5" />
              <line x1="30" y1="155" x2="300" y2="155" stroke="#64748b" strokeWidth="1.5" />
              <polyline
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                points={`30,155 ${x1},${y1} ${x2},${y2} ${x3},${y3}`}
              />
              <circle cx={x1} cy={y1} r="4" fill="#1d4ed8" />
              <circle cx={x2} cy={y2} r="4" fill="#d97706" />
              <circle cx={x3} cy={y3} r="4" fill="#059669" />
              <text x="165" y="175" textAnchor="middle" fontSize="10" fill="#64748b">
                Time (s) — Total: {totalTime} s
              </text>
              <text
                x="12"
                y="88"
                textAnchor="middle"
                fontSize="10"
                fill="#64748b"
                transform="rotate(-90 12 88)"
              >
                Distance (m)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="grid grid-cols-2 gap-3 bg-blue-50/60 p-3 rounded-xl border border-blue-200">
              <div>
                <label className="text-xs font-bold text-slate-700 block">
                  Stage 1 Distance: <span className="font-mono-lab">{leg1Dist} m</span>
                </label>
                <input
                  type="range"
                  min="20"
                  max="200"
                  step="10"
                  value={leg1Dist}
                  onChange={(e) => {
                    setLeg1Dist(Number(e.target.value));
                    markTouch();
                  }}
                  className="w-full accent-blue-600"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block">
                  Stage 1 Time: <span className="font-mono-lab">{leg1Time} s</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="40"
                  step="5"
                  value={leg1Time}
                  onChange={(e) => {
                    setLeg1Time(Number(e.target.value));
                    markTouch();
                  }}
                  className="w-full accent-blue-600"
                />
              </div>
              <div className="col-span-2 font-mono-lab text-xs font-bold text-blue-800">
                Stage 1 Gradient Speed = {leg1Dist} ÷ {leg1Time} = {speed1} m/s
              </div>
            </div>

            <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-200">
              <label className="text-xs font-bold text-slate-700 block">
                Stage 2 Stationary Stop (Flat Line):{' '}
                <span className="font-mono-lab">{pauseTime} s (0 m/s)</span>
              </label>
              <input
                type="range"
                min="0"
                max="30"
                step="5"
                value={pauseTime}
                onChange={(e) => {
                  setPauseTime(Number(e.target.value));
                  markTouch();
                }}
                className="w-full accent-amber-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 bg-emerald-50/60 p-3 rounded-xl border border-emerald-200">
              <div>
                <label className="text-xs font-bold text-slate-700 block">
                  Stage 3 Distance: <span className="font-mono-lab">{leg3Dist} m</span>
                </label>
                <input
                  type="range"
                  min="20"
                  max="200"
                  step="10"
                  value={leg3Dist}
                  onChange={(e) => {
                    setLeg3Dist(Number(e.target.value));
                    markTouch();
                  }}
                  className="w-full accent-emerald-600"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block">
                  Stage 3 Time: <span className="font-mono-lab">{leg3Time} s</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="40"
                  step="5"
                  value={leg3Time}
                  onChange={(e) => {
                    setLeg3Time(Number(e.target.value));
                    markTouch();
                  }}
                  className="w-full accent-emerald-600"
                />
              </div>
              <div className="col-span-2 font-mono-lab text-xs font-bold text-emerald-800">
                Stage 3 Gradient Speed = {leg3Dist} ÷ {leg3Time} = {speed3} m/s
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
