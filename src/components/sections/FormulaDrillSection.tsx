import {useEffect, useState} from 'react';
import {Calculator, CheckCircle2, RefreshCw} from 'lucide-react';
import {
  FormulaCardItem,
  LanguageMode,
  UnitId,
  WorkedExample,
} from '../../types/textbook';
import {BiText} from '../BilingualUI';

interface DrillProblem {
  promptEN: string;
  promptRU: string;
  unitLabel: string;
  answer: number;
  tolerance: number;
  workingEN: string;
  workingRU: string;
}

function generateProblem(unitId: UnitId): DrillProblem {
  if (unitId === 'ws1') {
    const base = 18 + Math.floor(Math.random() * 25);
    const t1 = base;
    const t2 = base + 2;
    const t3 = base + 1;
    const anomaly = base + 24 + Math.floor(Math.random() * 10);
    const mean = Number(((t1 + t2 + t3) / 3).toFixed(1));
    return {
      promptEN: `Four repeat trials record reaction times: ${t1} s, ${t2} s, ${anomaly} s, and ${t3} s. Exclude the anomaly and calculate the valid mean (to 1 decimal place).`,
      promptRU: `В четырёх опытах получено время: ${t1} с, ${t2} с, ${anomaly} с и ${t3} с. Исключите аномалию и найдите среднее (до 1 знака после запятой).`,
      unitLabel: 's',
      answer: mean,
      tolerance: 0.15,
      workingEN: `Anomaly = ${anomaly} s. Valid sum = ${t1} + ${t2} + ${t3} = ${t1 + t2 + t3}. Mean = ${t1 + t2 + t3} ÷ 3 = ${mean} s.`,
      workingRU: `Аномалия = ${anomaly} с. Сумма верных = ${t1 + t2 + t3}. Среднее = ${t1 + t2 + t3} ÷ 3 = ${mean} с.`,
    };
  }

  if (unitId === 'b1') {
    const eyepiece = 10;
    const objChoices = [10, 20, 40];
    const objective = objChoices[Math.floor(Math.random() * objChoices.length)];
    const totalMag = eyepiece * objective;
    const actualUm = 20 + Math.floor(Math.random() * 6) * 10;
    const imageMm = Number(((actualUm * totalMag) / 1000).toFixed(1));
    return {
      promptEN: `A plant cell appears ${imageMm} mm wide when viewed using a ×${eyepiece} eyepiece and a ×${objective} objective lens. Calculate its actual width in micrometres (µm).`,
      promptRU: `Клетка на изображении имеет ширину ${imageMm} мм при окуляре ×${eyepiece} и объективе ×${objective}. Вычислите её реальную ширину в микрометрах (мкм).`,
      unitLabel: 'µm',
      answer: actualUm,
      tolerance: 0.5,
      workingEN: `Total Mag = ${eyepiece} × ${objective} = ×${totalMag}. Convert ${imageMm} mm × 1,000 = ${imageMm * 1000} µm. Actual = ${imageMm * 1000} ÷ ${totalMag} = ${actualUm} µm.`,
      workingRU: `Увеличение = ${eyepiece} × ${objective} = ×${totalMag}. Переводим ${imageMm} мм = ${imageMm * 1000} мкм. Реальный размер = ${imageMm * 1000} ÷ ${totalMag} = ${actualUm} мкм.`,
    };
  }

  if (unitId === 'b2') {
    if (Math.random() > 0.45) {
      const rate = 16 + Math.floor(Math.random() * 16);
      const tidal = Number((0.5 + Math.floor(Math.random() * 6) * 0.2).toFixed(1));
      const minVent = Number((rate * tidal).toFixed(1));
      return {
        promptEN: `During brisk jogging, a student takes ${rate} breaths per minute with an average tidal volume of ${tidal} dm³ per breath. Calculate their minute ventilation in dm³/min.`,
        promptRU: `При беге трусцой ученик делает ${rate} вдохов в минуту со средним объёмом вдоха ${tidal} дм³. Вычислите минутный объём дыхания в дм³/мин.`,
        unitLabel: 'dm³/min',
        answer: minVent,
        tolerance: 0.2,
        workingEN: `Minute Ventilation = Tidal Volume × Breathing Rate = ${tidal} dm³ × ${rate} /min = ${minVent} dm³/min.`,
        workingRU: `Минутный объём = Объём вдоха × Частота = ${tidal} × ${rate} = ${minVent} дм³/мин.`,
      };
    } else {
      const rest = 12 + Math.floor(Math.random() * 3) * 2;
      const pctChoices = [50, 75, 100, 125, 150];
      const pct = pctChoices[Math.floor(Math.random() * pctChoices.length)];
      const newRate = Math.round(rest * (1 + pct / 100));
      return {
        promptEN: `A Year 7 athlete has a resting breathing rate of ${rest} breaths/min, rising to ${newRate} breaths/min right after sprinting. Calculate the percentage increase (%).`,
        promptRU: `Частота дыхания в покое равна ${rest} вд/мин, а после спринта выросла до ${newRate} вд/мин. Вычислите процент увеличения (%).`,
        unitLabel: '%',
        answer: pct,
        tolerance: 1,
        workingEN: `Increase = ${newRate} − ${rest} = ${newRate - rest}. % Increase = (${newRate - rest} ÷ ${rest}) × 100 = ${pct}%.`,
        workingRU: `Прирост = ${newRate} − ${rest} = ${newRate - rest}. % = (${newRate - rest} ÷ ${rest}) × 100 = ${pct}%.`,
      };
    }
  }

  if (unitId === 'b3') {
    const totalChoices = [20, 40, 50];
    const total = totalChoices[Math.floor(Math.random() * totalChoices.length)];
    const pct = 60 + Math.floor(Math.random() * 7) * 5;
    const germinated = Math.round((total * pct) / 100);
    const exactPct = Number(((germinated / total) * 100).toFixed(1));
    return {
      promptEN: `In a seed germination investigation, ${germinated} out of ${total} cress seeds sprouted after 4 days. Calculate the percentage germination (%).`,
      promptRU: `В опыте по проращиванию через 4 дня проросло ${germinated} из ${total} семян кресс-салата. Вычислите процент всхожести (%).`,
      unitLabel: '%',
      answer: exactPct,
      tolerance: 0.5,
      workingEN: `Germination (%) = (${germinated} ÷ ${total}) × 100 = ${exactPct}%.`,
      workingRU: `Всхожесть (%) = (${germinated} ÷ ${total}) × 100 = ${exactPct}%.`,
    };
  }

  if (unitId === 'c1') {
    const vol = (2 + Math.floor(Math.random() * 5)) * 10;
    const density = Number((1.5 + Math.floor(Math.random() * 8) * 0.5).toFixed(1));
    const mass = Number((vol * density).toFixed(1));
    return {
      promptEN: `A solid metal block has a mass of ${mass} g and a volume of ${vol} cm³. Calculate its density in g/cm³.`,
      promptRU: `Металлический брусок имеет массу ${mass} г и объём ${vol} см³. Вычислите его плотность в г/см³.`,
      unitLabel: 'g/cm³',
      answer: density,
      tolerance: 0.1,
      workingEN: `Density = Mass ÷ Volume = ${mass} g ÷ ${vol} cm³ = ${density} g/cm³.`,
      workingRU: `Плотность = Масса ÷ Объём = ${mass} г ÷ ${vol} см³ = ${density} г/см³.`,
    };
  }

  if (unitId === 'c2') {
    const front = [6.0, 8.0, 10.0][Math.floor(Math.random() * 3)];
    const rf = Number((0.25 + Math.floor(Math.random() * 12) * 0.05).toFixed(2));
    const dyeDist = Number((front * rf).toFixed(2));
    return {
      promptEN: `On a paper chromatogram, the solvent front moved ${front.toFixed(1)} cm from the pencil start line and a purple dye spot moved ${dyeDist.toFixed(2)} cm. Calculate the Rf value (no units).`,
      promptRU: `На хроматограмме фронт растворителя поднялся на ${front.toFixed(1)} см от линии старта, а пятно красителя прошло ${dyeDist.toFixed(2)} см. Вычислите значение Rf.`,
      unitLabel: '(Rf)',
      answer: rf,
      tolerance: 0.02,
      workingEN: `Rf = Dye Distance ÷ Solvent Front = ${dyeDist.toFixed(2)} ÷ ${front.toFixed(1)} = ${rf.toFixed(2)}.`,
      workingRU: `Rf = Путь пятна ÷ Путь растворителя = ${dyeDist.toFixed(2)} ÷ ${front.toFixed(1)} = ${rf.toFixed(2)}.`,
    };
  }

  if (unitId === 'p2') {
    if (Math.random() > 0.45) {
      const totalJ = [200, 400, 500, 800, 1000][Math.floor(Math.random() * 5)];
      const effPct = 20 + Math.floor(Math.random() * 14) * 5;
      const usefulJ = Math.round((totalJ * effPct) / 100);
      return {
        promptEN: `An electric motor transfers ${usefulJ} J usefully out of ${totalJ} J total electrical energy supplied. Calculate its percentage efficiency (%).`,
        promptRU: `Электромотор совершил ${usefulJ} Дж полезной работы из ${totalJ} Дж затраченной энергии. Вычислите его КПД в %.`,
        unitLabel: '%',
        answer: effPct,
        tolerance: 0.5,
        workingEN: `Efficiency (%) = (${usefulJ} ÷ ${totalJ}) × 100 = ${effPct}%.`,
        workingRU: `КПД (%) = (${usefulJ} ÷ ${totalJ}) × 100 = ${effPct}%.`,
      };
    } else {
      const powerW = [500, 1000, 1500, 2000, 3000][Math.floor(Math.random() * 5)];
      const mins = [15, 30, 60, 90, 120][Math.floor(Math.random() * 5)];
      const price = [20, 24, 28, 30][Math.floor(Math.random() * 4)];
      const kwh = (powerW / 1000) * (mins / 60);
      const costP = Number((kwh * price).toFixed(1));
      return {
        promptEN: `A ${powerW} W heater runs for ${mins} minutes at a tariff of ${price} p per kWh. Calculate the electricity cost in pence (p).`,
        promptRU: `Обогреватель мощностью ${powerW} Вт работал ${mins} минут при цене ${price} пенсов за 1 кВт·ч. Вычислите стоимость в пенсах (p).`,
        unitLabel: 'p',
        answer: costP,
        tolerance: 0.5,
        workingEN: `Power = ${powerW / 1000} kW; Time = ${(mins / 60).toFixed(2)} h; Energy = ${kwh.toFixed(2)} kWh; Cost = ${kwh.toFixed(2)} × ${price} p = ${costP} p.`,
        workingRU: `Мощность = ${powerW / 1000} кВт; Время = ${(mins / 60).toFixed(2)} ч; Энергия = ${kwh.toFixed(2)} кВт·ч; Цена = ${costP} пенсов.`,
      };
    }
  }

  if (unitId === 'b4') {
    const meanPerQuadrat = 2 + Math.floor(Math.random() * 8);
    const fieldArea = [100, 200, 300, 400][Math.floor(Math.random() * 4)];
    const totalEst = meanPerQuadrat * 4 * fieldArea;
    return {
      promptEN: `Students place a 0.25 m² quadrat randomly across a ${fieldArea} m² meadow and count a mean of ${meanPerQuadrat} buttercups per 0.25 m² quadrat. Estimate the total buttercups across the entire meadow.`,
      promptRU: `На лугу площадью ${fieldArea} м² в рамке 0.25 м² в среднем нашли ${meanPerQuadrat} лютиков. Оцените общее число лютиков на всём лугу.`,
      unitLabel: 'plants',
      answer: totalEst,
      tolerance: 5,
      workingEN: `Four 0.25 m² quadrats fit in 1 m², so density = ${meanPerQuadrat} × 4 = ${meanPerQuadrat * 4} /m². Total = ${meanPerQuadrat * 4} × ${fieldArea} = ${totalEst} plants.`,
      workingRU: `В 1 м² помещается 4 рамки по 0.25 м² → плотность = ${meanPerQuadrat * 4}/м². Всего = ${meanPerQuadrat * 4} × ${fieldArea} = ${totalEst}.`,
    };
  }

  if (unitId === 'c3') {
    if (Math.random() > 0.5) {
      const n = 2 + Math.floor(Math.random() * 4);
      const totalAtoms = 1 + n * 2;
      return {
        promptEN: `Count the TOTAL number of atoms inside one formula unit of M(OH)${n === 2 ? '₂' : n === 3 ? '₃' : n === 4 ? '₄' : '₅'} (containing 1 metal atom M and ${n} OH groups).`,
        promptRU: `Подсчитайте ОБЩЕЕ число атомов в одной формуле M(OH)${n === 2 ? '₂' : n === 3 ? '₃' : n === 4 ? '₄' : '₅'} (1 атом металла M и ${n} групп OH).`,
        unitLabel: 'atoms',
        answer: totalAtoms,
        tolerance: 0.1,
        workingEN: `1 atom of M + (${n} × 1) O + (${n} × 1) H = 1 + ${n} + ${n} = ${totalAtoms} atoms.`,
        workingRU: `1 атом M + ${n} O + ${n} H = ${totalAtoms} атомов.`,
      };
    } else {
      const mg = Number((1.2 + Math.floor(Math.random() * 5) * 0.6).toFixed(1));
      const ox = Number(((mg / 24) * 16).toFixed(1));
      const mgo = Number((mg + ox).toFixed(1));
      return {
        promptEN: `${mg} g of magnesium burns completely in air to form ${mgo} g of magnesium oxide. Calculate the mass of oxygen gas that reacted (in g).`,
        promptRU: `${mg} г магния полностью сгорело на воздухе с образованием ${mgo} г оксида магния. Вычислите массу вступившего в реакцию кислорода (г).`,
        unitLabel: 'g',
        answer: ox,
        tolerance: 0.15,
        workingEN: `By conservation of mass: Oxygen = ${mgo} g − ${mg} g = ${ox} g.`,
        workingRU: `По закону сохранения массы: Кислород = ${mgo} − ${mg} = ${ox} г.`,
      };
    }
  }

  if (unitId === 'c4') {
    const acidVol = [20, 25, 30][Math.floor(Math.random() * 3)];
    const mult = [2, 3, 4][Math.floor(Math.random() * 3)];
    const alkali1 = 10 + Math.floor(Math.random() * 5) * 2;
    const alkali2 = alkali1 * mult;
    return {
      promptEN: `To neutralise ${acidVol} cm³ of Acid A requires ${alkali1} cm³ of NaOH alkali, whereas ${acidVol} cm³ of Acid B requires ${alkali2} cm³ of the same NaOH. How many times more concentrated is Acid B than Acid A?`,
      promptRU: `Для нейтрализации ${acidVol} см³ кислоты A нужно ${alkali1} см³ щёлочи, а для кислоты B — ${alkali2} см³ той же щёлочи. Во сколько раз кислота B концентрированнее кислоты A?`,
      unitLabel: '×',
      answer: mult,
      tolerance: 0.1,
      workingEN: `Concentration factor = ${alkali2} cm³ ÷ ${alkali1} cm³ = ${mult}× more concentrated.`,
      workingRU: `Во сколько раз = ${alkali2} ÷ ${alkali1} = в ${mult} раза.`,
    };
  }

  if (unitId === 'p3') {
    if (Math.random() > 0.45) {
      const dist = 165 * (1 + Math.floor(Math.random() * 5));
      const timeEcho = Number(((dist * 2) / 330).toFixed(1));
      return {
        promptEN: `A hiker claps hands facing a canyon wall and hears the echo ${timeEcho} s later. Taking the speed of sound in air as 330 m/s, calculate the one-way distance to the wall in metres.`,
        promptRU: `Турист хлопнул в ладоши перед скалой и услышал эхо через ${timeEcho} с (скорость звука 330 м/с). Вычислите расстояние до скалы в метрах.`,
        unitLabel: 'm',
        answer: dist,
        tolerance: 1,
        workingEN: `Total round-trip = 330 × ${timeEcho} = ${(330 * timeEcho).toFixed(0)} m. One-way distance = ÷ 2 = ${dist} m.`,
        workingRU: `Полный путь туда-обратно = 330 × ${timeEcho} = ${(330 * timeEcho).toFixed(0)} м. До скалы = ÷ 2 = ${dist} м.`,
      };
    } else {
      const secs = 2 + Math.floor(Math.random() * 4);
      const freq = 100 + Math.floor(Math.random() * 6) * 50;
      const waves = secs * freq;
      return {
        promptEN: `A tuning fork produces ${waves} complete sound waves in ${secs} seconds. Calculate its frequency in Hertz (Hz).`,
        promptRU: `Камертон совершил ${waves} полных колебаний за ${secs} секунд. Вычислите частоту звука в Герцах (Гц).`,
        unitLabel: 'Hz',
        answer: freq,
        tolerance: 1,
        workingEN: `Frequency f = waves ÷ time = ${waves} ÷ ${secs} s = ${freq} Hz.`,
        workingRU: `Частота f = ${waves} ÷ ${secs} = ${freq} Гц.`,
      };
    }
  }

  // p1: alternate between speed and weight
  if (Math.random() > 0.45) {
    const t = (1 + Math.floor(Math.random() * 5)) * 10;
    const v = 3 + Math.floor(Math.random() * 12);
    const d = v * t;
    return {
      promptEN: `A cyclist travels ${d} m along a straight road in ${t} s. Calculate the cyclist's average speed in m/s.`,
      promptRU: `Велосипедист проехал ${d} м по прямой дороге за ${t} с. Вычислите его среднюю скорость в м/с.`,
      unitLabel: 'm/s',
      answer: v,
      tolerance: 0.1,
      workingEN: `Speed v = d ÷ t = ${d} m ÷ ${t} s = ${v} m/s.`,
      workingRU: `Скорость v = d ÷ t = ${d} м ÷ ${t} с = ${v} м/с.`,
    };
  } else {
    const m = (2 + Math.floor(Math.random() * 12)) * 5;
    const g = 10;
    const w = m * g;
    return {
      promptEN: `An astronaut's backpack has a mass of ${m} kg. Taking g = 10 N/kg on Earth, calculate its weight in Newtons (N).`,
      promptRU: `Рюкзак космонавта имеет массу ${m} кг. При g = 10 Н/кг на Земле вычислите его вес в Ньютонах (Н).`,
      unitLabel: 'N',
      answer: w,
      tolerance: 0.5,
      workingEN: `Weight W = m × g = ${m} kg × 10 N/kg = ${w} N.`,
      workingRU: `Вес W = m × g = ${m} кг × 10 Н/кг = ${w} Н.`,
    };
  }
}

