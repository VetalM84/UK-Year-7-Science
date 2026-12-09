import {TextbookUnit} from '../types/textbook';

export const UNIT_B4: TextbookUnit = {
  id: 'b4',
  code: 'Unit B4',
  term: 'Term 3',
  weeks: 'Weeks 25–27',
  subject: 'Biology',
  titleEN: 'Ecosystems, Bioaccumulation & Variation',
  titleRU: 'Экосистемы, биоаккумуляция и изменчивость',
  subtitleEN:
    'Producers, consumers, decomposers, food webs and interdependence, pyramids of numbers vs. biomass, bioaccumulation, continuous vs. discontinuous variation, and adaptations.',
  subtitleRU:
    'Продуценты, консументы и редуценты, пищевые сети, пирамиды численности и биомассы, биоаккумуляция, непрерывная и прерывистая изменчивость, адаптации.',
  isPopulated: true,
  concepts: {
    paragraphs: [
      {
        headingEN: '1. Feeding Relationships: Food Chains, Food Webs & Interdependence',
        headingRU: '1. Пищевые цепи, сети и взаимозависимость организмов в экосистеме',
        bodyEN:
          'An ecosystem is a biological community of living organisms interacting with their physical habitat (soil, water, sunlight, temperature). Almost all life on Earth starts with producers—green plants and algae that capture sunlight energy by photosynthesis to make glucose. Animals cannot photosynthesise, so they are consumers: primary consumers (herbivores) eat producers; secondary consumers eat primary consumers; and tertiary consumers (often apex predators) eat secondary consumers. When any organism dies or excretes waste, decomposers (fungi and bacteria) break down dead organic matter, returning mineral nitrates and carbon dioxide back into the soil and air. Arrows in a food chain (e.g., Grass → Rabbit → Fox) ALWAYS point in the direction of ENERGY FLOW—meaning "is eaten by"! Real habitats contain many interconnected chains called a food web. Because species rely on one another for food, shelter, and pollination (interdependence), removing just one species triggers ripple effects: if a disease wipes out rabbits, grass grows taller while foxes starve or switch to hunting more field mice, causing mouse numbers to crash too!',
        bodyRU:
          'Экосистема — это сообщество живых организмов, взаимодействующих со средой обитания (почвой, водой, светом, температурой). Почти все пищевые цепи начинаются с продуцентов — зелёных растений и водорослей, преобразующих энергию Солнца в глюкозу при фотосинтезе. Животные являются консументами: первичные консументы (травоядные) едят растения, вторичные — поедают травоядных, а третичные (часто высшие хищники) охотятся на вторичных. Когда организмы погибают, редуценты (бактерии и грибы) разлагают останки и возвращают минеральные соли в почву. Стрелки в пищевой цепи (Трава → Заяц → Лиса) ВСЕГДА показывают НАПРАВЛЕНИЕ ПЕРЕДАЧИ ЭНЕРГИИ («кого кто ест»)! В природе цепи переплетаются в пищевые сети (food webs). Из-за взаимозависимости (interdependence) исчезновение одного вида вызывает каскад: гибель зайцев приведёт к разрастанию травы и заставит лис активнее охотиться на мышей, резко снижая и их численность.',
        exampleEN:
          'Real-world example: Reintroducing grey wolves to Yellowstone Park reduced overgrazing by elk, allowing riverside willow trees, beavers, and songbirds to recover.',
        exampleRU:
          'Пример из жизни: возвращение волков в Йеллоустонский парк остановило чрезмерное выедание растительности оленями, благодаря чему вдоль рек восстановились ивы, бобры и певчие птицы.',
      },
      {
        headingEN: '2. Pyramids of Numbers vs. Pyramids of Biomass & Bioaccumulation',
        headingRU: '2. Пирамиды численности и биомассы и накопление ядов (биоаккумуляция)',
        bodyEN:
          'We can draw horizontal bar diagrams representing each feeding (trophic) level in a food chain. A pyramid of numbers counts how many individual organisms exist at each level: usually wide at the bottom (thousands of grass blades → 20 rabbits → 2 foxes), EXCEPT when one giant organism feeds thousands of tiny ones—like 1 single oak tree supporting 5,000 caterpillars and 40 blue tits, creating an awkward inverted-bottom shape! By contrast, a pyramid of biomass plots the total dry mass of living material at every level. Because ~90% of energy is lost at every step (through respiration heat, movement, and undigested waste), biomass ALWAYS shrinks from bottom to top, forming a true upright pyramid! This energy transfer explains a dangerous environmental problem called bioaccumulation: persistent synthetic chemicals like DDT pesticide or mercury do NOT break down inside bodies. One caterpillar eats tiny doses on leaves, a blue tit eats hundreds of caterpillars, and a sparrowhawk eats dozens of blue tits—so the toxin concentration magnifies dramatically up the chain until top predators suffer poisoned eggshells or death.',
        bodyRU:
          'Трофические уровни изображают диаграммами-пирамидами. Пирамида численности показывает количество особей на каждом уровне: обычно основание широкое, но если одно гигантское дерево (1 дуб) кормит 5 000 гусениц и 40 синиц, пирамида получается «перевёрнутой» у основания. Поэтому экологи предпочитают пирамиду биомассы (суммарная сухая масса организмов на уровне). Так как при переходе на следующий уровень около 90% энергии теряется на движение, дыхание и отходы, пирамида биомассы ВСЕГДА сужается к вершине! С этой особенностью связана опасность биоаккумуляции: стойкие яды (пестицид ДДТ, ртуть) не выводятся из организма. Гусеница накапливает следовые дозы с листьев, синица съедает сотни гусениц, а ястреб съедает десятки синиц — в итоге концентрация яда у высшего хищника возрастает в тысячи раз и становится смертельной.',
        exampleEN:
          'Real-world example: In the 1960s, peregrine falcon populations collapsed across Britain because DDT sprayed on farmland bioaccumulated up the food chain, making falcon eggshells paper-thin so they cracked under brooding parents.',
        exampleRU:
          'Пример из жизни: в 1960-х годах в Британии резко упала численность соколов-сапсанов: пестицид ДДТ накапливался по пищевой цепи, делая скорлупу яиц хищников слишком хрупкой.',
      },
      {
        headingEN: '3. Continuous vs. Discontinuous Variation (Inherited & Environmental)',
        headingRU: '3. Непрерывная и прерывистая изменчивость (наследственная и средовая)',
        bodyEN:
          'Differences between individuals of the same species are called variation. Scientists classify variation by two causes: inherited (genetic) variation passed from parents in DNA (such as natural eye colour, blood group, or earlobe attachment) and environmental variation shaped by surroundings and lifestyle (such as scars, dyed hair, language spoken, or sun-tanning). Many features like human height and body mass depend on BOTH genes and environment (nutrition). When measuring variation across a population, data splits into two patterns. Discontinuous variation falls into distinct, separate categories with no in-between values (like ABO blood groups: A, B, AB, or O, or tongue-rolling), plotted on a BAR CHART with gaps between bars. Continuous variation covers any numerical value across an unbroken range (such as height in cm, hand span, or leaf length), plotted on a HISTOGRAM or line curve that usually produces a symmetrical bell-shaped normal distribution around the mean.',
        bodyRU:
          'Различия между особями одного вида называют изменчивостью (variation). Она бывает наследственной (генетической — группа крови, цвет глаз) и средовой (приобретённой под влиянием среды — шрамы, загар, родной язык). Многие признаки (например, рост и вес) зависят от сочетания генов и питания. По характеру данных выделяют два типа изменчивости. Прерывистая (дискретная) изменчивость делится на чёткие отдельные категории без промежуточных вариантов (группы крови A, B, AB, O) и строится на столбчатой диаграмме (bar chart) с промежутками. Непрерывная изменчивость может принимать любые числовые значения внутри диапазона (рост в см, длина листьев, размах руки) и образует на гистограмме плавную колоколообразную кривую нормального распределения.',
        exampleEN:
          'Real-world example: In a Year 7 class, students’ ABO blood groups fit strictly into 4 bars (discontinuous), whereas their heights range smoothly from 138 cm to 171 cm (continuous).',
        exampleRU:
          'Пример из жизни: группы крови учеников 7 класса делятся строго на 4 отдельных столбца (прерывистая изменчивость), а рост плавно распределяется от 138 до 171 см (непрерывная).',
      },
      {
        headingEN: '4. Structural & Behavioural Adaptations for Habitat Survival',
        headingRU: '4. Структурные и поведенческие адаптации к условиям среды',
        bodyEN:
          'Why can a camel cross scorching deserts while a polar bear hunts across frozen Arctic sea ice? Because organisms possess adaptations—inherited features that increase survival and reproduction chances in a specific habitat. Structural adaptations are physical body traits: a polar bear has thick insulating white fur (camouflage), a thick layer of fat (blubber), and wide furry paws that increase surface area to reduce pressure on snow (like snowshoes); a desert cactus has tiny spines instead of wide leaves to slash water evaporation, a thick waxy cuticle, and deep/widespread roots. Behavioural adaptations are actions an organism performs: meerkats dig cool burrows to shelter from midday desert sun, swallows migrate thousands of miles south for winter food, and hedgehogs hibernate to conserve energy during freezing months. Species also compete intensely—animals compete for food, water, territory, and mates, while plants compete for sunlight, water, soil mineral ions, and root space.',
        bodyRU:
          'Почему верблюд выживает в жаркой пустыне, а белый медведь — на арктических льдах? Организмы обладают адаптациями — унаследованными признаками, повышающими шансы выжить и оставить потомство. Структурные адаптации — это особенности строения тела: белый медведь имеет густой белый мех (маскировка), толстый слой подкожного жира (теплоизоляция) и широкие лапы, снижающие давление на снег; пустынный кактус заменил листья колючками для экономии воды, покрыт восковым налётом и имеет мощную корневую систему. Поведенческие адаптации — это действия: сурикаты прячутся в норы от полуденного зноя, ласточки мигрируют на юг на зиму, а ежи впадают в спячку для экономии энергии. Внутри экосистемы животные конкурируют за пищу, воду, территорию и партнёров, а растения — за свет, воду, минералы и место.',
        exampleEN:
          'Real-world example: Arctic foxes have tiny rounded ears to cut heat loss (small surface-area-to-volume ratio), while desert fennec foxes have huge thin ears packed with blood vessels to radiate excess body heat.',
        exampleRU:
          'Пример из жизни: у песца маленькие уши для сохранения тепла, а у пустынной лисицы фенека — огромные тонкие уши, работающие как радиатор охлаждения.',
      },
    ],
    misconception: {
      wrongIdeaEN:
        'Students often draw food chain arrows backwards ("fox → rabbit" meaning "fox eats rabbit") AND think a pyramid of biomass can have a tiny bottom bar just like a pyramid of numbers for an oak tree.',
      wrongIdeaRU:
        'Ученики часто ставят стрелки в пищевой цепи наоборот («лиса → заяц», имея в виду «лиса ест зайца») и считают, что пирамида биомассы тоже может быть узкой внизу, как в случае с одним дубом.',
      correctionEN:
        'Food chain arrows ALWAYS show ENERGY FLOW ("Rabbit → Fox" means energy passes from rabbit INTO fox when eaten). And while 1 oak tree makes a tiny bottom bar on a pyramid of NUMBERS, that single oak has massive dry wood/leaf mass (~2,000 kg vs 5 kg of caterpillars)—so a pyramid of BIOMASS ALWAYS stays pyramid-shaped!',
      correctionRU:
        'Стрелка ВСЕГДА указывает направление ПОТОКА ЭНЕРГИИ («Заяц → Лиса» = энергия переходит к лисе). И хотя 1 дуб в пирамиде ЧИСЛЕННОСТИ выглядит узким, его сухая биомасса (~2 000 кг против 5 кг гусениц) огромна — поэтому пирамида БИОМАССЫ всегда расширяется книзу!',
    },
  },
  formulas: {
    cards: [
      {
        nameEN: 'Ecological Sampling: Estimating Total Population (Quadrats)',
        nameRU: 'Оценка численности популяции методом квадратных рамок (квадратов)',
        equation: 'Estimated Total = Mean Count per Quadrat × (Total Field Area ÷ Quadrat Area)',
        unitsEN: 'Areas in m²   |   Mean = Total organisms counted ÷ Number of quadrats',
        unitsRU: 'Площадь в м²   |   Среднее = Сумма особей ÷ Число забросов рамки',
        conversionNoteEN:
          'Note: A standard 0.5 m × 0.5 m school quadrat has an area of 0.25 m² (so 4 quadrats fit inside 1 m²!).',
        conversionNoteRU:
          'Подсказка: рамка 0.5 м × 0.5 м имеет площадь 0.25 м² (в 1 м² помещается ровно 4 таких квадрата!).',
      },
      {
        nameEN: 'Trophic Biomass Transfer Efficiency (%)',
        nameRU: 'Эффективность передачи биомассы между уровнями (%)',
        equation: 'Efficiency (%) = (Biomass at Higher Level ÷ Biomass at Lower Level) × 100%',
        unitsEN: 'Dry biomass measured in kg or g   |   Usually ≈ 5–15% (~10% rule)',
        unitsRU: 'Сухая биомасса в кг или г   |   Обычно около 10%',
      },
      {
        nameEN: 'Bioaccumulation Multiplier Factor',
        nameRU: 'Кратность накопления токсина (биоаккумуляция)',
        equation: 'Magnification = Concentration in Predator ÷ Concentration in Producer',
        unitsEN: 'Toxin concentration in parts per million (ppm) or mg/kg',
        unitsRU: 'Концентрация токсина в ppm или мг/кг',
      },
    ],
    workedExamples: [
      {
        titleEN: 'Worked Example 1: Estimating Daisy Population Using Random Quadrats',
        titleRU: 'Пример 1: Оценка числа маргариток на школьном газоне с помощью рамок',
        problemEN:
          'Students place a 0.25 m² quadrat randomly 10 times on a rectangular 20 m × 15 m school playing field and count 45 daisies in total. Estimate the total number of daisies on the entire field.',
        problemRU:
          'Школьники случайно бросили рамку площадью 0.25 м² 10 раз на газон размером 20 м × 15 м и насчитали всего 45 маргариток. Оцените общее число маргариток на всём поле.',
        steps: [
          {
            labelEN: 'Step 1 — Calculate mean daisies per 0.25 m² quadrat',
            labelRU: 'Шаг 1 — Среднее число цветов в одной рамке 0.25 м²',
            detailEN: 'Mean = 45 ÷ 10 = 4.5 daisies per 0.25 m² (so 4.5 × 4 = 18 daisies per 1 m²).',
            detailRU: 'Среднее = 45 ÷ 10 = 4.5 на 0.25 м² (или 4.5 × 4 = 18 цветков на 1 м²).',
          },
          {
            labelEN: 'Step 2 — Multiply by total field area (300 m²)',
            labelRU: 'Шаг 2 — Умножьте на общую площадь газона (300 м²)',
            detailEN: 'Field Area = 20 m × 15 m = 300 m². Total = 18 × 300 = 5,400 daisies.',
            detailRU: 'Площадь поля = 20 × 15 = 300 м². Всего = 18 × 300 = 5 400 маргариток.',
          },
        ],
        answerEN: 'Estimated field population = 5,400 daisies',
        answerRU: 'Оценка численности на поле = 5 400 маргариток',
      },
      {
        titleEN: 'Worked Example 2: Biomass Transfer Efficiency Across a Food Chain',
        titleRU: 'Пример 2: Процент передачи биомассы от травы к зайцам',
        problemEN:
          'In a meadow ecosystem, clover plants contain 4,800 kg of dry biomass, supporting 576 kg of primary consumer rabbits. Calculate the percentage of biomass transferred from clover to rabbits.',
        problemRU:
          'На лугу биомасса клевера составляет 4 800 кг, а зайцев — 576 кг. Вычислите процент биомассы, перешедший от растений к зайцам.',
        steps: [
          {
            labelEN: 'Step 1 — Divide consumer biomass by producer biomass',
            labelRU: 'Шаг 1 — Разделите биомассу консумента на биомассу продуцента',
            detailEN: 'Ratio = 576 ÷ 4,800 = 0.12.',
            detailRU: 'Доля = 576 ÷ 4 800 = 0.12.',
          },
          {
            labelEN: 'Step 2 — Convert to percentage',
            labelRU: 'Шаг 2 — Переведите в проценты',
            detailEN: '0.12 × 100% = 12% (88% lost via respiration, movement & faeces).',
            detailRU: '0.12 × 100% = 12% (88% потеряно на дыхание, движение и отходы).',
          },
        ],
        answerEN: 'Biomass transfer efficiency = 12%',
        answerRU: 'Эффективность передачи биомассы = 12%',
      },
    ],
  },
  practical: {
    titleEN: 'Fieldwork Ecology: Measuring Daisy Density & Plant Variation Using Random Quadrats',
    titleRU: 'Полевая работа: Оценка численности растений и их изменчивости с помощью квадратов',
    aimEN:
      'To use unbiased random quadrat sampling to compare daisy population density and leaf-length variation between a sunny open lawn and a shaded woodland border.',
    aimRU:
      'Сравнить плотность популяции маргариток и длину их листьев на солнечной поляне и в тенистой опушке методом случайных квадратных рамок.',
    apparatus: [
      {en: '0.5 m × 0.5 m (0.25 m²) metal sampling quadrat', ru: 'Металлическая рамка-квадрат 0.5 м × 0.5 м (0.25 м²)'},
      {en: 'Two 20 m tape measures & random number generator sheet (coordinates)', ru: 'Две рулетки по 20 м и таблица случайных чисел для координат'},
      {en: '15 cm clear plastic ruler (for continuous leaf length variation)', ru: 'Линейка 15 см для измерения длины листьев'},
    ],
    methodSteps: [
      {
        en: 'Lay out two 20 m tape measures at right angles (forming an X and Y grid) across a 10 m × 10 m area of the sunny open lawn.',
        ru: 'Разложите две рулетки под прямым углом (оси X и Y) на участке 10 м × 10 м солнечного газона.',
      },
      {
        en: 'Use random coordinate pairs (never throw quadrats carelessly or aim at pretty flowers!) to place the 0.25 m² quadrat at 10 unbiased locations.',
        ru: 'По случайным координатам (не выбирая места глазами!) уложите рамку 0.25 м² в 10 точках участка.',
      },
      {
        en: 'Count all rooted daisy plants inside each quadrat (agree a rule for edge plants, e.g. count only if >50% inside) and measure 1 mature leaf length (mm) per quadrat.',
        ru: 'Подсчитайте маргаритки внутри каждой рамки по единому правилу и измерьте длину 1 зрелого листа (мм).',
      },
      {
        en: 'Repeat the exact same 10-quadrat random sampling protocol inside the 10 m × 10 m shaded tree border and calculate means.',
        ru: 'Повторите точно такой же отбор из 10 случайных рамок в тенистой зоне под деревьями и сравните средние значения.',
      },
    ],
    iv: {en: 'Light condition / Habitat zone (Sunny open lawn vs. Shaded border)', ru: 'Условие освещения / Участок (солнечный луг против тени)'},
    dv: {en: 'Mean number of daisies per quadrat & leaf length (mm)', ru: 'Среднее число маргариток на рамку и длина листа (мм)'},
    cv: [
      {en: 'Quadrat size (0.25 m²) & number of random samples (10 per site)', ru: 'Размер рамки (0.25 м²) и число проб (10 на участок)'},
      {en: 'Same counting rule for plants touching the quadrat border & same date/season', ru: 'Единое правило учёта граничных растений и один день наблюдений'},
    ],
    safety: [
      {
        en: 'Check ground for stinging nettles, thorns, or broken glass before kneeling; wash hands thoroughly with soap after fieldwork.',
        ru: 'Проверьте траву на наличие крапивы и битого стекла; после полевых замеров тщательно вымойте руки с мылом.',
      },
    ],
    tableTitleEN: 'Sample Quadrat Ecology Data (10 Quadrats per Habitat, 0.25 m² each)',
    tableTitleRU: 'Образец полевых данных (10 рамок по 0.25 м² на зону)',
    tableHeaders: [
      {en: 'Habitat Zone', ru: 'Зона обитания'},
      {en: 'Total Daisies in 10 Quadrats', ru: 'Всего в 10 рамках'},
      {en: 'Mean per Quadrat (0.25 m²)', ru: 'Среднее в рамке'},
      {en: 'Estimated Density (/m²)', ru: 'Плотность (/м²)'},
      {en: 'Mean Leaf Length (mm)', ru: 'Средняя длина листа (мм)'},
    ],
    tableRows: [
      ['Sunny Open Lawn', '90', '9.0', '36.0', '28'],
      ['Shaded Tree Border', '15', '1.5', '6.0', '44'],
    ],
    dataQuestions: [
      {
        id: 'b4-dq1',
        qEN: 'Why MUST ecologists use random coordinates instead of simply choosing spots with lots of daisies or throwing quadrats with eyes closed?',
        qRU: 'Почему экологи обязаны использовать случайные координаты вместо выбора красивых мест или бросков наугад?',
        options: [
          {en: 'To eliminate human bias so the sample truly represents the whole habitat', ru: 'Чтобы исключить предвзятость человека и получить достоверную картину для всего участка'},
          {en: 'To guarantee finding the largest number of daisies', ru: 'Чтобы гарантированно найти максимум цветов'},
          {en: 'Because quadrats break if thrown onto grass', ru: 'Потому что рамки ломаются при броске'},
        ],
        correct: 0,
        expEN: 'People subconsciously favour spots with bright flowers; random coordinates avoid sampling bias.',
        expRU: 'Человек подсознательно выбирает скопления цветов; случайные координаты гарантируют объективность выборки.',
      },
      {
        id: 'b4-dq2',
        qEN: 'From the table, why do daisies grow six times denser in the sun yet have longer leaves in the shade?',
        qRU: 'Почему в солнечной зоне маргариток в 6 раз больше, но в тени у них более длинные листья?',
        options: [
          {en: 'More sunlight supports faster photosynthesis & flowering in the open, while shaded plants grow larger leaves to capture scarce light', ru: 'Обилие света на солнце ускоряет фотосинтез и рост популяции, а в тени растения отращивают более крупные листья для улавливания редких лучей'},
          {en: 'Shaded daisies carry out respiration without sunlight', ru: 'Теневые маргаритки обходятся без фотосинтеза'},
          {en: 'Leaf length is a discontinuous trait', ru: 'Длина листа — прерывистый признак'},
        ],
        correct: 0,
        expEN: 'Sunlight powers photosynthesis (boosting survival/reproduction), while wider/longer shade leaves are an environmental adaptation to harvest more photons.',
        expRU: 'Свет даёт энергию для роста численности, а удлинённые листья в тени помогают поймать больше рассеянного света.',
      },
    ],
  },
  glossary: [
    {
      id: 'b4-g1',
      termEN: 'Producer',
      termRU: 'Продуцент (производитель)',
      partOfSpeech: 'noun',
      definitionEN: 'A green plant or alga that makes its own organic food (glucose) using sunlight energy via photosynthesis.',
      definitionRU: 'Зелёное растение или водоросль, самостоятельно создающее органическую пищу (глюкозу) при фотосинтезе.',
      contextEN: 'Phytoplankton act as the primary producers at the base of almost every marine food web.',
      contextRU: 'Фитопланктон служит главным продуцентом в основании почти всех морских пищевых сетей.',
    },
    {
      id: 'b4-g2',
      termEN: 'Consumer (Primary / Secondary / Tertiary)',
      termRU: 'Консумент (потребитель)',
      partOfSpeech: 'noun',
      definitionEN: 'An organism that obtains energy by eating plants or other animals rather than photosynthesising.',
      definitionRU: 'Организм, получающий энергию при поедании растений или других животных.',
      contextEN: 'Ladybirds are secondary consumers because they eat aphid primary consumers that feed on rose sap.',
      contextRU: 'Божьи коровки — вторичные консументы, так как они поедают тлю, питающуюся соком роз.',
    },
    {
      id: 'b4-g3',
      termEN: 'Decomposer',
      termRU: 'Редуцент (разрушитель)',
      partOfSpeech: 'noun',
      definitionEN: 'Bacteria and fungi that break down dead bodies and waste, recycling mineral nutrients back into soil.',
      definitionRU: 'Бактерии и грибы, разлагающие мёртвую органику и возвращающие минеральные соли обратно в почву.',
      contextEN: 'Without decomposers rotting fallen autumn leaves, forests would run out of soil nitrates.',
      contextRU: 'Без редуцентов, перерабатывающих опавшую листву, в лесной почве быстро закончились бы минералы.',
    },
    {
      id: 'b4-g4',
      termEN: 'Interdependence',
      termRU: 'Взаимозависимость видов',
      partOfSpeech: 'noun',
      definitionEN: 'The way organisms in an ecosystem rely on each other for food, shelter, pollination, or seed dispersal.',
      definitionRU: 'Тесная связь организмов в сообществе, зависящих друг от друга в питании, защите или опылении.',
      contextEN: 'Due to interdependence, losing wild bees lowers fruit harvests and starves seed-eating birds.',
      contextRU: 'Из-за взаимозависимости гибель диких пчёл снижает урожай плодов и оставляет птиц без пищи.',
    },
    {
      id: 'b4-g5',
      termEN: 'Pyramid of Biomass',
      termRU: 'Пирамида биомассы',
      partOfSpeech: 'noun phrase',
      definitionEN: 'A diagram showing total dry living mass at each trophic level, always narrowing upward because ~90% of energy is lost per step.',
      definitionRU: 'Диаграмма сухой массы организмов на каждом уровне цепи, всегда сужающаяся вверх из-за потерь энергии (~90%).',
      contextEN: 'Even for a single giant oak tree, a pyramid of biomass stays wide at the base because oak wood outweighs all insects.',
      contextRU: 'Даже для одного огромного дуба пирамида биомассы широка в основании, так как дерево тяжелее всех насекомых на нём.',
    },
    {
      id: 'b4-g6',
      termEN: 'Bioaccumulation',
      termRU: 'Биоаккумуляция',
      partOfSpeech: 'noun',
      definitionEN: 'The build-up of persistent non-biodegradable toxins in tissues, reaching dangerous concentrations in top predators.',
      definitionRU: 'Накопление неразлагаемых ядовитых веществ в организмах, достигающее смертельных доз у высших хищников.',
      contextEN: 'Heavy metals like mercury underwent bioaccumulation from algae to small fish to tuna and ospreys.',
      contextRU: 'Тяжёлые металлы (ртуть) накапливались по цепи от водорослей к мелкой рыбе, а затем к хищным рыбам и птицам.',
    },
    {
      id: 'b4-g7',
      termEN: 'Continuous Variation',
      termRU: 'Непрерывная изменчивость',
      partOfSpeech: 'noun phrase',
      definitionEN: 'Variation showing a smooth numerical range between two extremes (e.g. height, mass), forming a bell-shaped curve.',
      definitionRU: 'Изменчивость, принимающая любые плавные числовые значения в диапазоне (рост, масса) и дающая колоколообразный график.',
      contextEN: 'Human hand span shows continuous variation because it is controlled by many genes plus diet.',
      contextRU: 'Размах ладони у людей — пример непрерывной изменчивости, зависящей от генов и условий роста.',
    },
    {
      id: 'b4-g8',
      termEN: 'Discontinuous Variation',
      termRU: 'Прерывистая изменчивость',
      partOfSpeech: 'noun phrase',
      definitionEN: 'Variation divided into clear, separate categories with no intermediates (e.g. blood groups), plotted as a bar chart.',
      definitionRU: 'Изменчивость с чёткими отдельными категориями без промежуточных форм (группа крови), изображаемая столбцами.',
      contextEN: 'ABO blood group is discontinuous variation controlled purely by inherited genes.',
      contextRU: 'Группа крови — прерывистая изменчивость, полностью определяемая наследственными генами.',
    },
    {
      id: 'b4-g9',
      termEN: 'Adaptation (Structural vs. Behavioural)',
      termRU: 'Адаптация (структурная и поведенческая)',
      partOfSpeech: 'noun',
      definitionEN: 'An inherited body feature (structural) or action (behavioural) helping an organism survive in its habitat.',
      definitionRU: 'Полезный признак строения (структурная) или поведения (поведенческая), повышающий выживаемость вида.',
      contextEN: 'Webbed feet are a structural adaptation for swimming, while winter bird migration is behavioural.',
      contextRU: 'Перепонки на лапах — структурная адаптация к плаванию, а осенний перелёт птиц — поведенческая.',
    },
    {
      id: 'b4-g10',
      termEN: 'Quadrat',
      termRU: 'Учётная рамка (квадрат)',
      partOfSpeech: 'noun',
      definitionEN: 'A square frame (typically 0.25 m² or 1 m²) placed randomly to count organisms and estimate population size.',
      definitionRU: 'Квадратная рамка (обычно 0.25 м² или 1 м²), размещаемая случайно для оценки численности растений.',
      contextEN: 'Ecologists used random coordinates to place 20 quadrats across the sand dunes.',
      contextRU: 'Экологи использовали случайные координаты для установки 20 учётных рамок на дюнах.',
    },
  ],
  exam: {
    level1: [
      {
        id: 'b4-l1-1',
        tier: 1,
        marks: 1,
        command: 'State',
        qEN: 'In the food chain Algae → Water Flea → Stickleback → Kingfisher, what do the arrows represent?',
        qRU: 'Что обозначают стрелки в пищевой цепи Водоросли → Дафния → Колюшка → Зимородок?',
        options: [
          {en: 'The direction of energy flow (which organism is eaten by which)', ru: 'Направление передачи энергии по цепи питания'},
          {en: 'Which animal chases the other', ru: 'Кто за кем гонится'},
          {en: 'The direction sunlight shines', ru: 'Направление солнечных лучей'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Direction of energy transfer / energy flow.',
        markSchemeRU: '1 балл: направление потока/передачи энергии.',
      },
      {
        id: 'b4-l1-2',
        tier: 1,
        marks: 2,
        command: 'Identify',
        qEN: 'Classify these two human features as continuous or discontinuous variation: (a) Height in cm; (b) ABO Blood Group.',
        qRU: 'Определите вид изменчивости: (а) Рост в см; (б) Группа крови ABO.',
        options: [
          {en: 'Height = continuous (bell curve); Blood group = discontinuous (bar chart)', ru: 'Рост = непрерывная (колокол); Группа крови = прерывистая (столбцы)'},
          {en: 'Both are discontinuous variation', ru: 'Оба — прерывистая'},
          {en: 'Height = discontinuous; Blood group = continuous', ru: 'Наоборот'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Height is continuous; 1 mark: ABO blood group is discontinuous.',
        markSchemeRU: '1 балл: рост — непрерывная; 1 балл: группа крови — прерывистая.',
      },
      {
        id: 'b4-l1-3',
        tier: 1,
        marks: 2,
        command: 'Describe',
        qEN: 'Explain why a camel has wide flat feet and stores fat in its hump in a hot desert.',
        qRU: 'Объясните, зачем верблюду широкие ступни и горб с жиром в жаркой пустыне.',
        options: [
          {en: 'Wide feet spread weight over large area to reduce pressure on soft sand; fat hump acts as an energy/water store without insulating the rest of its body', ru: 'Широкие ступни снижают давление на зыбкий песок; жир в горбе служит запасом энергии без перегрева всего тела'},
          {en: 'Wide feet help it swim underwater; hump stores pure liquid water', ru: 'Широкие лапы для плавания; в горбе плещется жидкая вода'},
          {en: 'To attract arctic wolves', ru: 'Чтобы привлекать полярных волков'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Wide feet reduce pressure so less sinking in sand; 1 mark: Fat store releases energy (and metabolic water) without trapping heat over the whole body.',
        markSchemeRU: '1 балл: снижение давления на песок; 1 балл: запас энергии (и избегание теплоизоляции всего тела).',
      },
    ],
    level2: [
      {
        id: 'b4-l2-1',
        tier: 2,
        marks: 3,
        command: 'Compare',
        qEN: 'For the food chain Oak Tree (1) → Aphids (10,000) → Ladybirds (250) → Sparrow (5), explain why the pyramid of NUMBERS looks top-heavy at the bottom whereas the pyramid of BIOMASS is a normal upright pyramid.',
        qRU: 'Для цепи Дуб (1) → Тля (10 000) → Божьи коровки (250) → Воробей (5) объясните, почему пирамида численности имеет узкое основание, а пирамида биомассы — классическая.',
        options: [
          {en: 'Only 1 giant oak tree feeds thousands of tiny aphids so numbers start narrow, whereas 1 oak’s huge dry wood/leaf mass far exceeds total aphid mass and energy is lost at every trophic step', ru: 'Дерево одно, но оно огромное (узкая полоса численности, но колоссальная сухая масса), а на каждом шаге теряется ~90% энергии'},
          {en: 'Aphids actually weigh more than an entire oak tree', ru: 'Тля тяжелее всего дуба'},
          {en: 'Energy doubles at every trophic level', ru: 'Энергия удваивается на каждом уровне'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Only 1 oak tree vs 10,000 tiny aphids; 1 mark: One oak has far greater dry biomass; 1 mark: ~90% energy/biomass lost per transfer step.',
        markSchemeRU: '1 балл: 1 дуб кормит тысячи тлей; 1 балл: масса дуба огромна; 1 балл: потери энергии на каждом шаге.',
      },
      {
        id: 'b4-l2-2',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'In the woodland web Oak → Beetle → Shrew → Owl, a disease wipes out all Beetles. Predict and explain what happens to Shrews and Owls.',
        qRU: 'В сети Дуб → Жук → Землеройка → Сова болезнь уничтожила всех жуков. Объясните последствия для землероек и сов.',
        options: [
          {en: 'Shrew population drops sharply due to lack of food; Owl numbers fall (or owls hunt more mice/voles instead, reducing mouse numbers too)', ru: 'Численность землероек резко упадёт от голода; сов станет меньше, или они переключатся на других грызунов, снижая и их численность'},
          {en: 'Shrew numbers triple immediately', ru: 'Землероек станет втрое больше'},
          {en: 'Owls start eating oak bark', ru: 'Совы начнут есть кору дуба'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Shrews decrease (starve without beetles); 1 mark: Owls decrease (less shrew prey); 1 mark: Knock-on effect—owls eat alternative prey like mice.',
        markSchemeRU: '1 балл: снижение землероек; 1 балл: снижение сов; 1 балл: каскадный эффект на других грызунов.',
      },
    ],
    level3: {
      id: 'b4-l3-1',
      marks: 6,
      command: 'Explain Mechanism (6 Marks)',
      promptEN:
        'A farmer sprays a persistent, non-biodegradable insecticide called DDT onto crops beside a river. Low levels (0.04 ppm) wash into the water, yet three years later top predator fish eagles nesting downstream begin dying with 25 ppm of DDT in their tissues. Explain step-by-step how bioaccumulation occurs along the river food chain (Algae → Water Fleas → Minnows → Perch → Fish Eagle), linking biomass loss and tissue storage.',
      promptRU:
        'Фермер обработал поля у реки стойким пестицидом ДДТ. В воде концентрация составила всего 0.04 ppm, но через три года у орланов-рыболовов в тканях обнаружено 25 ppm, и птицы начали гибнуть. Объясните пошагово механизм биоаккумуляции в цепи Водоросли → Дафнии → Мальки → Окуни → Орлан.',
      guidanceEN:
        'Explain why DDT stays inside organisms ("persistent / fat-soluble / not excreted"), how each predator eats HUGE numbers from the level below (linking energy/biomass loss!), and why concentration peaks at the apex predator.',
      guidanceRU:
        'Укажите, что яд не разрушается и не выводится («стойкий»), как каждый хищник съедает множество жертв с нижнего уровня (связав с потерями энергии!), и почему пик концентрации приходится на орлана.',
      rubricPoints: [
        {
          id: 'r1',
          pointEN: 'DDT is persistent (cannot be broken down by decomposers/enzymes) and is stored in fatty tissues rather than excreted.',
          pointRU: 'ДДТ стойкий (не расщепляется ферментами) и откладывается в жировых тканях вместо выведения.',
        },
        {
          id: 'r2',
          pointEN: 'Algae (producers) absorb trace 0.04 ppm DDT directly from polluted river water.',
          pointRU: 'Водоросли (продуценты) поглощают малую дозу ДДТ (0.04 ppm) из воды.',
        },
        {
          id: 'r3',
          pointEN: 'Because ~90% of energy is lost at every trophic step, each consumer must eat HUGE biomass/numbers from the level below to survive.',
          pointRU: 'Так как ~90% энергии теряется на каждом шаге, каждый хищник вынужден съедать огромное число жертв с нижнего уровня.',
        },
        {
          id: 'r4',
          pointEN: 'Each water flea eats many algae; each minnow eats hundreds of water fleas; each perch eats dozens of minnows, keeping ALL the DDT.',
          pointRU: 'Дафния съедает множество водорослей, малёк — сотни дафний, окунь — десятки мальков, суммируя весь накопленный ДДТ.',
        },
        {
          id: 'r5',
          pointEN: 'Concentration magnifies dramatically at every trophic level (biomagnification) up the food chain.',
          pointRU: 'Концентрация яда многократно возрастает при каждом переходе на следующий уровень пищевой цепи.',
        },
        {
          id: 'r6',
          pointEN: 'Top predator fish eagles receive lethal 25 ppm doses, harming nervous systems or thinning eggshells so chicks cannot hatch.',
          pointRU: 'Высший хищник (орлан) получает смертельную дозу (25 ppm), разрушающую нервную систему или истончающую скорлупу яиц.',
        },
      ],
      modelAnswerEN:
        'DDT is a persistent, non-biodegradable toxin that cannot be broken down by enzymes or easily excreted; instead, it dissolves and accumulates inside organisms’ fatty tissues. First, algae (producers) absorb tiny, harmless-looking amounts (0.04 ppm) directly from river water. Because roughly 90% of energy is lost as heat and waste at each trophic transfer, a primary consumer must eat huge quantities of food to gain enough energy. Each water flea eats thousands of algae cells and stores nearly all their DDT; each minnow eats hundreds of water fleas; and each perch eats dozens of minnows, retaining all the pesticide from every meal. Consequently, DDT concentration magnifies step-by-step up the food chain (bioaccumulation). Finally, apex predator fish eagles eat large numbers of contaminated perch over years, building concentrations up to 25 ppm—hundreds of times higher than in the water—causing toxic organ failure and fatally thin eggshells.',
      modelAnswerRU:
        'ДДТ — стойкий неразлагаемый яд: он не разрушается ферментами и не выводится с мочой, а накапливается в жировых тканях организмов. Сначала водоросли (продуценты) поглощают ничтожную концентрацию 0.04 ppm из речной воды. Поскольку при переходе на каждый следующий трофический уровень около 90% энергии теряется, каждый консумент вынужден съедать огромное количество биомассы нижнего уровня. Одна дафния поглощает тысячи водорослей и оставляет весь их ДДТ в себе; малёк съедает сотни дафний, а хищный окунь — десятки мальков, суммируя все дозы яда. В результате концентрация токсина лавинообразно растёт вверх по цепи (биоаккумуляция). Высшие хищники — орланы-рыболовы — за годы питания рыбой накапливают смертельную концентрацию до 25 ppm, что вызывает отравление и критическое истончение скорлупы их яиц.',
    },
  },
};
