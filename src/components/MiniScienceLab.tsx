import {useEffect, useMemo, useRef, useState} from 'react';
import {
  Atom,
  Dna,
  FlaskConical,
  Play,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import {ORGANELLES, PH_COLORS, PH_LIQUIDS} from '../data/curriculum';
import {LanguageMode} from '../types/science';
import {BiText, SpeakBtn} from './BilingualUI';

interface LabProps {
  mode: LanguageMode;
}

function CellExplorerLab({mode}: LabProps) {
  const [cellType, setCellType] = useState<'animal' | 'plant'>('plant');
  const [selectedId, setSelectedId] = useState<string>('nucleus');

  const visibleOrganelles = ORGANELLES.filter((o) =>
    cellType === 'plant' ? o.inPlant : o.inAnimal,
  );
  const activeOrg =
    ORGANELLES.find((o) => o.id === selectedId) || ORGANELLES[0];

  useEffect(() => {
    if (cellType === 'animal' && !activeOrg.inAnimal) {
      setSelectedId('nucleus');
    }
  }, [cellType, activeOrg.inAnimal]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <Dna className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-slate-900">
                <BiText
                  en="Interactive Cell Explorer"
                  ru="Интерактивная клетка"
                  mode={mode}
                  inline
                />
              </h3>
              <p className="text-xs text-slate-500">
                <BiText
                  en="Click any organelle in the diagram to inspect its function"
                  ru="Нажмите на любую органеллу на схеме"
                  mode={mode}
                  inline
                />
              </p>
            </div>
          </div>

          <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setCellType('animal')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                cellType === 'animal'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Animal Cell
            </button>
            <button
              type="button"
              onClick={() => setCellType('plant')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                cellType === 'plant'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Plant Cell
            </button>
          </div>
        </div>

        {/* Interactive SVG Cell Diagram */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-3 flex items-center justify-center">
          {cellType === 'animal' ? (
            <svg
              viewBox="0 0 420 300"
              className="w-full max-w-md h-auto select-none"
            >
              {/* Cell Membrane */}
              <path
                d="M65,145 C55,75 125,35 210,38 C305,40 365,85 360,155 C355,225 290,265 205,260 C115,255 75,215 65,145 Z"
                fill="#fef3c7"
                stroke={selectedId === 'membrane' ? '#0284c7' : '#d97706'}
                strokeWidth={selectedId === 'membrane' ? '7' : '4'}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedId('membrane')}
              />
              {/* Cytoplasm */}
              <path
                d="M78,145 C70,84 132,48 210,50 C295,52 348,92 344,155 C340,214 282,250 205,246 C126,242 86,206 78,145 Z"
                fill={selectedId === 'cytoplasm' ? '#fde68a' : '#fef9c3'}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedId('cytoplasm')}
              />
              {/* Nucleus */}
              <g
                className="cursor-pointer"
                onClick={() => setSelectedId('nucleus')}
              >
                <circle
                  cx="185"
                  cy="145"
                  r="44"
                  fill="#a855f7"
                  fillOpacity="0.85"
                  stroke={selectedId === 'nucleus' ? '#581c87' : '#7e22ce'}
                  strokeWidth={selectedId === 'nucleus' ? '5' : '2.5'}
                />
                <circle
                  cx="176"
                  cy="138"
                  r="14"
                  fill="#6b21a8"
                  fillOpacity="0.6"
                />
                <text
                  x="185"
                  y="150"
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="11"
                  fontWeight="bold"
                >
                  Nucleus
                </text>
              </g>
              {/* Mitochondria (3) */}
              {[
                {x: 280, y: 105, rot: 25},
                {x: 270, y: 195, rot: -20},
                {x: 118, y: 185, rot: 40},
              ].map((m, idx) => (
                <g
                  key={idx}
                  transform={`translate(${m.x}, ${m.y}) rotate(${m.rot})`}
                  className="cursor-pointer"
                  onClick={() => setSelectedId('mitochondria')}
                >
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="22"
                    ry="11"
                    fill="#f43f5e"
                    stroke={
                      selectedId === 'mitochondria' ? '#881337' : '#be123c'
                    }
                    strokeWidth={selectedId === 'mitochondria' ? '3.5' : '1.5'}
                  />
                  <path
                    d="M-14,0 Q-9,-6 -4,0 T6,0 T14,0"
                    fill="none"
                    stroke="#ffe4e6"
                    strokeWidth="2"
                  />
                </g>
              ))}
              <text
                x="210"
                y="285"
                textAnchor="middle"
                fill="#64748b"
                fontSize="11"
                fontWeight="600"
              >
                Animal Cell (4 main organelles)
              </text>
            </svg>
          ) : (
            <svg
              viewBox="0 0 420 300"
              className="w-full max-w-md h-auto select-none"
            >
              {/* Cell Wall */}
              <rect
                x="45"
                y="30"
                width="330"
                height="230"
                rx="24"
                fill="#10b981"
                fillOpacity="0.22"
                stroke={selectedId === 'cellwall' ? '#047857' : '#059669'}
                strokeWidth={selectedId === 'cellwall' ? '8' : '6'}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedId('cellwall')}
              />
              {/* Cell Membrane */}
              <rect
                x="57"
                y="42"
                width="306"
                height="206"
                rx="18"
                fill="#ecfdf5"
                stroke={selectedId === 'membrane' ? '#0284c7' : '#38bdf8'}
                strokeWidth={selectedId === 'membrane' ? '5' : '3'}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedId('membrane')}
              />
              {/* Cytoplasm */}
              <rect
                x="62"
                y="47"
                width="296"
                height="196"
                rx="15"
                fill={selectedId === 'cytoplasm' ? '#fde68a' : '#fef9c3'}
                fillOpacity="0.7"
                className="cursor-pointer transition-all"
                onClick={() => setSelectedId('cytoplasm')}
              />
              {/* Permanent Vacuole */}
              <path
                d="M165,75 C235,68 310,80 315,138 C318,195 260,215 190,210 C150,206 140,170 144,125 C146,95 150,77 165,75 Z"
                fill="#bae6fd"
                fillOpacity="0.88"
                stroke={selectedId === 'vacuole' ? '#0369a1' : '#0ea5e9'}
                strokeWidth={selectedId === 'vacuole' ? '4.5' : '2'}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedId('vacuole')}
              />
              <text
                x="235"
                y="146"
                textAnchor="middle"
                fill="#0369a1"
                fontSize="12"
                fontWeight="bold"
                className="pointer-events-none"
              >
                Vacuole
              </text>
              {/* Nucleus */}
              <g
                className="cursor-pointer"
                onClick={() => setSelectedId('nucleus')}
              >
                <circle
                  cx="112"
                  cy="112"
                  r="30"
                  fill="#a855f7"
                  stroke={selectedId === 'nucleus' ? '#581c87' : '#7e22ce'}
                  strokeWidth={selectedId === 'nucleus' ? '4.5' : '2'}
                />
                <text
                  x="112"
                  y="116"
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="10"
                  fontWeight="bold"
                >
                  Nucleus
                </text>
              </g>
              {/* Chloroplasts */}
              {[
                {x: 112, y: 190, rot: -15},
                {x: 215, y: 63, rot: 5},
                {x: 332, y: 115, rot: 75},
                {x: 325, y: 198, rot: -35},
              ].map((c, idx) => (
                <g
                  key={idx}
                  transform={`translate(${c.x}, ${c.y}) rotate(${c.rot})`}
                  className="cursor-pointer"
                  onClick={() => setSelectedId('chloroplast')}
                >
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="20"
                    ry="10"
                    fill="#16a34a"
                    stroke={
                      selectedId === 'chloroplast' ? '#14532d' : '#15803d'
                    }
                    strokeWidth={selectedId === 'chloroplast' ? '3.5' : '1.5'}
                  />
                  <line
                    x1="-10"
                    y1="-3"
                    x2="10"
                    y2="-3"
                    stroke="#bbf7d0"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="-10"
                    y1="3"
                    x2="10"
                    y2="3"
                    stroke="#bbf7d0"
                    strokeWidth="1.5"
                  />
                </g>
              ))}
              {/* Mitochondria */}
              {[
                {x: 100, y: 66, rot: 12},
                {x: 255, y: 225, rot: -8},
              ].map((m, idx) => (
                <g
                  key={idx}
                  transform={`translate(${m.x}, ${m.y}) rotate(${m.rot})`}
                  className="cursor-pointer"
                  onClick={() => setSelectedId('mitochondria')}
                >
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="18"
                    ry="9"
                    fill="#f43f5e"
                    stroke={
                      selectedId === 'mitochondria' ? '#881337' : '#be123c'
                    }
                    strokeWidth={selectedId === 'mitochondria' ? '3.5' : '1.5'}
                  />
                  <path
                    d="M-11,0 Q-6,-5 -2,0 T6,0 T11,0"
                    fill="none"
                    stroke="#ffe4e6"
                    strokeWidth="1.5"
                  />
                </g>
              ))}
              <text
                x="210"
                y="285"
                textAnchor="middle"
                fill="#64748b"
                fontSize="11"
                fontWeight="600"
              >
                Plant Cell (7 organelles — includes Wall, Vacuole &amp;
                Chloroplasts)
              </text>
            </svg>
          )}
        </div>
      </div>

      {/* Organelle Selector + Detail Card */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="text-xs font-bold text-slate-500 mb-3">
            Organelles in {cellType === 'plant' ? 'Plant' : 'Animal'} Cell
          </div>
          <div className="flex flex-wrap gap-2 mb-5">
            {visibleOrganelles.map((org) => (
              <button
                key={org.id}
                type="button"
                onClick={() => setSelectedId(org.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  selectedId === org.id
                    ? `${org.color} ring-2 ring-offset-1 ring-emerald-500 shadow-sm`
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {org.nameEN}
                {!org.inAnimal && (
                  <span className="ml-1 text-[11px] opacity-80">· Plant</span>
                )}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-lg font-extrabold text-slate-900">
                    {activeOrg.nameEN}
                  </h4>
                  <SpeakBtn text={activeOrg.nameEN} />
                </div>
                {mode !== 'EN_ONLY' && (
                  <div className="text-sm font-semibold text-emerald-700 mt-0.5">
                    {activeOrg.nameRU}
                  </div>
                )}
              </div>
              <span className="text-xs font-semibold text-emerald-800 whitespace-nowrap">
                {activeOrg.inAnimal ? 'Animal & Plant' : 'Plant Only'}
              </span>
            </div>
            <div className="mt-3 pt-3 border-t border-emerald-200/70">
              <BiText
                en={activeOrg.fnEN}
                ru={activeOrg.fnRU}
                mode={mode}
                className="text-sm text-slate-800 font-medium leading-relaxed"
                ruClassName="text-xs text-slate-600 mt-1.5 leading-relaxed"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChemistryLab({mode}: LabProps) {
  const [temp, setTemp] = useState<number>(25);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tempRef = useRef<number>(temp);
  tempRef.current = temp;

  const [selectedPH, setSelectedPH] = useState<number>(7);
  const activeLiquid = PH_LIQUIDS.find((l) => l.ph === selectedPH);

  const stateInfo = useMemo(() => {
    if (temp < 0) {
      return {
        key: 'solid',
        en: 'SOLID (Ice)',
        ru: 'ТВЁРДОЕ ТЕЛО (Лёд)',
        descEN:
          'Particles are packed tightly in a regular lattice and vibrate around fixed positions.',
        descRU:
          'Частицы плотно упакованы в правильной решётке и лишь колеблются на месте.',
        badge: 'bg-sky-100 text-sky-800 border-sky-300',
      };
    }
    if (temp < 100) {
      return {
        key: 'liquid',
        en: 'LIQUID (Water)',
        ru: 'ЖИДКОСТЬ (Вода)',
        descEN:
          'Particles stay close together in a random arrangement and slide past each other.',
        descRU:
          'Частицы остаются близко, но расположены случайно и свободно скользят друг мимо друга.',
        badge: 'bg-indigo-100 text-indigo-800 border-indigo-300',
      };
    }
    return {
      key: 'gas',
      en: 'GAS (Steam)',
      ru: 'ГАЗ (Пар)',
      descEN:
        'Particles are far apart, move rapidly in straight lines, and collide with container walls (gas pressure).',
      descRU:
        'Частицы далеко друг от друга, быстро летят во все стороны и бьются о стенки (давление газа).',
      badge: 'bg-purple-100 text-purple-800 border-purple-300',
    };
  }, [temp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const N = 36;
    const cols = 6;

    const particles = Array.from({length: N}, (_, i) => {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const baseX = 95 + c * 26;
      const baseY = 75 + r * 22;
      return {
        baseX,
        baseY,
        x: baseX,
        y: baseY,
        vx: (Math.random() - 0.5) * 3,
        vy: (Math.random() - 0.5) * 3,
      };
    });

    let animId = 0;
    const render = () => {
      const t = tempRef.current;
      ctx.clearRect(0, 0, W, H);

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 10, W - 20, H - 20);

      particles.forEach((p) => {
        if (t < 0) {
          const amp = Math.max(0.6, (t + 30) * 0.08);
          p.x += (p.baseX - p.x) * 0.2 + (Math.random() - 0.5) * amp;
          p.y += (p.baseY - p.y) * 0.2 + (Math.random() - 0.5) * amp;
          ctx.fillStyle = '#0284c7';
        } else if (t < 100) {
          const speed = 0.7 + (t / 100) * 1.6;
          p.x += p.vx * speed * 0.55;
          p.y += p.vy * speed * 0.55 + 0.15;
          if (p.x < 24) {
            p.x = 24;
            p.vx = Math.abs(p.vx);
          }
          if (p.x > W - 24) {
            p.x = W - 24;
            p.vx = -Math.abs(p.vx);
          }
          if (p.y < H * 0.42) {
            p.y = H * 0.42;
            p.vy = Math.abs(p.vy);
          }
          if (p.y > H - 24) {
            p.y = H - 24;
            p.vy = -Math.abs(p.vy);
          }
          ctx.fillStyle = '#4f46e5';
        } else {
          const speed = 1.6 + ((t - 100) / 40) * 1.4;
          p.x += p.vx * speed;
          p.y += p.vy * speed;
          if (p.x < 22) {
            p.x = 22;
            p.vx = Math.abs(p.vx);
          }
          if (p.x > W - 22) {
            p.x = W - 22;
            p.vx = -Math.abs(p.vx);
          }
          if (p.y < 22) {
            p.y = 22;
            p.vy = Math.abs(p.vy);
          }
          if (p.y > H - 22) {
            p.y = H - 22;
            p.vy = -Math.abs(p.vy);
          }
          ctx.fillStyle = '#9333ea';
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.7)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const phColor = PH_COLORS[selectedPH] || '#22c55e';
  const phClass =
    selectedPH < 7
      ? {en: 'Acidic (pH < 7)', ru: 'Кислая среда'}
      : selectedPH === 7
        ? {en: 'Neutral (pH = 7)', ru: 'Нейтральная среда'}
        : {en: 'Alkaline (pH > 7)', ru: 'Щелочная среда'};

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Simulator 2A: Particle Model */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-purple-100 text-purple-700">
              <Atom className="w-4 h-4" />
            </span>
            <BiText
              en="Particle Model Simulator (Water)"
              ru="Модель частиц (Вода)"
              mode={mode}
              inline
            />
          </h3>
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-lg border whitespace-nowrap ${stateInfo.badge}`}
          >
            {stateInfo.en}
          </span>
        </div>

        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 flex flex-col items-center">
          <canvas
            ref={canvasRef}
            width={320}
            height={210}
            className="w-full max-w-[320px] rounded-lg bg-white"
          />
          <div className="w-full mt-4 px-1">
            <div className="flex items-center justify-between text-xs font-bold mb-1">
              <span className="text-sky-600">-20 °C (Ice)</span>
              <span className="font-mono-lab text-base text-slate-900 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">
                {temp} °C
              </span>
              <span className="text-purple-600">130 °C (Steam)</span>
            </div>
            <input
              type="range"
              min="-20"
              max="130"
              value={temp}
              aria-label="Water temperature in degrees Celsius"
              onChange={(e) => setTemp(Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <div className="flex flex-wrap justify-between gap-1 text-[11px] text-slate-600 mt-1.5">
              <button
                type="button"
                onClick={() => setTemp(-10)}
                className="hover:text-sky-700 font-semibold px-1.5 py-0.5 rounded hover:bg-sky-50"
              >
                Solid (-10°C)
              </button>
              <button
                type="button"
                onClick={() => setTemp(0)}
                className="hover:text-indigo-700 font-semibold px-1.5 py-0.5 rounded hover:bg-indigo-50"
              >
                Melting Pt (0°C)
              </button>
              <button
                type="button"
                onClick={() => setTemp(25)}
                className="hover:text-indigo-700 font-semibold px-1.5 py-0.5 rounded hover:bg-indigo-50"
              >
                Liquid (25°C)
              </button>
              <button
                type="button"
                onClick={() => setTemp(115)}
                className="hover:text-purple-700 font-semibold px-1.5 py-0.5 rounded hover:bg-purple-50"
              >
                Gas (115°C)
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3.5 rounded-xl bg-purple-50/70 border border-purple-200">
          <div className="font-bold text-sm text-purple-900 mb-1">
            <BiText en={stateInfo.en} ru={stateInfo.ru} mode={mode} inline />
          </div>
          <BiText
            en={stateInfo.descEN}
            ru={stateInfo.descRU}
            mode={mode}
            className="text-xs text-slate-700 leading-relaxed"
            ruClassName="text-xs text-slate-500 mt-1 leading-relaxed"
          />
        </div>
      </div>

      {/* Simulator 2B: Interactive pH Scale & Universal Indicator */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700">
              <FlaskConical className="w-4 h-4" />
            </span>
            <BiText
              en="pH Scale & Universal Indicator"
              ru="Шкала pH и индикатор"
              mode={mode}
              inline
            />
          </h3>
          <span className="font-mono-lab text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
            pH {selectedPH}
          </span>
        </div>

        {/* Interactive 1–14 Bar */}
        <div className="grid grid-cols-7 sm:grid-cols-14 gap-1 mb-4">
          {Array.from({length: 14}, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setSelectedPH(n)}
              style={{backgroundColor: PH_COLORS[n]}}
              className={`h-9 rounded-md text-white font-mono-lab text-xs font-bold transition-transform ${
                selectedPH === n
                  ? 'scale-110 ring-2 ring-slate-900 ring-offset-1 z-10'
                  : 'opacity-85 hover:opacity-100'
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        {/* Test Tube + Result Card */}
        <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-50 rounded-xl p-4 border border-slate-200 mb-4">
          <svg viewBox="0 0 80 120" className="w-20 h-28 shrink-0">
            <path
              d="M24,12 L56,12 L56,88 A16,16 0 0 1 24,88 Z"
              fill="#fff"
              stroke="#64748b"
              strokeWidth="3"
            />
            <path
              d="M26,48 L54,48 L54,88 A14,14 0 0 1 26,88 Z"
              fill={phColor}
              className="transition-colors duration-300"
            />
            <ellipse
              cx="40"
              cy="48"
              rx="14"
              ry="3"
              fill="rgba(255,255,255,0.4)"
            />
            <rect x="20" y="8" width="40" height="6" rx="3" fill="#94a3b8" />
            <circle cx="35" cy="70" r="2" fill="rgba(255,255,255,0.6)" />
            <circle cx="44" cy="82" r="2.5" fill="rgba(255,255,255,0.6)" />
          </svg>
          <div className="flex-1 text-center sm:text-left">
            <div className="text-xs font-bold text-slate-500">
              Universal Indicator Result
            </div>
            <div className="text-xl font-extrabold text-slate-900 mt-0.5">
              pH {selectedPH} — {phClass.en}
            </div>
            {mode !== 'EN_ONLY' && (
              <div className="text-xs font-semibold text-indigo-700 mt-0.5">
                {phClass.ru}
              </div>
            )}
            {activeLiquid ? (
              <div className="mt-2 text-xs bg-white px-3 py-1.5 rounded-lg border border-slate-200 inline-block">
                Sample: <strong>{activeLiquid.nameEN}</strong>
                {mode !== 'EN_ONLY' && (
                  <span className="text-slate-500">
                    {' '}
                    ({activeLiquid.nameRU})
                  </span>
                )}
              </div>
            ) : (
              <div className="mt-2 text-xs text-slate-500">
                Custom pH level selected on scale
              </div>
            )}
          </div>
        </div>

        <div className="text-xs font-bold text-slate-600 mb-2">
          <BiText
            en="Test Household & Lab Liquids:"
            ru="Протестируйте растворы:"
            mode={mode}
            inline
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PH_LIQUIDS.map((liq) => (
            <button
              key={liq.ph}
              type="button"
              onClick={() => setSelectedPH(liq.ph)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition flex items-center gap-1.5 ${
                selectedPH === liq.ph
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-white/50 shrink-0"
                style={{backgroundColor: liq.color}}
              />
              <span>{liq.nameEN}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhysicsLab({mode}: LabProps) {
  const [distance, setDistance] = useState<number>(120);
  const [time, setTime] = useState<number>(12);
  const [running, setRunning] = useState<boolean>(false);
  const [runnerPos, setRunnerPos] = useState<number>(0);
  const speed = time > 0 ? (distance / time).toFixed(2) : '0.00';

  useEffect(() => {
    if (!running) return;
    setRunnerPos(0);
    const start = performance.now();
    const durationMs = Math.max(
      800,
      Math.min(5000, (10 / Math.max(0.5, Number(speed))) * 2500),
    );
    let raf = 0;
    const step = (now: number) => {
      const pct = Math.min(1, (now - start) / durationMs);
      setRunnerPos(pct * 100);
      if (pct < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setRunning(false);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [running, speed]);

  const [leftForce, setLeftForce] = useState<number>(300);
  const [rightForce, setRightForce] = useState<number>(500);
  const diff = rightForce - leftForce;
  const resultant = Math.abs(diff);
  const isBalanced = resultant === 0;
  const directionEN =
    diff > 0 ? 'Right →' : diff < 0 ? '← Left' : 'Balanced (0 N)';
  const directionRU =
    diff > 0 ? 'Вправо →' : diff < 0 ? '← Влево' : 'Уравновешены (0 Н)';
  const cartOffset = Math.max(-36, Math.min(36, diff * 0.08));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Speed Calculator Lab */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-100 text-blue-700">
              <Zap className="w-4 h-4" />
            </span>
            <BiText
              en="Speed Calculator (v = d / t)"
              ru="Калькулятор скорости (v = d / t)"
              mode={mode}
              inline
            />
          </h3>
          <span className="font-mono-lab text-sm font-bold px-3 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
            v = {speed} m/s
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <label className="text-xs font-bold text-slate-600 block mb-1">
              Distance (d):{' '}
              <span className="font-mono-lab text-blue-700">{distance} m</span>
            </label>
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={distance}
              aria-label="Distance in metres"
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <label className="text-xs font-bold text-slate-600 block mb-1">
              Time (t):{' '}
              <span className="font-mono-lab text-blue-700">{time} s</span>
            </label>
            <input
              type="range"
              min="1"
              max="60"
              step="1"
              value={time}
              aria-label="Time in seconds"
              onChange={(e) => setTime(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 mb-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-blue-700">
              Working / Расчёт
            </div>
            <div className="font-mono-lab text-lg font-bold text-slate-900 mt-0.5">
              v = {distance} ÷ {time} ={' '}
              <span className="text-blue-700">{speed} m/s</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setRunning(true)}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Test Motion</span>
          </button>
        </div>

        {/* Motion Track */}
        <div className="bg-slate-900 rounded-xl p-4 text-white">
          <div className="flex justify-between text-[11px] font-mono-lab text-slate-400 mb-2">
            <span>0 m</span>
            <span>Lab Dynamics Track</span>
            <span>{distance} m</span>
          </div>
          <div className="relative h-10 bg-slate-800 rounded-lg border border-slate-700 overflow-hidden flex items-center px-2">
            <div
              className="absolute top-1.5 w-8 h-7 bg-amber-400 text-slate-900 rounded-md font-mono-lab font-bold text-[10px] flex items-center justify-center shadow transition-none"
              style={{left: `calc(${runnerPos}% - ${runnerPos * 0.34}px)`}}
            >
              CAR
            </div>
          </div>
        </div>
      </div>

      {/* Balanced & Unbalanced Forces Tug-of-War */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <BiText
              en="Forces Tug-of-War"
              ru="Равнодействующая сила"
              mode={mode}
              inline
            />
          </h3>
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-lg border whitespace-nowrap ${
              isBalanced
                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                : 'bg-amber-100 text-amber-800 border-amber-300'
            }`}
          >
            {isBalanced ? 'Balanced (0 N)' : `Unbalanced (${resultant} N)`}
          </span>
        </div>

        {/* Force Diagram Visualizer */}
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 mb-4">
          <div className="flex items-center justify-center h-28 relative overflow-hidden">
            <div
              className="flex items-center transition-transform duration-500 ease-out"
              style={{transform: `translateX(${cartOffset}px)`}}
            >
              {/* Left Arrow */}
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
              {/* Block */}
              <div className="w-16 h-14 bg-slate-800 text-white rounded-xl flex flex-col items-center justify-center shadow-md mx-1 z-10 border-2 border-slate-600">
                <span className="text-[10px] text-slate-400">Mass</span>
                <span className="text-xs font-mono-lab font-bold">10 kg</span>
              </div>
              {/* Right Arrow */}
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
          <div className="text-center text-xs text-slate-500 mt-1">
            Resultant Force:{' '}
            <strong className="font-mono-lab text-slate-900">
              {resultant} N {directionEN}
            </strong>
            {mode !== 'EN_ONLY' && <span> ({directionRU})</span>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-xs font-bold text-rose-700 block mb-1">
              Left Pull:{' '}
              <span className="font-mono-lab">{leftForce} N</span>
            </label>
            <input
              type="range"
              min="0"
              max="800"
              step="50"
              value={leftForce}
              aria-label="Left pulling force in Newtons"
              onChange={(e) => setLeftForce(Number(e.target.value))}
              className="w-full accent-rose-600 cursor-pointer"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-blue-700 block mb-1">
              Right Pull:{' '}
              <span className="font-mono-lab">{rightForce} N</span>
            </label>
            <input
              type="range"
              min="0"
              max="800"
              step="50"
              value={rightForce}
              aria-label="Right pulling force in Newtons"
              onChange={(e) => setRightForce(Number(e.target.value))}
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
            <BiText
              en="Forces are BALANCED (Resultant = 0 N). If stationary, it stays still; if already moving, it keeps constant speed."
              ru="Силы УРАВНОВЕШЕНЫ (0 Н). Если тело стояло — оно останется на месте; если двигалось — продолжит с постоянной скоростью."
              mode={mode}
            />
          ) : (
            <BiText
              en={`Forces are UNBALANCED! The ${resultant} N resultant force causes the object to accelerate towards the ${diff > 0 ? 'right' : 'left'}.`}
              ru={`Силы НЕУРАВНОВЕШЕНЫ! Равнодействующая ${resultant} Н вызывает ускорение ${diff > 0 ? 'вправо' : 'влево'}.`}
              mode={mode}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function MiniScienceLab({mode}: LabProps) {
  const [activeLab, setActiveLab] = useState<'bio' | 'chem' | 'phys'>('bio');

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            <BiText
              en="Mini Science Lab — Interactive Simulators"
              ru="Мини-лаборатория: симуляторы"
              mode={mode}
              inline
            />
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            <BiText
              en="Experiment hands-on with KS3 Biology, Chemistry & Physics models"
              ru="Исследуйте модели по биологии, химии и физике"
              mode={mode}
              inline
            />
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveLab('bio')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition whitespace-nowrap shrink-0 ${
              activeLab === 'bio'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50'
            }`}
          >
            <Dna className="w-4 h-4" />
            <span>Biology: Cell Explorer</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveLab('chem')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition whitespace-nowrap shrink-0 ${
              activeLab === 'chem'
                ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-purple-50'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>Chemistry: Particles &amp; pH</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveLab('phys')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition whitespace-nowrap shrink-0 ${
              activeLab === 'phys'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-blue-50'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Physics: Forces &amp; Speed</span>
          </button>
        </div>
      </div>

      {activeLab === 'bio' && <CellExplorerLab mode={mode} />}
      {activeLab === 'chem' && <ChemistryLab mode={mode} />}
      {activeLab === 'phys' && <PhysicsLab mode={mode} />}
    </div>
  );
}
