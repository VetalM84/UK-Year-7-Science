import {TextbookUnit} from '../types/textbook';

export const UNIT_C1: TextbookUnit = {
  id: 'c1',
  code: 'Unit C1',
  term: 'Term 1',
  weeks: 'Weeks 7–9',
  subject: 'Chemistry',
  titleEN: 'Particle Model & States of Matter',
  titleRU: 'Модель частиц и агрегатные состояния',
  subtitleEN:
    'Particle arrangement & energy, density & compressibility, state changes, heating/cooling curves, gas pressure, and diffusion.',
  subtitleRU:
    'Устройство частиц, плотность и сжимаемость, фазовые переходы, кривые нагрева/охлаждения, давление газов и диффузия.',
  isPopulated: true,
  concepts: {
    paragraphs: [
      {
        headingEN: '1. The Particle Model: Solids, Liquids & Gases',
        headingRU: '1. Модель частиц: твёрдые тела, жидкости и газы',
        bodyEN:
          'All matter—whether an iron nail, liquid water, or invisible air—is made of tiny particles (atoms, molecules, or ions) that are constantly moving and attract one another. In a SOLID, strong forces hold particles tightly together in a neat, regular 3D lattice. They cannot swap places, so they only vibrate around fixed positions—explaining why solids have a fixed shape, fixed volume, high density, and cannot be squashed (incompressible). In a LIQUID, particles remain touching and closely packed, so liquids are also almost incompressible and have a fixed volume; however, the particles have enough energy to slide past one another randomly, allowing liquids to flow and take the shape of their container. In a GAS, particles have overcome nearly all attractive forces: they sit far apart with huge empty spaces between them and zoom rapidly in straight lines in every direction, explaining why gases have low density, expand to fill any room, and compress easily when squeezed.',
        bodyRU:
          'Вся материя — железный гвоздь, жидкая вода или воздух — состоит из мельчайших частиц, которые постоянно движутся и притягиваются друг к другу. В ТВЁРДОМ ТЕЛЕ сильное притяжение удерживает частицы вплотную в правильной решётке; они лишь колеблются на месте, поэтому твёрдое тело сохраняет форму, объём, имеет высокую плотность и не сжимается. В ЖИДКОСТИ частицы по-прежнему соприкасаются, поэтому жидкость почти несжимаема и сохраняет объём, но энергии хватает на беспорядочное скольжение друг мимо друга — поэтому жидкость течёт и принимает форму сосуда. В ГАЗЕ частицы преодолели почти всё притяжение: между ними огромные пустые промежутки, они стремительно летят во все стороны, поэтому газ имеет малую плотность, заполняет любой объём и легко сжимается.',
        exampleEN:
          'Real-world example: You can push the plunger down easily on a sealed syringe filled with air (gas has wide empty spaces), whereas a sealed syringe filled with water (liquid particles already touch) will not budge.',
        exampleRU:
          'Пример из жизни: поршень закрытого шприца с воздухом легко сжимается (между молекулами газа много пустого места), а шприц с водой сжать почти невозможно (частицы уже вплотную).',
      },
      {
        headingEN: '2. Changes of State & Boiling vs. Evaporation',
        headingRU: '2. Фазовые переходы: кипение против испарения',
        bodyEN:
          'Heating or cooling a substance transfers thermal energy to or from its particles, causing physical state changes—no new chemical is formed, and mass is conserved. Melting (solid → liquid) and boiling (liquid → gas) require energy input to overcome forces of attraction between particles. Freezing (liquid → solid) and condensing (gas → liquid) happen when particles lose kinetic energy and strong attractions pull them back closer together. Some solids—such as solid carbon dioxide ("dry ice") or iodine crystals—skip the liquid phase altogether and turn straight into gas through sublimation. Crucially, boiling and evaporation are NOT identical: boiling happens rapidly throughout the entire liquid at one fixed boiling point (100 °C for pure water), forming bubbles inside the liquid, whereas evaporation happens slowly ONLY at the liquid surface at any temperature below the boiling point when the fastest surface particles escape into the air.',
        bodyRU:
          'При нагревании или охлаждении меняются энергия и связи частиц — происходят физические фазовые переходы без образования нового вещества (масса сохраняется). Плавление (твёрдое → жидкое) и кипение (жидкое → газ) требуют подвода энергии для преодоления притяжения частиц. Замерзание (жидкое → твёрдое) и конденсация (газ → жидкое) происходят при потере энергии и сближении частиц. Некоторые вещества (например, сухой лёд CO2) переходят из твёрдого состояния сразу в газ — это сублимация (sublimation). Важно отличать кипение от испарения: кипение идёт по всему объёму жидкости с пузырьками строго при температуре кипения (100 °C для чистой воды), а испарение идёт медленно только с поверхности и при любой температуре ниже точки кипения.',
        exampleEN:
          'Real-world example: A rain puddle evaporates on a 18 °C afternoon—nowhere near 100 °C—because the fastest-moving water molecules at the surface break free into the breeze.',
        exampleRU:
          'Пример из жизни: лужа высыхает на улице при +18 °C (далеко до 100 °C), потому что самые быстрые молекулы у самой поверхности воды постепенно улетают в воздух.',
      },
      {
        headingEN: '3. Interpreting Heating Curves & Flat Temperature Plateaus',
        headingRU: '3. Кривые нагревания и плоские горизонтальные участки',
        bodyEN:
          'If you place crushed ice at −20 °C in a beaker and heat it steadily while recording temperature every minute, the resulting heating curve is NOT a straight diagonal line—it has two striking horizontal flat plateaus at 0 °C and 100 °C. Along the sloping sections (−20 °C to 0 °C, and 0 °C to 100 °C), supplied heat increases the average kinetic energy of particles, so they vibrate or move faster and the thermometer reading climbs. However, along the flat plateau at 0 °C (melting) and at 100 °C (boiling), the temperature stops rising completely even though the Bunsen burner is still roaring underneath! Why? During a change of state, all incoming thermal energy is used to weaken or break the intermolecular forces holding particles together rather than making them move faster. Only once every crystal has melted—or every drop has boiled—does temperature climb again. Pure substances melt and boil at sharp, fixed temperatures, whereas impure mixtures melt over a wider, lower range.',
        bodyRU:
          'Если нагревать лёд от −20 °C и каждую минуту снимать показания термометра, график получится не прямой линией, а с двумя горизонтальными площадками (плато) при 0 °C и 100 °C. На наклонных участках тепло увеличивает кинетическую энергию частиц — они двигаются быстрее, и температура растёт. Но на горизонтальном участке при 0 °C (плавление) и 100 °C (кипение) температура перестаёт расти, хотя горелка продолжает греть! Причина: во время фазового перехода вся поступающая энергия тратится на ослабление и разрыв связей между частицами, а не на их разгон. Только когда весь лёд растает, температура снова пойдёт вверх. Чистые вещества плавятся и кипят при строго постоянной температуре, а примеси размывают этот участок.',
        exampleEN:
          'Real-world example: Adding road salt to icy pavements lowers water’s freezing point below 0 °C, which is why gritters melt frost even on −3 °C winter mornings.',
        exampleRU:
          'Пример из жизни: посыпание обледенелых дорог солью снижает температуру замерзания воды ниже 0 °C, поэтому лёд тает даже в мороз −3 °C.',
      },
      {
        headingEN: '4. Gas Pressure & Diffusion in Gases and Liquids',
        headingRU: '4. Давление газов и диффузия в газах и жидкостях',
        bodyEN:
          'Gas particles bounce constantly off the inside walls of any container—like a balloon, aerosol can, or bicycle tyre. Each tiny collision exerts a small outward push; billions of collisions every second add up to macroscopic gas pressure. Two actions raise gas pressure inside a rigid container: (1) heating the gas, which gives particles more kinetic energy so they strike the walls faster, harder, and more frequently; or (2) squeezing the gas into a smaller volume (or pumping more particles in), which causes more collisions per second against each square centimetre of wall. Meanwhile, random particle motion also drives diffusion: gases diffuse quickly (e.g. perfume crossing a room in seconds) because gas particles move rapidly with wide gaps, whereas liquids diffuse slowly (e.g. purple potassium permanganate crystals spreading in water over minutes) because liquid particles constantly bump into close neighbours.',
        bodyRU:
          'Частицы газа непрерывно ударяются о внутренние стенки сосуда (шарика, шины, баллончика). Каждый удар создаёт микроскопический толчок, а миллиарды ударов в секунду образуют давление газа (gas pressure). Давление в закрытом жёстком сосуде растёт в двух случаях: при нагревании (частицы быстрее и сильнее бьют в стенки) или при сжатии в меньший объём (удары происходят чаще на каждый см² стенки). Хаотическое движение частиц также вызывает диффузию: в газах она идёт быстро (запах духов разлетается по комнате за секунды), так как молекулы летят с высокой скоростью в пустоте, а в жидкостях диффузия идёт медленно (кристалл марганцовки окрашивает стакан воды за минуты), потому что частицам мешают тесные соседи.',
        exampleEN:
          'Real-world example: Never throw a sealed deodorant can onto a bonfire—heating traps gas particles moving so fast that extreme pressure can burst the metal container.',
        exampleRU:
          'Пример из жизни: закрытый аэрозольный баллончик нельзя бросать в костёр, так как при нагревании давление ударов частиц газа возрастает настолько, что может разорвать металл.',
      },
    ],
    misconception: {
      wrongIdeaEN:
        'Students often think that when ice melts or water boils, the individual water particles themselves expand, melt, or get hotter during the flat plateau—and think the bubbles in boiling water are made of "air".',
      wrongIdeaRU:
        'Ученики часто думают, что при плавлении льда или кипении сами молекулы воды «тают», расширяются или нагреваются на плоском участке графика, а пузырьки при кипении состоят из «воздуха».',
      correctionEN:
        'Particles NEVER melt, expand, or change size! Individual H2O molecules stay the exact same size in ice, water, and steam; only the SPACING and MOTION between them change. Furthermore, the bubbles inside boiling water are pure water vapour (steam) gas, not air.',
      correctionRU:
        'Сами частицы НИКОГДА не тают, не плавятся и не раздуваются! Молекула H2O имеет одинаковый размер во льду, воде и паре — меняются только расстояния между молекулами и скорость их движения. А пузырьки в кипящей воде — это водяной пар (газообразная вода), а не воздух.',
    },
  },
  formulas: {
    cards: [
      {
        nameEN: 'Density Equation (Explained by Particle Packing)',
        nameRU: 'Плотность вещества (ρ = m / V)',
        equation: 'Density (ρ) = Mass (m) ÷ Volume (V)',
        unitsEN: 'g/cm³ or kg/m³   (Mass in g or kg; Volume in cm³ or m³)',
        unitsRU: 'г/см³ или кг/м³   (масса в г или кг; объём в см³ или м³)',
        conversionNoteEN:
          'Solids usually have higher density than gases because far more particles are packed into each 1 cm³.',
        conversionNoteRU:
          'У твёрдых тел плотность намного выше, чем у газов, так как в 1 см³ упаковано гораздо больше частиц.',
      },
      {
        nameEN: 'Temperature Scales: Celsius & Kelvin Intuition',
        nameRU: 'Температурные ориентиры чистой воды',
        equation: 'Melting/Freezing Point of Pure Water = 0 °C   |   Boiling Point = 100 °C',
        unitsEN: 'Degrees Celsius (°C)',
        unitsRU: 'Градусы Цельсия (°C)',
        conversionNoteEN:
          'If a sample melts at −2 °C to 0 °C and boils at 103 °C, it is an impure mixture (e.g. salty water), not pure water.',
        conversionNoteRU:
          'Если вода замерзает ниже 0 °C и кипит выше 100 °C — это нечистая смесь (например, солёная вода).',
      },
      {
        nameEN: 'Conservation of Mass During State Changes',
        nameRU: 'Сохранение массы при фазовых переходах',
        equation: 'Mass before state change = Mass after state change (in a sealed container)',
        unitsEN: 'grams (g) or kilograms (kg)',
        unitsRU: 'граммы (г) или килограммы (кг)',
      },
    ],
    workedExamples: [
      {
        titleEN: 'Worked Example 1: Explaining Density Differences Using Mass & Volume',
        titleRU: 'Пример 1: Расчёт плотности твёрдого образца и жидкости',
        problemEN:
          'A solid aluminium cube has a mass of 54 g and a volume of 20 cm³. Calculate its density in g/cm³, and compare why steam has a density of only 0.0006 g/cm³.',
        problemRU:
          'Алюминиевый кубик имеет массу 54 г и объём 20 см³. Вычислите его плотность в г/см³ и объясните, почему плотность пара всего 0.0006 г/см³.',
        steps: [
          {
            labelEN: 'Step 1 — Write formula & substitute',
            labelRU: 'Шаг 1 — Формула и подстановка',
            detailEN: 'Density = Mass ÷ Volume = 54 g ÷ 20 cm³.',
            detailRU: 'Плотность = Масса ÷ Объём = 54 г ÷ 20 см³.',
          },
          {
            labelEN: 'Step 2 — Calculate with correct unit',
            labelRU: 'Шаг 2 — Вычисление с единицей измерения',
            detailEN: '54 ÷ 20 = 2.7 g/cm³.',
            detailRU: '54 ÷ 20 = 2.7 г/см³.',
          },
          {
            labelEN: 'Step 3 — Particle model comparison',
            labelRU: 'Шаг 3 — Объяснение через модель частиц',
            detailEN:
              'Aluminium particles are packed tightly together in 20 cm³, whereas gas particles are spread far apart with mostly empty space, giving very little mass per cm³.',
            detailRU:
              'В твёрдом алюминии частицы плотно упакованы, а в газе между ними огромные пустые промежутки, поэтому масса в 1 см³ крошечная.',
          },
        ],
        answerEN: 'Density of aluminium = 2.7 g/cm³ (solid particles tightly packed)',
        answerRU: 'Плотность алюминия = 2.7 г/см³ (частицы плотно упакованы)',
      },
      {
        titleEN: 'Worked Example 2: Mass Conservation & State Identification',
        titleRU: 'Пример 2: Сохранение массы и определение агрегатного состояния',
        problemEN:
          '150 g of crushed ice at −10 °C is sealed inside a rigid flask and heated until it completely turns into steam at 110 °C. What is the mass of steam inside the sealed flask, and what state is Substance X (melting point −39 °C, boiling point 357 °C) at 20 °C?',
        problemRU:
          '150 г льда при −10 °C запаяли в колбу и нагрели до пара (110 °C). Какова масса пара в колбе, и в каком состоянии находится вещество X (плавление −39 °C, кипение 357 °C) при 20 °C?',
        steps: [
          {
            labelEN: 'Step 1 — Conservation of Mass',
            labelRU: 'Шаг 1 — Закон сохранения массы',
            detailEN:
              'No particles entered or escaped the sealed flask, so mass stays 150 g (the exact same number of H2O molecules remain).',
            detailRU:
              'Колба запаяна: ни одна молекула не ушла и не добавилась, поэтому масса остаётся 150 г.',
          },
          {
            labelEN: 'Step 2 — Compare 20 °C to melting & boiling points',
            labelRU: 'Шаг 2 — Сравнение 20 °C с точками плавления и кипения',
            detailEN:
              '20 °C is ABOVE −39 °C (already melted!) and BELOW 357 °C (not boiled yet!). Therefore Substance X (mercury) is a LIQUID at 20 °C.',
            detailRU:
              '20 °C ВЫШЕ −39 °C (уже расплавилось), но НИЖЕ 357 °C (ещё не кипит). Значит, вещество X (ртуть) — ЖИДКОСТЬ.',
          },
        ],
        answerEN: 'Mass of steam = 150 g; Substance X is a Liquid at 20 °C.',
        answerRU: 'Масса пара = 150 г; Вещество X при 20 °C является жидкостью.',
      },
    ],
  },
  practical: {
    titleEN: 'Plotting the Cooling Curve of Stearic Acid (Wax)',
    titleRU: 'Лабораторная работа: Построение кривой охлаждения стеариновой кислоты',
    aimEN:
      'To record the temperature of molten stearic acid as it cools and freezes, and identify its freezing point from the horizontal plateau on the cooling curve.',
    aimRU:
      'Измерить падение температуры жидкой стеариновой кислоты при остывании и определить её точку замерзания по горизонтальному плато.',
    apparatus: [
      {en: 'Boiling tube containing stearic acid (solid at room temp)', ru: 'Пробирка со стеариновой кислотой'},
      {en: '250 cm³ beaker half-filled with hot water (water bath ~80 °C)', ru: 'Стакан с горячей водой (~80 °C)'},
      {en: 'Clamp stand, boss & clamp', ru: 'Штатив с лапкой'},
      {en: 'Thermometer (−10 °C to 110 °C) & stopwatch', ru: 'Термометр и секундомер'},
      {en: 'Safety goggles', ru: 'Защитные очки'},
    ],
    methodSteps: [
      {
        en: 'Melt the stearic acid completely by placing the boiling tube in an 80 °C hot water bath until its temperature reaches about 78 °C.',
        ru: 'Расплавьте стеариновую кислоту, поставив пробирку в горячую водяную баню (~80 °C), пока термометр внутри не покажет около 78 °C.',
      },
      {
        en: 'Lift the boiling tube out of the hot water and clamp it safely in cool room air while keeping the thermometer bulb inside the liquid.',
        ru: 'Выньте пробирку из горячей воды, закрепите в лапке штатива на воздухе и оставьте термометр внутри жидкости.',
      },
      {
        en: 'Start the stopwatch immediately (0 min) and record the temperature every 60 seconds for 10 minutes.',
        ru: 'Запустите секундомер (0 мин) и записывайте температуру каждые 60 секунд в течение 10 минут.',
      },
      {
        en: 'Do NOT force or pull the thermometer once the wax turns solid—it will snap the glass bulb.',
        ru: 'Не выдёргивайте термометр, когда кислота застынет в твёрдое вещество — он может сломаться.',
      },
    ],
    iv: {en: 'Cooling time (minutes)', ru: 'Время охлаждения (минуты)'},
    dv: {en: 'Temperature of stearic acid (°C)', ru: 'Температура стеариновой кислоты (°C)'},
    cv: [
      {en: 'Mass of stearic acid in the tube', ru: 'Масса стеариновой кислоты в пробирке'},
      {en: 'Room air temperature & absence of drafts', ru: 'Температура воздуха в комнате и отсутствие сквозняков'},
    ],
    safety: [
      {
        en: 'Handle 80 °C hot water baths carefully while standing up and wearing goggles.',
        ru: 'Работайте с горячей водой 80 °C стоя и в защитных очках.',
      },
    ],
    tableTitleEN: 'Sample Cooling Curve Results: Molten Stearic Acid',
    tableTitleRU: 'Образец результатов: охлаждение стеариновой кислоты',
    tableHeaders: [
      {en: 'Time (min)', ru: 'Время (мин)'},
      {en: 'Temperature (°C)', ru: 'Температура (°C)'},
      {en: 'Physical State Observed', ru: 'Наблюдаемое состояние'},
    ],
    tableRows: [
      ['0', '78', 'Clear liquid'],
      ['1', '73', 'Clear liquid'],
      ['2', '69', 'Liquid + first white crystals'],
      ['3', '69', 'Liquid + solid freezing'],
      ['4', '69', 'Liquid + solid freezing'],
      ['5', '69', 'Mostly solid wax'],
      ['6', '64', 'White solid'],
      ['7', '58', 'White solid'],
    ],
    dataQuestions: [
      {
        id: 'c1-dq1',
        qEN: 'What is the freezing point (and melting point) of pure stearic acid according to the results table?',
        qRU: 'Какова температура замерзания (и плавления) чистой стеариновой кислоты по таблице?',
        options: [
          {en: '69 °C (where the temperature stays flat from minute 2 to minute 5)', ru: '69 °C (где температура держится на плато со 2-й по 5-ю минуту)'},
          {en: '78 °C', ru: '78 °C'},
          {en: '58 °C', ru: '58 °C'},
        ],
        correct: 0,
        expEN: 'The flat horizontal plateau at 69 °C marks the freezing point of pure stearic acid.',
        expRU: 'Горизонтальное плато при 69 °C показывает точку замерзания чистой стеариновой кислоты.',
      },
      {
        id: 'c1-dq2',
        qEN: 'Explain why the temperature stayed constant at 69 °C between minutes 2 and 5 even though heat kept escaping into the cooler room.',
        qRU: 'Объясните, почему температура оставалась равной 69 °C со 2-й по 5-ю минуту, хотя тепло уходило в прохладную комнату.',
        options: [
          {en: 'As particles formed bonds to freeze into a solid lattice, energy was released to the surroundings, balancing the heat loss', ru: 'При образовании связей кристаллической решётки выделялась энергия, компенсирующая охлаждение'},
          {en: 'The room suddenly heated up to 69 °C', ru: 'В комнате внезапно стало +69 °C'},
          {en: 'The thermometer froze at 69 °C', ru: 'Термометр застрял на отметке 69 °C'},
        ],
        correct: 0,
        expEN: 'Forming intermolecular attractions during freezing releases latent energy that offsets heat lost to the air, keeping temperature steady until freezing finishes.',
        expRU: 'При замерзании образование связей между молекулами высвобождает скрытую теплоту, удерживая температуру на 69 °C до полного затвердевания.',
      },
    ],
  },
  glossary: [
    {
      id: 'c1-g1',
      termEN: 'Particle Model',
      termRU: 'Модель частиц',
      partOfSpeech: 'noun',
      definitionEN: 'Scientific model representing matter as tiny moving spheres separated by space and held by forces.',
      definitionRU: 'Научная модель, описывающая вещество в виде движущихся частиц с промежутками и силами притяжения.',
      contextEN: 'Using the particle model, we can explain why gases compress easily while solids keep a rigid shape.',
      contextRU: 'С помощью модели частиц можно объяснить, почему газы легко сжимаются, а твёрдые тела держат форму.',
    },
    {
      id: 'c1-g2',
      termEN: 'Compressible',
      termRU: 'Сжимаемый',
      partOfSpeech: 'adjective',
      definitionEN: 'Able to be squeezed into a smaller volume because large empty gaps exist between particles.',
      definitionRU: 'Способный уменьшаться в объёме при сжатии из-за больших пустот между частицами.',
      contextEN: 'Gases are highly compressible, whereas solids and liquids are virtually incompressible.',
      contextRU: 'Газы хорошо сжимаемы, тогда как твёрдые тела и жидкости практически несжимаемы.',
    },
    {
      id: 'c1-g3',
      termEN: 'Sublimation',
      termRU: 'Сублимация (возгонка)',
      partOfSpeech: 'noun',
      definitionEN: 'Direct change of state from solid to gas without forming a liquid in between.',
      definitionRU: 'Прямой переход вещества из твёрдого состояния в газообразное, минуя жидкую фазу.',
      contextEN: 'Dry ice undergoes sublimation at room temperature, releasing clouds of cold carbon dioxide gas.',
      contextRU: 'Сухой лёд при комнатной температуре подвергается сублимации, сразу превращаясь в углекислый газ.',
    },
    {
      id: 'c1-g4',
      termEN: 'Condensation',
      termRU: 'Конденсация',
      partOfSpeech: 'noun',
      definitionEN: 'Change of state from gas to liquid when fast-moving vapour particles cool and slow down.',
      definitionRU: 'Переход газа в жидкость при охлаждении и замедлении молекул пара.',
      contextEN: 'Water droplets form on a cold bathroom mirror due to condensation of warm shower steam.',
      contextRU: 'Капли воды появляются на холодном зеркале в ванной из-за конденсации тёплого пара.',
    },
    {
      id: 'c1-g5',
      termEN: 'Evaporation',
      termRU: 'Испарение',
      partOfSpeech: 'noun',
      definitionEN: 'Slow escape of high-energy particles from a liquid surface into gas below the boiling point.',
      definitionRU: 'Постепенный выход самых быстрых частиц с поверхности жидкости в газ ниже точки кипения.',
      contextEN: 'Sweat cools your skin during running through evaporation, removing thermal energy.',
      contextRU: 'Пот охлаждает кожу во время бега за счёт испарения, унося тепловую энергию.',
    },
    {
      id: 'c1-g6',
      termEN: 'Gas Pressure',
      termRU: 'Давление газа',
      partOfSpeech: 'noun',
      definitionEN: 'Outward force per unit area caused by fast-moving gas particles colliding with container walls.',
      definitionRU: 'Сила, с которой удары быстрых частиц газа давят на стенки сосуда.',
      contextEN: 'Pumping extra air into a football increases the number of particle collisions and raises gas pressure.',
      contextRU: 'Накачивание воздуха в мяч увеличивает число столкновений частиц со стенками и повышает давление.',
    },
    {
      id: 'c1-g7',
      termEN: 'Boiling Point',
      termRU: 'Температура кипения',
      partOfSpeech: 'noun',
      definitionEN: 'The fixed temperature at which a pure liquid turns rapidly into gas throughout its entire volume.',
      definitionRU: 'Фиксированная температура, при которой чистая жидкость бурно переходит в газ по всему объёму.',
      contextEN: 'Pure water has a sharp boiling point of 100 °C at normal atmospheric pressure.',
      contextRU: 'Чистая вода имеет точную температуру кипения 100 °C при нормальном давлении.',
    },
    {
      id: 'c1-g8',
      termEN: 'Density',
      termRU: 'Плотность',
      partOfSpeech: 'noun',
      definitionEN: 'Mass packed into each unit volume of a substance (Mass ÷ Volume), linked to particle spacing.',
      definitionRU: 'Масса единицы объёма вещества (Масса ÷ Объём), зависящая от плотности упаковки частиц.',
      contextEN: 'Iron has a much higher density than oxygen gas because its atoms are packed tightly together.',
      contextRU: 'У железа гораздо выше плотность, чем у кислорода, так как его атомы упакованы вплотную.',
    },
    {
      id: 'c1-g9',
      termEN: 'Thermal Expansion',
      termRU: 'Тепловое расширение',
      partOfSpeech: 'noun',
      definitionEN: 'Increase in a material’s volume when heated as particles vibrate more strongly and push further apart.',
      definitionRU: 'Увеличение объёма тела при нагреве из-за более сильных колебаний и отталкивания частиц.',
      contextEN: 'Engineers leave small gaps between railway tracks to allow for thermal expansion on hot summer days.',
      contextRU: 'Инженеры оставляют зазоры между рельсами с учётом теплового расширения в летнюю жару.',
    },
  ],
  exam: {
    level1: [
      {
        id: 'c1-l1-1',
        tier: 1,
        marks: 1,
        command: 'State',
        qEN: 'State the process by which a gas turns directly into a liquid when cooled against a cold window.',
        qRU: 'Назовите процесс, при котором газ превращается в жидкость при охлаждении на холодном окне.',
        options: [
          {en: 'Condensation', ru: 'Конденсация'},
          {en: 'Sublimation', ru: 'Сублимация'},
          {en: 'Melting', ru: 'Плавление'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Condensation.',
        markSchemeRU: '1 балл: конденсация.',
      },
      {
        id: 'c1-l1-2',
        tier: 1,
        marks: 2,
        command: 'Describe',
        qEN: 'Describe the arrangement and movement of particles inside a solid block of copper.',
        qRU: 'Опишите расположение и движение частиц внутри твёрдого медного бруска.',
        options: [
          {en: 'Packed closely in a regular pattern and vibrating about fixed positions', ru: 'Плотно упакованы в правильной решётке и колеблются около фиксированных положений'},
          {en: 'Far apart and moving randomly at high speed', ru: 'Далеко друг от друга и хаотично летают'},
          {en: 'Close together but sliding freely past one another', ru: 'Близко, но свободно скользят друг мимо друга'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Regular tightly packed arrangement; 1 mark: vibrate in fixed positions.',
        markSchemeRU: '1 балл: плотная правильная решётка; 1 балл: колебания на месте.',
      },
      {
        id: 'c1-l1-3',
        tier: 1,
        marks: 1,
        command: 'Identify',
        qEN: 'A pure substance melts sharply at −7 °C and boils at 59 °C. Identify its state at room temperature (20 °C).',
        qRU: 'Чистое вещество плавится при −7 °C и кипит при 59 °C. Определите его состояние при комнатной температуре (20 °C).',
        options: [
          {en: 'Liquid', ru: 'Жидкость'},
          {en: 'Solid', ru: 'Твёрдое тело'},
          {en: 'Gas', ru: 'Газ'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Liquid (20 °C lies between −7 °C and 59 °C).',
        markSchemeRU: '1 балл: жидкость (20 °C находится между −7 °C и 59 °C).',
      },
    ],
    level2: [
      {
        id: 'c1-l2-1',
        tier: 2,
        marks: 3,
        command: 'Compare',
        qEN: 'Compare boiling and evaporation of water.',
        qRU: 'Сравните кипение и испарение воды.',
        options: [
          {en: 'Both change liquid into gas, whereas boiling happens throughout the liquid at 100 °C and evaporation happens only at the surface at any temperature', ru: 'Оба превращают жидкость в газ, но кипение идёт по всему объёму при 100 °C, а испарение — только с поверхности при любой температуре'},
          {en: 'Evaporation produces bubbles at 100 °C while boiling happens at 0 °C', ru: 'Испарение образует пузыри при 100 °C, а кипение при 0 °C'},
          {en: 'Boiling only occurs in solids', ru: 'Кипение бывает только у твёрдых тел'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Both liquid→gas; 1 mark: boiling at fixed BP throughout liquid; 1 mark: evaporation at surface below BP.',
        markSchemeRU: '1 балл: оба жидкость→газ; 1 балл: кипение во всём объёме при 100 °C; 1 балл: испарение с поверхности ниже точки кипения.',
      },
      {
        id: 'c1-l2-2',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'Explain in terms of particles why an inflated balloon shrinks when placed inside a −18 °C freezer.',
        qRU: 'Объясните с точки зрения частиц, почему надутый шарик сжимается в морозилке при −18 °C.',
        options: [
          {en: 'Air particles lose kinetic energy and slow down, hitting the inside rubber walls less often and with less force, lowering internal gas pressure', ru: 'Частицы воздуха теряют энергию, замедляются и реже и слабее ударяются о стенки шарика, снижая давление изнутри'},
          {en: 'The air particles freeze into tiny ice cubes and fall out of the rubber', ru: 'Молекулы воздуха замерзают и высыпаются сквозь резину'},
          {en: 'Individual oxygen molecules shrink to half their diameter', ru: 'Молекулы кислорода сами сжимаются вдвое'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Particles lose kinetic energy/move slower; 1 mark: fewer & weaker collisions with walls; 1 mark: internal pressure drops.',
        markSchemeRU: '1 балл: меньше скорость частиц; 1 балл: реже и слабее удары о стенки; 1 балл: падает давление газа.',
      },
    ],
    level3: {
      id: 'c1-l3-1',
      marks: 6,
      command: 'Explain (6 Marks)',
      promptEN:
        'A student heats crushed ice from −15 °C until it becomes steam at 115 °C. Explain what happens to the arrangement, movement, and energy of water particles during (1) heating solid ice, (2) the flat melting plateau at 0 °C, and (3) boiling into steam at 100 °C.',
      promptRU:
        'Ученик нагревает лёд от −15 °C до пара при 115 °C. Объясните, что происходит с расположением, движением и энергией частиц воды: (1) при нагреве льда, (2) на плато плавления при 0 °C и (3) при закипании в пар при 100 °C.',
      guidanceEN:
        'Cover all three stages clearly! Remember: never write that particles themselves melt or grow larger.',
      guidanceRU:
        'Раскройте все три этапа! Помните: сами частицы не плавятся и не увеличиваются в размере.',
      rubricPoints: [
        {
          id: 'r1',
          pointEN: 'Stage 1 (−15 °C to 0 °C): Particles in solid lattice gain kinetic energy and vibrate faster while staying fixed.',
          pointRU: 'Этап 1 (−15 → 0 °C): Частицы в твёрдой решётке набирают кинетическую энергию и колеблются быстрее на месте.',
        },
        {
          id: 'r2',
          pointEN: 'Stage 2 (0 °C plateau): Temperature stays constant because thermal energy breaks/weakens forces between particles.',
          pointRU: 'Этап 2 (плато 0 °C): Температура не растёт, так как энергия тратится на ослабление связей между частицами.',
        },
        {
          id: 'r3',
          pointEN: 'Liquid state: Particles remain close together in a random arrangement and slide past each other.',
          pointRU: 'Жидкое состояние: Частицы остаются близко в случайном порядке и скользят друг мимо друга.',
        },
        {
          id: 'r4',
          pointEN: 'Stage 3 (100 °C plateau): Energy overcomes remaining intermolecular forces so particles escape far apart into gas.',
          pointRU: 'Этап 3 (плато 100 °C): Энергия разрывает притяжение, и частицы разлетаются далеко друг от друга (газ).',
        },
        {
          id: 'r5',
          pointEN: 'Steam above 100 °C: Particles move rapidly in all directions with wide spaces between them.',
          pointRU: 'Пар выше 100 °C: Частицы быстро летят во все стороны с большими промежутками.',
        },
        {
          id: 'r6',
          pointEN: 'Accurately notes particle size stays unchanged throughout (no misconception).',
          pointRU: 'Чётко указано, что размер самих молекул не меняется.',
        },
      ],
      modelAnswerEN:
        'From −15 °C to 0 °C, water is a solid where H2O particles are packed tightly in a regular lattice. As heat enters, particles gain kinetic energy and vibrate faster around fixed positions, causing the temperature to rise. At 0 °C, the temperature stops rising (creating a flat plateau) because supplied thermal energy is used to weaken the strong forces holding the solid lattice together rather than increasing particle speed. Once melted into liquid water, particles remain close together in a random arrangement and slide past one another. Between 0 °C and 100 °C, heating makes liquid particles slide faster until boiling begins at 100 °C. Here, a second flat plateau occurs while energy completely overcomes the forces between molecules, allowing them to break free into steam. Above 100 °C, gas particles move very rapidly in straight lines with large empty spaces between them, while each individual H2O molecule stays the exact same size.',
      modelAnswerRU:
        'От −15 °C до 0 °C вода находится в твёрдом состоянии: молекулы H2O плотно упакованы в правильную решётку. При нагреве они получают кинетическую энергию и колеблются всё быстрее, поэтому температура растёт. При 0 °C температура останавливается (горизонтальное плато), так как поступающее тепло уходит на ослабление связей решётки, а не на разгон частиц. Став жидкостью, молекулы остаются близко друг к другу, но начинают свободно скользить. От 0 °C до 100 °C скорость их движения растёт, пока при 100 °C не наступает второе плато: энергия полностью преодолевает межмолекулярное притяжение, и вода превращается в пар. Выше 100 °C частицы газа стремительно летят во все стороны на больших расстояниях друг от друга, при этом размер каждой отдельной молекулы H2O не изменяется.',
    },
  },
};