interface FormulaDrillSectionProps {
  unitId: UnitId;
  mode: LanguageMode;
  cards: FormulaCardItem[];
  workedExamples: WorkedExample[];
  stats: {correct: number; attempts: number};
  onRecordDrill: (correct: boolean) => void;
}

export function FormulaDrillSection({
  unitId,
  mode,
  cards,
  workedExamples,
  stats,
  onRecordDrill,
}: FormulaDrillSectionProps) {
  const [problem, setProblem] = useState<DrillProblem>(() =>
    generateProblem(unitId),
  );
  const [inputVal, setInputVal] = useState<string>('');
  const [checked, setChecked] = useState<'correct' | 'wrong' | null>(null);

  useEffect(() => {
    setProblem(generateProblem(unitId));
    setInputVal('');
    setChecked(null);
  }, [unitId]);

  const handleNewProblem = () => {
    setProblem(generateProblem(unitId));
    setInputVal('');
    setChecked(null);
  };

  const handleCheck = () => {
    const num = Number(inputVal.trim());
    if (Number.isNaN(num) || inputVal.trim() === '') return;
    const isOk = Math.abs(num - problem.answer) <= problem.tolerance;
    setChecked(isOk ? 'correct' : 'wrong');
    onRecordDrill(isOk);
  };

  return (
    <div className="space-y-6">
      {/* Formula & Units Reference Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((c, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold text-teal-700 mb-1.5">
                <BiText en={c.nameEN} ru={c.nameRU} mode={mode} inline />
              </div>
              <div className="font-mono-lab text-sm font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-xl p-3 my-2">
                {c.equation}
              </div>
              <BiText
                en={c.unitsEN}
                ru={c.unitsRU}
                mode={mode}
                className="text-xs font-medium text-slate-700"
                ruClassName="text-xs text-slate-500 mt-1"
              />
            </div>
            {c.conversionNoteEN && (
              <div className="mt-3 pt-2.5 border-t border-slate-100">
                <BiText
                  en={c.conversionNoteEN}
                  ru={c.conversionNoteRU}
                  mode={mode}
                  className="text-[11px] text-slate-600 leading-relaxed"
                  ruClassName="text-[11px] text-slate-400 mt-1"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 2 Step-by-Step Worked Examples */}
      <div className="space-y-4">
        <h3 className="text-base font-extrabold text-slate-900">
          <BiText
            en="Step-by-Step Worked Examples"
            ru="Пошаговый разбор типовых задач"
            mode={mode}
            inline
          />
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {workedExamples.map((ex, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"
            >
              <div>
                <h4 className="font-bold text-slate-900 text-sm">
                  <BiText
                    en={ex.titleEN}
                    ru={ex.titleRU}
                    mode={mode}
                    inline
                  />
                </h4>
                <div className="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <BiText
                    en={ex.problemEN}
                    ru={ex.problemRU}
                    mode={mode}
                    className="text-xs font-semibold text-slate-800 leading-relaxed"
                    ruClassName="text-xs text-slate-500 mt-1 leading-relaxed"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                {ex.steps.map((st, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 rounded-xl border border-slate-100 bg-slate-50/50"
                  >
                    <div className="text-xs font-extrabold text-teal-700 mb-0.5">
                      <BiText
                        en={st.labelEN}
                        ru={st.labelRU}
                        mode={mode}
                        inline
                      />
                    </div>
                    <BiText
                      en={st.detailEN}
                      ru={st.detailRU}
                      mode={mode}
                      className="text-xs text-slate-800 font-mono-lab"
                      ruClassName="text-xs text-slate-500 mt-0.5"
                    />
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
                <BiText
                  en={ex.answerEN}
                  ru={ex.answerRU}
                  mode={mode}
                  inline
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Randomized Interactive Practice Problem Generator */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-teal-500/20 text-teal-300">
              <Calculator className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-base">
                Interactive Formula Practice Generator
              </h3>
              <p className="text-xs text-slate-400">
                Fresh randomised numbers every click (+10 XP per correct answer)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono-lab text-xs font-bold text-teal-300">
              Score: {stats.correct} / {stats.attempts}
            </span>
            <button
              type="button"
              onClick={handleNewProblem}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>New Numbers</span>
            </button>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-800 border border-slate-700 mb-4">
          <BiText
            en={problem.promptEN}
            ru={problem.promptRU}
            mode={mode}
            className="text-sm font-semibold text-white leading-relaxed"
            ruClassName="text-xs text-slate-300 mt-1.5 leading-relaxed"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <input
              type="number"
              step="any"
              value={inputVal}
              disabled={checked !== null}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCheck();
              }}
              placeholder="Enter number..."
              className="w-40 px-3.5 py-2 rounded-xl bg-white text-slate-900 font-mono-lab text-sm font-bold focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <span className="font-mono-lab text-sm font-bold text-slate-300">
              {problem.unitLabel}
            </span>
          </div>

          <button
            type="button"
            disabled={checked !== null || inputVal.trim() === ''}
            onClick={handleCheck}
            className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:bg-slate-700 disabled:text-slate-400 text-slate-950 text-xs font-extrabold transition"
          >
            Check Answer
          </button>
        </div>

        {checked && (
          <div
            className={`mt-4 p-4 rounded-xl border ${
              checked === 'correct'
                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-100'
                : 'bg-rose-950/60 border-rose-500/50 text-rose-100'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-extrabold mb-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {checked === 'correct'
                  ? `Correct! (+10 XP) Answer: ${problem.answer} ${problem.unitLabel}`
                  : `Expected Answer: ${problem.answer} ${problem.unitLabel}`}
              </span>
            </div>
            <BiText
              en={problem.workingEN}
              ru={problem.workingRU}
              mode={mode}
              className="text-xs font-mono-lab leading-relaxed"
              ruClassName="text-xs opacity-80 mt-1"
            />
          </div>
        )}
      </div>
    </div>
  );
}
