import {useState} from 'react';
import {Atom, CheckCircle2, Layers} from 'lucide-react';
import {LanguageMode} from '../../types/textbook';
import {BiText, SpeakBtn} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

interface MoleculeSpec {
  id: string;
  formula: string;
  nameEN: string;
  nameRU: string;
  elementsCount: number;
  totalAtoms: number;
  breakdownEN: string;
  breakdownRU: string;
  namingRuleEN: string;
  atoms: {sym: string; x: number; y: number; r: number; fill: string}[];
  bonds: [number, number][];
}

const MOLECULES: MoleculeSpec[] = [
  {
    id: 'h2o',
    formula: 'H₂O',
    nameEN: 'Water (Hydrogen oxide)',
    nameRU: 'Вода',
    elementsCount: 2,
    totalAtoms: 3,
    breakdownEN: '2 Hydrogen + 1 Oxygen = 3 atoms (2 elements)',
    breakdownRU: '2 Водорода + 1 Кислород = 3 атома (2 элемента)',
    namingRuleEN: '2 elements bonded together → -ide pattern (oxide)',
    atoms: [
      {sym: 'O', x: 160, y: 95, r: 26, fill: '#ef4444'},
      {sym: 'H', x: 108, y: 128, r: 17, fill: '#e2e8f0'},
      {sym: 'H', x: 212, y: 128, r: 17, fill: '#e2e8f0'},
    ],
    bonds: [
      [0, 1],
      [0, 2],
    ],
  },
  {
    id: 'co2',
    formula: 'CO₂',
    nameEN: 'Carbon dioxide',
    nameRU: 'Углекислый газ',
    elementsCount: 2,
    totalAtoms: 3,
    breakdownEN: '1 Carbon + 2 Oxygen = 3 atoms (2 elements)',
    breakdownRU: '1 Углерод + 2 Кислорода = 3 атома (2 элемента)',
    namingRuleEN: '2 elements → ends in -ide (di- means 2 oxygens)',
    atoms: [
      {sym: 'O', x: 90, y: 105, r: 22, fill: '#ef4444'},
      {sym: 'C', x: 160, y: 105, r: 25, fill: '#334155'},
      {sym: 'O', x: 230, y: 105, r: 22, fill: '#ef4444'},
    ],
    bonds: [
      [0, 1],
      [1, 2],
    ],
  },
  {
    id: 'h2so4',
    formula: 'H₂SO₄',
    nameEN: 'Sulfuric acid (Hydrogen sulfate)',
    nameRU: 'Серная кислота',
    elementsCount: 3,
    totalAtoms: 7,
    breakdownEN: '2 Hydrogen + 1 Sulfur + 4 Oxygen = 7 atoms (3 elements)',
    breakdownRU: '2 Водорода + 1 Сера + 4 Кислорода = 7 атомов (3 элемента)',
    namingRuleEN: 'Contains Sulfur + Oxygen → sulfate (-ate ending)',
    atoms: [
      {sym: 'S', x: 160, y: 105, r: 26, fill: '#eab308'},
      {sym: 'O', x: 160, y: 45, r: 18, fill: '#ef4444'},
      {sym: 'O', x: 160, y: 165, r: 18, fill: '#ef4444'},
      {sym: 'O', x: 96, y: 105, r: 18, fill: '#ef4444'},
      {sym: 'O', x: 224, y: 105, r: 18, fill: '#ef4444'},
      {sym: 'H', x: 52, y: 105, r: 14, fill: '#e2e8f0'},
      {sym: 'H', x: 268, y: 105, r: 14, fill: '#e2e8f0'},
    ],
    bonds: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [3, 5],
      [4, 6],
    ],
  },
  {
    id: 'caoh2',
    formula: 'Ca(OH)₂',
    nameEN: 'Calcium hydroxide',
    nameRU: 'Гидроксид кальция',
    elementsCount: 3,
    totalAtoms: 5,
    breakdownEN: '1 Calcium + (1×2) Oxygen + (1×2) Hydrogen = 5 atoms (3 elements)',
    breakdownRU: '1 Кальций + 2 Кислорода + 2 Водорода = 5 атомов (3 элемента)',
    namingRuleEN: 'Bracketed (OH)₂ multiplies BOTH O and H inside by 2!',
    atoms: [
      {sym: 'Ca', x: 160, y: 105, r: 26, fill: '#3b82f6'},
      {sym: 'O', x: 98, y: 105, r: 19, fill: '#ef4444'},
      {sym: 'H', x: 52, y: 105, r: 14, fill: '#e2e8f0'},
      {sym: 'O', x: 222, y: 105, r: 19, fill: '#ef4444'},
      {sym: 'H', x: 268, y: 105, r: 14, fill: '#e2e8f0'},
    ],
    bonds: [
      [0, 1],
      [1, 2],
      [0, 3],
      [3, 4],
    ],
  },
];

