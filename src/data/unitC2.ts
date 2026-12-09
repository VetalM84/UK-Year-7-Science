import {TextbookUnit} from '../types/textbook';

export const UNIT_C2: TextbookUnit = {
  id: 'c2',
  code: 'Unit C2',
  term: 'Term 2',
  weeks: 'Weeks 19–21',
  subject: 'Chemistry',
  titleEN: 'Pure Substances, Solubility & Separating Mixtures',
  titleRU: 'Чистые вещества, растворимость и разделение смесей',
  subtitleEN:
    'Purity tests using sharp melting points, saturated solutions and solubility curves, filtration, crystallisation, distillation, and paper chromatography (Rf).',
  subtitleRU:
    'Проверка чистоты по температуре плавления, насыщенные растворы и кривые растворимости, фильтрование, кристаллизация, дистилляция и хроматография (Rf).',
  isPopulated: true,
  concepts: {
    paragraphs: [
      {
        headingEN: '1. Pure Substances vs. Mixtures & Sharp Melting Points',
        headingRU: '1. Чистые вещества и смеси: температура плавления как тест чистоты',
        bodyEN:
          'In everyday adverts, "pure orange juice" means nothing extra was added—but in Chemistry, a pure substance consists of only ONE single element or ONE single compound with nothing else mixed in! Even tap water or bottled mineral water is a mixture because it contains dissolved calcium and magnesium salts. How can a chemist prove whether a white powder is pure aspirin or an impure mixture? By heating it and recording its melting point! A pure substance has a fixed, sharp melting point and boiling point (for instance, pure ice melts cleanly at exactly 0 °C and pure water boils at 100 °C). By contrast, a mixture melts and boils gradually over a wide temperature range—adding salt to ice lowers its melting point below 0 °C and makes it melt across −2 °C to −6 °C, while raising water’s boiling point slightly above 100 °C. Importantly, substances inside a mixture are not chemically bonded, so each keeps its own properties and can be separated using physical techniques.',
        bodyRU:
          'В магазине на соке пишут «100% чистый», но в химии чистое вещество (pure substance) состоит только из ОДНОГО элемента или ОДНОГО химического соединения без примесей! Даже чистая с виду водопроводная или минеральная вода — это смесь, содержащая растворённые соли. Химик проверяет чистоту по температуре плавления: у чистого вещества точка плавления и кипения всегда строго фиксирована и резка (чистый лёд плавится ровно при 0 °C, вода кипит при 100 °C). У смеси нет чёткой точки: она плавится и кипит в широком диапазоне температур. Например, посыпание льда солью снижает температуру плавления ниже 0 °C и растягивает процесс на несколько градусов. Компоненты смеси не связаны химическими связями и сохраняют свои свойства, поэтому их легко разделить физическими методами.',
        exampleEN:
          'Real-world example: UK councils spread rock salt grit on icy roads in winter because dissolved salt lowers the freezing point of water, preventing ice from forming even at −4 °C.',
        exampleRU:
          'Пример из жизни: зимой дороги посыпают солью, чтобы понизить температуру замерзания воды и не дать ей превратиться в лёд при −4 °C.',
      },
      {
        headingEN: '2. Solutions, Saturated Solutions & Solubility Curves',
        headingRU: '2. Растворы, насыщение и чтение кривых растворимости',
        bodyEN:
          'When sugar dissolves in tea, sugar is the solute (solid being dissolved), water is the solvent (liquid doing the dissolving), and sweet tea is the solution (a clear mixture). Sand will not dissolve in water, so sand is insoluble. Notice that dissolving obeys conservation of mass: dissolving 15 g of salt in 100 g of water always produces exactly 115 g of salty solution—no atoms vanish! However, a solvent cannot hold endless solute: once no more solute can dissolve at a given temperature (extra crystals sink to the bottom), the liquid becomes a saturated solution. Solubility measures the maximum mass of solute (in grams) that dissolves in 100 g of water at a specific temperature. For most solid solutes, solubility increases steeply as temperature rises because hotter water molecules move faster and collide with solute crystals more energetically. A solubility curve plots temperature (°C) on the x-axis against solubility (g per 100 g water) on the y-axis: if a hot saturated solution cools down, excess dissolved solute can no longer stay in solution and precipitates back out as pure crystals!',
        bodyRU:
          'Когда сахар растворяется в чае, сахар — это растворяемое вещество (solute), вода — растворитель (solvent), а сладкий чай — раствор (solution). Песок в воде не растворяется, он нерастворим (insoluble). При растворении выполняется закон сохранения массы: 15 г соли + 100 г воды всегда дают ровно 115 г раствора! Но при данной температуре в воде можно растворить лишь ограниченное количество вещества: когда очередная порция перестаёт растворяться и падает на дно, раствор становится насыщенным (saturated solution). Растворимость — это максимальная масса вещества в граммах, способная раствориться в 100 г воды при заданной температуре. У большинства твёрдых веществ растворимость растёт с нагревом. По графику кривой растворимости легко рассчитать, сколько чистых кристаллов выпадет в осадок при охлаждении горячего насыщенного раствора.',
        exampleEN:
          'Real-world example: Cold fizzy drinks hold more dissolved CO₂ gas than warm ones—unlike most solids, GASES become LESS soluble in hotter water, which is why warm lemonade goes flat fast!',
        exampleRU:
          'Пример из жизни: в отличие от твёрдых солей, ГАЗЫ хуже растворяются в горячей воде — поэтому тёплая газировка мгновенно выдыхается.',
      },
      {
        headingEN: '3. Filtration, Crystallisation, Simple & Fractional Distillation',
        headingRU: '3. Фильтрование, кристаллизация, простая и фракционная перегонка',
        bodyEN:
          'Chemists pick a separation method based on particle size, solubility, and boiling point. (1) Filtration separates an insoluble solid (such as sand) from a liquid or solution: tiny dissolved particles pass straight through microscopic pores in the folded filter paper as the clear filtrate, while larger insoluble grains stay trapped behind as the residue. (2) Evaporation & Crystallisation recover a soluble dissolved solid (such as copper sulfate or table salt) from a solution: gentle warming in an evaporating basin over a water bath drives off the water solvent slowly so large, regular crystals grow as the remaining saturated solution cools (boiling dry furiously risks spitting hot crystals and thermally decomposing hydrated salts!). (3) Simple Distillation recovers pure liquid solvent from a solution (such as pure drinking water from seawater): heating boils water at 100 °C into steam while salt stays behind; steam enters a cold-water-jacketed Liebig condenser (cold tap water enters at the LOWEST point and exits at the top to ensure full cooling!) and condenses into pure liquid distillate. (4) Fractional Distillation separates two or more miscible liquids with different boiling points—such as ethanol (78 °C) and water (100 °C)—using a tall glass fractionating column packed with beads so only the lowest-boiling vapour reaches the condenser first.',
        bodyRU:
          'Выбор метода разделения зависит от растворимости и температур кипения компонентов. (1) Фильтрование отделяет нерастворимый осадок (песок) от жидкости: раствор проходит сквозь поры фильтровальной бумаги в колбу (фильтрат), а крупные частицы остаются на фильтре (осадок / residue). (2) Выпаривание и кристаллизация выделяют растворённое твёрдое вещество: раствор осторожно упаривают на водяной бане до появления первых кристаллов и оставляют остывать, чтобы выросли крупные чистые кристаллы. (3) Простая дистилляция (перегонка) получает чистый жидкий растворитель (например, пресную воду из морской): вода закипает при 100 °C, пар поступает в холодильник Либиха (холодная вода подаётся СНИЗУ, а выходит СВЕРХУ для полного заполнения рубашки) и конденсируется в чистый дистиллят. (4) Фракционная перегонка разделяет смешавшиеся жидкости с разными температурами кипения (например, спирт 78 °C и воду 100 °C) с помощью высокой ректификационной колонны.',
        exampleEN:
          'Real-world example: Rock salt is a mixture of insoluble grit and soluble salt—to purify it in school, crush it, dissolve in warm water, filter out the grit, and crystallise pure white salt crystals.',
        exampleRU:
          'Пример из жизни: чтобы очистить каменную соль от песка, смесь растворяют в воде, отфильтровывают песок, а чистую соль получают кристаллизацией.',
      },
      {
        headingEN: '4. Paper Chromatography & Calculating Retention Factor (Rf)',
        headingRU: '4. Бумажная хроматография и расчёт коэффициента Rf',
        bodyEN:
          'How do forensic scientists separate a mixture of dissolved food dyes or ink pigments? Using paper chromatography! Draw a horizontal start line near the bottom of chromatography paper (the stationary phase) using a GRAPHITE PENCIL—never use ink, because ink would dissolve and smudge up the paper! Place tiny concentrated spots of unknown ink and known reference dyes along the pencil line, then stand the bottom edge in a shallow beaker of solvent (the mobile phase, such as water or ethanol) keeping the solvent level STRICTLY BELOW the pencil baseline so the spots do not wash straight into the beaker. As the solvent soaks upward by capillary action, soluble dyes travel up the paper at different speeds: dyes that are MORE soluble in the solvent and stick LESS strongly to the paper travel further toward the top! Before the solvent reaches the top edge, remove the paper and immediately mark the furthest line reached by the liquid—the solvent front—with a pencil. Every pure dye has a characteristic retention factor, calculated as Rf = distance moved by dye ÷ distance moved by solvent front (always between 0 and 1, with NO units). Matching spots at identical heights prove which dyes are inside the mystery mixture.',
        bodyRU:
          'Чтобы разделить смесь растворённых красителей или чернил, используют бумажную хроматографию. Внизу полоски хроматографической бумаги (неподвижная фаза) проводят линию старта ПРОСТЫМ КАРАНДАШОМ — ручку использовать нельзя, иначе её чернила сами растворятся и испортят опыт! На линию наносят капли исследуемой смеси и эталонных красителей, а бумагу опускают в стакан с растворителем (подвижная фаза — вода или спирт) так, чтобы уровень жидкости был НИЖЕ карандашной линии, иначе образцы смоются в стакан. Поднимаясь вверх по бумаге, растворитель увлекает красители с разной скоростью: более растворимые вещества поднимаются выше. Когда растворитель почти дошёл до верха, отмечают границу — фронт растворителя (solvent front). Каждое чистое вещество характеризуется коэффициентом удержания Rf = путь пятна красителя ÷ путь фронта растворителя (значение всегда от 0 до 1 и без единиц измерения).',
        exampleEN:
          'Real-world example: Sports anti-doping labs use advanced chromatography to separate trace substances in urine samples and match their exact Rf fingerprint against banned compounds.',
        exampleRU:
          'Пример из жизни: антидопинговые лаборатории используют хроматографию, чтобы разделить вещества в пробах и сравнить их Rf с базой запрещённых препаратов.',
      },
    ],
    misconception: {
      wrongIdeaEN:
        'Students commonly draw the chromatography baseline in pen or put the pencil line UNDER the water level in the beaker—and claim an Rf value can be larger than 1 (e.g. 1.25).',
      wrongIdeaRU:
        'Ученики часто чертят линию старта ручкой или опускают бумагу так, что капли краски оказываются ПОД водой в стакане — а при расчётах иногда получают Rf больше 1.',
      correctionEN:
        'The baseline MUST be pencil (insoluble graphite does not run) and MUST sit ABOVE the solvent surface so dyes travel UP with rising solvent instead of dissolving straight down into the beaker! And because a dye can never outrun the solvent front carrying it, Rf = dye distance ÷ solvent distance is ALWAYS ≤ 1.',
      correctionRU:
        'Линию чертят только карандашом (графит не растворяется) и держат её ВЫШЕ уровня растворителя, чтобы краска поднималась вверх, а не смылась в воду! И так как краситель не может обогнать несущий его растворитель, Rf всегда меньше или равен 1.',
    },
  },
  formulas: {
    cards: [
      {
        nameEN: 'Chromatography Retention Factor (Rf)',
        nameRU: 'Коэффициент удержания Rf в хроматографии',
        equation: 'Rf = Distance moved by dye ÷ Distance moved by solvent front',
        unitsEN: 'Both distances in cm or mm (same unit)   |   Rf has NO units (0 < Rf ≤ 1)',
        unitsRU: 'Оба расстояния в см или мм   |   Rf не имеет единиц измерения (0 < Rf ≤ 1)',
        conversionNoteEN:
          'Always measure both distances vertically upward from the pencil start line to the centre of the dye spot and to the solvent front!',
        conversionNoteRU:
          'Всегда измеряйте оба расстояния от карандашной линии старта до центра пятна и до фронта растворителя!',
      },
      {
        nameEN: 'Conservation of Mass in Dissolving',
        nameRU: 'Закон сохранения массы при растворении',
        equation: 'Mass of Solution = Mass of Solute + Mass of Solvent',
        unitsEN: 'Mass measured in grams (g)',
        unitsRU: 'Масса в граммах (г)',
      },
      {
        nameEN: 'Crystal Yield from Cooling a Solubility Curve',
        nameRU: 'Выход кристаллов при охлаждении насыщенного раствора',
        equation: 'Crystals Formed = Solubility(Hot °C) − Solubility(Cold °C)',
        unitsEN: 'Values read in g per 100 g of water (scale by water mass if ≠ 100 g)',
        unitsRU: 'Значения в г на 100 г воды (пересчитайте пропорцией, если воды не 100 г)',
      },
    ],
    workedExamples: [
      {
        titleEN: 'Worked Example 1: Calculating Paper Chromatography Rf Value',
        titleRU: 'Пример 1: Расчёт коэффициента Rf по хроматограмме',
        problemEN:
          'On a chromatogram, the solvent front travelled 8.0 cm above the pencil start line. Blue dye spot B moved 5.2 cm from the pencil line. Calculate the Rf value of Blue dye B.',
        problemRU:
          'На хроматограмме фронт растворителя поднялся на 8.0 см от линии старта. Пятно синего красителя B прошло 5.2 см. Вычислите значение Rf для красителя B.',
        steps: [
          {
            labelEN: 'Step 1 — Identify distances from pencil baseline',
            labelRU: 'Шаг 1 — Запишите оба расстояния от линии старта',
            detailEN: 'Distance of dye = 5.2 cm; Distance of solvent front = 8.0 cm.',
            detailRU: 'Путь красителя = 5.2 см; Путь растворителя = 8.0 см.',
          },
          {
            labelEN: 'Step 2 — Apply Rf = dye ÷ solvent (no units!)',
            labelRU: 'Шаг 2 — Разделите путь красителя на путь растворителя',
            detailEN: 'Rf = 5.2 ÷ 8.0 = 0.65.',
            detailRU: 'Rf = 5.2 ÷ 8.0 = 0.65.',
          },
        ],
        answerEN: 'Rf = 0.65 (no units; check: 0.65 < 1)',
        answerRU: 'Rf = 0.65 (без единиц измерения; проверка: 0.65 < 1)',
      },
      {
        titleEN: 'Worked Example 2: Reading a Solubility Curve & Cooling Crystals',
        titleRU: 'Пример 2: Расчёт выпавших кристаллов по кривой растворимости',
        problemEN:
          'Potassium nitrate has a solubility of 110 g per 100 g water at 60 °C, and 32 g per 100 g water at 20 °C. If a saturated solution in 50 g of water cools from 60 °C to 20 °C, what mass of crystals forms?',
        problemRU:
          'Растворимость нитрата калия равна 110 г на 100 г воды при 60 °C и 32 г на 100 г воды при 20 °C. Какая масса кристаллов выпадет при охлаждении насыщенного раствора в 50 г воды с 60 °C до 20 °C?',
        steps: [
          {
            labelEN: 'Step 1 — Find crystal drop per 100 g of water',
            labelRU: 'Шаг 1 — Найдите разницу растворимости на 100 г воды',
            detailEN: 'Crystals per 100 g water = 110 g − 32 g = 78 g.',
            detailRU: 'Выпадет на 100 г воды = 110 г − 32 г = 78 г.',
          },
          {
            labelEN: 'Step 2 — Scale to 50 g of water (half of 100 g)',
            labelRU: 'Шаг 2 — Пересчитайте на 50 г воды (половина от 100 г)',
            detailEN: '78 g × (50 ÷ 100) = 39 g of crystals.',
            detailRU: '78 г × (50 ÷ 100) = 39 г кристаллов.',
          },
        ],
        answerEN: 'Mass of crystals formed = 39 g',
        answerRU: 'Масса выпавших кристаллов = 39 г',
      },
    ],
  },
  practical: {
    titleEN: 'Investigating Mystery Food Dyes Using Paper Chromatography & Rf Analysis',
    titleRU: 'Лабораторная работа: Анализ неизвестной смеси красителей методом хроматографии',
    aimEN:
      'To separate the coloured dyes inside a mystery green sweet coating and identify which pure dyes (E102 Yellow, E133 Blue, E129 Red) it contains by calculating Rf values.',
    aimRU:
      'Разделить красители из зелёной глазури конфеты и определить её состав (жёлтый E102, синий E133, красный E129), сравнив их значения Rf.',
    apparatus: [
      {en: 'Rectangular chromatography paper strip + wooden splint & paperclip', ru: 'Полоска хроматографической бумаги, палочка и скрепка'},
      {en: '250 cm³ glass beaker with 1 cm depth of distilled water (solvent)', ru: 'Химический стакан 250 см³ с 1 см дистиллированной воды'},
      {en: 'Graphite pencil, 30 cm ruler & fine capillary spotting tubes', ru: 'Простой карандаш, линейка 30 см и тонкие капилляры для нанесения точек'},
    ],
    methodSteps: [
      {
        en: 'Draw a faint horizontal baseline with a pencil 2.0 cm above the bottom edge of the chromatography paper and mark four evenly spaced crosses: M (Mystery), Y, B, R.',
        ru: 'Простым карандашом проведите горизонтальную линию в 2.0 см от нижнего края бумаги и отметьте 4 точки: M (смесь), Y, B, R.',
      },
      {
        en: 'Use clean capillary tubes to place tiny, concentrated spots of each dye onto its cross and allow to dry completely.',
        ru: 'Отдельными чистыми капиллярами нанесите крошечные капли красителей на крестики и дайте им высохнуть.',
      },
      {
        en: 'Pour ~1 cm depth of water into the beaker and hang the paper from a wooden splint so the water touches the bottom edge BELOW the pencil line.',
        ru: 'Налейте в стакан ~1 см воды и подвесьте бумагу так, чтобы край бумаги касался воды НИЖЕ карандашной линии.',
      },
      {
        en: 'Remove the paper when the water solvent front is 2 cm from the top, immediately mark the wet solvent front in pencil, dry, measure spot centres, and compute Rf.',
        ru: 'Достаньте бумагу за 2 см до верхнего края, сразу отметьте фронт воды карандашом, высушите и вычислите Rf.',
      },
    ],
    iv: {en: 'Type of dye / sweet sample spotted on the baseline', ru: 'Вид нанесённого красителя / образца'},
    dv: {en: 'Distance travelled by separated spots & calculated Rf value', ru: 'Высота подъёма пятен и вычисленное значение Rf'},
    cv: [
      {en: 'Same solvent (distilled water) & same type of chromatography paper', ru: 'Один и тот же растворитель (вода) и тип бумаги'},
      {en: 'Spots placed on the exact same 2.0 cm baseline height & run at room temperature', ru: 'Одинаковая высота линии старта (2.0 см) и комнатная температура'},
    ],
    safety: [
      {
        en: 'Wear safety goggles throughout; if using ethanol solvent instead of water for permanent inks, keep strictly away from naked Bunsen flames (flammable).',
        ru: 'Наденьте защитные очки; при замене воды на спирт (для водостойких чернил) держите его вдали от открытого огня.',
      },
    ],
    tableTitleEN: 'Sample Chromatography Spot Measurements (Solvent Front = 8.0 cm)',
    tableTitleRU: 'Образец измерений хроматограммы (фронт растворителя = 8.0 см)',
    tableHeaders: [
      {en: 'Sample / Spot', ru: 'Образец / Пятно'},
      {en: 'Number of Spots', ru: 'Число пятен'},
      {en: 'Spot Distance (cm)', ru: 'Путь пятна (см)'},
      {en: 'Solvent Front (cm)', ru: 'Фронт (см)'},
      {en: 'Calculated Rf', ru: 'Расчётный Rf'},
    ],
    tableRows: [
      ['Known Yellow (E102)', '1 (pure)', '3.6', '8.0', '0.45'],
      ['Known Blue (E133)', '1 (pure)', '6.4', '8.0', '0.80'],
      ['Known Red (E129)', '1 (pure)', '2.0', '8.0', '0.25'],
      ['Mystery Green (Spot 1)', '2 (mixture)', '3.6', '8.0', '0.45'],
      ['Mystery Green (Spot 2)', '2 (mixture)', '6.4', '8.0', '0.80'],
    ],
    dataQuestions: [
      {
        id: 'c2-dq1',
        qEN: 'From the table above, which statement about Mystery Green sweet dye is scientifically supported?',
        qRU: 'Какой научный вывод о зелёном красителе следует из приведённой таблицы?',
        options: [
          {en: 'Mystery Green is an impure mixture containing E102 Yellow (Rf 0.45) and E133 Blue (Rf 0.80), with no E129 Red', ru: 'Зелёный краситель — это смесь жёлтого E102 (Rf 0.45) и синего E133 (Rf 0.80), без красного E129'},
          {en: 'Mystery Green is a single pure green substance', ru: 'Зелёный краситель — одно чистое вещество'},
          {en: 'Mystery Green contains all three known dyes', ru: 'Содержит все три эталонных красителя'},
        ],
        correct: 0,
        expEN: 'Two spots prove it is a mixture, and matching Rf values (0.45 and 0.80) identify E102 Yellow and E133 Blue.',
        expRU: 'Два пятна доказывают, что это смесь, а совпадение Rf (0.45 и 0.80) точно указывает на E102 и E133.',
      },
      {
        id: 'c2-dq2',
        qEN: 'What would happen if a sample spot contained an insoluble pigment like powdered charcoal in water?',
        qRU: 'Что произойдёт в воде с нерастворимым в воде красителем?',
        options: [
          {en: 'It would stay motionless on the pencil baseline (Rf = 0) unless tested with a different solvent like ethanol', ru: 'Он останется на линии старта (Rf = 0), пока мы не заменим растворитель на другой (например, спирт)'},
          {en: 'It would reach an Rf value of 1.5', ru: 'Его коэффициент Rf станет равен 1.5'},
          {en: 'It would turn the pencil line into ink', ru: 'Он растворит карандашную линию'},
        ],
        correct: 0,
        expEN: 'Insoluble substances cannot dissolve in the mobile water phase so they remain on the start line (Rf = 0).',
        expRU: 'Нерастворимое вещество не переходит в подвижную фазу воды и остаётся на старте (Rf = 0).',
      },
    ],
  },
  glossary: [
    {
      id: 'c2-g1',
      termEN: 'Pure Substance',
      termRU: 'Чистое вещество',
      partOfSpeech: 'noun',
      definitionEN: 'A material containing only one element or one compound, characterised by a sharp fixed melting and boiling point.',
      definitionRU: 'Материал из одного элемента или одного соединения, имеющий чёткую постоянную температуру плавления и кипения.',
      contextEN: 'Pure distilled water always melts sharply at 0 °C and boils at 100 °C at standard pressure.',
      contextRU: 'Чистая дистиллированная вода всегда плавится ровно при 0 °C и кипит при 100 °C.',
    },
    {
      id: 'c2-g2',
      termEN: 'Solute',
      termRU: 'Растворяемое вещество',
      partOfSpeech: 'noun',
      definitionEN: 'The substance (usually a solid or gas) that dissolves into a liquid solvent to form a solution.',
      definitionRU: 'Вещество, которое растворяется в растворителе с образованием раствора.',
      contextEN: 'When preparing seawater in a lab, sodium chloride salt is the solute and water is the solvent.',
      contextRU: 'При приготовлении солёной воды поваренная соль выступает растворяемым веществом (solute).',
    },
    {
      id: 'c2-g3',
      termEN: 'Solvent',
      termRU: 'Растворитель',
      partOfSpeech: 'noun',
      definitionEN: 'A liquid (such as water or ethanol) capable of dissolving a solute to create a solution.',
      definitionRU: 'Жидкость (вода, спирт и др.), в которой растворяется другое вещество.',
      contextEN: 'Nail varnish does not dissolve in water, so acetone is used as a suitable organic solvent.',
      contextRU: 'Лак для ногтей не растворяется в воде, поэтому для него используют другой растворитель — ацетон.',
    },
    {
      id: 'c2-g4',
      termEN: 'Saturated Solution',
      termRU: 'Насыщенный раствор',
      partOfSpeech: 'noun',
      definitionEN: 'A solution holding the maximum possible mass of dissolved solute at that temperature, so extra solute sinks.',
      definitionRU: 'Раствор с предельной концентрацией вещества при данной температуре, в котором новые кристаллы больше не растворяются.',
      contextEN: 'Cooling a hot saturated copper sulfate solution causes excess blue crystals to precipitate out.',
      contextRU: 'При охлаждении горячего насыщенного раствора медного купороса излишек соли выпадает в виде синих кристаллов.',
    },
    {
      id: 'c2-g5',
      termEN: 'Filtration',
      termRU: 'Фильтрование',
      partOfSpeech: 'noun',
      definitionEN: 'Separating an insoluble solid from a liquid or solution by pouring through porous filter paper.',
      definitionRU: 'Отделение нерастворимого твёрдого осадка от жидкости пропусканием через пористый фильтр.',
      contextEN: 'After filtration, wet sand remains on the paper as the residue while salty water passes into the flask.',
      contextRU: 'После фильтрования песок остаётся на бумаге как осадок, а солёная вода стекает в колбу.',
    },
    {
      id: 'c2-g6',
      termEN: 'Filtrate & Residue',
      termRU: 'Фильтрат и осадок на фильтре',
      partOfSpeech: 'nouns',
      definitionEN: 'The filtrate is the clear liquid passing through filter paper; the residue is the insoluble solid trapped on top.',
      definitionRU: 'Фильтрат — жидкость, прошедшая сквозь фильтр; осадок (residue) — твёрдые частицы, оставшиеся на бумаге.',
      contextEN: 'Only dissolved solutes small enough to pass through paper pores enter the clear filtrate.',
      contextRU: 'Через поры фильтра в прозрачный фильтрат проходят только растворённые частицы и молекулы растворителя.',
    },
    {
      id: 'c2-g7',
      termEN: 'Crystallisation',
      termRU: 'Кристаллизация',
      partOfSpeech: 'noun',
      definitionEN: 'Gently evaporating a solvent to concentrate a solution, then cooling so a soluble solid forms pure crystals.',
      definitionRU: 'Медленное упаривание растворителя с последующим охлаждением для роста кристаллов растворённого вещества.',
      contextEN: 'Heating over a steam bath during crystallisation yields large copper sulfate crystals without scorching them.',
      contextRU: 'Кристаллизация на водяной бане позволяет вырастить крупные кристаллы медного купороса без их разложения.',
    },
    {
      id: 'c2-g8',
      termEN: 'Simple Distillation',
      termRU: 'Простая дистилляция (перегонка)',
      partOfSpeech: 'noun',
      definitionEN: 'Boiling a liquid from a solution and cooling the vapour in a condenser to collect the pure liquid solvent.',
      definitionRU: 'Нагрев раствора до кипения с последующим охлаждением пара в холодильнике для сбора чистого растворителя.',
      contextEN: 'Coastal desalination plants use distillation to obtain pure drinking water from salty ocean water.',
      contextRU: 'Опреснительные станции используют дистилляцию для получения чистой питьевой воды из морской.',
    },
    {
      id: 'c2-g9',
      termEN: 'Chromatography',
      termRU: 'Хроматография',
      partOfSpeech: 'noun',
      definitionEN: 'Separating dissolved substances (such as dyes) based on how fast they move carried by a mobile solvent along paper.',
      definitionRU: 'Разделение растворённых веществ по разной скорости их движения с потоком растворителя по бумаге.',
      contextEN: 'Paper chromatography revealed three hidden food colours inside the brown chocolate coating.',
      contextRU: 'Бумажная хроматография выявила три скрытых красителя внутри коричневой глазури конфеты.',
    },
    {
      id: 'c2-g10',
      termEN: 'Retention Factor (Rf)',
      termRU: 'Коэффициент удержания (Rf)',
      partOfSpeech: 'noun',
      definitionEN: 'The ratio of distance travelled by a substance spot to distance travelled by the solvent front (always ≤ 1).',
      definitionRU: 'Отношение расстояния, пройденного пятном красителя, к пути фронта растворителя (всегда ≤ 1).',
      contextEN: 'Because both dyes shared an identical Rf value of 0.62 in water, they are likely the same compound.',
      contextRU: 'Поскольку оба пятна показали одинаковый Rf = 0.62 в воде, это одно и то же вещество.',
    },
  ],
  exam: {
    level1: [
      {
        id: 'c2-l1-1',
        tier: 1,
        marks: 1,
        command: 'State',
        qEN: 'During simple distillation, why does cold tap water enter the Liebig condenser at the bottom connection and leave at the top?',
        qRU: 'Почему при дистилляции холодную воду подают в холодильник Либиха снизу, а отводят сверху?',
        options: [
          {en: 'So the outer cooling jacket fills completely with cold water for maximum condensation', ru: 'Чтобы водяная рубашка заполнилась полностью и охлаждала пар максимально эффективно'},
          {en: 'To boil the distilled water faster', ru: 'Чтобы дистиллят быстрее закипел'},
          {en: 'So salt can pass into the beaker', ru: 'Чтобы соль прошла в стакан'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Ensures condenser jacket stays completely full of cold water around the inner tube.',
        markSchemeRU: '1 балл: обеспечивает полное заполнение охлаждающей рубашки водой.',
      },
      {
        id: 'c2-l1-2',
        tier: 1,
        marks: 2,
        command: 'Identify',
        qEN: 'Sample A melts sharply at 135 °C. Sample B melts gradually between 124 °C and 131 °C. Identify which sample is pure and explain how the data shows this.',
        qRU: 'Образец A плавится резко при 135 °C, а образец B — постепенно от 124 °C до 131 °C. Какой образец чистый?',
        options: [
          {en: 'Sample A is pure because pure substances melt at a single sharp temperature', ru: 'Образец A чистый, так как чистые вещества плавятся при одной чёткой температуре'},
          {en: 'Sample B is pure because mixtures have fixed melting points', ru: 'Образец B чистый'},
          {en: 'Both are pure elements', ru: 'Оба чистые элементы'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Sample A is pure; 1 mark: Pure substances have a fixed/sharp melting point whereas impurities lower and broaden the melting range.',
        markSchemeRU: '1 балл: образец A чистый; 1 балл: примеси снижают и растягивают диапазон плавления.',
      },
      {
        id: 'c2-l1-3',
        tier: 1,
        marks: 1,
        command: 'Calculate',
        qEN: 'If 24 g of sugar dissolves completely in 120 g of warm water, what is the total mass of the sugar solution?',
        qRU: 'Если 24 г сахара полностью растворить в 120 г тёплой воды, чему равна общая масса раствора?',
        options: [
          {en: '144 g', ru: '144 г'},
          {en: '120 g', ru: '120 г'},
          {en: '96 g', ru: '96 г'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: 24 + 120 = 144 g (conservation of mass).',
        markSchemeRU: '1 балл: 24 + 120 = 144 г (закон сохранения массы).',
      },
    ],
    level2: [
      {
        id: 'c2-l2-1',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'A student drew the chromatography start line in black pen and poured solvent up above the dye spots. State TWO errors here and explain why each ruins the experiment.',
        qRU: 'Ученик начертил линию старта чёрной ручкой и налил воду выше уровня капель. Назовите две ошибки и их последствия.',
        options: [
          {en: '1) Pen ink dissolves and separates up the paper contaminating spots (use pencil); 2) Solvent above spots washes all dyes directly into the beaker instead of rising up the paper', ru: '1) Чернила ручки растворятся и смешаются с пробой (нужен карандаш); 2) Вода выше уровня капель смоет красители в стакан вместо подъёма по бумаге'},
          {en: '1) Pencil smudges easily; 2) Solvent must cover the spots to dissolve them faster', ru: '1) Карандаш пачкает бумагу; 2) Растворитель должен покрывать точки'},
          {en: 'There are no errors in this setup', ru: 'Ошибок нет'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Pen ink dissolves/runs vs pencil graphite insoluble; 2 marks: Solvent above spots washes dyes down into the beaker instead of carrying them up.',
        markSchemeRU: '1 балл: чернила ручки растворятся (нужен карандаш); 2 балла: капли смоются в стакан и не поднимутся вверх.',
      },
      {
        id: 'c2-l2-2',
        tier: 2,
        marks: 3,
        command: 'Calculate',
        qEN: 'In a chromatography test, the solvent front moved 9.0 cm and Orange dye spot moved 5.4 cm. Calculate its Rf value and explain how a second dye with Rf = 0.85 differs in solubility.',
        qRU: 'Фронт растворителя прошёл 9.0 см, а оранжевое пятно — 5.4 см. Вычислите Rf и сравните с красителем, у которого Rf = 0.85.',
        options: [
          {en: 'Rf = 5.4 ÷ 9.0 = 0.60; the Rf = 0.85 dye is more soluble in the solvent and attracts less strongly to the paper', ru: 'Rf = 5.4 ÷ 9.0 = 0.60; краситель с Rf = 0.85 лучше растворяется в растворителе и слабее держится за бумагу'},
          {en: 'Rf = 9.0 ÷ 5.4 = 1.67; less soluble', ru: 'Rf = 1.67; хуже растворяется'},
          {en: 'Rf = 3.6 cm; identical solubility', ru: 'Rf = 3.6 см; одинаковая растворимость'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: 5.4 ÷ 9.0; 1 mark: = 0.60 (no units); 1 mark: Rf 0.85 is more soluble in solvent / less attracted to paper.',
        markSchemeRU: '1 балл: 5.4 ÷ 9.0; 1 балл: = 0.60; 1 балл: вещество с Rf 0.85 более растворимо в подвижной фазе.',
      },
    ],
    level3: {
      id: 'c2-l3-1',
      marks: 6,
      command: 'Plan an Investigation (6 Marks)',
      promptEN:
        'A builder accidentally spilled a bucket containing a mixture of sand, solid table salt (sodium chloride), and water onto the lab floor. Write a step-by-step method explaining how a chemist could separate and recover ALL THREE pure components: clean dry sand, pure dry salt crystals, and pure liquid water.',
      promptRU:
        'В лаборатории перепутались песок, поваренная соль и вода. Составьте пошаговый план, как химик может выделить в чистом виде ВСЕ ТРИ компонента: сухой песок, кристаллы соли и чистую жидкую воду.',
      guidanceEN:
        'Just separating salt crystals by boiling loses the water as steam! Think which technique traps pure water FIRST—or run filtration then simple distillation + crystallisation.',
      guidanceRU:
        'Обычное выпаривание упустит воду в воздух в виде пара! Вспомните, как после фильтрования собрать и чистую воду, и соль.',
      rubricPoints: [
        {
          id: 'r1',
          pointEN: 'Stir thoroughly (adding distilled water if needed) so all soluble salt dissolves completely while sand remains insoluble.',
          pointRU: 'Тщательно перемешайте смесь (при необходимости добавив дистиллированной воды), чтобы соль полностью растворилась, а песок остался нерастворимым.',
        },
        {
          id: 'r2',
          pointEN: 'Step 1 (Filtration): Pour mixture through filter paper in a funnel into a conical flask—sand stays on paper as residue; salt water passes through as filtrate.',
          pointRU: 'Шаг 1 (Фильтрование): Пропустите смесь через бумажный фильтр — песок останется на бумаге, а солёный фильтрат стечёт в колбу.',
        },
        {
          id: 'r3',
          pointEN: 'Wash sand residue with a little distilled water and dry in a warm oven to recover clean dry sand.',
          pointRU: 'Промойте песок на фильтре небольшим количеством дистиллированной воды и высушите его в сушильном шкафу.',
        },
        {
          id: 'r4',
          pointEN: 'Step 2 (Simple Distillation): Heat the salty filtrate in a distillation flask connected to a cold-water Liebig condenser.',
          pointRU: 'Шаг 2 (Простая дистилляция): Нагрейте солёный фильтрат в перегонной колбе с холодильником Либиха.',
        },
        {
          id: 'r5',
          pointEN: 'Water boils at 100 °C, steam cools and condenses inside the Liebig condenser, and collects in a beaker as pure distilled liquid water.',
          pointRU: 'Вода кипит при 100 °C, пар конденсируется в холодильнике и стекает в стакан как чистая дистиллированная вода.',
        },
        {
          id: 'r6',
          pointEN: 'Step 3 (Crystallisation): Gently evaporate part of the remaining concentrated salt solution in an evaporating basin and cool to grow pure salt crystals, then pat dry.',
          pointRU: 'Шаг 3 (Кристаллизация): Упарьте оставшийся в колбе солевой раствор на водяной бане до кристаллизации и остудите, получив чистые кристаллы соли.',
        },
      ],
      modelAnswerEN:
        'First, stir the mixture well so every grain of soluble salt dissolves while the insoluble sand stays suspended. Step 1 — Filtration: Pour the mixture through a folded filter paper inside a funnel over a conical flask. Insoluble sand grains are too large for the paper pores and remain trapped on the filter paper as the residue, whereas dissolved salt and water pass through as the clear salt-water filtrate. Rinse the trapped sand with a squirt of distilled water to remove traces of salt and dry it in a warm oven to recover pure dry sand. Step 2 — Simple Distillation: Pour the salty filtrate into a round-bottomed distillation flask fitted with a thermometer and a Liebig condenser (cold water flowing in at the bottom and out at the top). Heat gently until the water boils at 100 °C: pure water vapour rises into the condenser, cools back into liquid, and drips into a clean beaker as pure liquid water. Step 3 — Crystallisation: Pour the remaining concentrated salt solution left inside the flask into an evaporating basin, warm gently over a steam bath until crystals start forming around the edge, then leave it to cool slowly so pure salt crystals form, and pat them dry with filter paper.',
      modelAnswerRU:
        'Сначала тщательно перемешайте смесь, чтобы вся растворимая соль перешла в раствор, а песок остался взвешенным. Шаг 1 — Фильтрование: вылейте смесь на бумажный фильтр в воронке над конической колбой. Крупные песчинки задержатся на фильтре (осадок), а солёная вода пройдёт в колбу (фильтрат). Промойте песок на фильтре каплей чистой воды и высушите в тёплом шкафу — первый компонент получен. Шаг 2 — Простая дистилляция: перелейте солёный фильтрат в перегонную колбу с холодильником Либиха (холодная вода подаётся снизу). При кипении при 100 °C чистый водяной пар поступит в холодильник, сконденсируется и соберётся в приёмнике как чистая жидкая вода — второй компонент получен. Шаг 3 — Кристаллизация: оставшийся в перегонной колбе концентрированный раствор соли осторожно упарьте на водяной бане до появления первых кристаллов и остудите, чтобы выросли чистые кристаллы соли — третий компонент выделен.',
    },
  },
};
