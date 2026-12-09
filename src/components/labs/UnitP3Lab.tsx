import {useState} from 'react';
import {AudioWaveform, CheckCircle2, Globe2, Sun} from 'lucide-react';
import {LanguageMode} from '../../types/textbook';
import {BiText} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

export function UnitP3Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  const [subLab, setSubLab] = useState<'sound' | 'optics' | 'seasons'>('sound');
  const [visitedLabs, setVisitedLabs] = useState<string[]>(['sound']);

  // Oscilloscope controls
  const [amplitude, setAmplitude] = useState<number>(38); // 10..60 px
  const [freqHz, setFreqHz] = useState<number>(440); // 100..1200 Hz

  // Optics Bench controls
  const [opticsMode, setOpticsMode] = useState<'reflection' | 'prism'>('reflection');
  const [angleI, setAngleI] = useState<number>(40);

  // Earth Axial Tilt Season Explorer
  const [seasonDate, setSeasonDate] = useState<'june' | 'december'>('june');

  const handleSwitchLab = (next: 'sound' | 'optics' | 'seasons') => {
    setSubLab(next);
    const updated = visitedLabs.includes(next)
      ? visitedLabs
      : [...visitedLabs, next];
    setVisitedLabs(updated);
    if (updated.length >= 2 && !isLabDone) {
      onCompleteLab();
    }
  };

  // Build crisp SVG sine wave for oscilloscope
  const wavePoints: string[] = [];
  const cycles = (freqHz / 200) * 2;
  for (let x = 0; x <= 380; x += 4) {
    const y = 90 - Math.sin((x / 380) * Math.PI * 2 * cycles) * amplitude;
    wavePoints.push(`${x},${y.toFixed(1)}`);
  }

  // Reflection ray coordinates from normal at (210, 175)
  const rad = (angleI * Math.PI) / 180;
  const rayLen = 135;
  const inX = 210 - Math.sin(rad) * rayLen;
  const inY = 175 - Math.cos(rad) * rayLen;
  const outX = 210 + Math.sin(rad) * rayLen;
  const outY = 175 - Math.cos(rad) * rayLen;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900">
              <BiText
                en="Waves, Optics & Earth Axial Tilt Virtual Lab"
                ru="Лаборатория волн, оптики и сезонов Земли"
                mode={mode}
                inline
              />
            </h3>
            <p className="text-xs text-slate-500">
              Explore at least 2 of the 3 physics benches below to complete lab (+25 XP).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isLabDone && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 mr-2">
                <CheckCircle2 className="w-4 h-4" /> Lab Done
              </span>
            )}
            <button
              type="button"
              onClick={() => handleSwitchLab('sound')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                subLab === 'sound'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <AudioWaveform className="w-3.5 h-3.5" /> Oscilloscope
            </button>
            <button
              type="button"
              onClick={() => handleSwitchLab('optics')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                subLab === 'optics'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <Sun className="w-3.5 h-3.5" /> Light &amp; Prism
            </button>
            <button
              type="button"
              onClick={() => handleSwitchLab('seasons')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                subLab === 'seasons'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" /> 23.5° Seasons
            </button>
          </div>
        </div>

        {/* 1. OSCILLOSCOPE */}
        {subLab === 'sound' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 bg-slate-950 rounded-2xl border-4 border-slate-800 p-4">
              <svg viewBox="0 0 380 180" className="w-full h-auto select-none">
                {/* Grid */}
                {[45, 90, 135].map((y) => (
                  <line key={y} x1="0" y1={y} x2="380" y2={y} stroke="#1e293b" strokeWidth="1" />
                ))}
                {[95, 190, 285].map((x) => (
                  <line key={x} x1={x} y1="0" x2={x} y2="180" stroke="#1e293b" strokeWidth="1" />
                ))}
                {/* Centre Equilibrium Axis */}
                <line x1="0" y1="90" x2="380" y2="90" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* Sine Trace */}
                <polyline
                  points={wavePoints.join(' ')}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Amplitude indicator */}
                <line x1="20" y1="90" x2="20" y2={90 - amplitude} stroke="#facc15" strokeWidth="2" />
                <text x="26" y={90 - amplitude / 2} fill="#facc15" fontSize="9.5" fontWeight="800">
                  Amplitude
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 flex justify-between mb-1">
                    <span>Amplitude (Loudness):</span>
                    <span className="font-mono-lab text-blue-700">
                      {amplitude < 25 ? 'Quiet' : amplitude > 45 ? 'Very Loud' : 'Moderate'} ({amplitude} mm)
                    </span>
                  </label>
                  <input
                    type="range"
                    min="12"
                    max="64"
                    step="2"
                    value={amplitude}
                    aria-label="Wave amplitude"
                    onChange={(e) => setAmplitude(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 flex justify-between mb-1">
                    <span>Frequency (Pitch):</span>
                    <span className="font-mono-lab text-emerald-700">
                      {freqHz} Hz ({freqHz < 300 ? 'Low Bass' : freqHz > 750 ? 'High Treble' : 'Mid Note'})
                    </span>
                  </label>
                  <input
                    type="range"
                    min="100"
                    max="1100"
                    step="20"
                    value={freqHz}
                    aria-label="Sound wave frequency in Hertz"
                    onChange={(e) => setFreqHz(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200">
                <BiText
                  en={`Human ears detect 20 Hz to 20,000 Hz. Taller wave peaks = louder sound (greater amplitude); closer squeezed waves = higher pitch (higher frequency in Hz).`}
                  ru={`Человеческое ухо слышит 20–20 000 Гц. Выше гребень (амплитуда) = громче звук; чаще волны (частота Гц) = выше тон.`}
                  mode={mode}
                  className="text-xs font-medium text-slate-800 leading-relaxed"
                  ruClassName="text-xs text-slate-600 mt-1"
                />
              </div>
            </div>
          </div>
        )}

        {/* 2. OPTICS BENCH */}
        {subLab === 'optics' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-4">
              <div className="flex gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => setOpticsMode('reflection')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    opticsMode === 'reflection' ? 'bg-teal-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Mirror Reflection (i = r)
                </button>
                <button
                  type="button"
                  onClick={() => setOpticsMode('prism')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    opticsMode === 'prism' ? 'bg-teal-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Prism Dispersion (ROYGBIV)
                </button>
              </div>

              {opticsMode === 'reflection' ? (
                <svg viewBox="0 0 420 210" className="w-full h-auto select-none">
                  {/* Plane Mirror */}
                  <rect x="40" y="175" width="340" height="10" fill="#94a3b8" />
                  {/* 90 deg Normal line */}
                  <line x1="210" y1="25" x2="210" y2="175" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 4" />
                  <text x="210" y="18" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">
                    Normal (90°)
                  </text>
                  {/* Incident Ray */}
                  <line x1={inX} y1={inY} x2="210" y2="175" stroke="#facc15" strokeWidth="3.5" />
                  {/* Reflected Ray */}
                  <line x1="210" y1="175" x2={outX} y2={outY} stroke="#38bdf8" strokeWidth="3.5" />
                  <text x="155" y="128" fill="#facc15" fontSize="11" fontWeight="800">
                    i = {angleI}°
                  </text>
                  <text x="235" y="128" fill="#38bdf8" fontSize="11" fontWeight="800">
                    r = {angleI}°
                  </text>
                </svg>
              ) : (
                <svg viewBox="0 0 420 210" className="w-full h-auto select-none">
                  {/* White beam */}
                  <line x1="20" y1="125" x2="155" y2="105" stroke="#ffffff" strokeWidth="5" />
                  {/* Glass Prism */}
                  <polygon points="145,165 215,45 285,165" fill="#bae6fd" fillOpacity="0.32" stroke="#7dd3fc" strokeWidth="2.5" />
                  {/* Spectrum ROYGBIV */}
                  {[
                    {c: '#ef4444', y: 82},
                    {c: '#f97316', y: 95},
                    {c: '#eab308', y: 108},
                    {c: '#22c55e', y: 121},
                    {c: '#3b82f6', y: 134},
                    {c: '#6366f1', y: 147},
                    {c: '#a855f7', y: 160},
                  ].map((ray, idx) => (
                    <line
                      key={idx}
                      x1="235"
                      y1={96 + idx * 4}
                      x2="395"
                      y2={ray.y}
                      stroke={ray.c}
                      strokeWidth="4"
                    />
                  ))}
                  <text x="340" y="68" fill="#f8fafc" fontSize="10" fontWeight="700">Red (refracts least)</text>
                  <text x="330" y="178" fill="#c084fc" fontSize="10" fontWeight="700">Violet (refracts most)</text>
                </svg>
              )}
            </div>

            <div className="lg:col-span-5 space-y-4">
              {opticsMode === 'reflection' ? (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <label className="text-xs font-bold text-slate-700 flex justify-between">
                    <span>Angle of Incidence (i from Normal):</span>
                    <span className="font-mono-lab text-blue-700">{angleI}°</span>
                  </label>
                  <input
                    type="range"
                    min="15"
                    max="70"
                    step="5"
                    value={angleI}
                    aria-label="Angle of incidence in degrees"
                    onChange={(e) => setAngleI(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="font-mono-lab text-xs font-bold text-slate-900">
                    Law of Reflection: i ({angleI}°) = r ({angleI}°)
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200">
                  <BiText
                    en="White light is a mixture of 7 wavelengths. Entering glass slows violet light down more than red light, bending violet more strongly and dispersing the rainbow spectrum (ROYGBIV)."
                    ru="Белый свет состоит из 7 цветов спектра. В стекле фиолетовые волны замедляются и преломляются сильнее красных — происходит дисперсия."
                    mode={mode}
                    className="text-xs font-medium text-slate-800 leading-relaxed"
                    ruClassName="text-xs text-slate-600 mt-1"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. EARTH 23.5° AXIAL TILT SEASONS */}
        {subLab === 'seasons' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 bg-slate-950 rounded-2xl p-4">
              <svg viewBox="0 0 420 200" className="w-full h-auto select-none">
                {/* Sun Rays on Left */}
                <circle cx="35" cy="100" r="46" fill="#facc15" />
                {[55, 80, 105, 130, 155].map((y) => (
                  <line key={y} x1="88" y1={y} x2="235" y2={y} stroke="#fde047" strokeWidth="2.5" strokeDasharray="6 4" />
                ))}

                {/* Earth at x=290, y=105 tilted 23.5 deg */}
                <g transform={`translate(290, 105) rotate(${seasonDate === 'june' ? -23.5 : 23.5})`}>
                  <circle cx="0" cy="0" r="54" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
                  {/* Green Northern & Southern landmass hints */}
                  <ellipse cx="-14" cy="-24" rx="18" ry="11" fill="#22c55e" />
                  <ellipse cx="16" cy="24" rx="14" ry="10" fill="#22c55e" />
                  {/* Equator */}
                  <line x1="-54" y1="0" x2="54" y2="0" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" />
                  {/* Axis Pole */}
                  <line x1="0" y1="-74" x2="0" y2="74" stroke="#f43f5e" strokeWidth="3" />
                  <text x="8" y="-64" fill="#fda4af" fontSize="9.5" fontWeight="800">N Pole (23.5°)</text>
                </g>

                <text x="290" y="192" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700">
                  {seasonDate === 'june'
                    ? 'June: North Pole leans TOWARD Sun → Steep UK rays & ~16h daylight'
                    : 'December: North Pole leans AWAY from Sun → Spread rays & ~8h daylight'}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSeasonDate('june')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition ${
                    seasonDate === 'june'
                      ? 'bg-amber-500 text-slate-950 border-amber-500'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  June (UK Summer)
                </button>
                <button
                  type="button"
                  onClick={() => setSeasonDate('december')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition ${
                    seasonDate === 'december'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  December (UK Winter)
                </button>
              </div>

              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <BiText
                  en={
                    seasonDate === 'june'
                      ? 'Northern Hemisphere tilts TOWARD the Sun: rays hit Britain steeply (high energy per m²) and days last ~16 hours. Meanwhile, Australia tilts away and has winter!'
                      : 'Northern Hemisphere tilts AWAY from the Sun: rays strike at a shallow angle (spreading energy thinly) and UK days last only ~8 hours. Meanwhile, Australia has hot summer!'
                  }
                  ru={
                    seasonDate === 'june'
                      ? 'Северное полушарие наклонено К Солнцу: лучи падают круто (много энергии на 1 м²), а день длится ~16 ч. В это же время в Австралии зима!'
                      : 'Северное полушарие наклонено ОТ Солнца: косые лучи рассеиваются по большей площади, день ~8 ч. В Австралии в декабре — жаркое лето!'
                  }
                  mode={mode}
                  className="text-xs font-semibold text-slate-800 leading-relaxed"
                  ruClassName="text-xs text-slate-600 mt-1"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
