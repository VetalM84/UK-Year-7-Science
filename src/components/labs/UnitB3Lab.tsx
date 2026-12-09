import {useState} from 'react';
import {Calendar, CheckCircle2, Flower2} from 'lucide-react';
import {LanguageMode} from '../../types/textbook';
import {BiText, SpeakBtn} from '../BilingualUI';

interface UnitLabProps {
  mode: LanguageMode;
  isLabDone: boolean;
  onCompleteLab: () => void;
}

interface FlowerPartInfo {
  id: string;
  nameEN: string;
  nameRU: string;
  roleEN: string;
  roleRU: string;
}

const FLOWER_PARTS: FlowerPartInfo[] = [
  {
    id: 'anther',
    nameEN: 'Anther (Male Stamen)',
    nameRU: 'Пыльник (мужская тычинка)',
    roleEN: 'Produces pollen grains containing male gamete nuclei. Sticky/spiky in insect flowers; large & dangling in wind-pollinated flowers.',
    roleRU: 'Производит пыльцевые зёрна с мужскими ядрами. Липкая у цветков для насекомых или лёгкая у ветроопыляемых.',
  },
  {
    id: 'stigma',
    nameEN: 'Stigma (Female Carpel)',
    nameRU: 'Рыльце (женский пестик)',
    roleEN: 'Top surface that catches pollen during pollination. Sticky inside insect flowers; wide and feathery outside wind flowers.',
    roleRU: 'Верхушка пестика, улавливающая пыльцу. Липкая внутри у насекомоопыляемых или перистая наружу у злаков.',
  },
  {
    id: 'style',
    nameEN: 'Style & Pollen Tube',
    nameRU: 'Столбик и пыльцевая трубка',
    roleEN: 'Stalk connecting stigma to ovary. A compatible pollen grain grows a pollen tube down the style to reach the ovule.',
    roleRU: 'Соединяет рыльце с завязью; по нему прорастает пыльцевая трубка к семязачатку.',
  },
  {
    id: 'ovary',
    nameEN: 'Ovary & Ovule',
    nameRU: 'Завязь и семязачаток',
    roleEN: 'Ovary holds ovules (female gametes). After fertilisation, the ovule turns into a SEED and the ovary swells into a FRUIT.',
    roleRU: 'Содержит семязачатки. После оплодотворения семязачаток становится СЕМЕНЕМ, а завязь — ПЛОДОМ.',
  },
  {
    id: 'petal',
    nameEN: 'Petals & Nectary',
    nameRU: 'Лепестки и нектарник',
    roleEN: 'Brightly coloured and scented in insect-pollinated flowers to attract bees; tiny, green, and scentless in wind-pollinated flowers.',
    roleRU: 'Яркие с запахом и нектаром у насекомоопыляемых; мелкие зеленоватые без нектара у ветроопыляемых.',
  },
  {
    id: 'sepal',
    nameEN: 'Sepals',
    nameRU: 'Чашелистики',
    roleEN: 'Green leaf-like outer flaps that protect the unopened flower bud before blooming.',
    roleRU: 'Зелёные наружные листочки, защищающие закрытый бутон цветка.',
  },
];