interface ElementSample {
  id: string;
  symbol: string;
  nameEN: string;
  nameRU: string;
  appearance: string;
  conducts: boolean;
  malleable: boolean;
  category: 'metal' | 'nonmetal';
  noteEN: string;
  noteRU: string;
}

const SAMPLES: ElementSample[] = [
  {
    id: 'cu',
    symbol: 'Cu',
    nameEN: 'Copper',
    nameRU: 'Медь',
    appearance: 'Shiny reddish-brown solid',
    conducts: true,
    malleable: true,
    category: 'metal',
    noteEN: 'Transition metal: conducts electricity rapidly and bends into wires without breaking.',
    noteRU: 'Металл: отлично проводит ток и легко вытягивается в провода.',
  },
  {
    id: 's',
    symbol: 'S',
    nameEN: 'Sulfur',
    nameRU: 'Сера',
    appearance: 'Dull bright yellow powder',
    conducts: false,
    malleable: false,
    category: 'nonmetal',
    noteEN: 'Group 6 Non-metal: brittle crystals, electrical insulator, low melting point.',
    noteRU: 'Неметалл 6-й группы: хрупкий, изолятор, низкая температура плавления.',
  },
  {
    id: 'c_graph',
    symbol: 'C',
    nameEN: 'Carbon (Graphite)',
    nameRU: 'Углерод (графит)',
    appearance: 'Dark grey flaky solid',
    conducts: true,
    malleable: false,
    category: 'nonmetal',
    noteEN: 'Exam Exception! Graphite is a NON-METAL (Group 4) yet conducts electricity—still brittle, not malleable!',
    noteRU: 'Исключение! Графит — НЕМЕТАЛЛ, который проводит ток, но остаётся хрупким.',
  },
  {
    id: 'na',
    symbol: 'Na',
    nameEN: 'Sodium (Group 1)',
    nameRU: 'Натрий (Группа 1)',
    appearance: 'Soft silvery solid (cut with knife)',
    conducts: true,
    malleable: true,
    category: 'metal',
    noteEN: 'Group 1 Alkali Metal: soft, shiny, conducts electricity, and fizzes violently on water.',
    noteRU: 'Щелочной металл 1-й группы: блестящий, проводит ток, бурно реагирует с водой.',
  },
];

