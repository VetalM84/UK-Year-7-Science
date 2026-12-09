import {useEffect, useState} from 'react';
import {CheckCircle2, Dna, Microscope} from 'lucide-react';
import {ORGANELLES} from '../../data/curriculum';
import {LanguageMode} from '../../types/textbook';
import {BiText, SpeakBtn} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

const SPECIALISED_CELLS = [
  {
    id: 'roothair',
    nameEN: 'Root Hair Cell (Plant)',
    nameRU: 'Клетка корневого волоска (Растение)',
    adaptEN: 'Long hair-like projection increases surface area for fast water & mineral absorption; NO chloroplasts (underground).',
    adaptRU: 'Длинный вырост увеличивает площадь всасывания воды и минералов; хлоропластов НЕТ (под землёй).',
  },
  {
    id: 'palisade',
    nameEN: 'Palisade Leaf Cell (Plant)',
    nameRU: 'Столбчатая клетка листа (Растение)',
    adaptEN: 'Packed with dozens of chloroplasts near the upper leaf surface to capture maximum sunlight for photosynthesis.',
    adaptRU: 'Содержит десятки хлоропластов в верхней части листа для максимального поглощения света при фотосинтезе.',
  },
  {
    id: 'rbc',
    nameEN: 'Red Blood Cell (Animal)',
    nameRU: 'Эритроцит (Животное)',
    adaptEN: 'Biconcave disc shape gives large surface area; NO nucleus so more haemoglobin fits inside to carry oxygen.',
    adaptRU: 'Двояковогнутый диск увеличивает поверхность; ядра НЕТ, чтобы вместить больше гемоглобина для переноса кислорода.',
  },
  {
    id: 'ciliated',
    nameEN: 'Ciliated Epithelial Cell (Animal)',
    nameRU: 'Реснитчатая клетка (Животное)',
    adaptEN: 'Tiny hair-like cilia sweep trapped dust and bacteria in mucus upward out of the airways.',
    adaptRU: 'Микроскопические реснички выметают слизь с пылью и бактериями из дыхательных путей.',
  },
];

