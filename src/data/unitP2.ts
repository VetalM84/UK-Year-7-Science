import {TextbookUnit} from '../types/textbook';

export const UNIT_P2: TextbookUnit = {
  id: 'p2',
  code: 'Unit P2',
  term: 'Term 2',
  weeks: 'Weeks 22–24',
  subject: 'Physics',
  titleEN: 'Energy Stores, Efficiency & Electrical Circuits',
  titleRU: 'Запасы энергии, КПД и электрические цепи',
  subtitleEN:
    'The 8 energy stores and 4 transfer pathways, conservation of energy and Sankey diagrams, % efficiency, domestic electricity bills (kWh), and series vs. parallel circuits.',
  subtitleRU:
    '8 видов запасов энергии и 4 пути передачи, диаграммы Сэнки и КПД в %, расчёт счёта за электричество (кВт·ч), ток (А), напряжение (В) и виды цепей.',
  isPopulated: true,
  concepts: {
    paragraphs: [
      {
        headingEN: '1. Eight Energy Stores, Four Pathways & Conservation of Energy',
        headingRU: '1. Восемь запасов энергии, четыре пути передачи и закон сохранения энергии',
        bodyEN:
          'Energy is not a material substance—it is an accounting quantity measured in Joules (J) that tells us what changes are possible. In modern UK KS3 Physics, we classify energy into 8 stores: (1) Kinetic—moving objects; (2) Gravitational Potential—objects raised above ground; (3) Chemical—food, batteries, and fuels; (4) Thermal (Internal)—hot objects whose particles jiggle faster; (5) Elastic Potential—stretched rubber bands or squashed springs; (6) Electrostatic—separated electric charges; (7) Magnetic—poles near each other; and (8) Nuclear—energy inside atomic nuclei. Energy shifts from one store to another via 4 pathways: mechanically (when a force moves an object), electrically (charges flowing in a circuit), by heating (from hotter to cooler objects), or by radiation (waves like light and sound). Crucially, the Law of Conservation of Energy states that energy can NEVER be created or destroyed—only transferred usefully or dissipated into wasted thermal stores in the surroundings!',
        bodyRU:
          'Энергия — это не вещество, а физическая величина, измеряемая в Джоулях (Дж), показывающая способность совершать изменения. В современной британской программе выделяют 8 запасов энергии: (1) Кинетическая — движущиеся тела; (2) Гравитационная потенциальная — поднятые вверх тела; (3) Химическая — пища, батарейки и топливо; (4) Тепловая (внутренняя) — нагретые тела; (5) Упругая — сжатые пружины и растянутая резина; (6) Электростатическая — разделённые заряды; (7) Магнитная — магниты; (8) Ядерная — внутри атомных ядер. Энергия переходит между запасами четырьмя путями: механически (силой), электрически (током), теплопередачей и излучением (светом или звуком). Закон сохранения энергии гласит: энергия НИКОГДА не возникает из ничего и не исчезает — она лишь переходит из одного запаса в другой или рассеивается в тепло в окружающем воздухе!',
        exampleEN:
          'Real-world example: When you release a bowstring, elastic potential energy in the bent bow transfers mechanically into the arrow’s kinetic store (plus small wasted thermal and sound stores).',
        exampleRU:
          'Пример из жизни: при спуске тетивы упругая энергия согнутого лука механически переходит в кинетическую энергию летящей стрелы (и немного в тепло и звук).',
      },
      {
        headingEN: '2. Sankey Diagrams, Useful Efficiency & Domestic Electricity Cost (kWh)',
        headingRU: '2. Диаграммы Сэнки, КПД (%) и расчёт стоимости электроэнергии (кВт·ч)',
        bodyEN:
          'Because some energy always warms the surroundings, no real machine is 100% efficient. We draw scaled Sankey diagrams where arrow WIDTH equals energy in Joules: the straight horizontal arrow shows useful energy output, while a curved downward arrow shows wasted energy dissipated to surroundings. Efficiency (%) = (Useful Energy Out ÷ Total Energy In) × 100%. For example, an old filament lamp transfers only 10 J of light from 100 J electrical input (10% efficient, wasting 90 J as heat!), whereas an LED bulb reaches 80–90% efficiency. Power is the rate of energy transfer in Watts (1 W = 1 J/s; 1 kilowatt kW = 1,000 W). Because Joules are tiny for household bills, UK electricity meters measure energy in kilowatt-hours (kWh): Energy (kWh) = Power (kW) × time (hours), and Cost (pence) = Energy (kWh) × price per unit (p/kWh).',
        bodyRU:
          'Так как часть энергии всегда рассеивается в виде тепла, ни один прибор не имеет КПД 100%. На диаграммах Сэнки (Sankey) ширина стрелки строго пропорциональна Джоулям: прямая стрелка вперёд — полезная энергия, загнутая вниз — потери. КПД (%) = (Полезная энергия ÷ Вся затраченная энергия) × 100%. Старая лампа накаливания из 100 Дж превращает в свет лишь 10 Дж (КПД 10%, а 90 Дж уходят в нагрев!), тогда как светодиод даёт КПД 80–90%. Мощность измеряют в Ваттах (1 Вт = 1 Дж/с; 1 кВт = 1 000 Вт). Для бытовых счетов за свет используют более крупную единицу — киловатт-час (кВт·ч): Энергия (кВт·ч) = Мощность (кВт) × Время (ч), а Стоимость = кВт·ч × цена за 1 кВт·ч.',
        exampleEN:
          'Real-world example: A 2 kW electric kettle boiled for 0.1 hours (6 minutes) uses 2 × 0.1 = 0.2 kWh—at 25 p per unit, that cup of tea costs only 5 pence.',
        exampleRU:
          'Пример из жизни: чайник мощностью 2 кВт за 6 минут (0.1 часа) потребляет 2 × 0.1 = 0.2 кВт·ч — при тарифе 25 пенсов за кВт·ч кипячение стоит всего 5 пенсов.',
      },
      {
        headingEN: '3. Electric Current (Amps), Potential Difference (Volts) & Circuit Meters',
        headingRU: '3. Сила тока (А), напряжение (В) и подключение амперметра и вольтметра',
        bodyEN:
          'Inside metal wires, billions of tiny negatively charged electrons drift through a lattice of copper ions. When a cell or battery connects a complete closed loop, it pushes electrons around the circuit. Electric current (symbol I) measures the rate of flow of electric charge past a point each second, measured in Amperes / Amps (A) using an AMMETER wired strictly IN SERIES (breaking the loop so current flows right through it). Think of current like water flow rate in pipes—electrons are NOT used up around a circuit! Potential difference (voltage, symbol V) measures how much energy each unit of charge pushes into or transfers to a component, measured in Volts (V) using a VOLTMETER wired strictly IN PARALLEL across (straddling) the bulb or cell. Notice how the battery gives energy TO electrons, and bulbs transfer that electrical energy into light and thermal stores.',
        bodyRU:
          'В металлических проводах миллиарды свободных отрицательно заряженных электронов движутся в замкнутой цепи под действием батарейки. Сила тока (I) показывает скорость прохождения электрического заряда через сечение провода в секунду и измеряется в Амперах (А) с помощью АМПЕРМЕТРА, который включают строго ПОСЛЕДОВАТЕЛЬНО (в разрыв цепи). Важно: ток в замкнутом проводе НЕ расходуется! Напряжение (разность потенциалов, V) показывает, сколько энергии переносит единица заряда через элемент цепи, и измеряется в Вольтах (В) с помощью ВОЛЬТМЕТРА, подключаемого строго ПАРАЛЛЕЛЬНО (поверх лампочки или батарейки). Батарейка передаёт энергию зарядам, а лампочка преобразует её в свет и тепло.',
        exampleEN:
          'Real-world example: Check an electricity meter probe—a clamp/series ammeter measures Amps flowing down the cable, while touching voltmeter leads to either side of a 1.5 V battery measures Volts across it.',
        exampleRU:
          'Пример из жизни: вольтметр просто прикладывают двумя щупами по бокам батарейки 1.5 В (параллельно), а для измерения тока цепь нужно разомкнуть и вставить амперметр внутрь контура.',
      },
      {
        headingEN: '4. Series Circuits vs. Parallel Circuits: Two Essential Rule Sets',
        headingRU: '4. Последовательные и параллельные цепи: главные законы для экзамена',
        bodyEN:
          'Components can be wired in two fundamental layouts. In a SERIES circuit, all components sit in ONE single loop end-to-end: (1) Current is identical at every point in the loop (A₁ = A₂ = A₃), because charge has nowhere else to go; (2) Battery potential difference is SHARED across all bulbs (e.g. a 6 V battery feeds two identical bulbs 3 V each—adding extra bulbs makes every bulb dimmer!); (3) One broken bulb or open switch cuts the entire circuit dead. In a PARALLEL circuit, each bulb sits on its own separate branch across the battery: (1) Potential difference is the EXACT SAME across every branch, equal to the battery (both bulbs get full 6 V and shine at full brightness!); (2) Total current from the battery SPLITS between branches and recombines on return (I_total = I₁ + I₂); (3) If one bulb blows or a branch switch opens, all other branches stay brightly lit—which is why UK home ceiling lights and wall sockets are wired in parallel!',
        bodyRU:
          'Элементы можно соединить двумя способами. В ПОСЛЕДОВАТЕЛЬНОЙ цепи (series) все приборы стоят в ОДНОМ общем кольце: (1) Сила тока абсолютно одинакова в любой точке цепи (I₁ = I₂), так как току некуда свернуть; (2) Напряжение батарейки ДЕЛИТСЯ поровну между одинаковыми лампочками (от батарейки 6 В две лампы получают по 3 В и светят тусклее!); (3) Если перегорит одна лампа — погаснут все. В ПАРАЛЛЕЛЬНОЙ цепи (parallel) каждый прибор стоит на своей отдельной ветке: (1) Напряжение на каждой ветке ОДИНАКОВО и равно полному напряжению батарейки (обе лампы получают по 6 В и светят ярко!); (2) Общий ток от батарейки ДЕЛИТСЯ между ветками (I_общ = I₁ + I₂); (3) Перегорание одной лампы не выключает остальные — именно поэтому все розетки и люстры в доме подключены параллельно!',
        exampleEN:
          'Real-world example: Modern LED fairy lights are wired in parallel (or bypass-shunt parallel blocks) so one dead bulb does not plunge the whole Christmas tree into darkness.',
        exampleRU:
          'Пример из жизни: современные гирлянды и домашнее освещение соединены параллельно — если одна лампочка перегорит, вся остальная комната продолжит светиться.',
      },
    ],
    misconception: {
      wrongIdeaEN:
        'Students almost universally imagine that electric current gets "used up" as it passes through a glowing lamp, so an ammeter AFTER the bulb reads less Amps than one BEFORE the bulb.',
      wrongIdeaRU:
        'Ученики очень часто думают, что сила тока «расходуется» внутри горящей лампочки, и поэтому амперметр ПОСЛЕ лампы покажет меньший ток, чем ДО неё.',
      correctionEN:
        'Current (the flow of electrons) is NEVER used up! In a single series loop, an ammeter before the bulb and an ammeter after the bulb read the EXACT SAME Amps. What gets transferred away is ENERGY carried by the charges—shown by a drop in potential difference (Volts) across the bulb!',
      correctionRU:
        'Сила тока (число электронов в секунду) в замкнутой цепи НИКОГДА не расходуется! Амперметр до и после лампочки покажет абсолютно одинаковое значение. Расходуется лишь ЭНЕРГИЯ, переносимая зарядами — поэтому падает именно напряжение (Вольты) на самой лампочке!',
    },
  },
  formulas: {
    cards: [
      {
        nameEN: 'Percentage Efficiency (%)',
        nameRU: 'Коэффициент полезного действия (КПД в %)',
        equation: 'Efficiency (%) = (Useful Energy Out ÷ Total Energy In) × 100%',
        unitsEN: 'Energy in Joules (J)   |   Works identically with Power in Watts (W)',
        unitsRU: 'Энергия в Джоулях (Дж) или Мощность в Ваттах (Вт)   |   Ответ в %',
        conversionNoteEN:
          'Efficiency can never exceed 100%! Wasted Energy = Total Energy In − Useful Energy Out.',
        conversionNoteRU:
          'КПД никогда не бывает больше 100%! Потери = Вся затраченная − Полезная.',
      },
      {
        nameEN: 'Domestic Electrical Energy (kWh) & Cost',
        nameRU: 'Потребление электроэнергии (кВт·ч) и стоимость',
        equation: 'Energy (kWh) = Power (kW) × time (h)   |   Cost = kWh × price/unit',
        unitsEN: 'Power in kW (W ÷ 1,000)   |   Time in hours (min ÷ 60)',
        unitsRU: 'Мощность в кВт (Вт ÷ 1 000)   |   Время в часах (мин ÷ 60)',
        conversionNoteEN:
          'Exam trap: Always divide Watts by 1,000 first! e.g. 500 W = 0.5 kW; 30 min = 0.5 h.',
        conversionNoteRU:
          'Ловушка на экзамене: сначала переведите Ватты в кВт (÷ 1 000), а минуты в часы (÷ 60)!',
      },
      {
        nameEN: 'Power & Parallel Current Sum Rule',
        nameRU: 'Мощность и сумма токов в параллельной цепи',
        equation: 'P = Energy (J) ÷ Time (s)   |   I_total = I_branch1 + I_branch2',
        unitsEN: 'Power in Watts (W)   |   Current I in Amps (A)   |   Voltage V in Volts (V)',
        unitsRU: 'Мощность в Вт   |   Ток I в А   |   Напряжение V в В',
      },
    ],
    workedExamples: [
      {
        titleEN: 'Worked Example 1: Calculating Appliance Efficiency from a Sankey Scenario',
        titleRU: 'Пример 1: Расчёт КПД электрического двигателя и потерь тепла',
        problemEN:
          'An electric winch motor receives 800 J of electrical energy and transfers 520 J usefully into the gravitational potential store of a lifted crate. Calculate its % efficiency and wasted thermal energy.',
        problemRU:
          'Электромотор лебёдки потребил 800 Дж электрической энергии и совершил 520 Дж полезной работы по подъёму груза. Вычислите КПД в % и тепловые потери.',
        steps: [
          {
            labelEN: 'Step 1 — Calculate efficiency ratio and convert to %',
            labelRU: 'Шаг 1 — Найдите КПД в процентах',
            detailEN: 'Efficiency = (520 J ÷ 800 J) × 100% = 0.65 × 100% = 65%.',
            detailRU: 'КПД = (520 ÷ 800) × 100% = 0.65 × 100% = 65%.',
          },
          {
            labelEN: 'Step 2 — Use conservation of energy to find wasted energy',
            labelRU: 'Шаг 2 — Найдите потери по закону сохранения энергии',
            detailEN: 'Wasted thermal/sound energy = 800 J − 520 J = 280 J.',
            detailRU: 'Потери на нагрев и шум = 800 − 520 = 280 Дж.',
          },
        ],
        answerEN: 'Efficiency = 65%; Wasted energy = 280 J',
        answerRU: 'КПД = 65%; Потери энергии = 280 Дж',
      },
      {
        titleEN: 'Worked Example 2: Calculating Household Electricity Cost in Pence',
        titleRU: 'Пример 2: Расчёт счёта за фен в пенсах (перевод Вт и минут)',
        problemEN:
          'A 1,500 W hairdryer is used for 20 minutes. Electricity costs 30 p per kWh. Calculate the energy used in kWh and the total cost in pence.',
        problemRU:
          'Фен мощностью 1 500 Вт работал 20 минут. Тариф составляет 30 пенсов за 1 кВт·ч. Вычислите расход в кВт·ч и стоимость в пенсах.',
        steps: [
          {
            labelEN: 'Step 1 — Convert Watts → kW and minutes → hours',
            labelRU: 'Шаг 1 — Переведите Вт в кВт, а минуты в часы',
            detailEN: 'Power = 1,500 ÷ 1,000 = 1.5 kW; Time = 20 ÷ 60 = 1/3 hour (0.333 h).',
            detailRU: 'Мощность = 1 500 ÷ 1 000 = 1.5 кВт; Время = 20 ÷ 60 = 1/3 часа.',
          },
          {
            labelEN: 'Step 2 — Calculate kWh and multiply by unit price',
            labelRU: 'Шаг 2 — Вычислите кВт·ч и умножьте на цену',
            detailEN: 'Energy = 1.5 kW × (1/3) h = 0.5 kWh. Cost = 0.5 × 30 p = 15 p.',
            detailRU: 'Энергия = 1.5 × (1/3) = 0.5 кВт·ч. Стоимость = 0.5 × 30 p = 15 пенсов.',
          },
        ],
        answerEN: 'Energy = 0.5 kWh; Cost = 15 p',
        answerRU: 'Энергия = 0.5 кВт·ч; Стоимость = 15 пенсов',
      },
    ],
  },
  practical: {
    titleEN: 'Investigating Current & Potential Difference in Series vs. Parallel Circuits',
    titleRU: 'Лабораторная работа: Измерение тока и напряжения в разных видах цепей',
    aimEN:
      'To test how adding extra identical filament lamps in SERIES versus PARALLEL branches changes lamp brightness, circuit current (A), and potential difference (V).',
    aimRU:
      'Проверить, как добавление одинаковых лампочек в последовательную и параллельную цепи влияет на их яркость, силу тока (А) и напряжение (В).',
    apparatus: [
      {en: '6.0 V DC lab power pack or 4 × 1.5 V cells in holders', ru: 'Источник питания 6.0 В (4 батарейки по 1.5 В)'},
      {en: 'Three identical 6 V filament lamps in holders + connecting leads', ru: 'Три одинаковые лампочки на 6 В и соединительные провода'},
      {en: 'Digital Ammeter (0–2 A) & Digital Voltmeter (0–10 V)', ru: 'Цифровой амперметр (0–2 А) и цифровой вольтметр (0–10 В)'},
    ],
    methodSteps: [
      {
        en: 'Build a single-loop SERIES circuit with the 6.0 V power supply, 1 lamp, and an ammeter wired in series; connect the voltmeter in parallel across the lamp and record I and V.',
        ru: 'Соберите простую цепь из источника 6.0 В, 1 лампы и амперметра (последовательно); подключите вольтметр параллельно лампе и запишите I и V.',
      },
      {
        en: 'Add a 2nd and then a 3rd identical lamp into the SAME single series loop; record ammeter readings before and after each lamp plus voltmeter readings across each lamp.',
        ru: 'Добавьте 2-ю, а затем 3-ю лампочку в то же последовательное кольцо; измерьте ток в разных точках и напряжение на каждой лампе.',
      },
      {
        en: 'Rebuild using PARALLEL branches (1, 2, then 3 identical lamps each connected directly across the 6.0 V terminals).',
        ru: 'Пересоберите схему ПАРАЛЛЕЛЬНО: 1, 2, а затем 3 лампы, каждая на своей ветке к источнику 6.0 В.',
      },
      {
        en: 'Measure total main-wire current leaving the supply, individual branch currents, and voltmeter readings across every parallel lamp.',
        ru: 'Измерьте общий ток у батарейки, ток в каждой отдельной ветке и напряжение на каждой лампе.',
      },
    ],
    iv: {en: 'Circuit layout (Series vs. Parallel) & number of lamps (1, 2, 3)', ru: 'Тип соединения (последовательное/параллельное) и число ламп (1, 2, 3)'},
    dv: {en: 'Current (A), Potential Difference across each lamp (V) & brightness', ru: 'Сила тока (А), напряжение на каждой лампе (В) и яркость'},
    cv: [
      {en: 'Fixed 6.0 V supply voltage & identical 6 V filament bulbs', ru: 'Неизменное напряжение источника (6.0 В) и одинаковые лампочки'},
      {en: 'Switch supply off between readings so bulbs do not overheat', ru: 'Выключение питания между замерами, чтобы лампы не перегревались'},
    ],
    safety: [
      {
        en: 'Never short-circuit a battery or power pack (wire directly from + to − without a lamp)—wires can overheat rapidly and burn skin.',
        ru: 'Никогда не замыкайте клеммы источника проводом напрямую без лампочки (короткое замыкание) — провода мгновенно раскаляются.',
      },
    ],
    tableTitleEN: 'Sample Series vs. Parallel Circuit Measurements (6.0 V Supply)',
    tableTitleRU: 'Образец замеров в цепях при источнике 6.0 В',
    tableHeaders: [
      {en: 'Circuit Layout', ru: 'Схема цепи'},
      {en: 'Supply Current (A)', ru: 'Общий ток (А)'},
      {en: 'Branch / Lamp 1 (A)', ru: 'Ток на лампе 1 (А)'},
      {en: 'Volts per Lamp (V)', ru: 'Вольт на лампе (В)'},
      {en: 'Brightness', ru: 'Яркость'},
    ],
    tableRows: [
      ['1 Lamp (Baseline)', '0.50', '0.50', '6.0', 'Full bright'],
      ['2 Lamps in SERIES', '0.32', '0.32', '3.0 each', 'Dimmer'],
      ['3 Lamps in SERIES', '0.24', '0.24', '2.0 each', 'Very dim'],
      ['2 Lamps in PARALLEL', '1.00', '0.50', '6.0 each', 'Full bright'],
      ['3 Lamps in PARALLEL', '1.50', '0.50', '6.0 each', 'Full bright'],
    ],
    dataQuestions: [
      {
        id: 'p2-dq1',
        qEN: 'Explain why adding a 3rd parallel branch increases the supply current from 1.00 A to 1.50 A while every bulb keeps glowing at full brightness.',
        qRU: 'Почему при добавлении 3-й параллельной ветки общий ток у источника растёт с 1.00 А до 1.50 А, а лампы светят так же ярко?',
        options: [
          {en: 'Each branch gets the full 6.0 V and draws 0.50 A independently, so total supply current equals the sum of all three branches (0.50 × 3 = 1.50 A)', ru: 'Каждая ветка получает полные 6.0 В и берёт по 0.50 А независимо, поэтому общий ток равен сумме токов трёх веток (1.50 А)'},
          {en: 'Because parallel bulbs share the 6.0 V equally (2.0 V each)', ru: 'Потому что напряжение делится по 2.0 В'},
          {en: 'Because electrons speed up in series', ru: 'Потому что электроны ускоряются'},
        ],
        correct: 0,
        expEN: 'In parallel, each branch receives full 6.0 V so its current stays 0.50 A; the supply simply feeds more branches at once.',
        expRU: 'При параллельном соединении каждая ветка получает все 6.0 В и берёт 0.50 А; источник просто питает больше веток одновременно.',
      },
      {
        id: 'p2-dq2',
        qEN: 'In the 3-lamp SERIES row, what is the sum of the voltages across all three lamps?',
        qRU: 'Чему равна сумма напряжений на всех трёх лампах при их последовательном соединении?',
        options: [
          {en: '2.0 + 2.0 + 2.0 = 6.0 V (equals the battery supply voltage)', ru: '2.0 + 2.0 + 2.0 = 6.0 В (равно напряжению источника)'},
          {en: '18.0 V', ru: '18.0 В'},
          {en: '0.72 V', ru: '0.72 В'},
        ],
        correct: 0,
        expEN: 'In a series circuit, potential difference is shared between components so all component voltages add up to the supply voltage (6.0 V).',
        expRU: 'В последовательной цепи сумма напряжений на всех элементах всегда равна напряжению батарейки (6.0 В).',
      },
    ],
  },
  glossary: [
    {
      id: 'p2-g1',
      termEN: 'Conservation of Energy',
      termRU: 'Закон сохранения энергии',
      partOfSpeech: 'noun phrase',
      definitionEN: 'The law stating that energy cannot be created or destroyed, only transferred usefully or dissipated between stores.',
      definitionRU: 'Закон природы, гласящий, что энергия не создаётся и не исчезает, а только переходит из одного вида в другой.',
      contextEN: 'By conservation of energy, if 100 J enters a toaster and 85 J toasts bread, 15 J dissipates to air.',
      contextRU: 'По закону сохранения энергии, если в тостер поступило 100 Дж, а полезно ушло 85 Дж, то ровно 15 Дж рассеялись в воздух.',
    },
    {
      id: 'p2-g2',
      termEN: 'Dissipation',
      termRU: 'Рассеивание энергии',
      partOfSpeech: 'noun',
      definitionEN: 'The spreading out of wasted energy (usually thermal energy) into the surroundings where it is harder to reuse.',
      definitionRU: 'Бесполезное распыление энергии (обычно в виде тепла) в окружающую среду.',
      contextEN: 'Lubricating bicycle chains cuts friction and reduces energy dissipation to the thermal store.',
      contextRU: 'Смазка цепи велосипеда снижает трение и уменьшает рассеивание энергии в тепло.',
    },
    {
      id: 'p2-g3',
      termEN: 'Sankey Diagram',
      termRU: 'Диаграмма Сэнки',
      partOfSpeech: 'noun',
      definitionEN: 'An energy transfer arrow diagram whose arrow widths are drawn strictly to scale with energy in Joules.',
      definitionRU: 'Схема энергетических переходов, где толщина каждой стрелки строго пропорциональна энергии в Джоулях.',
      contextEN: 'On the LED Sankey diagram, a wide straight arrow shows 85 J light while a thin downward arrow shows 15 J heat.',
      contextRU: 'На диаграмме Сэнки светодиода широкая прямая стрелка показывает 85 Дж света, а тонкая вниз — 15 Дж тепла.',
    },
    {
      id: 'p2-g4',
      termEN: 'Efficiency',
      termRU: 'КПД (эффективность)',
      partOfSpeech: 'noun',
      definitionEN: 'The percentage of total input energy transferred into useful output energy: (Useful ÷ Total) × 100%.',
      definitionRU: 'Доля полезно использованной энергии от всей затраченной: (Полезная ÷ Вся) × 100%.',
      contextEN: 'Replacing old halogen bulbs with LEDs increases lighting efficiency from 10% to nearly 85%.',
      contextRU: 'Замена старых галогенных ламп на светодиоды повышает КПД освещения с 10% почти до 85%.',
    },
    {
      id: 'p2-g5',
      termEN: 'Kilowatt-hour (kWh)',
      termRU: 'Киловатт-час (кВт·ч)',
      partOfSpeech: 'noun (unit)',
      definitionEN: 'The unit used on electricity bills: the energy transferred by a 1 kW appliance running for 1 hour.',
      definitionRU: 'Бытовая единица энергии в счетах за свет: энергия, потреблённая прибором 1 кВт за 1 час.',
      contextEN: 'Running a 3 kW oven for 2 hours consumes 6 kWh of domestic electricity.',
      contextRU: 'Работа духовки мощностью 3 кВт в течение 2 часов расходует 6 кВт·ч электроэнергии.',
    },
    {
      id: 'p2-g6',
      termEN: 'Electric Current (I)',
      termRU: 'Сила электрического тока (I)',
      partOfSpeech: 'noun',
      definitionEN: 'The rate of flow of electric charge (electrons) past a point per second, measured in Amperes (A).',
      definitionRU: 'Величина, равная скорости течения электрического заряда по цепи в секунду; измеряется в Амперах (А).',
      contextEN: 'An ammeter connected in series showed a steady current of 0.45 A flowing through every bulb.',
      contextRU: 'Амперметр в последовательной цепи показал одинаковый ток 0.45 А через все лампы.',
    },
    {
      id: 'p2-g7',
      termEN: 'Potential Difference (V)',
      termRU: 'Напряжение / Разность потенциалов (V)',
      partOfSpeech: 'noun',
      definitionEN: 'The electrical push or energy transferred per unit charge between two points, measured in Volts (V).',
      definitionRU: 'Энергия, передаваемая единицей заряда на участке цепи; измеряется в Вольтах (В).',
      contextEN: 'Connecting a voltmeter in parallel across the heater measured a potential difference of 12 V.',
      contextRU: 'Вольтметр, подключённый параллельно нагревателю, показал напряжение 12 В.',
    },
    {
      id: 'p2-g8',
      termEN: 'Ammeter',
      termRU: 'Амперметр',
      partOfSpeech: 'noun',
      definitionEN: 'A meter connected strictly IN SERIES within a circuit loop to measure current in Amps (A).',
      definitionRU: 'Прибор, включаемый строго ПОСЛЕДОВАТЕЛЬНО в разрыв цепи для измерения силы тока в Амперах (А).',
      contextEN: 'Always break the wire loop to insert an ammeter in series so all charges flow through it.',
      contextRU: 'Чтобы измерить ток, разомкните провод и вставьте амперметр последовательно в цепь.',
    },
    {
      id: 'p2-g9',
      termEN: 'Voltmeter',
      termRU: 'Вольтметр',
      partOfSpeech: 'noun',
      definitionEN: 'A meter connected strictly IN PARALLEL across a component to measure potential difference in Volts (V).',
      definitionRU: 'Прибор, подключаемый строго ПАРАЛЛЕЛЬНО элементу цепи для измерения напряжения в Вольтах (В).',
      contextEN: 'A voltmeter must be clipped in parallel across the resistor without breaking the main loop.',
      contextRU: 'Вольтметр подключают двумя клеммами параллельно резистору, не разрывая основной контур.',
    },
    {
      id: 'p2-g10',
      termEN: 'Series vs. Parallel Circuit',
      termRU: 'Последовательная и параллельная цепи',
      partOfSpeech: 'noun phrases',
      definitionEN: 'Series has one shared loop (same current, split voltage); parallel has separate branches (same voltage, split current).',
      definitionRU: 'В последовательной цепи один контур (ток общий, напряжение делится); в параллельной — ветки (напряжение общее, ток делится).',
      contextEN: 'House lighting is wired in parallel so switching off the kitchen light does not turn off the bedroom.',
      contextRU: 'Свет в доме подключён параллельно, чтобы выключение лампы на кухне не гасило свет в спальне.',
    },
  ],
  exam: {
    level1: [
      {
        id: 'p2-l1-1',
        tier: 1,
        marks: 2,
        command: 'Identify',
        qEN: 'State how an ammeter and a voltmeter must each be connected to measure current through and voltage across a lamp.',
        qRU: 'Как нужно подключить амперметр и вольтметр для измерения тока и напряжения на лампе?',
        options: [
          {en: 'Ammeter in series; Voltmeter in parallel across the lamp', ru: 'Амперметр — последовательно; Вольтметр — параллельно лампе'},
          {en: 'Both connected in series', ru: 'Оба последовательно'},
          {en: 'Ammeter in parallel; Voltmeter in series', ru: 'Амперметр — параллельно; Вольтметр — последовательно'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Ammeter in series; 1 mark: Voltmeter in parallel.',
        markSchemeRU: '1 балл: амперметр последовательно; 1 балл: вольтметр параллельно.',
      },
      {
        id: 'p2-l1-2',
        tier: 1,
        marks: 1,
        command: 'State',
        qEN: 'A ball is dropped from a cliff edge. Which main energy store transfer occurs as it speeds up downward?',
        qRU: 'Мяч падает со скалы и разгоняется. Какой основной переход энергии при этом происходит?',
        options: [
          {en: 'Gravitational potential store → Kinetic store', ru: 'Из гравитационной потенциальной → в кинетическую'},
          {en: 'Chemical store → Nuclear store', ru: 'Из химической → в ядерную'},
          {en: 'Elastic store → Electrostatic store', ru: 'Из упругой → в электростатическую'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Gravitational potential store decreases as kinetic store increases.',
        markSchemeRU: '1 балл: гравитационная потенциальная переходит в кинетическую.',
      },
      {
        id: 'p2-l1-3',
        tier: 1,
        marks: 2,
        command: 'Calculate',
        qEN: 'A kettle receives 2,500 J of electrical energy, of which 2,000 J usefully heats the water. Calculate its percentage efficiency.',
        qRU: 'Чайник получил 2 500 Дж энергии, из них 2 000 Дж пошло на нагрев воды. Вычислите его КПД в %.',
        options: [
          {en: '(2,000 ÷ 2,500) × 100 = 80%', ru: '(2 000 ÷ 2 500) × 100 = 80%'},
          {en: '(2,500 ÷ 2,000) × 100 = 125%', ru: '125%'},
          {en: '500%', ru: '500%'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: 2,000 ÷ 2,500; 1 mark: = 80%.',
        markSchemeRU: '1 балл: 2 000 ÷ 2 500; 1 балл: = 80%.',
      },
    ],
    level2: [
      {
        id: 'p2-l2-1',
        tier: 2,
        marks: 3,
        command: 'Calculate',
        qEN: 'A 2,000 W fan heater is left on for 30 minutes. Electricity costs 28 p per kWh. Calculate the total cost in pence.',
        qRU: 'Обогреватель мощностью 2 000 Вт работал 30 минут. Стоимость 1 кВт·ч равна 28 пенсам. Вычислите стоимость работы в пенсах.',
        options: [
          {en: '2 kW × 0.5 h = 1.0 kWh; Cost = 1.0 × 28 p = 28 p', ru: '2 кВт × 0.5 ч = 1.0 кВт·ч; Стоимость = 28 пенсов'},
          {en: '2,000 × 30 × 28 = 1,680,000 p', ru: '1 680 000 пенсов'},
          {en: '2 × 30 × 28 = 1,680 p', ru: '1 680 пенсов'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Convert 2,000 W = 2 kW & 30 min = 0.5 h; 1 mark: 2 × 0.5 = 1.0 kWh; 1 mark: 28 p.',
        markSchemeRU: '1 балл: перевод в кВт и часы; 1 балл: 1.0 кВт·ч; 1 балл: 28 пенсов.',
      },
      {
        id: 'p2-l2-2',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'Two identical bulbs are connected in parallel to a 9 V cell. Each branch carries 0.3 A. State the current leaving the cell, the voltage across each bulb, and what happens if one bulb breaks.',
        qRU: 'Две одинаковые лампы включены параллельно к батарейке 9 В; ток в каждой ветке 0.3 А. Найдите ток у батарейки, напряжение на лампах и что будет при перегорании одной.',
        options: [
          {en: 'Cell current = 0.6 A (0.3 + 0.3); Voltage = 9 V across each bulb; Second bulb stays brightly lit', ru: 'Ток батарейки = 0.6 А; Напряжение на каждой = 9 В; Вторая лампа продолжит ярко светить'},
          {en: 'Cell current = 0.3 A; Voltage = 4.5 V; Both turn off', ru: 'Ток 0.3 А; 4.5 В; Обе гаснут'},
          {en: 'Cell current = 0.15 A; Voltage = 9 V', ru: 'Ток 0.15 А'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: 0.3 + 0.3 = 0.6 A; 1 mark: 9 V across each; 1 mark: Other branch stays complete so second bulb stays lit.',
        markSchemeRU: '1 балл: 0.6 А; 1 балл: 9 В на каждой; 1 балл: вторая цепь замкнута и лампа горит.',
      },
    ],
    level3: {
      id: 'p2-l3-1',
      marks: 6,
      command: 'Compare & Evaluate (6 Marks)',
      promptEN:
        'A homeowner is choosing between an old 60 W filament bulb (efficiency = 10%, transferring 6 W into light) and a modern 10 W LED bulb (efficiency = 60%, transferring 6 W into light). Using energy stores, pathways, Sankey efficiency, and domestic electricity cost (at 30 p per kWh over 500 hours), explain why switching to LED bulbs saves both energy and money while giving the same brightness.',
      promptRU:
        'Домовладелец выбирает между старой лампой накаливания 60 Вт (КПД 10%, дающей 6 Вт света) и современной светодиодной LED-лампой 10 Вт (КПД 60%, дающей те же 6 Вт света). Используя понятие потерь энергии, КПД и расчёт стоимости за 500 часов при цене 30 p/кВт·ч, докажите выгоду перехода на LED.',
      guidanceEN:
        'Show wasted power in Watts for both bulbs AND compute kWh + pence cost for both bulbs over 500 hours!',
      guidanceRU:
        'Вычислите потери мощности в Вт для обеих ламп, а также расход в кВт·ч и стоимость в пенсах (или фунтах) за 500 часов для каждой лампы!',
      rubricPoints: [
        {
          id: 'r1',
          pointEN: 'Both bulbs produce the same useful 6 W light output (radiation pathway), so room brightness is identical.',
          pointRU: 'Обе лампы дают одинаковый полезный световой поток 6 Вт, поэтому яркость в комнате не снижается.',
        },
        {
          id: 'r2',
          pointEN: 'Calculates wasted heating power: Filament wastes 60 − 6 = 54 W to thermal store of air; LED wastes only 10 − 6 = 4 W.',
          pointRU: 'Рассчитаны тепловые потери: лампа накаливания тратит впустую 54 Вт, а LED — лишь 4 Вт.',
        },
        {
          id: 'r3',
          pointEN: 'Filament converts 0.06 kW × 500 h = 30 kWh; Cost = 30 × 30 p = 900 p (£9.00).',
          pointRU: 'Расход старой лампы: 0.06 кВт × 500 ч = 30 кВт·ч; Стоимость = 30 × 30 p = 900 пенсов (£9.00).',
        },
        {
          id: 'r4',
          pointEN: 'LED converts 0.01 kW × 500 h = 5 kWh; Cost = 5 × 30 p = 150 p (£1.50).',
          pointRU: 'Расход LED-лампы: 0.01 кВт × 500 ч = 5 кВт·ч; Стоимость = 5 × 30 p = 150 пенсов (£1.50).',
        },
        {
          id: 'r5',
          pointEN: 'Calculates total saving: saves 25 kWh of electricity and 750 p (£7.50) per bulb (6× cheaper to run).',
          pointRU: 'Вычислена экономия: сэкономлено 25 кВт·ч и 750 пенсов (£7.50) за 500 часов (в 6 раз дешевле).',
        },
        {
          id: 'r6',
          pointEN: 'States environmental/conservation link: lower electricity demand reduces fossil fuel burning and greenhouse CO₂ emissions.',
          pointRU: 'Отмечен экологический эффект: меньшее потребление тока снижает сжигание топлива на электростанциях и выбросы CO₂.',
        },
      ],
      modelAnswerEN:
        'Both lamps emit an identical 6 W of useful light energy via the radiation pathway, meaning the room stays equally bright. However, their energy waste differs dramatically. The 60 W filament bulb wastes 60 − 6 = 54 W (90% of input) by heating the surroundings (thermal dissipation), whereas the 10 W LED bulb wastes only 10 − 6 = 4 W (40% of input), giving it six times higher efficiency (60% vs 10%). Over 500 hours of use: the filament bulb uses 0.06 kW × 500 h = 30 kWh, costing 30 × 30 p = 900 p (£9.00). Over the same 500 hours, the LED uses just 0.01 kW × 500 h = 5 kWh, costing 5 × 30 p = 150 p (£1.50). Switching to a single LED bulb therefore saves 25 kWh of energy and £7.50 every 500 hours—six times cheaper while cutting power-station fossil fuel emissions.',
      modelAnswerRU:
        'Обе лампы излучают одинаковую полезную мощность света 6 Вт, поэтому освещённость комнаты будет одинаковой. Однако тепловые потери резко различаются: старая лампа мощностью 60 Вт теряет 60 − 6 = 54 Вт (90%) на бесполезный нагрев воздуха, тогда как светодиод 10 Вт теряет лишь 10 − 6 = 4 Вт (КПД 60% против 10%). Посчитаем расход за 500 часов работы: старая лампа (0.06 кВт) потратит 0.06 × 500 = 30 кВт·ч, что стоит 30 × 30 = 900 пенсов (£9.00). Светодиод (0.01 кВт) потратит всего 0.01 × 500 = 5 кВт·ч, что стоит 5 × 30 = 150 пенсов (£1.50). Замена одной лампы экономит 25 кВт·ч и £7.50 каждые 500 часов (в 6 раз выгоднее) и снижает выбросы CO₂ на электростанциях.',
    },
  },
};