export function UnitC3Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  const [molIdx, setMolIdx] = useState<number>(2); // start on H2SO4
  const [guessTotal, setGuessTotal] = useState<string>('');
  const [verifiedMols, setVerifiedMols] = useState<string[]>([]);

  const [sampleIdx, setSampleIdx] = useState<number>(0);
  const [classifiedIds, setClassifiedIds] = useState<string[]>([]);
  const [classifyMsg, setClassifyMsg] = useState<string | null>(null);

  const mol = MOLECULES[molIdx];
  const sample = SAMPLES[sampleIdx];

  const checkCompletion = (mols: string[], elems: string[]) => {
    if (mols.length >= 2 && elems.length >= 3 && !isLabDone) {
      onCompleteLab();
    }
  };

  const handleVerifyAtomCount = () => {
    if (Number(guessTotal) === mol.totalAtoms) {
      const next = verifiedMols.includes(mol.id)
        ? verifiedMols
        : [...verifiedMols, mol.id];
      setVerifiedMols(next);
      checkCompletion(next, classifiedIds);
    }
  };

  const handleClassify = (pick: 'metal' | 'nonmetal') => {
    if (pick === sample.category) {
      setClassifyMsg('✓ Correct classification!');
      const next = classifiedIds.includes(sample.id)
        ? classifiedIds
        : [...classifiedIds, sample.id];
      setClassifiedIds(next);
      checkCompletion(verifiedMols, next);
    } else {
      setClassifyMsg('✗ Check malleability and Periodic Table position!');
    }
  };

  return (
    <div className="space-y-6">
      {/* Lab 1: Interactive Molecule & Formula Atom-Counter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-purple-100 text-purple-700">
                <Atom className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">
                  <BiText
                    en="Interactive Molecule & Formula Atom-Counter Builder"
                    ru="Визуальный конструктор молекул и счётчик атомов"
                    mode={mode}
                    inline
                  />
                </h3>
                <p className="text-xs text-slate-500">
                  Verify 2 chemical formula atom counts &amp; classify 3 elements below (+25 XP).
                </p>
              </div>
            </div>

            {isLabDone && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Lab Done
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {MOLECULES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMolIdx(idx);
                  setGuessTotal('');
                }}
                className={`px-3.5 py-2 rounded-xl font-mono-lab text-xs font-extrabold border transition ${
                  molIdx === idx
                    ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                    : verifiedMols.includes(m.id)
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {m.formula} {verifiedMols.includes(m.id) ? '✓' : ''}
              </button>
            ))}
          </div>

          <div className="bg-slate-900 rounded-2xl p-4 flex justify-center">
            <svg viewBox="0 0 320 200" className="w-full max-w-sm h-auto select-none">
              {mol.bonds.map(([a, b], i) => (
                <line
                  key={i}
                  x1={mol.atoms[a].x}
                  y1={mol.atoms[a].y}
                  x2={mol.atoms[b].x}
                  y2={mol.atoms[b].y}
                  stroke="#94a3b8"
                  strokeWidth="5"
                />
              ))}
              {mol.atoms.map((atom, i) => (
                <g key={i}>
                  <circle
                    cx={atom.x}
                    cy={atom.y}
                    r={atom.r}
                    fill={atom.fill}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={atom.x}
                    y={atom.y + 4}
                    textAnchor="middle"
                    fill={atom.fill === '#e2e8f0' || atom.fill === '#eab308' ? '#0f172a' : '#ffffff'}
                    fontSize="12"
                    fontWeight="800"
                  >
                    {atom.sym}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Formula Atom Counter Verification */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="font-mono-lab text-2xl font-extrabold text-purple-800">
                {mol.formula}
              </div>
              <div className="text-sm font-bold text-slate-900">
                <BiText en={mol.nameEN} ru={mol.nameRU} mode={mode} inline />
              </div>
            </div>
            <SpeakBtn text={mol.nameEN} />
          </div>

          <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-200 text-xs font-semibold text-purple-950">
            {mol.namingRuleEN}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-extrabold text-slate-700 block">
              How many TOTAL atoms are in one unit of {mol.formula}?
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                value={guessTotal}
                onChange={(e) => setGuessTotal(e.target.value)}
                placeholder="Total atoms..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 font-mono-lab text-sm font-bold focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                type="button"
                onClick={handleVerifyAtomCount}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold"
              >
                Verify
              </button>
            </div>
          </div>

          {verifiedMols.includes(mol.id) && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
              <div className="text-xs font-extrabold text-emerald-800 mb-1">
                ✓ Verified ({mol.elementsCount} Elements, {mol.totalAtoms} Atoms)
              </div>
              <BiText
                en={mol.breakdownEN}
                ru={mol.breakdownRU}
                mode={mode}
                className="text-xs text-slate-800 font-mono-lab"
                ruClassName="text-xs text-slate-600 mt-1"
              />
            </div>
          )}
        </div>
      </div>

      {/* Lab 2: Metals vs Non-Metals Bench Tester */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700">
              <Layers className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-slate-900">
                <BiText
                  en="Metals vs. Non-Metals Property Tester"
                  ru="Лабораторный классификатор: металлы и неметаллы"
                  mode={mode}
                  inline
                />
              </h3>
              <p className="text-xs text-slate-500">
                Classified: {classifiedIds.length} / {SAMPLES.length} elements
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SAMPLES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSampleIdx(idx);
                  setClassifyMsg(null);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  sampleIdx === idx
                    ? 'bg-slate-900 text-white border-slate-900'
                    : classifiedIds.includes(s.id)
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {s.symbol} ({s.nameEN}) {classifiedIds.includes(s.id) ? '✓' : ''}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div className="font-bold text-slate-500 mb-1">Appearance</div>
            <div className="font-bold text-slate-900 text-sm">{sample.appearance}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div className="font-bold text-slate-500 mb-1">Electrical Circuit Test</div>
            <div className={`font-extrabold text-sm ${sample.conducts ? 'text-emerald-700' : 'text-rose-700'}`}>
              {sample.conducts ? 'Bulb Lights Up (Conducts)' : 'Bulb Off (Insulator)'}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div className="font-bold text-slate-500 mb-1">Hammer Test</div>
            <div className={`font-extrabold text-sm ${sample.malleable ? 'text-blue-700' : 'text-amber-700'}`}>
              {sample.malleable ? 'Flattens cleanly (Malleable)' : 'Shatters (Brittle)'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => handleClassify('metal')}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold"
          >
            Classify as METAL
          </button>
          <button
            type="button"
            onClick={() => handleClassify('nonmetal')}
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold"
          >
            Classify as NON-METAL
          </button>
          {classifyMsg && (
            <span className="text-xs font-extrabold text-slate-800">{classifyMsg}</span>
          )}
        </div>

        {classifiedIds.includes(sample.id) && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <BiText
              en={sample.noteEN}
              ru={sample.noteRU}
              mode={mode}
              className="text-xs font-semibold text-emerald-950"
              ruClassName="text-xs text-emerald-800 mt-1"
            />
          </div>
        )}
      </div>
    </div>
  );
}
