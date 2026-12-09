import {TextbookUnit} from '../types/textbook';

export const UNIT_C4: TextbookUnit = {
  id: 'c4',
  code: 'Unit C4',
  term: 'Term 3',
  weeks: 'Weeks 31–33',
  subject: 'Chemistry',
  titleEN: 'Acids, Alkalis, Neutralisation & Earth Structure',
  titleRU: 'Кислоты, щёлочи, нейтрализация и строение Земли',
  subtitleEN:
    'The pH 0–14 scale, Universal Indicator vs. litmus, neutralisation reactions and salt naming, Earth’s four internal layers, and igneous, sedimentary, and metamorphic rocks.',
  subtitleRU:
    'Шкала pH 0–14, универсальный индикатор и лакмус, нейтрализация и названия солей, внутренние слои Земли и круговорот горных пород.',
  isPopulated: true,
  concepts: {
    paragraphs: [
      {
        headingEN: '1. Acids, Alkalis, Litmus & the Universal Indicator pH Scale (0–14)',
        headingRU: '1. Кислоты, щёлочи, лакмус и шкала pH (0–14)',
        bodyEN:
          'Acids (like lemon juice, vinegar, and laboratory hydrochloric acid) taste sour and react with metals and carbonates; alkalis are soluble bases (like soap, baking soda, toothpaste, and sodium hydroxide) that feel soapy. Concentrated laboratory acids and alkalis are CORROSIVE (capable of burning skin and dissolving cloth), whereas dilute school bench solutions carry the Exclamation Mark (Irritant) hazard diamond. Indicators are dyes that change colour to tell us acidity or alkalinity. Litmus paper only makes a simple yes/no test: blue litmus turns RED in acid, and red litmus turns BLUE in alkali—it cannot measure strength! To measure exact strength, chemists use Universal Indicator (a mixture of dyes) matched against the pH scale from 0 to 14: pH 0–2 (deep red) = Strong Acid; pH 3–6 (orange–yellow) = Weak Acid; pH 7 (green) = Neutral (such as pure distilled water); pH 8–11 (blue–teal) = Weak Alkali; and pH 12–14 (dark purple/violet) = Strong Alkali.',
        bodyRU:
          'Кислоты (лимонный сок, уксус, соляная кислота) кислые на вкус и реагируют с металлами и карбонатами, а щёлочи (растворимые основания — мыло, сода, гидроксид натрия NaOH) мылкие на ощупь. Концентрированные кислоты и щёлочи ЕДКИЕ (corrosive — вызывают химические ожоги), а разбавленные школьные растворы — раздражающие (irritant). Индикаторы меняют цвет в зависимости от среды. Лакмус даёт лишь простой ответ: в кислоте синий лакмус краснеет, а в щёлочи красный синеет, но он не показывает силу! Для точного измерения применяют Универсальный индикатор по шкале pH от 0 до 14: pH 0–2 (ярко-красный) — сильная кислота; pH 3–6 (оранжевый/жёлтый) — слабая кислота; pH 7 (зелёный) — нейтральная среда (чистая вода); pH 8–11 (синий/бирюзовый) — слабая щёлочь; pH 12–14 (фиолетовый) — сильная щёлочь.',
        exampleEN:
          'Real-world example: Stomach acid has a strongly acidic pH of ~1.5–2.0 to kill swallowed bacteria and activate digestive enzymes, whereas household bleach is a strong alkali around pH 12–13.',
        exampleRU:
          'Пример из жизни: желудочный сок имеет pH ~1.5–2.0 для уничтожения бактерий, а бытовой отбеливатель — сильная щёлочь с pH около 12–13.',
      },
      {
        headingEN: '2. Neutralisation Reactions & Naming Salts',
        headingRU: '2. Реакции нейтрализации и правила названий солей',
        bodyEN:
          'When an acid and an alkali mix in the right proportion, they cancel each other’s chemical extremes to produce a neutral solution (pH 7)—this chemical reaction is called neutralisation! Every acid + alkali reaction follows the exact pattern: Acid + Alkali → Salt + Water. Neutralisation is slightly exothermic, meaning temperature rises a little as the new bonds form. How do you name the salt product? Easy! The FIRST word comes from the metal inside the alkali (or base), and the SECOND word comes from the acid used: Hydrochloric acid makes CHLORIDES; Sulfuric acid makes SULFATES; and Nitric acid makes NITRATES! For example, Sodium hydroxide + Hydrochloric acid → Sodium chloride + Water; Potassium hydroxide + Nitric acid → Potassium nitrate + Water. Everyday life relies on neutralisation constantly: indigestion tablets contain weak alkali (like magnesium hydroxide) to neutralise excess stomach acid, toothpaste alkalis neutralise plaque acids on teeth, and farmers spread powdered limestone (calcium carbonate) on acidic soil.',
        bodyRU:
          'При смешивании кислоты и щёлочи в правильной пропорции они взаимно гасят друг друга с образованием нейтрального раствора (pH 7) — это реакция нейтрализации! Общая схема всегда одинакова: Кислота + Щёлочь → Соль + Вода (при реакции выделяется немного тепла). Название соли строится по простому правилу: первое слово берётся от металла щёлочи, а второе — от кислоты: соляная (hydrochloric) даёт хлорид (chloride); серная (sulfuric) — сульфат (sulfate); азотная (nitric) — нитрат (nitrate). Например: Гидроксид натрия + Соляная кислота → Хлорид натрия + Вода. Нейтрализация окружает нас повсюду: таблетки от изжоги гасят лишнюю кислоту в желудке, зубная паста нейтрализует кислоты на эмали, а фермеры известкуют кислые почвы.',
        exampleEN:
          'Real-world example: Wasp stings are mildly alkaline (treat with weak vinegar acid), whereas painful bee stings are acidic (soothe with mild bicarbonate of soda alkali).',
        exampleRU:
          'Пример из жизни: укус осы имеет щелочную реакцию (протирают слабым уксусом), а укус пчелы — кислую (нейтрализуют раствором пищевой соды).',
      },
      {
        headingEN: '3. Earth’s Four Concentric Layers & Rock Weathering',
        headingRU: '3. Внутреннее строение Земли (4 слоя) и выветривание горных пород',
        bodyEN:
          'Imagine slicing Earth open like a giant peach: beneath our feet sit four concentric layers. (1) Crust: a thin, brittle solid outer shell of rock only 5–70 km thick (thinner under oceans, thicker under mountain continents). (2) Mantle: a ~2,900 km deep layer of dense hot rock that behaves like rigid rock over short times yet flows slowly via convection currents over millions of years, dragging tectonic plates across Earth’s surface. (3) Outer Core: a ~2,200 km thick sea of swirling LIQUID iron and nickel whose movement generates Earth’s protective magnetic field! (4) Inner Core: at the very centre (>5,000 °C—as hot as the Sun’s surface!), iron and nickel remain SOLID because crushing gravity from all layers above squeezes the atoms tightly together. Up on the crust, rocks break down constantly through three types of weathering: physical (freeze–thaw water expanding 9% inside cracks, and onion-skin exfoliation in desert heat), chemical (acid rain dissolving limestone carbonate rock), and biological (tree roots wedging crevices open).',
        bodyRU:
          'Разрежем Землю мысленно как персик — внутри выделяются четыре слоя. (1) Земная кора (crust): тонкая твёрдая внешняя оболочка толщиной всего 5–70 км (тоньше под океанами, толще под материками). (2) Мантия (mantle): слой горячих плотных пород глубиной ~2 900 км, которые за миллионы лет медленно текут конвекционными потоками, двигая литосферные плиты. (3) Внешнее ядро (outer core): слой ЖИДКОГО расплавленного железа и никеля, чьи потоки создают магнитное поле Земли! (4) Внутреннее ядро (inner core): в самом центре при температуре выше 5 000 °C железо и никель остаются ТВЁРДЫМИ из-за колоссального давления сверху. На поверхности породы разрушаются тремя видами выветривания: физическим (расширение замерзающей воды в трещинах), химическим (растворение известняка кислотными дождями) и биологическим (разрушение корнями растений).',
        exampleEN:
          'Real-world example: Historic limestone statues in industrial cities wear smooth over decades because sulfur dioxide emissions create acid rain that reacts with calcium carbonate stone.',
        exampleRU:
          'Пример из жизни: старинные статуи из известняка в городах постепенно теряют чёткость линий, так как кислотные дожди вступают с карбонатом кальция в химическую реакцию.',
      },
      {
        headingEN: '4. Igneous, Sedimentary & Metamorphic Rocks and the Rock Cycle',
        headingRU: '4. Магматические, осадочные и метаморфические породы и их круговорот',
        bodyEN:
          'Over millions of years, rocks continuously recycle between three families in the Rock Cycle. (1) Igneous rocks form when molten magma (underground) or lava (erupted on the surface) cools and crystallises: magma cooling SLOWLY deep underground gives atoms time to grow LARGE interlocking crystals (intrusive granite), whereas lava cooling FAST on the surface produces TINY crystals (extrusive basalt) or glassy obsidian—hard and non-porous with zero fossils! (2) Sedimentary rocks form at the surface in layers: weathered fragments are transported by rivers/wind, deposited on seabeds as sediment, buried, compacted by weight, and cemented together by dissolved minerals (e.g. sandstone, chalk, limestone). They have visible grains/layers, are often soft/porous, and uniquely preserve FOSSILS! (3) Metamorphic rocks form when existing igneous or sedimentary rocks are buried deep underground and baked by intense heat and crushing pressure WITHOUT melting: limestone turns into hard crystalline marble, and mudstone compresses into waterproof layered slate—both non-porous and harder than their parent rocks.',
        bodyRU:
          'За миллионы лет породы переходят друг в друга в круговороте (Rock Cycle). (1) Магматические породы образуются при остывании расплава: если магма остывает МЕДЛЕННО глубоко под землёй, вырастают КРУПНЫЕ сцепленные кристаллы (гранит), а если лава остывает БЫСТРО на поверхности — кристаллы МЕЛКИЕ (базальт); они твёрдые, непористые и не содержат окаменелостей. (2) Осадочные породы формируются слоями на дне водоёмов: обломки сносятся реками, оседают, уплотняются под тяжестью верхних слоёв и цементируются минералами (песчаник, мел, известняк). Они зернистые, часто мягкие и пористые, и только в них сохраняются ОКАМЕНЕЛОСТИ! (3) Метаморфические породы рождаются глубоко под землёй под действием огромного жара и давления БЕЗ расплавления: известняк превращается в плотный мрамор, а глина/аргиллит — в прочный шиферный сланец.',
        exampleEN:
          'Real-world example: Roofers split metamorphic slate into thin flat sheets because extreme underground sideways pressure aligned the microscopic mineral flakes parallel to each other.',
        exampleRU:
          'Пример из жизни: кровельный сланец легко раскалывается на ровные тонкие плитки, потому что высокое давление в недрах выстроило все микроскопические чешуйки минералов параллельно друг другу.',
      },
    ],
    misconception: {
      wrongIdeaEN:
        'Students frequently write two common misconceptions: (1) "Metamorphic rocks form when rocks melt completely into magma and cool again"; and (2) "Neutralisation only means making a solution turn green (pH 7) by adding Universal Indicator."',
      wrongIdeaRU:
        'Ученики часто ошибаются в двух вещах: (1) считают, что метаморфические породы полностью расплавляются в магму, а затем застывают; (2) думают, что нейтрализация — это просто изменение цвета индикатора без новой реакции.',
      correctionEN:
        'If a rock MELTS completely, it forms MAGMA and cools into an IGNEOUS rock—metamorphic rocks are altered in the SOLID state by high heat + pressure without melting! And Universal Indicator is merely a spectator dye showing pH; neutralisation is the real chemical reaction Acid + Alkali → Salt + Water.',
      correctionRU:
        'Если порода полностью РАСПЛАВИЛАСЬ в магму, при остывании получится МАГМАТИЧЕСКАЯ порода — метаморфические же меняются в ТВЁРДОМ состоянии без плавления! А индикатор лишь показывает цвет; нейтрализация — это химическая реакция Кислота + Щёлочь → Соль + Вода.',
    },
  },
  formulas: {
    cards: [
      {
        nameEN: 'General Neutralisation Reaction Pattern',
        nameRU: 'Общее уравнение реакции нейтрализации',
        equation: 'Acid + Alkali (or Base) → Salt + Water',
        unitsEN: 'Neutral solution reaches pH 7 (green in Universal Indicator)',
        unitsRU: 'Нейтральный раствор имеет pH 7 (зелёный цвет индикатора)',
        conversionNoteEN:
          'Note: Metal Carbonate + Acid → Salt + Water + Carbon Dioxide (fizzes/effervesces!).',
        conversionNoteRU:
          'Важно: Карбонат + Кислота → Соль + Вода + Углекислый газ (шипит с пузырьками!).',
      },
      {
        nameEN: 'Salt Naming Rules (From Acid Type)',
        nameRU: 'Правило названия соли по кислоте',
        equation: 'Hydrochloric → Chloride  |  Sulfuric → Sulfate  |  Nitric → Nitrate',
        unitsEN: 'First word = metal from alkali/base (e.g. Sodium, Magnesium, Copper)',
        unitsRU: 'Первое слово = металл из щёлочи (натрий, магний, медь)',
      },
      {
        nameEN: 'Titration Volume & Acid Strength Comparison',
        nameRU: 'Сравнение концентрации по объёму нейтрализации',
        equation: 'Stronger / More Concentrated Acid → Larger Alkali Volume Needed',
        unitsEN: 'Volumes measured in cm³ using a burette or pipette',
        unitsRU: 'Объёмы измеряют в см³ бюреткой или пипеткой',
      },
    ],
    workedExamples: [
      {
        titleEN: 'Worked Example 1: Writing Neutralisation Equations & Salt Names',
        titleRU: 'Пример 1: Составление уравнений нейтрализации и названий солей',
        problemEN:
          'Write complete word equations for reacting: (a) Potassium hydroxide alkali with Sulfuric acid; and (b) Calcium oxide base with Nitric acid.',
        problemRU:
          'Запишите полные словесные уравнения реакций (на английском): (а) Гидроксид калия + Серная кислота; (б) Оксид кальция + Азотная кислота.',
        steps: [
          {
            labelEN: 'Step 1 — Match metal + acid ending for (a)',
            labelRU: 'Шаг 1 — Соедините металл и кислотный остаток для (а)',
            detailEN: 'Potassium + Sulfuric acid → Potassium sulfate (+ Water).',
            detailRU: 'Potassium + Sulfuric → Potassium sulfate + Water.',
          },
          {
            labelEN: 'Step 2 — Match metal + acid ending for (b)',
            labelRU: 'Шаг 2 — Соедините металл и кислотный остаток для (б)',
            detailEN: 'Calcium + Nitric acid → Calcium nitrate (+ Water).',
            detailRU: 'Calcium + Nitric → Calcium nitrate + Water.',
          },
        ],
        answerEN: '(a) Potassium sulfate + water; (b) Calcium nitrate + water',
        answerRU: '(a) Potassium sulfate + water; (b) Calcium nitrate + water',
      },
      {
        titleEN: 'Worked Example 2: Comparing Acid Concentration Using Indigestion Tablets',
        titleRU: 'Пример 2: Сравнение концентрации кислот методом титрования',
        problemEN:
          'A student adds sodium hydroxide (NaOH) alkali drop-by-drop to 25 cm³ of Acid Sample A and 25 cm³ of Acid Sample B until Universal Indicator turns green (pH 7). Sample A required 12 cm³ of NaOH; Sample B required 36 cm³ of NaOH. Compare their concentrations.',
        problemRU:
          'К 25 см³ кислоты A и 25 см³ кислоты B по каплям добавляют щёлочь NaOH до зелёного цвета (pH 7). На образец A ушло 12 см³ щёлочи, а на B — 36 см³. Сравните их концентрации.',
        steps: [
          {
            labelEN: 'Step 1 — Calculate volume ratio of alkali required',
            labelRU: 'Шаг 1 — Найдите отношение объёмов щёлочи',
            detailEN: 'Ratio = 36 cm³ ÷ 12 cm³ = 3.',
            detailRU: 'Отношение = 36 см³ ÷ 12 см³ = 3.',
          },
          {
            labelEN: 'Step 2 — Interpret acid concentration',
            labelRU: 'Шаг 2 — Сделайте вывод о концентрации кислоты',
            detailEN: 'Sample B needed 3× more alkali for the same 25 cm³ volume, so Acid B is 3 times more concentrated than Acid A.',
            detailRU: 'Образец B потребовал в 3 раза больше щёлочи на тот же объём, значит кислота B в 3 раза концентрированнее.',
          },
        ],
        answerEN: 'Acid B is 3 times more concentrated than Acid A',
        answerRU: 'Кислота B в 3 раза концентрированнее кислоты A',
      },
    ],
  },
  practical: {
    titleEN: 'Testing Which Brand of Indigestion Tablet Neutralises Acid Most Effectively',
    titleRU: 'Лабораторная работа: Сравнение эффективности таблеток от изжоги при нейтрализации',
    aimEN:
      'To determine which commercial antacid indigestion tablet (Brand X, Y, or Z) neutralises the greatest volume of dilute hydrochloric acid (stomach acid model) per gram of tablet.',
    aimRU:
      'Определить, какая марка таблеток от изжоги (X, Y или Z) нейтрализует наибольший объём соляной кислоты (модели желудочного сока) на 1 грамм вещества.',
    apparatus: [
      {en: 'Three different antacid tablet brands crushed into fine powder + digital mass balance', ru: 'Три вида растолчённых таблеток от изжоги и электронные весы'},
      {en: '0.5 M dilute hydrochloric acid (HCl) + 50 cm³ measuring cylinder / burette', ru: 'Разбавленная соляная кислота 0.5 М и мерный цилиндр / бюретка'},
      {en: 'Conical flask, white tile & Universal Indicator solution (or methyl orange)', ru: 'Коническая колба, белая плитка и универсальный индикатор'},
    ],
    methodSteps: [
      {
        en: 'Weigh out exactly 1.00 g of crushed Brand X tablet powder into a clean conical flask and add 25 cm³ of distilled water plus 5 drops of Universal Indicator (turns blue/purple as mild alkali dissolves).',
        ru: 'Взвесьте ровно 1.00 г порошка таблетки X в колбу, добавьте 25 см³ воды и 5 капель универсального индикатора (раствор станет синим/фиолетовым).',
      },
      {
        en: 'Place the flask onto a white tile so colour changes are clearly visible.',
        ru: 'Поставьте колбу на белую подставку для чёткого отслеживания оттенка.',
      },
      {
        en: 'Add dilute hydrochloric acid 1 cm³ at a time from a burette/syringe while swirling gently until the solution turns steady green (pH 7 neutral), then record total acid volume added.',
        ru: 'По 1 см³ добавляйте кислоту при постоянном помешивании до устойчивого зелёного цвета (pH 7) и запишите объём кислоты.',
      },
      {
        en: 'Repeat 3 times for Brand X to calculate a mean, then test Brands Y and Z using the exact same 1.00 g mass and acid concentration.',
        ru: 'Повторите 3 раза для марки X, затем проверьте марки Y и Z с той же массой 1.00 г и той же кислотой.',
      },
    ],
    iv: {en: 'Brand of crushed indigestion tablet tested (X, Y, or Z)', ru: 'Марка таблетки от изжоги (X, Y или Z)'},
    dv: {en: 'Total volume of dilute HCl acid required to reach neutral pH 7 (cm³)', ru: 'Объём соляной кислоты, нужный для нейтрализации до pH 7 (см³)'},
    cv: [
      {en: 'Mass of tablet powder used (1.00 g) & 25 cm³ distilled water volume', ru: 'Масса порошка (1.00 г) и объём воды (25 см³)'},
      {en: 'Concentration of hydrochloric acid (0.5 M) & 5 drops of indicator', ru: 'Концентрация кислоты (0.5 М) и одинаковое число капель индикатора'},
    ],
    safety: [
      {
        en: 'Wear safety goggles throughout because 0.5 M hydrochloric acid is an irritant; wipe spills immediately with plenty of water and never taste lab tablets.',
        ru: 'Работайте в защитных очках (кислота раздражает глаза); немедленно смывайте капли водой и никогда не пробуйте реагенты на вкус.',
      },
    ],
    tableTitleEN: 'Sample Antacid Neutralisation Results (1.00 g Powder per Run)',
    tableTitleRU: 'Образец результатов нейтрализации таблетками (по 1.00 г)',
    tableHeaders: [
      {en: 'Antacid Brand', ru: 'Марка таблеток'},
      {en: 'Run 1 HCl (cm³)', ru: 'Опыт 1 (см³)'},
      {en: 'Run 2 HCl (cm³)', ru: 'Опыт 2 (см³)'},
      {en: 'Run 3 HCl (cm³)', ru: 'Опыт 3 (см³)'},
      {en: 'Mean Acid Neutralised (cm³)', ru: 'Средний объём кислоты (см³)'},
    ],
    tableRows: [
      ['Brand X (Calcium carbonate)', '22.0', '21.5', '22.5', '22.0'],
      ['Brand Y (Magnesium hydroxide)', '34.5', '35.0', '35.5', '35.0'],
      ['Brand Z (Sodium bicarbonate)', '14.0', '14.5', '13.5', '14.0'],
    ],
    dataQuestions: [
      {
        id: 'c4-dq1',
        qEN: 'Which brand is the most effective antacid per gram, and why did students crush the tablets before testing?',
        qRU: 'Какая марка эффективнее на 1 грамм и зачем таблетки предварительно измельчали в порошок?',
        options: [
          {en: 'Brand Y (35.0 cm³ neutralised); crushing increases surface area so the tablet reacts rapidly without leaving unreacted lumps', ru: 'Марка Y (35.0 см³); измельчение увеличивает площадь поверхности для быстрой полной реакции без нерастворённых комочков'},
          {en: 'Brand Z (14.0 cm³); crushing decreases surface area', ru: 'Марка Z; измельчение уменьшает площадь'},
          {en: 'Brand X; crushing changes calcium into magnesium', ru: 'Марка X; измельчение превращает кальций в магний'},
        ],
        correct: 0,
        expEN: 'Brand Y neutralised the largest volume of HCl per 1.00 g (35.0 cm³). Fine powder ensures fast complete reaction to avoid overshooting pH 7.',
        expRU: 'Марка Y обезвредила больше всего кислоты (35.0 см³). Порошок реагирует быстро и полностью, не искажая точку нейтрализации.',
      },
      {
        id: 'c4-dq2',
        qEN: 'If a student added 2 drops too much HCl past the green end-point, what colour would the Universal Indicator turn?',
        qRU: 'Какого цвета станет универсальный индикатор, если случайно перелить пару лишних капель соляной кислоты после зелёного (pH 7)?',
        options: [
          {en: 'Yellow, orange, or red (acidic, pH < 7)', ru: 'Жёлтым, оранжевым или красным (кислая среда, pH < 7)'},
          {en: 'Dark purple (alkaline, pH 13)', ru: 'Тёмно-фиолетовым (pH 13)'},
          {en: 'Colourless like pure water', ru: 'Бесцветным'},
        ],
        correct: 0,
        expEN: 'Excess acid pushes pH below 7, shifting Universal Indicator through yellow (pH 5–6) toward orange/red.',
        expRU: 'Избыток кислоты сдвигает pH ниже 7, окрашивая универсальный индикатор в жёлтый, оранжевый или красный цвет.',
      },
    ],
  },
  glossary: [
    {
      id: 'c4-g1',
      termEN: 'pH Scale',
      termRU: 'Шкала pH',
      partOfSpeech: 'noun',
      definitionEN: 'A numerical scale from 0 to 14 measuring how acidic (0–6), neutral (7), or alkaline (8–14) a solution is.',
      definitionRU: 'Числовая шкала от 0 до 14 для оценки кислотности (0–6), нейтральности (7) и щёлочности (8–14) раствора.',
      contextEN: 'Adding alkali to lemon juice raises its pH from 2 toward neutral pH 7.',
      contextRU: 'Добавление щёлочи к лимонному соку повышает его pH от 2 к нейтральному значению 7.',
    },
    {
      id: 'c4-g2',
      termEN: 'Universal Indicator',
      termRU: 'Универсальный индикатор',
      partOfSpeech: 'noun',
      definitionEN: 'A blended dye indicator showing a full colour spectrum (red → orange → green → blue → purple) across pH 1–14.',
      definitionRU: 'Смешанный индикатор, дающий полный спектр цветов от красного к зелёному и фиолетовому по всей шкале pH 1–14.',
      contextEN: 'Unlike litmus paper, Universal Indicator tells you whether an acid is strong (red) or weak (yellow).',
      contextRU: 'В отличие от лакмуса, универсальный индикатор отличает сильную кислоту (красный) от слабой (жёлтый).',
    },
    {
      id: 'c4-g3',
      termEN: 'Alkali',
      termRU: 'Щёлочь',
      partOfSpeech: 'noun',
      definitionEN: 'A soluble base that dissolves in water to form a solution with pH greater than 7 (turns Universal Indicator blue/purple).',
      definitionRU: 'Растворимое в воде основание, образующее раствор с pH > 7 (синий или фиолетовый цвет индикатора).',
      contextEN: 'Sodium hydroxide is a strong laboratory alkali, whereas toothpaste contains a mild alkali.',
      contextRU: 'Гидроксид натрия — сильная лабораторная щёлочь, а в зубной пасте используется слабая щёлочь.',
    },
    {
      id: 'c4-g4',
      termEN: 'Neutralisation',
      termRU: 'Нейтрализация',
      partOfSpeech: 'noun',
      definitionEN: 'A chemical reaction in which an acid and a base/alkali react to form a salt and water, shifting pH toward 7.',
      definitionRU: 'Химическая реакция между кислотой и основанием/щёлочью с образованием соли и воды (выравнивание pH к 7).',
      contextEN: 'During neutralisation of nitric acid with potassium hydroxide, potassium nitrate salt and water form.',
      contextRU: 'При нейтрализации азотной кислоты гидроксидом калия образуются нитрат калия и вода.',
    },
    {
      id: 'c4-g5',
      termEN: 'Corrosive',
      termRU: 'Едкий (коррозионно-активный)',
      partOfSpeech: 'adjective',
      definitionEN: 'A chemical hazard meaning a substance destroys living skin tissue and corrodes materials on contact.',
      definitionRU: 'Опасное свойство вещества вызывать химические ожоги кожи и разъедать материалы при контакте.',
      contextEN: 'Bottles of concentrated sulfuric acid carry the Corrosive hazard symbol showing drops eating a hand and metal.',
      contextRU: 'На склянке с концентрированной серной кислотой стоит знак «Едкое вещество».',
    },
    {
      id: 'c4-g6',
      termEN: 'Crust & Mantle',
      termRU: 'Земная кора и Мантия',
      partOfSpeech: 'nouns',
      definitionEN: 'The crust is Earth’s thin rocky outer shell; the mantle is the thick deep layer of slowly convecting hot rock beneath it.',
      definitionRU: 'Кора — тонкая твёрдая оболочка Земли; мантия — мощный слой горячих пород под ней, медленно текущих конвекцией.',
      contextEN: 'Slow convection currents in Earth’s mantle push tectonic plates within the crust above.',
      contextRU: 'Медленная конвекция в мантии Земли сдвигает тектонические плиты земной коры.',
    },
    {
      id: 'c4-g7',
      termEN: 'Outer & Inner Core',
      termRU: 'Внешнее и Внутреннее ядро',
      partOfSpeech: 'noun phrases',
      definitionEN: 'Earth’s iron–nickel centre: liquid outer core (makes magnetic field) and solid inner core (held solid by extreme pressure).',
      definitionRU: 'Железо-никелевый центр Земли: жидкое внешнее ядро (источник магнитного поля) и твёрдое внутреннее ядро под давлением.',
      contextEN: 'Even above 5,000 °C, immense crushing pressure keeps Earth’s inner core completely solid.',
      contextRU: 'Даже при температуре выше 5 000 °C колоссальное давление удерживает внутреннее ядро Земли в твёрдом состоянии.',
    },
    {
      id: 'c4-g8',
      termEN: 'Igneous Rock',
      termRU: 'Магматическая горная порода',
      partOfSpeech: 'noun phrase',
      definitionEN: 'Rock formed by cooling and crystallising molten magma (large crystals) or erupted lava (small crystals).',
      definitionRU: 'Порода, образовавшаяся при остывании магмы (крупные кристаллы, гранит) или лавы (мелкие кристаллы, базальт).',
      contextEN: 'Granite is an intrusive igneous rock with large visible crystals formed by slow cooling underground.',
      contextRU: 'Гранит — интрузивная магматическая порода с крупными кристаллами из-за медленного остывания на глубине.',
    },
    {
      id: 'c4-g9',
      termEN: 'Sedimentary Rock',
      termRU: 'Осадочная горная порода',
      partOfSpeech: 'noun phrase',
      definitionEN: 'Layered porous rock formed by deposition, compaction, and cementation of weathered sediments; often holds fossils.',
      definitionRU: 'Слоистая пористая порода, возникшая при оседании, уплотнении и цементации осадков; часто содержит окаменелости.',
      contextEN: 'Dover’s white chalk cliffs are sedimentary rock built from billions of microscopic ancient marine shells.',
      contextRU: 'Белые меловые скалы Дувра — осадочная порода из миллиардов древних морских раковин.',
    },
    {
      id: 'c4-g10',
      termEN: 'Metamorphic Rock',
      termRU: 'Метаморфическая горная порода',
      partOfSpeech: 'noun phrase',
      definitionEN: 'Hard, non-porous rock formed when existing rocks are transformed by intense underground heat and pressure WITHOUT melting.',
      definitionRU: 'Плотная порода, изменённая глубоко под землёй высоким жаром и давлением БЕЗ расплавления.',
      contextEN: 'Under intense tectonic heat and pressure, soft porous limestone recrystallises into dense marble.',
      contextRU: 'Под действием огромного давления и температуры пористый известняк превращается в плотный мрамор.',
    },
  ],
  exam: {
    level1: [
      {
        id: 'c4-l1-1',
        tier: 1,
        marks: 1,
        command: 'State',
        qEN: 'What colour does Universal Indicator turn in pure neutral water (pH 7)?',
        qRU: 'Какой цвет даёт универсальный индикатор в чистой нейтральной воде (pH 7)?',
        options: [
          {en: 'Green', ru: 'Зелёный'},
          {en: 'Red', ru: 'Красный'},
          {en: 'Dark purple', ru: 'Тёмно-фиолетовый'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Green.',
        markSchemeRU: '1 балл: Зелёный.',
      },
      {
        id: 'c4-l1-2',
        tier: 1,
        marks: 2,
        command: 'Identify',
        qEN: 'Name the salt formed when Magnesium hydroxide reacts with: (a) Hydrochloric acid; (b) Nitric acid.',
        qRU: 'Назовите соли, образующиеся при реакции гидроксида магния с: (а) соляной кислотой; (б) азотной кислотой.',
        options: [
          {en: '(a) Magnesium chloride; (b) Magnesium nitrate', ru: '(а) Хлорид магния (Magnesium chloride); (б) Нитрат магния (Magnesium nitrate)'},
          {en: '(a) Magnesium sulfate; (b) Magnesium chloride', ru: 'Сульфат и хлорид'},
          {en: '(a) Hydrochloric magnesium; (b) Nitric magnesium', ru: 'Наоборот'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Magnesium chloride; 1 mark: Magnesium nitrate.',
        markSchemeRU: '1 балл: Magnesium chloride; 1 балл: Magnesium nitrate.',
      },
      {
        id: 'c4-l1-3',
        tier: 1,
        marks: 2,
        command: 'State',
        qEN: 'Which rock family uniquely contains fossils, and state the physical state of Earth’s outer vs. inner core.',
        qRU: 'В каком типе пород находят окаменелости, и в каком агрегатном состоянии находятся внешнее и внутреннее ядро Земли?',
        options: [
          {en: 'Sedimentary rocks contain fossils; Outer core = liquid, Inner core = solid', ru: 'Окаменелости — в осадочных породах; Внешнее ядро — жидкое, Внутреннее — твёрдое'},
          {en: 'Igneous rocks contain fossils; Both cores are liquid', ru: 'В магматических; оба жидкие'},
          {en: 'Metamorphic rocks contain fossils; Outer core = solid, Inner core = liquid', ru: 'В метаморфических; внешнее твёрдое'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Sedimentary rock; 1 mark: Outer core is liquid and inner core is solid.',
        markSchemeRU: '1 балл: осадочные породы; 1 балл: внешнее ядро жидкое, внутреннее твёрдое.',
      },
    ],
    level2: [
      {
        id: 'c4-l2-1',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'Granite and basalt are both igneous rocks made from molten magma/lava, yet granite has large visible crystals whereas basalt has tiny microscopic crystals. Explain why.',
        qRU: 'Гранит и базальт — магматические породы, но у гранита крупные кристаллы, а у базальта — мелкие. Объясните причину.',
        options: [
          {en: 'Granite forms when magma cools SLOWLY deep underground giving crystals long time to grow large; basalt forms when lava cools RAPIDLY on the surface leaving tiny crystals', ru: 'Гранит остывал МЕДЛЕННО под землёй (кристаллы успели вырасти крупными), а базальт остывал БЫСТРО на поверхности'},
          {en: 'Basalt is actually a sedimentary rock compressed by ocean water', ru: 'Базальт — осадочная порода'},
          {en: 'Granite was heated inside a volcano after freezing', ru: 'Гранит нагрелся после застывания'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Granite cooled underground/slowly; 1 mark: Slow cooling allows large crystals; 1 mark: Basalt lava cooled quickly at surface forming small crystals.',
        markSchemeRU: '1 балл: гранит остывал под землёй медленно; 1 балл: долгий рост крупных кристаллов; 1 балл: лава базальта остыла быстро на поверхности.',
      },
      {
        id: 'c4-l2-2',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'Explain why a scientist uses Universal Indicator instead of litmus paper when testing whether rainwater is weakly acidic (pH 5) or battery acid is strongly acidic (pH 1).',
        qRU: 'Почему при сравнении дождевой воды (pH 5) и аккумуляторной кислоты (pH 1) учёный выберет универсальный индикатор вместо лакмуса?',
        options: [
          {en: 'Litmus only turns red for ANY acid (cannot show strength), whereas Universal Indicator turns yellow/orange at pH 5 and deep red at pH 1, showing exact pH strength', ru: 'Лакмус краснеет в ЛЮБОЙ кислоте и не показывает силу, а универсальный индикатор даст жёлтый/оранжевый при pH 5 и ярко-красный при pH 1'},
          {en: 'Litmus turns green in strong acid', ru: 'Лакмус зеленеет в сильной кислоте'},
          {en: 'Universal indicator neutralises battery acid instantly', ru: 'Универсальный индикатор сразу нейтрализует кислоту'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Litmus turns same red in all acids; 1 mark: Cannot compare pH strength; 1 mark: Universal Indicator shows continuous colour range (yellow/orange pH 5 vs dark red pH 1).',
        markSchemeRU: '1 балл: лакмус одинаково красный; 1 балл: не различает силу кислоты; 1 балл: универсальный индикатор меняет оттенок от жёлтого к тёмно-красному.',
      },
    ],
    level3: {
      id: 'c4-l3-1',
      marks: 6,
      command: 'Trace & Explain (6 Marks)',
      promptEN:
        'Describe how ancient sea shells at the bottom of a prehistoric ocean became sedimentary limestone rock, how tectonic plate movement later transformed that limestone into hard metamorphic marble—and explain why acid rain weathers exposed limestone mountains faster than granite.',
      promptRU:
        'Опишите, как раковины древних морских организмов стали осадочным известняком, как тектонические процессы превратили его в твёрдый метаморфический мрамор и почему кислотные дожди разрушают известняковые горы быстрее гранита.',
      guidanceEN:
        'Use exact geological keywords: deposition, compaction, cementation, heat & pressure WITHOUT melting, calcium carbonate + acid neutralisation!',
      guidanceRU:
        'Обязательно используйте термины: осаждение (deposition), уплотнение (compaction), цементация (cementation), жар и давление БЕЗ плавления, химическое выветривание карбоната кислотой!',
      rubricPoints: [
        {
          id: 'r1',
          pointEN: 'Sedimentation & deposition: Millions of marine shells sink to the ocean floor forming thick layers of calcium carbonate sediment.',
          pointRU: 'Осаждение: раковины древних морских организмов оседают на дно океана слоями карбоната кальция.',
        },
        {
          id: 'r2',
          pointEN: 'Compaction: Upper layers press downward, squeezing water out of spaces between shell fragments.',
          pointRU: 'Уплотнение (compaction): верхние слои сжимают нижние, выдавливая воду из пор.',
        },
        {
          id: 'r3',
          pointEN: 'Cementation: Dissolved minerals crystallise between grains, gluing them into solid sedimentary limestone.',
          pointRU: 'Цементация (cementation): растворённые минералы склеивают частицы в твёрдый осадочный известняк.',
        },
        {
          id: 'r4',
          pointEN: 'Metamorphism: Earth movements bury limestone deep underground where intense heat and pressure alter it WITHOUT melting into non-porous crystalline marble.',
          pointRU: 'Метаморфизм: погружение на глубину под воздействием жара и давления БЕЗ расплавления превращает известняк в плотный кристаллический мрамор.',
        },
        {
          id: 'r5',
          pointEN: 'Chemical weathering: Acid rain reacts chemically with calcium carbonate in limestone (carbonate + acid → salt + water + CO₂), dissolving the rock.',
          pointRU: 'Химическое выветривание: кислотный дождь реагирует с карбонатом кальция (выделяя соль, воду и CO₂), растворяя известняк.',
        },
        {
          id: 'r6',
          pointEN: 'Compares with granite: Igneous granite contains insoluble silicate minerals and is non-porous, so acid rain hardly reacts with it.',
          pointRU: 'Сравнение с гранитом: магматический гранит плотный, непористый и не реагирует с разбавленными кислотами дождя.',
        },
      ],
      modelAnswerEN:
        'Over millions of years, billions of calcium carbonate shells from dead marine creatures sank to the ocean floor (deposition), forming thick layers of sediment. As newer layers piled above, their enormous weight squeezed water out from between the fragments (compaction), while dissolved minerals crystallised in the gaps to glue grains together (cementation) into porous sedimentary limestone. Later, slow tectonic movements pushed this limestone deep into Earth’s hot crust: intense heat and crushing pressure—STRICTLY WITHOUT melting—rearranged its crystals into dense, interlocking, non-porous metamorphic marble. Finally, if limestone sits exposed at the surface, acidic rainwater (chemical weathering) reacts directly with calcium carbonate to form a soluble salt, water, and carbon dioxide gas, wearing limestone cliffs away quickly; by contrast, igneous granite is non-porous and composed of silicate minerals that do not react with weak acid rain.',
      modelAnswerRU:
        'За миллионы лет раковины морских организмов, состоящие из карбоната кальция, оседали на дно древнего океана (осаждение). Под давлением новых слоёв сверху из осадка выжималась вода (уплотнение), а растворённые минералы склеивали зёрна (цементация), образуя пористый осадочный известняк. Позже движения земной коры погрузили пласты на большую глубину: там огромный жар и давление — но БЕЗ расплавления! — перестроили структуру камня в плотный кристаллический метаморфический мрамор. Когда же известняк оказывается на поверхности, кислотные дожди вступают в химическую реакцию с карбонатом кальция (с образованием соли, воды и CO₂), быстро выветривая горы, тогда как непористый магматический гранит практически не реагирует со слабой кислотой дождя.',
    },
  },
};
