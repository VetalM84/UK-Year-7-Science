import {useEffect, useMemo, useRef, useState} from 'react';
import {Atom, CheckCircle2, Play, RotateCcw} from 'lucide-react';
import {LanguageMode} from '../../types/textbook';
import {BiText} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

export function UnitC1Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  const [temp, setTemp] = useState<number>(25);
  const [compressed, setCompressed] = useState<boolean>(false);
  const [autoHeating, setAutoHeating] = useState<boolean>(false);
  const [seenStates, setSeenStates] = useState<string[]>(['liquid']);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tempRef = useRef<number>(temp);
  const compRef = useRef<boolean>(compressed);
  tempRef.current = temp;
  compRef.current = compressed;

  const stateKey = temp < 0 ? 'solid' : temp < 100 ? 'liquid' : 'gas';

  useEffect(() => {
    if (!seenStates.includes(stateKey)) {
      const next = [...seenStates, stateKey];
      setSeenStates(next);
      if (next.length === 3 && !isLabDone) {
        onCompleteLab();
      }
    }
  }, [stateKey, seenStates, isLabDone, onCompleteLab]);

  useEffect(() => {
    if (!autoHeating) return;
    const id = window.setInterval(() => {
      setTemp((t) => {
        if (t >= 120) {
          setAutoHeating(false);
          return 120;
        }
        return t + 2;
      });
    }, 120);
    return () => window.clearInterval(id);
  }, [autoHeating]);

  const stateInfo = useMemo(() => {
    if (temp < 0) {
      return {
        en: 'SOLID (Ice)',
        ru: 'ТВЁРДОЕ ТЕЛО (Лёд)',
        descEN:
          'Particles are locked in a regular lattice, vibrating in fixed positions. Incompressible with fixed shape & volume.',
        descRU:
          'Частицы закреплены в правильной решётке и колеблются на месте. Несжимаемо, сохраняет форму и объём.',
        badge: 'bg-sky-100 text-sky-800 border-sky-300',
      };
    }
    if (temp === 0) {
      return {
        en: 'MELTING PLATEAU (0 °C)',
        ru: 'ПЛАТО ПЛАВЛЕНИЯ (0 °C)',
        descEN:
          'Temperature stays flat at 0 °C! Added thermal energy breaks intermolecular lattice forces rather than speeding up particles.',
        descRU:
          'Температура держится на 0 °C! Подводимое тепло разрушает связи кристаллической решётки.',
        badge: 'bg-cyan-100 text-cyan-800 border-cyan-300',
      };
    }
    if (temp < 100) {
      return {
        en: 'LIQUID (Water)',
        ru: 'ЖИДКОСТЬ (Вода)',
        descEN:
          'Particles touch closely in a random arrangement and slide past each other. Takes the shape of its beaker.',
        descRU:
          'Частицы соприкасаются в случайном порядке и свободно скользят. Принимает форму сосуда.',
        badge: 'bg-indigo-100 text-indigo-800 border-indigo-300',
      };
    }
    if (temp === 100) {
      return {
        en: 'BOILING PLATEAU (100 °C)',
        ru: 'ПЛАТО КИПЕНИЯ (100 °C)',
        descEN:
          'Temperature stays flat at 100 °C while liquid water absorbs energy to overcome attractive forces and escape as steam.',
        descRU:
          'Температура держится на 100 °C: энергия разрывает межмолекулярное притяжение для перехода в пар.',
        badge: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300',
      };
    }
    return {
      en: 'GAS (Steam)',
      ru: 'ГАЗ (Пар)',
      descEN:
        'Particles move rapidly in all directions with wide empty spaces. Colliding with walls creates gas pressure!',
      descRU:
        'Частицы быстро летят во все стороны с большими промежутками. Удары о стенки создают давление газа!',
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
        vx: (Math.random() - 0.5) * 3.2,
        vy: (Math.random() - 0.5) * 3.2,
      };
    });

    let animId = 0;
    const render = () => {
      const t = tempRef.current;
      const isComp = compRef.current && t >= 100;
      const topLimit = isComp ? H * 0.48 : 14;
      ctx.clearRect(0, 0, W, H);

      // Container walls & movable piston if compressed
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 10, W - 20, H - 20);

      if (t >= 100) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(12, topLimit - 8, W - 24, 8);
      }

      particles.forEach((p) => {
        if (t <= 0) {
          const amp = Math.max(0.6, (t + 25) * 0.09);
          p.x += (p.baseX - p.x) * 0.2 + (Math.random() - 0.5) * amp;
          p.y += (p.baseY - p.y) * 0.2 + (Math.random() - 0.5) * amp;
          ctx.fillStyle = '#0284c7';
        } else if (t < 100) {
          const speed = 0.7 + (t / 100) * 1.6;
          p.x += p.vx * speed * 0.55;
          p.y += p.vy * speed * 0.55 + 0.15;
          if (p.x < 22) {
            p.x = 22;
            p.vx = Math.abs(p.vx);
          }
          if (p.x > W - 22) {
            p.x = W - 22;
            p.vx = -Math.abs(p.vx);
          }
          if (p.y < H * 0.42) {
            p.y = H * 0.42;
            p.vy = Math.abs(p.vy);
          }
          if (p.y > H - 22) {
            p.y = H - 22;
            p.vy = -Math.abs(p.vy);
          }
          ctx.fillStyle = '#4f46e5';
        } else {
          const speed = 1.7 + ((t - 100) / 30) * 1.3;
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
          if (p.y < topLimit + 10) {
            p.y = topLimit + 10;
            p.vy = Math.abs(p.vy);
          }
          if (p.y > H - 22) {
            p.y = H - 22;
            p.vy = -Math.abs(p.vy);
          }
          ctx.fillStyle = '#9333ea';
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, 7.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Heating curve marker coordinates
  const markerPoint = useMemo(() => {
    // Curve points: (20,165) -> (60,130) [0C] -> (110,130) [0C plateau] -> (200,50) [100C] -> (265,50) [100C plateau] -> (300,25) [120C]
    if (temp < 0) {
      const frac = (temp + 20) / 20;
      return {x: 20 + frac * 40, y: 165 - frac * 35};
    }
    if (temp === 0) return {x: 85, y: 130};
    if (temp < 100) {
      const frac = temp / 100;
      return {x: 110 + frac * 90, y: 130 - frac * 80};
    }
    if (temp === 100) return {x: 232, y: 50};
    const frac = (temp - 100) / 20;
    return {x: 265 + frac * 35, y: 50 - frac * 25};
  }, [temp]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-purple-100 text-purple-700">
                <Atom className="w-4 h-4" />
              </span>
              <BiText
                en="Live Particle & Heating Curve Simulator (−20 °C to 120 °C)"
                ru="Симулятор частиц и кривой нагревания (−20 °C до 120 °C)"
                mode={mode}
                inline
              />
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Explore all 3 states (Solid, Liquid, Gas) to complete this Virtual Lab (+25 XP).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${stateInfo.badge}`}
            >
              {stateInfo.en}
            </span>
            {isLabDone && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Lab Done
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Particle Canvas + Controls */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col items-center">
            <canvas
              ref={canvasRef}
              width={320}
              height={210}
              className="w-full max-w-[320px] rounded-xl bg-white"
            />
            <div className="w-full mt-4">
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-sky-600">-20 °C</span>
                <span className="font-mono-lab text-base text-slate-900 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">
                  {temp} °C
                </span>
                <span className="text-purple-600">120 °C</span>
              </div>
              <input
                type="range"
                min="-20"
                max="120"
                value={temp}
                aria-label="Substance temperature in degrees Celsius"
                onChange={(e) => {
                  setAutoHeating(false);
                  setTemp(Number(e.target.value));
                }}
                className="w-full accent-purple-600 cursor-pointer"
              />
              <div className="flex flex-wrap items-center justify-between gap-1.5 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setTemp(-20);
                    setAutoHeating(true);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1"
                >
                  <Play className="w-3 h-3" /> Auto-Heat
                </button>
                <div className="flex flex-wrap gap-1 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => {
                      setAutoHeating(false);
                      setTemp(-10);
                    }}
                    className="px-2 py-1 rounded bg-white border border-slate-200 hover:bg-sky-50"
                  >
                    Solid (−10°)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAutoHeating(false);
                      setTemp(0);
                    }}
                    className="px-2 py-1 rounded bg-white border border-slate-200 hover:bg-cyan-50"
                  >
                    Melt (0°)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAutoHeating(false);
                      setTemp(50);
                    }}
                    className="px-2 py-1 rounded bg-white border border-slate-200 hover:bg-indigo-50"
                  >
                    Liquid (50°)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAutoHeating(false);
                      setTemp(100);
                    }}
                    className="px-2 py-1 rounded bg-white border border-slate-200 hover:bg-fuchsia-50"
                  >
                    Boil (100°)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAutoHeating(false);
                      setTemp(115);
                    }}
                    className="px-2 py-1 rounded bg-white border border-slate-200 hover:bg-purple-50"
                  >
                    Gas (115°)
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Heating Curve SVG + Gas Compression Control */}
          <div className="space-y-4">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
              <div className="text-xs font-bold text-slate-700 mb-2">
                Real-Time Heating Curve (Water)
              </div>
              <svg viewBox="0 0 320 190" className="w-full h-auto bg-white rounded-xl border border-slate-200">
                {/* Axes */}
                <line x1="20" y1="15" x2="20" y2="170" stroke="#94a3b8" strokeWidth="1.5" />
                <line x1="20" y1="170" x2="305" y2="170" stroke="#94a3b8" strokeWidth="1.5" />
                {/* 0C & 100C guide lines */}
                <line x1="20" y1="130" x2="300" y2="130" stroke="#cbd5e1" strokeDasharray="4 4" />
                <line x1="20" y1="50" x2="300" y2="50" stroke="#cbd5e1" strokeDasharray="4 4" />
                <text x="24" y="126" fontSize="9" fill="#64748b">0 °C (Melting)</text>
                <text x="24" y="46" fontSize="9" fill="#64748b">100 °C (Boiling)</text>
                {/* Curve */}
                <polyline
                  fill="none"
                  stroke="#7c3aed"
                  strokeWidth="3"
                  points="20,165 60,130 110,130 200,50 265,50 300,25"
                />
                {/* Live Dot */}
                <circle
                  cx={markerPoint.x}
                  cy={markerPoint.y}
                  r="6"
                  fill="#ec4899"
                  stroke="#fff"
                  strokeWidth="2"
                />
                <text x="160" y="184" textAnchor="middle" fontSize="10" fill="#64748b">
                  Time Heating →
                </text>
              </svg>
            </div>

            {/* Gas Compression Toggle */}
            <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-purple-900">
                  Gas Compression Test (works at ≥ 100 °C)
                </span>
                <button
                  type="button"
                  disabled={temp < 100}
                  onClick={() => setCompressed((c) => !c)}
                  className="px-3 py-1.5 rounded-lg bg-purple-600 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  {compressed ? 'Expand Volume' : 'Halve Volume (Compress)'}
                </button>
              </div>
              <BiText
                en={stateInfo.descEN}
                ru={stateInfo.descRU}
                mode={mode}
                className="text-xs text-slate-800 font-medium leading-relaxed"
                ruClassName="text-xs text-slate-600 mt-1"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
