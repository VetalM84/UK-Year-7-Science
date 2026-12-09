import {TextbookUnit} from '../types/textbook';

export const UNIT_WS1: TextbookUnit = {
  id: 'ws1',
  code: 'Unit WS1',
  term: 'Term 1',
  weeks: 'Weeks 1–2',
  subject: 'Working Scientifically',
  titleEN: 'Working Scientifically & Lab Foundations',
  titleRU: 'Научный метод и основы работы в лаборатории',
  subtitleEN:
    'Hazard symbols, Bunsen burner physics, fair testing, variables, anomalies, means, and scientific graphing.',
  subtitleRU:
    'Знаки опасности, устройство горелки Бунзена, честный эксперимент, переменные, аномалии, среднее и графики.',
  isPopulated: true,
  concepts: {
    paragraphs: [
      {
        headingEN: '1. Laboratory Safety & Universal Hazard Symbols',
        headingRU: '1. Техника безопасности и универсальные знаки опасности',
        bodyEN:
          'Every UK school laboratory uses the international CLP/GHS hazard diamond system so that any scientist—regardless of language—can recognise danger instantly. Corrosive chemicals (such as concentrated hydrochloric acid or sodium hydroxide) destroy living tissue and burn skin or eyes, so safety goggles must stay on until every piece of equipment is packed away. Toxic substances (skull and crossbones) can poison the body if swallowed, inhaled, or absorbed through skin. Flammable liquids (like ethanol) ignite easily near a naked flame, whereas oxidising chemicals do not burn themselves—instead, they release extra oxygen that makes other fires burn fiercely. Irritant chemicals (exclamation mark) cause redness, itching, or allergic skin reactions, while biohazards warn of infectious microorganisms such as bacteria.',
        bodyRU:
          'В каждой британской школьной лаборатории используется международная система ромбовидных знаков опасности (CLP/GHS), чтобы любой учёный сразу распознал угрозу независимо от языка. Едкие вещества (Corrosive — например, соляная кислота или щёлочь) разрушают живые ткани, поэтому защитные очки нельзя снимать до полной уборки стола. Токсичные вещества (Toxic — череп) вызывают отравление при проглатывании, вдыхании или попадании на кожу. Легковоспламеняющиеся жидкости (Flammable — например, этанол) вспыхивают рядом с открытым огнём, а окислители (Oxidising) сами не горят, но выделяют кислород и резко усиливают пламя. Раздражающие вещества (Irritant — восклицательный знак) вызывают покраснение и зуд, а знак биологической опасности (Biohazard) предупреждает о бактериях и инфекциях.',
        exampleEN:
          'Real-world example: When heating ethanol in a school test tube, you never use a Bunsen burner directly because ethanol is Flammable; instead, you place the tube inside a beaker of hot water from a kettle (a water bath).',
        exampleRU:
          'Пример из жизни: при нагревании этанола в пробирке никогда не используют открытое пламя горелки, так как этанол огнеопасен — пробирку ставят в стакан с горячей водой (водяную баню).',
      },
      {
        headingEN: '2. Bunsen Burner Anatomy & Complete Combustion',
        headingRU: '2. Устройство горелки Бунзена и полное сгорание газа',
        bodyEN:
          'A Bunsen burner mixes methane gas from the bench tap with oxygen from the air before burning it at the top of the metal chimney. You control the amount of oxygen entering the barrel by rotating the collar at the base. When the air hole is fully closed, very little oxygen mixes with the gas inside the chimney; incomplete combustion occurs, producing glowing particles of unburnt carbon (soot) and a bright, flickering yellow safety flame (~300 °C). Because it is easy to see across the room, you always light the burner with the air hole closed and switch back to the yellow flame whenever you step away. When you open the air hole fully, plenty of oxygen mixes with methane, producing complete combustion and a quiet or roaring blue heating flame (~1,500 °C) with an inner bright-blue cone that heats glassware cleanly without leaving black soot.',
        bodyRU:
          'Горелка Бунзена смешивает метан из лабораторного крана с кислородом воздуха перед сгоранием на вершине металлической трубки (chimney). Количество поступающего воздуха регулируют поворотом металлического кольца (collar) у основания. Когда воздушное отверстие закрыто, кислорода мало — происходит неполное сгорание, образуются раскалённые частички сажи и яркое жёлтое «безопасное» пламя (~300 °C). Оно хорошо заметно в классе, поэтому горелку всегда зажигают при закрытом отверстии. Когда отверстие полностью открыто, кислорода достаточно для полного сгорания: появляется чистое, очень горячее синее пламя (~1 500 °C) с внутренним голубым конусом, которое быстро нагревает посуду без копоти.',
        exampleEN:
          'Real-world example: The hottest point of a roaring blue Bunsen flame is just above the tip of the bright inner blue cone—holding a crucible there boils water in half the time.',
        exampleRU:
          'Пример из жизни: самая горячая точка синего пламени находится сразу над вершиной внутреннего светло-голубого конуса — именно туда помещают дно колбы при нагреве.',
      },
      {
        headingEN: '3. Fair Testing, Variables & Measurement Quality',
        headingRU: '3. Честный эксперимент, переменные и качество измерений',
        bodyEN:
          'To prove that one factor truly causes a change, a scientist designs a fair test by changing only ONE variable at a time. The Independent Variable (IV) is the single factor you deliberately change (e.g., water temperature). The Dependent Variable (DV) is what you measure to observe the effect (e.g., time taken for a salt crystal to dissolve). Every other factor that could affect the outcome—such as water volume, stirring speed, and salt mass—must be kept strictly constant as Control Variables (CV). Scientists also distinguish measurement quality carefully: results are repeatable if the same student gets very similar readings using the same equipment, and reproducible if a different group gets the same pattern using different equipment. Accuracy means how close a measurement is to the true value, whereas precision means how tightly clustered repeated readings are around each other.',
        bodyRU:
          'Чтобы доказать, что именно выбранный фактор вызывает изменение, учёный ставит «честный эксперимент» (fair test), меняя за раз только ОДНУ величину. Независимая переменная (IV) — это то, что вы намеренно меняете (например, температура воды). Зависимая переменная (DV) — то, что вы измеряете как результат (например, время растворения соли). Все остальные условия (объём воды, перемешивание, масса соли) фиксируются как контрольные переменные (CV). В британской программе важно различать термины: повторяемость (repeatability) — когда вы сами получаете близкие результаты на том же приборе; воспроизводимость (reproducibility) — когда другая группа получает такой же результат на своих приборах; точность (accuracy) — близость к истинному значению; прецизионность/кучность (precision) — малый разброс повторных замеров.',
        exampleEN:
          'Real-world example: If a digital balance consistently reads 0.5 g too heavy because someone forgot to press "tare", three repeat weighings of 50.5 g, 50.5 g, and 50.5 g are very precise, but NOT accurate (true mass = 50.0 g).',
        exampleRU:
          'Пример из жизни: если весы не обнулили и они всегда завышают вес на 0.5 г, три замера 50.5 г, 50.5 г и 50.5 г будут кучными (precise), но неточными (not accurate), ведь истинная масса — 50.0 г.',
      },
      {
        headingEN: '4. Anomalies, Means & Choosing the Right Graph',
        headingRU: '4. Аномалии, среднее значение и выбор типа графика',
        bodyEN:
          'Real experiments often produce one reading that looks completely out of step with repeat measurements—for example, trials of 22 s, 23 s, and 41 s. That 41 s reading is an anomalous result (outlier), usually caused by a stopwatch slip or misreading a scale. You should circle the anomaly in your table and EXCLUDE it before calculating the mean: (22 + 23) ÷ 2 = 22.5 s. When plotting your results, choose the graph type based on your Independent Variable: if your IV consists of discrete word categories (like metal type or eye colour), draw a bar chart with gaps between bars. If both IV and DV are continuous numbers measured on a scale (like time and temperature), plot a scatter/line graph with IV on the horizontal x-axis and DV on the vertical y-axis, and draw a smooth line of best fit (straight or curved) that passes evenly through the trend while ignoring circled anomalies.',
        bodyRU:
          'В реальных опытах иногда попадается измерение, резко выбивающееся из повторов — например, 22 с, 23 с и 41 с. Значение 41 с — это аномальный результат (anomalous result), вызванный ошибкой замера. Его нужно обвести в таблице и ИСКЛЮЧИТЬ при расчёте среднего: (22 + 23) ÷ 2 = 22.5 с. Тип графика выбирают по независимой переменной (IV): если IV — это категории словами (тип металла, вид поверхности), строят столбчатую диаграмму (bar chart) с промежутками между столбцами. Если обе переменные — непрерывные числа (температура, время), строят линейный график (line graph): IV всегда откладывают по горизонтальной оси X, а DV — по вертикальной оси Y, после чего проводят плавную линию тренда (line of best fit), игнорируя обведённые аномалии.',
        exampleEN:
          'Real-world example: Never play "dot-to-dot" with a ruler on a science graph unless instructed—a single smooth line of best fit reveals the true scientific relationship and hides random measurement noise.',
        exampleRU:
          'Пример из жизни: на научном графике точки не соединяют ломаной линией от точки к точке — проводят единую прямую или плавную кривую тренда, показывающую общую закономерность.',
      },
    ],
    misconception: {
      wrongIdeaEN:
        'Many Year 7 students think the yellow Bunsen burner flame is hotter because it looks brighter, and believe "line of best fit" always means connecting every single point dot-to-dot.',
      wrongIdeaRU:
        'Многие семиклассники считают жёлтое пламя горелки более горячим (ведь оно ярче светится), а линию тренда рисуют в виде ломаной линии строго через каждую точку.',
      correctionEN:
        'The yellow flame glows because unburnt carbon soot particles are glowing—incomplete combustion actually releases far less heat (~300 °C) than the roaring blue flame (~1,500 °C). Likewise, a line of best fit is a single straight line or smooth curve showing the overall pattern with roughly equal points above and below it.',
      correctionRU:
        'Жёлтое пламя светится из-за раскалённой сажи при неполном сгорании — его температура всего ~300 °C против ~1 500 °C у синего пламени. А линия тренда — это одна гладкая прямая или кривая, проходящая посередине между точками, не считая аномалий.',
    },
  },
  formulas: {
    cards: [
      {
        nameEN: 'Mean (Average) Excluding Anomalies',
        nameRU: 'Среднее арифметическое (без аномалий)',
        equation: 'Mean = (Sum of valid repeat readings) ÷ (Number of valid readings)',
        unitsEN: 'Same unit as the Dependent Variable (e.g. s, cm, °C)',
        unitsRU: 'Та же единица измерения, что и у зависимой переменной (с, см, °C)',
        conversionNoteEN:
          'Always circle and remove anomalous outliers before dividing; round your final mean to the same decimal places as your measurements.',
        conversionNoteRU:
          'Всегда исключайте аномальные выбросы перед делением; округляйте ответ до той же точности, что и исходные замеры.',
      },
      {
        nameEN: 'Range & Uncertainty Estimate',
        nameRU: 'Размах (разброс) и оценка погрешности',
        equation: 'Range = Maximum reading − Minimum reading   |   Uncertainty = ± (Range ÷ 2)',
        unitsEN: 'Same unit as measurement (e.g. ± 0.5 s)',
        unitsRU: 'Та же единица измерения (например, ± 0.5 с)',
        conversionNoteEN:
          'Smaller range among repeat readings indicates higher precision (less random scatter).',
        conversionNoteRU:
          'Чем меньше размах между повторами, тем выше прецизионность (кучность) эксперимента.',
      },
      {
        nameEN: 'Standard Metric Conversions in Lab Work',
        nameRU: 'Стандартные переводы единиц в лаборатории',
        equation: '1 m = 100 cm = 1,000 mm   |   1 kg = 1,000 g   |   1 L = 1,000 cm³ (ml)',
        unitsEN: 'SI base units: metres (m), kilograms (kg), seconds (s)',
        unitsRU: 'Основные единицы СИ: метры (м), килограммы (кг), секунды (с)',
      },
    ],
    workedExamples: [
      {
        titleEN: 'Worked Example 1: Filtering Anomalies & Finding the Mean',
        titleRU: 'Пример 1: Исключение аномалии и расчёт среднего времени',
        problemEN:
          'A student times how long it takes 100 cm³ of water to boil using a blue Bunsen flame across four repeat trials: 142 s, 145 s, 198 s, and 141 s. Calculate the valid mean boiling time.',
        problemRU:
          'Ученик четыре раза замерил время закипания 100 см³ воды на синем пламени: 142 с, 145 с, 198 с и 141 с. Вычислите корректное среднее время.',
        steps: [
          {
            labelEN: 'Step 1 — Inspect for anomalies',
            labelRU: 'Шаг 1 — Поиск аномалии',
            detailEN:
              'Compare the four readings: 142 s, 145 s, and 141 s are clustered within 4 s, whereas 198 s is over 50 s slower. Circle 198 s as an anomalous result.',
            detailRU:
              'Сравним замеры: 142 с, 145 с и 141 с близки друг к другу, а 198 с отличается более чем на 50 с. Обводим 198 с как аномалию.',
          },
          {
            labelEN: 'Step 2 — Sum valid trials',
            labelRU: 'Шаг 2 — Сложение верных замеров',
            detailEN: '142 + 145 + 141 = 428 s (using only the 3 valid trials).',
            detailRU: '142 + 145 + 141 = 428 с (берём только 3 корректных замера).',
          },
          {
            labelEN: 'Step 3 — Divide by valid count',
            labelRU: 'Шаг 3 — Деление на количество верных замеров',
            detailEN: 'Mean = 428 ÷ 3 = 142.67 s → rounded to nearest whole second = 143 s.',
            detailRU: 'Среднее = 428 ÷ 3 = 142.67 с → округляем до целых = 143 с.',
          },
        ],
        answerEN: 'Valid Mean = 143 s (with 198 s excluded as anomalous)',
        answerRU: 'Корректное среднее = 143 с (значение 198 с исключено как аномалия)',
      },
      {
        titleEN: 'Worked Example 2: Calculating Range & Volume Conversion',
        titleRU: 'Пример 2: Расчёт разброса (Range) и перевод объёма',
        problemEN:
          'Three students measure the height a rubber ball bounces when dropped from 1.0 m: 64 cm, 68 cm, and 62 cm. Convert the drop height into cm and find the range and uncertainty of the bounce heights.',
        problemRU:
          'Трое учеников измерили высоту отскока мяча при падении с 1.0 м: 64 см, 68 см и 62 см. Переведите высоту сброса в см и найдите размах и погрешность.',
        steps: [
          {
            labelEN: 'Step 1 — Convert metres to cm',
            labelRU: 'Шаг 1 — Перевод метров в сантиметры',
            detailEN: '1.0 m × 100 = 100 cm.',
            detailRU: '1.0 м × 100 = 100 см.',
          },
          {
            labelEN: 'Step 2 — Find Range',
            labelRU: 'Шаг 2 — Нахождение размаха (Range)',
            detailEN: 'Range = Maximum − Minimum = 68 cm − 62 cm = 6 cm.',
            detailRU: 'Размах = Максимум − Минимум = 68 см − 62 см = 6 см.',
          },
          {
            labelEN: 'Step 3 — Calculate Uncertainty',
            labelRU: 'Шаг 3 — Оценка погрешности',
            detailEN: 'Uncertainty = ± (Range ÷ 2) = ± (6 ÷ 2) = ± 3 cm.',
            detailRU: 'Погрешность = ± (Размах ÷ 2) = ± (6 ÷ 2) = ± 3 см.',
          },
        ],
        answerEN: 'Drop height = 100 cm; Mean = 64.7 cm ± 3 cm (Range = 6 cm)',
        answerRU: 'Высота сброса = 100 см; Среднее = 64.7 см ± 3 см (Размах = 6 см)',
      },
    ],
  },
  practical: {
    titleEN: 'Investigating Heating Efficiency: Yellow vs. Blue Bunsen Flame',
    titleRU: 'Лабораторная работа: Сравнение нагрева жёлтым и синим пламенем',
    aimEN:
      'To investigate how the air-hole position (flame type) on a Bunsen burner affects the temperature rise of 100 cm³ of water over 5 minutes.',
    aimRU:
      'Исследовать, как положение воздушного кольца горелки Бунзена (тип пламени) влияет на рост температуры 100 см³ воды за 5 минут.',
    apparatus: [
      {en: 'Bunsen burner & heatproof mat', ru: 'Горелка Бунзена и термостойкий коврик'},
      {en: 'Tripod and wire gauze', ru: 'Треножник и асбестовая/проволочная сетка'},
      {en: '250 cm³ borosilicate glass beaker', ru: 'Термостойкий стакан 250 см³'},
      {en: '100 cm³ measuring cylinder', ru: 'Мерный цилиндр на 100 см³'},
      {en: 'Digital thermometer (−10 °C to 110 °C) & stopwatch', ru: 'Цифровой термометр и секундомер'},
      {en: 'Safety goggles & splint for lighting', ru: 'Защитные очки и лучина для поджига'},
    ],
    methodSteps: [
      {
        en: 'Put on safety goggles, tie back long hair, and place the Bunsen burner on a heatproof mat with the collar closed.',
        ru: 'Наденьте защитные очки, уберите длинные волосы и поставьте горелку на термостойкий коврик с закрытым воздушным отверстием.',
      },
      {
        en: 'Use a measuring cylinder to pour exactly 100 cm³ of cold tap water into the glass beaker and record the starting temperature (0 min).',
        ru: 'Отмерьте мерным цилиндром ровно 100 см³ холодной воды в стакан и запишите начальную температуру (0 мин).',
      },
      {
        en: 'Light the burner with a splint, place the beaker on the tripod and gauze over the yellow safety flame (air hole closed), and start the stopwatch.',
        ru: 'Зажгите горелку, поставьте стакан на треножник с сеткой над жёлтым пламенем (отверстие закрыто) и запустите секундомер.',
      },
      {
        en: 'Record the water temperature every 60 seconds for 5 minutes while gently stirring before each reading.',
        ru: 'Записывайте температуру воды каждые 60 секунд в течение 5 минут, аккуратно перемешивая воду перед замером.',
      },
      {
        en: 'Repeat the exact experiment using a fresh 100 cm³ of water at the same starting temperature, this time with the air hole fully open (roaring blue flame).',
        ru: 'Повторите опыт со свежими 100 см³ воды той же начальной температуры, но теперь полностью откройте воздушное отверстие (синее пламя).',
      },
    ],
    iv: {
      en: 'Type of Bunsen flame (air hole closed vs. open) & heating time (min)',
      ru: 'Тип пламени (отверстие закрыто или открыто) и время нагрева (мин)',
    },
    dv: {
      en: 'Water temperature (°C)',
      ru: 'Температура воды (°C)',
    },
    cv: [
      {en: 'Volume of water (100 cm³)', ru: 'Объём воды (100 см³)'},
      {en: 'Starting temperature of water (20 °C)', ru: 'Начальная температура воды (20 °C)'},
      {en: 'Gas tap flow setting & beaker size/material', ru: 'Положение газового крана и размер стакана'},
    ],
    safety: [
      {
        en: 'Always wear goggles and stand up during heating so you can step back quickly if water splashes.',
        ru: 'Работайте стоя и в очках, чтобы быстро отступить при выплёскивании горячей воды.',
      },
      {
        en: 'Never touch the hot tripod, gauze, or beaker until cooled for at least 10 minutes on the heatproof mat.',
        ru: 'Не прикасайтесь к горячему треножнику и стакану — дайте им остыть не менее 10 минут.',
      },
    ],
    tableTitleEN: 'Sample Practical Results: Temperature Rise of 100 cm³ Water',
    tableTitleRU: 'Образец таблицы результатов: нагрев 100 см³ воды',
    tableHeaders: [
      {en: 'Time (min)', ru: 'Время (мин)'},
      {en: 'Yellow Flame (°C)', ru: 'Жёлтое пламя (°C)'},
      {en: 'Blue Flame (°C)', ru: 'Синее пламя (°C)'},
    ],
    tableRows: [
      ['0', '20', '20'],
      ['1', '26', '38'],
      ['2', '33', '57'],
      ['3', '39', '75'],
      ['4', '46', '94'],
      ['5', '52', '100'],
    ],
    dataQuestions: [
      {
        id: 'ws1-dq1',
        qEN: 'Which type of graph should you plot for Time (min) vs. Water Temperature (°C), and which variable goes on the x-axis?',
        qRU: 'Какой график нужно построить для времени (мин) и температуры (°C), и какая переменная идёт на ось X?',
        options: [
          {en: 'A line graph with Time (min) on the x-axis because both variables are continuous numbers', ru: 'Линейный график с временем (мин) на оси X, так как обе величины непрерывные числа'},
          {en: 'A bar chart with Water Temperature on the x-axis', ru: 'Столбчатую диаграмму с температурой на оси X'},
          {en: 'A pie chart showing total minutes', ru: 'Круговую диаграмму'},
        ],
        correct: 0,
        expEN: 'Continuous numerical data always requires a line graph, and the Independent Variable (Time) belongs on the horizontal x-axis.',
        expRU: 'Непрерывные числовые данные изображают линейным графиком, а независимую переменную (время) всегда помещают на ось X.',
      },
      {
        id: 'ws1-dq2',
        qEN: 'Compare the total temperature rise after 4 minutes for the blue flame versus the yellow flame.',
        qRU: 'Сравните общий прирост температуры за 4 минуты для синего и жёлтого пламени.',
        options: [
          {en: 'Blue flame rose by 74 °C (20 → 94 °C), whereas yellow rose by only 26 °C (20 → 46 °C)', ru: 'Синее нагрело на 74 °C (20 → 94 °C), а жёлтое лишь на 26 °C (20 → 46 °C)'},
          {en: 'Both flames raised the temperature by exactly 50 °C', ru: 'Оба пламени нагрели воду ровно на 50 °C'},
          {en: 'The yellow flame heated water 3 times faster', ru: 'Жёлтое пламя грело в 3 раза быстрее'},
        ],
        correct: 0,
        expEN: 'Subtract starting temperature (20 °C) from the 4-minute reading: 94 − 20 = 74 °C (blue) vs 46 − 20 = 26 °C (yellow).',
        expRU: 'Вычтем начальные 20 °C из значения на 4-й минуте: 94 − 20 = 74 °C (синее) и 46 − 20 = 26 °C (жёлтое).',
      },
      {
        id: 'ws1-dq3',
        qEN: 'Why did the blue flame temperature stop rising between 4 and 5 minutes at 100 °C?',
        qRU: 'Почему между 4-й и 5-й минутой температура на синем пламени остановилась на 100 °C?',
        options: [
          {en: 'The water reached its boiling point (100 °C), so added heat changed liquid water into steam', ru: 'Вода достигла точки кипения (100 °C), и тепло пошло на превращение жидкости в пар'},
          {en: 'The Bunsen burner ran out of methane gas', ru: 'В горелке закончился газ'},
          {en: 'The digital thermometer broke at 100 °C', ru: 'Термометр сломался на 100 °C'},
        ],
        correct: 0,
        expEN: 'Pure water boils at 100 °C at standard atmospheric pressure; extra thermal energy breaks forces between liquid particles to form steam.',
        expRU: 'Чистая вода кипит при 100 °C — поступающая энергия тратится на парообразование, поэтому температура не растёт.',
      },
    ],
  },
  glossary: [
    {
      id: 'ws1-g1',
      termEN: 'Independent Variable',
      termRU: 'Независимая переменная',
      partOfSpeech: 'noun',
      definitionEN: 'The single factor that the investigator deliberately changes during an experiment.',
      definitionRU: 'Единственный фактор, который исследователь намеренно изменяет в ходе опыта.',
      contextEN: 'In our dissolving investigation, water temperature is the independent variable plotted along the x-axis.',
      contextRU: 'В нашем опыте с растворением температура воды — это независимая переменная, которую откладывают по оси X.',
    },
    {
      id: 'ws1-g2',
      termEN: 'Dependent Variable',
      termRU: 'Зависимая переменная',
      partOfSpeech: 'noun',
      definitionEN: 'The factor that you measure each time you change the independent variable.',
      definitionRU: 'Величина, которую измеряют в ответ на изменение независимой переменной.',
      contextEN: 'The time taken for the salt to disappear is the dependent variable measured with a stopwatch.',
      contextRU: 'Время до полного исчезновения соли — зависимая переменная, измеряемая секундомером.',
    },
    {
      id: 'ws1-g3',
      termEN: 'Control Variable',
      termRU: 'Контрольная переменная',
      partOfSpeech: 'noun',
      definitionEN: 'A factor kept strictly identical throughout an investigation to ensure a fair test.',
      definitionRU: 'Условие, которое сохраняют неизменным во всех пробах для чистоты эксперимента.',
      contextEN: 'Keeping the volume of water at 100 cm³ was a vital control variable in the heating test.',
      contextRU: 'Поддержание объёма воды ровно 100 см³ было важной контрольной переменной в опыте с нагревом.',
    },
    {
      id: 'ws1-g4',
      termEN: 'Hypothesis',
      termRU: 'Гипотеза',
      partOfSpeech: 'noun',
      definitionEN: 'A testable scientific prediction stating what you expect to happen and explaining why.',
      definitionRU: 'Проверяемое научное предположение о результате опыта и его причине.',
      contextEN: 'My hypothesis is that warmer water dissolves sugar faster because particles collide with more energy.',
      contextRU: 'Моя гипотеза: в тёплой воде сахар растворяется быстрее, так как частицы сталкиваются с большей энергией.',
    },
    {
      id: 'ws1-g5',
      termEN: 'Anomalous Result',
      termRU: 'Аномальный результат (выброс)',
      partOfSpeech: 'noun',
      definitionEN: 'A data reading that does not fit the expected pattern of repeat trials or the trend line.',
      definitionRU: 'Показание, резко отклоняющееся от остальных повторных измерений или общей линии тренда.',
      contextEN: 'Circle the anomalous result of 198 s in pencil and exclude it before calculating the mean.',
      contextRU: 'Обведите аномальный результат 198 с карандашом и исключите его перед вычислением среднего.',
    },
    {
      id: 'ws1-g6',
      termEN: 'Repeatability',
      termRU: 'Повторяемость',
      partOfSpeech: 'noun',
      definitionEN: 'Getting very similar results when the same person repeats the experiment using the same equipment.',
      definitionRU: 'Получение близких значений тем же экспериментатором на том же оборудовании.',
      contextEN: 'Three trials of 21.1 s, 21.3 s, and 21.2 s demonstrate high repeatability.',
      contextRU: 'Три замера 21.1 с, 21.3 с и 21.2 с показывают высокую повторяемость.',
    },
    {
      id: 'ws1-g7',
      termEN: 'Reproducibility',
      termRU: 'Воспроизводимость',
      partOfSpeech: 'noun',
      definitionEN: 'When another scientist or class gets the same conclusion using different apparatus or methods.',
      definitionRU: 'Подтверждение того же вывода другой группой исследователей на другом оборудовании.',
      contextEN: 'Another Year 7 class confirmed our findings using a different brand of thermometer, showing reproducibility.',
      contextRU: 'Другой класс подтвердил наш вывод с другими термометрами — это доказывает воспроизводимость.',
    },
    {
      id: 'ws1-g8',
      termEN: 'Corrosive',
      termRU: 'Едкий (коррозионный)',
      partOfSpeech: 'adjective',
      definitionEN: 'Capable of chemically destroying living tissue, skin, eyes, or metal surfaces on contact.',
      definitionRU: 'Способный химически разрушать кожу, слизистую глаз и металлы при попадании.',
      contextEN: 'The bottle carries a corrosive hazard diamond, so wear safety goggles and rinse spills immediately.',
      contextRU: 'На склянке есть знак «Едкое вещество», поэтому работайте в очках и сразу смывайте капли.',
    },
    {
      id: 'ws1-g9',
      termEN: 'Line of Best Fit',
      termRU: 'Линия тренда (наилучшего соответствия)',
      partOfSpeech: 'noun',
      definitionEN: 'A single straight line or smooth curve drawn evenly through plotted points to show a scientific trend.',
      definitionRU: 'Единая прямая или плавная кривая, отражающая общую зависимость между точками графика.',
      contextEN: 'Do not join the dots with a zigzag; draw a straight line of best fit with a clear ruler.',
      contextRU: 'Не соединяйте точки зигзагом — проведите прямую линию тренда прозрачной линейкой.',
    },
    {
      id: 'ws1-g10',
      termEN: 'Incomplete Combustion',
      termRU: 'Неполное сгорание',
      partOfSpeech: 'noun',
      definitionEN: 'Burning fuel when oxygen supply is limited, creating soot (carbon) and a cooler yellow flame.',
      definitionRU: 'Горение при нехватке кислорода с образованием сажи и более холодного жёлтого пламени.',
      contextEN: 'Closing the Bunsen burner collar restricts air and causes incomplete combustion.',
      contextRU: 'Закрытие кольца горелки перекрывает воздух и вызывает неполное сгорание.',
    },
  ],
  exam: {
    level1: [
      {
        id: 'ws1-l1-1',
        tier: 1,
        marks: 1,
        command: 'Identify',
        qEN: 'Which hazard symbol shows a test tube pouring liquid onto a hand and a metal bar, meaning the chemical destroys skin and materials?',
        qRU: 'Какой знак опасности изображает пробирку, из которой капает жидкость на руку и металл (разрушение кожи и материалов)?',
        options: [
          {en: 'Corrosive', ru: 'Едкое вещество (Corrosive)'},
          {en: 'Oxidising', ru: 'Окислитель (Oxidising)'},
          {en: 'Flammable', ru: 'Огнеопасно (Flammable)'},
          {en: 'Irritant', ru: 'Раздражающее (Irritant)'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Corrosive.',
        markSchemeRU: '1 балл: Corrosive (едкое вещество).',
      },
      {
        id: 'ws1-l1-2',
        tier: 1,
        marks: 2,
        command: 'State',
        qEN: 'State the collar position and flame colour you should use when leaving a Bunsen burner lit on the bench while you fetch glassware.',
        qRU: 'Укажите положение кольца и цвет пламени горелки, если она остаётся включённой на столе, пока вы берёте посуду.',
        options: [
          {en: 'Air hole closed — yellow safety flame so it is clearly visible', ru: 'Воздушное отверстие закрыто — жёлтое безопасное пламя, чтобы его было хорошо видно'},
          {en: 'Air hole fully open — roaring blue flame', ru: 'Воздушное отверстие полностью открыто — синее пламя'},
          {en: 'Air hole half open — invisible purple flame', ru: 'Отверстие открыто наполовину — невидимое пламя'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Air hole closed; 1 mark: yellow safety flame (visible).',
        markSchemeRU: '1 балл: воздушное отверстие закрыто; 1 балл: жёлтое безопасное пламя.',
      },
      {
        id: 'ws1-l1-3',
        tier: 1,
        marks: 1,
        command: 'Identify',
        qEN: 'A student records the favourite sport of 30 classmates (Football, Tennis, Swimming, Rugby). Which type of graph should they draw?',
        qRU: 'Ученик записал любимый вид спорта 30 одноклассников (футбол, теннис, плавание, регби). Какой график нужно построить?',
        options: [
          {en: 'A bar chart (because the independent variable is categoric)', ru: 'Столбчатую диаграмму (так как независимая переменная — категории)'},
          {en: 'A scatter graph with a curved line of best fit', ru: 'Линейный график с плавной кривой'},
          {en: 'A heating curve', ru: 'Кривую нагревания'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Bar chart — sports are discrete categories.',
        markSchemeRU: '1 балл: столбчатая диаграмма — виды спорта являются дискретными категориями.',
      },
    ],
    level2: [
      {
        id: 'ws1-l2-1',
        tier: 2,
        marks: 3,
        command: 'Calculate',
        qEN: 'A student measures the reaction time of a fizzing tablet in acid across 4 trials: 34 s, 36 s, 58 s, and 35 s. Identify the anomaly and calculate the valid mean.',
        qRU: 'Ученик замерил время реакции шипучей таблетки в кислоте 4 раза: 34 с, 36 с, 58 с и 35 с. Найдите аномалию и вычислите верное среднее.',
        options: [
          {en: 'Anomaly = 58 s; Valid mean = (34 + 36 + 35) ÷ 3 = 35 s', ru: 'Аномалия = 58 с; Среднее = (34 + 36 + 35) ÷ 3 = 35 с'},
          {en: 'No anomaly; Mean = (34 + 36 + 58 + 35) ÷ 4 = 40.75 s', ru: 'Аномалий нет; Среднее = 40.75 с'},
          {en: 'Anomaly = 34 s; Valid mean = 43 s', ru: 'Аномалия = 34 с; Среднее = 43 с'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Identify 58 s as anomalous; 1 mark: sum 105 ÷ 3; 1 mark: 35 s.',
        markSchemeRU: '1 балл: 58 с — аномалия; 1 балл: 105 ÷ 3; 1 балл: ответ 35 с.',
      },
      {
        id: 'ws1-l2-2',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'Explain why an oxidising chemical symbol (flame over a circle) is dangerous near wood or paper even though oxidisers do not burn by themselves.',
        qRU: 'Объясните, почему окислитель (знак «пламя над кругом») опасен рядом с деревом или бумагой, даже если сам он не горит.',
        options: [
          {en: 'Oxidisers release extra oxygen gas, causing nearby flammable materials to ignite easily and burn much more fiercely', ru: 'Окислители выделяют дополнительный кислород, из-за чего бумага и дерево легко загораются и горят намного сильнее'},
          {en: 'Oxidisers freeze water inside fire extinguishers', ru: 'Окислители замораживают воду в огнетушителях'},
          {en: 'Oxidisers turn paper into solid metal', ru: 'Окислители превращают бумагу в металл'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Releases oxygen; 1 mark: fuels/wood need oxygen for combustion; 1 mark: intensifies fire.',
        markSchemeRU: '1 балл: выделяет кислород; 1 балл: кислород нужен для горения; 1 балл: резко усиливает огонь.',
      },
    ],
    level3: {
      id: 'ws1-l3-1',
      marks: 6,
      command: 'Plan / Design (6 Marks)',
      promptEN:
        'A student wants to investigate how the temperature of water (20 °C, 30 °C, 40 °C, 50 °C, 60 °C) affects the time taken for 5 g of sugar to dissolve completely. Plan a safe, fair investigation and explain how the data should be processed and plotted.',
      promptRU:
        'Ученик хочет исследовать, как температура воды (20, 30, 40, 50, 60 °C) влияет на время полного растворения 5 г сахара. Составьте план безопасного честного эксперимента и объясните, как обработать и построить график по полученным данным.',
      guidanceEN:
        'To earn all 6 marks (Band 3), include: IV, DV, at least 2 Control Variables, step-by-step method with repeats, safety check, and graph type + axes.',
      guidanceRU:
        'Для получения всех 6 баллов укажите: IV, DV, минимум 2 контрольные переменные, пошаговую методику с повторами, технику безопасности и тип графика с осями.',
      rubricPoints: [
        {
          id: 'r1',
          pointEN: 'Correctly identifies Independent Variable = water temperature (°C).',
          pointRU: 'Верно указана независимая переменная = температура воды (°C).',
        },
        {
          id: 'r2',
          pointEN: 'Correctly identifies Dependent Variable = time taken for sugar to dissolve (s) using a stopwatch.',
          pointRU: 'Верно указана зависимая переменная = время растворения сахара (с) по секундомеру.',
        },
        {
          id: 'r3',
          pointEN: 'Lists at least TWO Control Variables (e.g. volume of water e.g. 100 cm³, mass/grain size of sugar 5 g, same stirring rate).',
          pointRU: 'Названы минимум ДВЕ контрольные переменные (объём воды, масса/размер кристаллов сахара, скорость помешивания).',
        },
        {
          id: 'r4',
          pointEN: 'Includes repeating each temperature 3 times to spot anomalies and calculate a mean.',
          pointRU: 'Указано повторение каждого опыта 3 раза для поиска аномалий и расчёта среднего.',
        },
        {
          id: 'r5',
          pointEN: 'Includes a valid safety precaution (e.g. wearing goggles, handling 60 °C hot beakers carefully or standing up).',
          pointRU: 'Указано правило безопасности (очки, осторожность с горячей водой 60 °C, работа стоя).',
        },
        {
          id: 'r6',
          pointEN: 'States plotting a line graph with Temperature (°C) on x-axis and Mean Time (s) on y-axis with a smooth line of best fit.',
          pointRU: 'Указан линейный график: температура (°C) по оси X, среднее время (с) по оси Y и плавная линия тренда.',
        },
      ],
      modelAnswerEN:
        'In this investigation, the independent variable is the water temperature (20 °C to 60 °C) and the dependent variable is the time taken for 5 g of sugar to dissolve completely, measured in seconds using a stopwatch. To make it a fair test, control variables must stay identical: use 100 cm³ of water measured with a measuring cylinder, 5.0 g of the same sugar on a digital balance, and stir at a steady rate with a glass rod. Measure 100 cm³ of 20 °C water into a beaker, add 5 g of sugar, start the stopwatch, and record the time when no crystals remain. Repeat twice more at 20 °C, then test 30 °C, 40 °C, 50 °C, and 60 °C using a water bath. Wear safety goggles and stand while handling hot 60 °C beakers to avoid scalds. After excluding any anomalous times, calculate the mean for each temperature and plot a line graph with temperature (°C) on the x-axis, mean dissolving time (s) on the y-axis, and a smooth curve of best fit.',
      modelAnswerRU:
        'В данном исследовании независимой переменной является температура воды (20–60 °C), а зависимой — время полного растворения 5 г сахара в секундах по секундомеру. Чтобы эксперимент был честным, нужно фиксировать контрольные переменные: объём воды (100 см³ мерным цилиндром), массу и тип сахара (5.0 г на электронных весах) и одинаковую скорость перемешивания стеклянной палочкой. Налейте 100 см³ воды при 20 °C в стакан, всыпьте 5 г сахара и засеките время до исчезновения кристаллов. Повторите опыт ещё дважды при 20 °C, затем проведите серии при 30, 40, 50 и 60 °C. Работайте стоя и в очках, соблюдая осторожность с горячей водой 60 °C. Исключив возможные аномалии, вычислите среднее время для каждой температуры и постройте линейный график: температура (°C) по оси X, среднее время (с) по оси Y с плавной кривой тренда.',
    },
  },
};