export function UnitB3Lab({mode, isLabDone, onCompleteLab}: UnitLabProps) {
  const [pollinationMode, setPollinationMode] = useState<'insect' | 'wind'>('insect');
  const [selectedPart, setSelectedPart] = useState<string>('anther');
  const [inspectedParts, setInspectedParts] = useState<string[]>(['anther']);
  const [cycleDay, setCycleDay] = useState<number>(14);
  const [movedCycle, setMovedCycle] = useState<boolean>(false);

  const checkCompletion = (parts: string[], moved: boolean) => {
    if (parts.length >= 4 && moved && !isLabDone) {
      onCompleteLab();
    }
  };

  const handleInspectPart = (id: string) => {
    setSelectedPart(id);
    const next = inspectedParts.includes(id)
      ? inspectedParts
      : [...inspectedParts, id];
    setInspectedParts(next);
    checkCompletion(next, movedCycle);
  };

  const handleCycleChange = (day: number) => {
    setCycleDay(day);
    setMovedCycle(true);
    checkCompletion(inspectedParts, true);
  };

  const partInfo =
    FLOWER_PARTS.find((p) => p.id === selectedPart) || FLOWER_PARTS[0];

  // Menstrual cycle phase calculation
  const getCycleMeta = (day: number) => {
    if (day <= 5) {
      return {
        phaseEN: 'Days 1–5: Menstruation (Period)',
        phaseRU: 'Дни 1–5: Менструация',
        descEN: 'No fertilised egg implanted last cycle, so the spongy uterus lining breaks down and leaves via the vagina.',
        descRU: 'Оплодотворения не было — утолщённая слизистая оболочка матки отторгается и выводится.',
        liningPx: Math.max(8, 26 - day * 4),
        eggStatusEN: 'New egg beginning to mature inside ovary',
        eggStatusRU: 'Новая яйцеклетка начинает созревать в яичнике',
      };
    }
    if (day <= 13) {
      return {
        phaseEN: 'Days 6–13: Lining Repairs & Thickens',
        phaseRU: 'Дни 6–13: Восстановление и утолщение оболочки',
        descEN: 'Oestrogen repairs and thickens the blood-rich uterus lining ready to receive an embryo while the egg matures.',
        descRU: 'Эстроген восстанавливает и утолщает богатую сосудами стенку матки, а в яичнике зреет яйцеклетка.',
        liningPx: 8 + (day - 5) * 3,
        eggStatusEN: 'Egg ripening inside ovarian follicle',
        eggStatusRU: 'Яйцеклетка дозревает в фолликуле яичника',
      };
    }
    if (day === 14) {
      return {
        phaseEN: 'Day 14: OVULATION (Peak Fertility)',
        phaseRU: 'День 14: ОВУЛЯЦИЯ (выход яйцеклетки)',
        descEN: 'A mature egg bursts out of the ovary into the oviduct! Fertilisation happens in the oviduct if sperm meet the egg here.',
        descRU: 'Зрелая яйцеклетка выходит из яичника в яйцевод! При встрече со сперматозоидом здесь происходит оплодотворение.',
        liningPx: 34,
        eggStatusEN: 'Egg released into oviduct today!',
        eggStatusRU: 'Яйцеклетка вышла в маточную трубу!',
      };
    }
    return {
      phaseEN: 'Days 15–28: Thick Blood-Rich Lining Maintained',
      phaseRU: 'Дни 15–28: Поддержание толстой оболочки',
      descEN: 'The thick, blood-vessel-rich uterus lining stays ready for embryo implantation. If unfertilised, the cycle restarts at Day 1.',
      descRU: 'Рыхлая оболочка матки сохраняется готовой к имплантации эмбриона. Без оплодотворения цикл начинается заново с 1-го дня.',
      liningPx: 36,
      eggStatusEN: day <= 17 ? 'Egg travelling down oviduct toward uterus' : 'Unfertilised egg breaks down before Day 28',
      eggStatusRU: day <= 17 ? 'Яйцеклетка движется по яйцеводу к матке' : 'Без оплодотворения яйцеклетка разрушается до 28-го дня',
    };
  };

  const cMeta = getCycleMeta(cycleDay);

  return (
    <div className="space-y-6">
      {/* Lab 1: Flower Dissection & Insect vs Wind Pollination */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
                <Flower2 className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">
                  <BiText
                    en="Interactive Flower Dissection Lab"
                    ru="Интерактивное строение и сравнение цветков"
                    mode={mode}
                    inline
                  />
                </h3>
                <p className="text-xs text-slate-500">
                  Inspect 4 flower parts and explore the 28-day cycle below to complete lab (+25 XP).
                </p>
              </div>
            </div>

            <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setPollinationMode('insect')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  pollinationMode === 'insect'
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                Insect-Pollinated
              </button>
              <button
                type="button"
                onClick={() => setPollinationMode('wind')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  pollinationMode === 'wind'
                    ? 'bg-white text-teal-700 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                Wind-Pollinated
              </button>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-3 flex justify-center">
            {pollinationMode === 'insect' ? (
              <svg viewBox="0 0 420 270" className="w-full max-w-md h-auto select-none">
                {/* Stem */}
                <rect x="204" y="210" width="12" height="50" fill="#16a34a" />
                {/* Sepals */}
                <path
                  d="M204,212 Q145,222 125,204 Q165,196 204,205 Z"
                  fill="#22c55e"
                  stroke={selectedPart === 'sepal' ? '#14532d' : '#15803d'}
                  strokeWidth={selectedPart === 'sepal' ? '3' : '1.5'}
                  className="cursor-pointer"
                  onClick={() => handleInspectPart('sepal')}
                />
                <path
                  d="M216,212 Q275,222 295,204 Q255,196 216,205 Z"
                  fill="#22c55e"
                  stroke={selectedPart === 'sepal' ? '#14532d' : '#15803d'}
                  strokeWidth={selectedPart === 'sepal' ? '3' : '1.5'}
                  className="cursor-pointer"
                  onClick={() => handleInspectPart('sepal')}
                />
                {/* Large Bright Petals */}
                <path
                  d="M195,200 C105,190 75,85 135,45 C175,75 190,145 202,200 Z"
                  fill="#f472b6"
                  fillOpacity="0.88"
                  stroke={selectedPart === 'petal' ? '#831843' : '#db2777'}
                  strokeWidth={selectedPart === 'petal' ? '4' : '2'}
                  className="cursor-pointer"
                  onClick={() => handleInspectPart('petal')}
                />
                <path
                  d="M225,200 C315,190 345,85 285,45 C245,75 230,145 218,200 Z"
                  fill="#f472b6"
                  fillOpacity="0.88"
                  stroke={selectedPart === 'petal' ? '#831843' : '#db2777'}
                  strokeWidth={selectedPart === 'petal' ? '4' : '2'}
                  className="cursor-pointer"
                  onClick={() => handleInspectPart('petal')}
                />
                {/* Stamens inside petals */}
                {[
                  {fx: 162, fy: 105},
                  {fx: 258, fy: 105},
                ].map((s, idx) => (
                  <g
                    key={idx}
                    className="cursor-pointer"
                    onClick={() => handleInspectPart('anther')}
                  >
                    <path d={`M206,196 Q${s.fx},148 ${s.fx},${s.fy}`} fill="none" stroke="#84cc16" strokeWidth="3.5" />
                    <ellipse
                      cx={s.fx}
                      cy={s.fy}
                      rx="11"
                      ry="7"
                      fill="#facc15"
                      stroke={selectedPart === 'anther' ? '#854d0e' : '#ca8a04'}
                      strokeWidth={selectedPart === 'anther' ? '3' : '1.5'}
                    />
                  </g>
                ))}
                {/* Central Carpel (Stigma + Style + Ovary) */}
                <path
                  d="M185,172 C185,195 196,208 210,208 C224,208 235,195 235,172 C235,152 220,144 216,138 L216,88 L204,88 L204,138 C200,144 185,152 185,172 Z"
                  fill="#bbf7d0"
                  stroke={selectedPart === 'ovary' || selectedPart === 'style' ? '#14532d' : '#16a34a'}
                  strokeWidth="2.5"
                  className="cursor-pointer"
                  onClick={() => handleInspectPart('ovary')}
                />
                {/* Ovules inside Ovary */}
                {[
                  {x: 202, y: 170},
                  {x: 218, y: 170},
                  {x: 210, y: 185},
                ].map((ov, i) => (
                  <circle
                    key={i}
                    cx={ov.x}
                    cy={ov.y}
                    r="5.5"
                    fill="#15803d"
                    className="cursor-pointer"
                    onClick={() => handleInspectPart('ovary')}
                  />
                ))}
                {/* Style click zone */}
                <rect
                  x="202"
                  y="90"
                  width="16"
                  height="52"
                  fill="transparent"
                  className="cursor-pointer"
                  onClick={() => handleInspectPart('style')}
                />
                {/* Stigma */}
                <ellipse
                  cx="210"
                  cy="83"
                  rx="16"
                  ry="8"
                  fill="#4ade80"
                  stroke={selectedPart === 'stigma' ? '#14532d' : '#15803d'}
                  strokeWidth={selectedPart === 'stigma' ? '3.5' : '2'}
                  className="cursor-pointer"
                  onClick={() => handleInspectPart('stigma')}
                />
                <text x="210" y="26" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="700">
                  Insect-Pollinated Flower (Click parts to dissect)
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 420 270" className="w-full max-w-md h-auto select-none">
                <rect x="204" y="185" width="12" height="75" fill="#65a30d" />
                {/* Small dull green bracts/petals */}
                <path
                  d="M204,195 Q172,185 168,150 Q192,165 204,185 Z"
                  fill="#a3e635"
                  stroke="#4d7c0f"
                  strokeWidth="2"
                  className="cursor-pointer"
                  onClick={() => handleInspectPart('petal')}
                />
                <path
                  d="M216,195 Q248,185 252,150 Q228,165 216,185 Z"
                  fill="#a3e635"
                  stroke="#4d7c0f"
                  strokeWidth="2"
                  className="cursor-pointer"
                  onClick={() => handleInspectPart('petal')}
                />
                {/* Long dangling stamens exposed to wind */}
                {[
                  {dx: 120, dy: 145},
                  {dx: 300, dy: 145},
                ].map((s, idx) => (
                  <g
                    key={idx}
                    className="cursor-pointer"
                    onClick={() => handleInspectPart('anther')}
                  >
                    <path d={`M208,175 Q${s.dx},72 ${s.dx},${s.dy}`} fill="none" stroke="#84cc16" strokeWidth="2.5" />
                    <ellipse cx={s.dx} cy={s.dy} rx="12" ry="7" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
                    {/* Drifting wind pollen dots */}
                    <circle cx={s.dx + 22} cy={s.dy - 14} r="2.5" fill="#eab308" />
                    <circle cx={s.dx + 34} cy={s.dy - 4} r="2.5" fill="#eab308" />
                  </g>
                ))}
                {/* Ovary */}
                <circle
                  cx="210"
                  cy="168"
                  r="18"
                  fill="#bef264"
                  stroke="#4d7c0f"
                  strokeWidth="2"
                  className="cursor-pointer"
                  onClick={() => handleInspectPart('ovary')}
                />
                {/* Large feathery stigmas hanging out */}
                <g
                  className="cursor-pointer"
                  onClick={() => handleInspectPart('stigma')}
                >
                  <path d="M206,150 Q175,90 155,70" fill="none" stroke="#16a34a" strokeWidth="3" />
                  <path d="M214,150 Q245,90 265,70" fill="none" stroke="#16a34a" strokeWidth="3" />
                  <path d="M180,104 L165,98 M172,90 L158,86 M240,104 L255,98 M248,90 L262,86" stroke="#22c55e" strokeWidth="2.5" />
                </g>
                <text x="210" y="26" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="700">
                  Wind-Pollinated Flower (Dangling Anthers + Feathery Stigmas)
                </text>
              </svg>
            )}
          </div>
        </div>

        {/* Right Panel: Selected Flower Part */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Flower Organs ({inspectedParts.length}/6 inspected)</span>
            {isLabDone && (
              <span className="text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Lab Done
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FLOWER_PARTS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleInspectPart(p.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  selectedPart === p.id
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {p.nameEN.split(' (')[0]}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-base font-extrabold text-slate-900">
                  {partInfo.nameEN}
                </h4>
                {mode !== 'EN_ONLY' && (
                  <div className="text-xs font-bold text-emerald-700">
                    {partInfo.nameRU}
                  </div>
                )}
              </div>
              <SpeakBtn text={partInfo.nameEN} />
            </div>
            <BiText
              en={partInfo.roleEN}
              ru={partInfo.roleRU}
              mode={mode}
              className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed"
              ruClassName="text-xs text-slate-600 mt-1"
            />
          </div>
        </div>
      </div>

      {/* Lab 2: 28-Day Menstrual Cycle Timeline Explorer */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-rose-100 text-rose-700">
              <Calendar className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-slate-900">
                <BiText
                  en="28-Day Menstrual Cycle & Uterus Lining Explorer"
                  ru="Интерактивный календарь 28-дневного менструального цикла"
                  mode={mode}
                  inline
                />
              </h3>
              <p className="text-xs text-slate-500">
                Drag slider from Day 1 to Day 28 to track lining thickness &amp; ovulation
              </p>
            </div>
          </div>

          <span className="font-mono-lab text-sm font-extrabold px-3.5 py-1.5 rounded-xl bg-rose-50 text-rose-800 border border-rose-200">
            Day {cycleDay} / 28
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            {d: 2, label: 'Days 1–5: Period'},
            {d: 10, label: 'Days 6–13: Thickening'},
            {d: 14, label: 'Day 14: Ovulation'},
            {d: 22, label: 'Days 15–28: Implantation Ready'},
          ].map((btn) => (
            <button
              key={btn.d}
              type="button"
              onClick={() => handleCycleChange(btn.d)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                Math.abs(cycleDay - btn.d) <= 2 && !(btn.d === 14 && cycleDay !== 14)
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <input
          type="range"
          min="1"
          max="28"
          step="1"
          value={cycleDay}
          aria-label="Menstrual cycle day slider"
          onChange={(e) => handleCycleChange(Number(e.target.value))}
          className="w-full accent-rose-600 cursor-pointer"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 bg-slate-50 rounded-2xl border border-slate-200 p-4">
            <div className="text-xs font-bold text-slate-500 mb-2">
              Uterus Lining Thickness Cross-Section (Day {cycleDay})
            </div>
            <div className="relative h-24 rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-end">
              {/* Blood vessels & spongy lining bar */}
              <div
                style={{height: `${cMeta.liningPx * 1.9}%`}}
                className="w-full bg-gradient-to-t from-rose-600 to-rose-400 transition-all duration-300 flex items-center justify-center text-[11px] font-bold text-white"
              >
                Uterus Lining ({cycleDay <= 5 ? 'Shedding' : 'Spongy Blood-Rich'})
              </div>
              {cycleDay === 14 && (
                <div className="absolute top-3 right-4 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[11px] font-extrabold shadow">
                  Egg Released! (Ovulation)
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 p-4 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2">
            <div className="font-extrabold text-sm text-rose-900">
              <BiText en={cMeta.phaseEN} ru={cMeta.phaseRU} mode={mode} inline />
            </div>
            <BiText
              en={cMeta.descEN}
              ru={cMeta.descRU}
              mode={mode}
              className="text-xs text-slate-800 leading-relaxed font-medium"
              ruClassName="text-xs text-slate-600 mt-1"
            />
            <div className="pt-2 border-t border-rose-200 text-xs font-bold text-teal-800">
              <BiText en={cMeta.eggStatusEN} ru={cMeta.eggStatusRU} mode={mode} inline />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