export function UnitB1Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  const [cellType, setCellType] = useState<'animal' | 'plant'>('plant');
  const [selectedId, setSelectedId] = useState<string>('nucleus');
  const [inspectedCount, setInspectedCount] = useState<string[]>(['nucleus']);
  const [specIdx, setSpecIdx] = useState<number>(0);

  // Microscope Magnification & um Converter
  const [eyepiece, setEyepiece] = useState<number>(10);
  const [objective, setObjective] = useState<number>(40);
  const [imageMm, setImageMm] = useState<number>(24);

  const totalMag = eyepiece * objective;
  const imageUm = imageMm * 1000;
  const actualUm = (imageUm / totalMag).toFixed(1);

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

  const handleInspect = (id: string) => {
    setSelectedId(id);
    if (!inspectedCount.includes(id)) {
      const next = [...inspectedCount, id];
      setInspectedCount(next);
      if (next.length >= 5 && !isLabDone) {
        onCompleteLab();
      }
    }
  };

  const activeSpec = SPECIALISED_CELLS[specIdx];

  return (
    <div className="space-y-6">
      {/* Cell Explorer */}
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
                    en="Interactive Animal & Plant Cell Explorer"
                    ru="Интерактивная модель животной и растительной клетки"
                    mode={mode}
                    inline
                  />
                </h3>
                <p className="text-xs text-slate-500">
                  Inspect at least 5 organelles to complete this Virtual Lab (+25 XP).
                </p>
              </div>
            </div>

            <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setCellType('animal')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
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
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  cellType === 'plant'
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Plant Cell
              </button>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-3 flex items-center justify-center">
            {cellType === 'animal' ? (
              <svg
                viewBox="0 0 420 300"
                className="w-full max-w-md h-auto select-none"
              >
                <path
                  d="M65,145 C55,75 125,35 210,38 C305,40 365,85 360,155 C355,225 290,265 205,260 C115,255 75,215 65,145 Z"
                  fill="#fef3c7"
                  stroke={selectedId === 'membrane' ? '#0284c7' : '#d97706'}
                  strokeWidth={selectedId === 'membrane' ? '7' : '4'}
                  className="cursor-pointer"
                  onClick={() => handleInspect('membrane')}
                />
                <path
                  d="M78,145 C70,84 132,48 210,50 C295,52 348,92 344,155 C340,214 282,250 205,246 C126,242 86,206 78,145 Z"
                  fill={selectedId === 'cytoplasm' ? '#fde68a' : '#fef9c3'}
                  className="cursor-pointer"
                  onClick={() => handleInspect('cytoplasm')}
                />
                <g
                  className="cursor-pointer"
                  onClick={() => handleInspect('nucleus')}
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
                {[
                  {x: 280, y: 105, rot: 25},
                  {x: 270, y: 195, rot: -20},
                  {x: 118, y: 185, rot: 40},
                ].map((m, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${m.x}, ${m.y}) rotate(${m.rot})`}
                    className="cursor-pointer"
                    onClick={() => handleInspect('mitochondria')}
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
                  Animal Cell (Click organelles to inspect)
                </text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 420 300"
                className="w-full max-w-md h-auto select-none"
              >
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
                  className="cursor-pointer"
                  onClick={() => handleInspect('cellwall')}
                />
                <rect
                  x="57"
                  y="42"
                  width="306"
                  height="206"
                  rx="18"
                  fill="#ecfdf5"
                  stroke={selectedId === 'membrane' ? '#0284c7' : '#38bdf8'}
                  strokeWidth={selectedId === 'membrane' ? '5' : '3'}
                  className="cursor-pointer"
                  onClick={() => handleInspect('membrane')}
                />
                <rect
                  x="62"
                  y="47"
                  width="296"
                  height="196"
                  rx="15"
                  fill={selectedId === 'cytoplasm' ? '#fde68a' : '#fef9c3'}
                  fillOpacity="0.7"
                  className="cursor-pointer"
                  onClick={() => handleInspect('cytoplasm')}
                />
                <path
                  d="M165,75 C235,68 310,80 315,138 C318,195 260,215 190,210 C150,206 140,170 144,125 C146,95 150,77 165,75 Z"
                  fill="#bae6fd"
                  fillOpacity="0.88"
                  stroke={selectedId === 'vacuole' ? '#0369a1' : '#0ea5e9'}
                  strokeWidth={selectedId === 'vacuole' ? '4.5' : '2'}
                  className="cursor-pointer"
                  onClick={() => handleInspect('vacuole')}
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
                <g
                  className="cursor-pointer"
                  onClick={() => handleInspect('nucleus')}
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
                    onClick={() => handleInspect('chloroplast')}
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
                {[
                  {x: 100, y: 66, rot: 12},
                  {x: 255, y: 225, rot: -8},
                ].map((m, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${m.x}, ${m.y}) rotate(${m.rot})`}
                    className="cursor-pointer"
                    onClick={() => handleInspect('mitochondria')}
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
                  Plant Cell (Includes Cell Wall, Vacuole &amp; Chloroplasts)
                </text>
              </svg>
            )}
          </div>
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-3">
              <span>Organelles in {cellType === 'plant' ? 'Plant' : 'Animal'} Cell</span>
              {isLabDone && (
                <span className="text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Lab Done
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {visibleOrganelles.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => handleInspect(org.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    selectedId === org.id
                      ? `${org.color} ring-2 ring-offset-1 ring-emerald-500 shadow-sm`
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {org.nameEN}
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
                    <div className="text-sm font-semibold text-emerald-700">
                      {activeOrg.nameRU}
                    </div>
                  )}
                </div>
                <span className="text-xs font-semibold text-emerald-800 whitespace-nowrap">
                  {activeOrg.inAnimal ? 'Animal & Plant' : 'Plant Only'}
                </span>
              </div>
              <div className="mt-2 pt-2 border-t border-emerald-200/70">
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

          {/* Specialised Cells Quick Switcher */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="text-xs font-bold text-slate-500 mb-2.5">
              Specialised Cell Adaptations
            </div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {SPECIALISED_CELLS.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSpecIdx(idx)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                    specIdx === idx
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {sc.nameEN.split(' (')[0]}
                </button>
              ))}
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-bold text-sm text-slate-900 mb-1">
                <BiText
                  en={activeSpec.nameEN}
                  ru={activeSpec.nameRU}
                  mode={mode}
                  inline
                />
              </div>
              <BiText
                en={activeSpec.adaptEN}
                ru={activeSpec.adaptRU}
                mode={mode}
                className="text-xs text-slate-700 leading-relaxed"
                ruClassName="text-xs text-slate-500 mt-1"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Microscope Magnification & Micrometer Converter */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-teal-100 text-teal-700">
              <Microscope className="w-4 h-4" />
            </span>
            <BiText
              en="Microscope Magnification & µm Converter Lab"
              ru="Калькулятор увеличения микроскопа и перевода в мкм"
              mode={mode}
              inline
            />
          </h3>
          <span className="font-mono-lab text-xs font-bold px-3 py-1 rounded-lg bg-teal-50 text-teal-800 border border-teal-200">
            Total = ×{totalMag}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-bold text-slate-600 mb-2">
              Eyepiece Lens
            </div>
            <div className="flex gap-2">
              {[5, 10, 15].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setEyepiece(v)}
                  className={`flex-1 py-1.5 rounded-lg font-mono-lab text-xs font-bold border ${
                    eyepiece === v
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  ×{v}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-bold text-slate-600 mb-2">
              Objective Lens
            </div>
            <div className="flex gap-2">
              {[4, 10, 40, 100].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setObjective(v)}
                  className={`flex-1 py-1.5 rounded-lg font-mono-lab text-xs font-bold border ${
                    objective === v
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  ×{v}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <label className="text-xs font-bold text-slate-600 block mb-1">
              Measured Image Width (I):{' '}
              <span className="font-mono-lab text-teal-700">{imageMm} mm</span>
            </label>
            <input
              type="range"
              min="4"
              max="80"
              step="2"
              value={imageMm}
              aria-label="Measured image width in millimetres"
              onChange={(e) => setImageMm(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 text-white grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono-lab text-xs">
          <div>
            <div className="text-slate-400 mb-1">1. Total Magnification</div>
            <div className="text-base font-bold text-teal-300">
              {eyepiece} × {objective} = ×{totalMag}
            </div>
          </div>
          <div>
            <div className="text-slate-400 mb-1">2. Convert mm → µm (× 1,000)</div>
            <div className="text-base font-bold text-white">
              {imageMm} mm = {imageUm.toLocaleString()} µm
            </div>
          </div>
          <div>
            <div className="text-slate-400 mb-1">3. Actual Cell Size (I ÷ M)</div>
            <div className="text-base font-bold text-emerald-400">
              {actualUm} µm
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
