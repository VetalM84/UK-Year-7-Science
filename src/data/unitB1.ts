import {TextbookUnit} from '../types/textbook';

export const UNIT_B1: TextbookUnit = {
  id: 'b1',
  code: 'Unit B1',
  term: 'Term 1',
  weeks: 'Weeks 3–6',
  subject: 'Biology',
  titleEN: 'Cells, Microscopy & Organisation',
  titleRU: 'Клетки, микроскопия и уровни организации',
  subtitleEN:
    'Light microscopy, magnification & µm maths, animal vs. plant cells, specialised cells, diffusion, and organ hierarchy.',
  subtitleRU:
    'Световой микроскоп, расчёт увеличения (мкм), животная и растительная клетки, диффузия и уровни организации.',
  isPopulated: true,
  concepts: {
    paragraphs: [
      {
        headingEN: '1. Light Microscopy & Staining Transparent Cells',
        headingRU: '1. Световой микроскоп и окрашивание прозрачных клеток',
        bodyEN:
          'Living organisms are built from microscopic units called cells, typically only 10 to 100 micrometres (µm) wide—far too small for the naked eye to resolve. A compound light microscope uses two glass lenses to magnify a thin specimen placed on a glass slide: the eyepiece lens (usually ×10) at the top and a rotatable objective lens (typically ×4, ×10, or ×40) just above the stage. Always start focusing on the lowest-power objective lens using the coarse focus wheel to move the stage close without crashing the lens into the slide, then sharpen details gently using the fine focus wheel. Because most cells are nearly colourless, biologists add chemical stains: iodine solution stains starch grains and darkens the nucleus in plant onion epidermis, while methylene blue binds to DNA to make animal cheek cell nuclei stand out clearly.',
        bodyRU:
          'Все живые организмы состоят из микроскопических клеток размером обычно от 10 до 100 микрометров (мкм), невидимых невооружённым глазом. Световой микроскоп увеличивает тонкий препарат на предметном стекле с помощью двух систем линз: окуляра (обычно ×10) сверху и сменного объектива (×4, ×10 или ×40) над предметным столиком. Начинать настройку нужно всегда с самого слабого объектива, поднимая столик винтом грубой настройки (coarse focus), а затем доводить резкость винтом точной фокусировки (fine focus), чтобы не раздавить стекло. Поскольку клетки прозрачны, их окрашивают: раствор йода окрашивает ядро и крахмал в кожице лука, а метиленовый синий ярко выделяет ядра в клетках человеческого эпителия щеки.',
        exampleEN:
          'Real-world example: A paper-thin single layer of onion epidermis is peeled away before adding iodine because light must shine all the way through the specimen to reach the objective lens.',
        exampleRU:
          'Пример из жизни: с чешуи лука снимают плёнку толщиной в один слой клеток, потому что свет должен свободно пройти сквозь препарат снизу вверх.',
      },
      {
        headingEN: '2. Animal vs. Plant Cell Organelles and Their Mechanisms',
        headingRU: '2. Органеллы животной и растительной клеток и их работа',
        bodyEN:
          'Both animal and plant cells share five core sub-cellular structures. The nucleus contains coiled DNA chromosomes that store genetic instructions and control cell activities. The cytoplasm is an aqueous gel where enzymes catalyse essential chemical reactions. Surrounding the cytoplasm is the selectively permeable cell membrane, which regulates which molecules (like glucose, oxygen, and waste) enter and exit. Suspended inside the cytoplasm are mitochondria—tiny folded compartments where aerobic respiration releases usable energy from glucose—and even tinier ribosomes, where amino acids are assembled into proteins. Plant cells possess three extra organelles: a rigid cell wall made of tough cellulose fibres that prevents the cell from bursting; a large permanent vacuole filled with watery cell sap that pushes against the wall to keep stems upright (turgor); and green chloroplasts containing chlorophyll pigment to capture sunlight for photosynthesis.',
        bodyRU:
          'Животная и растительная клетки имеют пять общих структур. Ядро (nucleus) хранит ДНК с генетической программой и управляет работой клетки. Цитоплазма (cytoplasm) — гелеобразная среда, где ферменты проводят химические реакции. Клеточная мембрана (cell membrane) избирательно пропускает нужные молекулы (глюкозу, кислород) и выводит отходы. Внутри цитоплазмы работают митохондрии (mitochondria), где при аэробном дыхании из глюкозы выделяется энергия, и рибосомы (ribosomes), синтезирующие белки. У растительной клетки есть три дополнительные структуры: прочная клеточная стенка из целлюлозы (cell wall), не дающая клетке лопнуть; крупная постоянная вакуоль с клеточным соком (permanent vacuole), поддерживающая упругость стебля; и зелёные хлоропласты (chloroplasts) с хлорофиллом для фотосинтеза.',
        exampleEN:
          'Real-world example: When you forget to water a potted houseplant, its permanent vacuoles lose water and shrink; the cells go flaccid and the leaves wilt.',
        exampleRU:
          'Пример из жизни: если забыть полить комнатное растение, его вакуоли теряют воду и сжимаются — клетки теряют упругость, и листья вянут.',
      },
      {
        headingEN: '3. Specialised Cells: Structure Fits Function',
        headingRU: '3. Специализированные клетки: строение соответствует задаче',
        bodyEN:
          'Complex multicellular organisms rely on differentiation: cells develop specialised shapes and organelle counts matched precisely to their role. A root hair cell grows underground without light, so it has NO chloroplasts—instead, it extends a long finger-like projection that gives a huge surface area for absorbing water and mineral ions from soil. Above ground in leaves, palisade mesophyll cells pack dozens of chloroplasts near the upper surface to maximise photosynthesis. In humans, red blood cells lack a nucleus to pack in more haemoglobin for carrying oxygen, and have a biconcave disc shape for rapid gas exchange. Nerve cells (neurones) stretch long insulated axons to transmit electrical impulses rapidly, sperm cells carry a streamlined tail and many mitochondria to swim to the egg, and ciliated epithelial cells line our windpipe with microscopic sweeping hairs (cilia) to clear trapped mucus and dust.',
        bodyRU:
          'Многоклеточные организмы зависят от специализации клеток: их форма и набор органелл точно подстроены под функцию. Клетка корневого волоска (root hair cell) живёт под землёй без света, поэтому не имеет хлоропластов, зато образует длинный вырост, резко увеличивая площадь всасывания воды и минералов. В верхней части листа клетки столбчатой ткани (palisade cells) заполнены хлоропластами для максимального фотосинтеза. У человека эритроциты (red blood cells) лишены ядра ради запаса гемоглобина и имеют двояковогнутую форму диска. Нейроны (neurones) имеют длинный аксон для быстрых электрических импульсов, сперматозоиды — жгутик и множество митохондрий, а реснитчатые клетки (ciliated cells) в дыхательных путях выметают слизь и пыль.',
        exampleEN:
          'Real-world example: Muscle cells in a sprinter’s legs contain far more mitochondria than skin cells because contracting muscle fibres demand continuous bursts of respiration energy.',
        exampleRU:
          'Пример из жизни: в мышечных клетках бегуна намного больше митохондрий, чем в клетках кожи, так как для сокращения мышц непрерывно нужна энергия.',
      },
      {
        headingEN: '4. Diffusion & Hierarchical Organisation',
        headingRU: '4. Диффузия и иерархия уровней организации',
        bodyEN:
          'Dissolved molecules and gases move in and out of cells by diffusion: the net passive movement of particles from a region of higher concentration to a region of lower concentration (down a concentration gradient) due to random thermal motion. Diffusion speeds up when the concentration difference is steeper, when temperature rises (particles move faster), or when membrane surface area increases. Inside an organism, specialised cells never act alone. Similar cells working together form a tissue (e.g. muscle tissue); different tissues combine into an organ performing a specific job (e.g. the stomach or a leaf); organs collaborate within an organ system (e.g. the digestive system or circulatory system); and all systems together build a complete multicellular organism.',
        bodyRU:
          'Газы и растворённые вещества проникают в клетку и выходят из неё путём диффузии (diffusion) — пассивного перемещения частиц из области высокой концентрации в область низкой концентрации (по градиенту концентрации) за счёт их хаотичного теплового движения. Диффузия ускоряется при большей разнице концентраций, более высокой температуре и большей площади поверхности. В организме клетки объединяются в строгую иерархию: сходные клетки образуют ткань (tissue, например мышечную), разные ткани формируют орган (organ, например желудок или лист растения), органы объединяются в систему органов (organ system, например пищеварительную), а все системы вместе составляют целый организм (organism).',
        exampleEN:
          'Real-world example: When someone peels an orange in one corner of a classroom, fragrance molecules diffuse randomly through the air until students across the room smell it.',
        exampleRU:
          'Пример из жизни: если почистить апельсин в одном углу класса, молекулы запаха постепенно распространятся по всей комнате за счёт диффузии в воздухе.',
      },
    ],
    misconception: {
      wrongIdeaEN:
        'Students frequently assume ALL plant cells contain chloroplasts, and confuse the cell wall with the cell membrane (thinking plant cells have a wall INSTEAD of a membrane).',
      wrongIdeaRU:
        'Ученики часто думают, что ВСЕ растительные клетки содержат хлоропласты, и путают клеточную стенку с мембраной, считая, что у растений вместо мембраны стенка.',
      correctionEN:
        'Plant cells ALWAYS have BOTH a cell membrane (inside) AND a cellulose cell wall (outside). Furthermore, underground root hair cells and white onion bulb cells receive zero sunlight, so they have NO chloroplasts at all.',
      correctionRU:
        'У растительной клетки ВСЕГДА есть И клеточная мембрана (внутри), И целлюлозная клеточная стенка (снаружи). Кроме того, подземные клетки корневых волосков и луковицы не получают света, поэтому хлоропластов в них нет.',
    },
  },
  formulas: {
    cards: [
      {
        nameEN: 'Total Microscope Magnification',
        nameRU: 'Общее увеличение микроскопа',
        equation: 'Total Magnification = Eyepiece Lens × Objective Lens',
        unitsEN: 'Unitless multiplier (written as ×40, ×100, ×400)',
        unitsRU: 'Безразмерный множитель (записывается как ×40, ×100, ×400)',
      },
      {
        nameEN: 'Image–Actual–Magnification Triangle (I = A × M)',
        nameRU: 'Формула увеличения (M = I / A)',
        equation: 'Magnification (M) = Image Size (I) ÷ Actual Size (A)',
        unitsEN: 'Image (I) and Actual (A) MUST be in the exact same unit before dividing!',
        unitsRU: 'Размер изображения (I) и реальный размер (A) ОБЯЗАТЕЛЬНО перевести в одну единицу!',
        conversionNoteEN:
          'Rearranged: Actual Size = Image Size ÷ Magnification   |   Image Size = Actual Size × Magnification.',
        conversionNoteRU:
          'Производные формы: Реальный размер = Изображение ÷ Увеличение   |   Изображение = Реальный размер × Увеличение.',
      },
      {
        nameEN: 'Millimetres to Micrometres Conversion',
        nameRU: 'Перевод миллиметров в микрометры',
        equation: '1 mm = 1,000 µm   (mm → µm: multiply by 1,000   |   µm → mm: divide by 1,000)',
        unitsEN: '1 micrometre (1 µm) = 0.001 mm = 10⁻⁶ m',
        unitsRU: '1 микрометр (1 мкм) = 0.001 мм = 10⁻⁶ м',
      },
    ],
    workedExamples: [
      {
        titleEN: 'Worked Example 1: Calculating Actual Cell Size in Micrometres (µm)',
        titleRU: 'Пример 1: Расчёт реального размера клетки в микрометрах (мкм)',
        problemEN:
          'A cheek cell diagram measures 24 mm wide when viewed through a ×10 eyepiece and a ×40 objective lens. Calculate the actual width of the cell in micrometres (µm).',
        problemRU:
          'На рисунке клетка щеки имеет ширину 24 мм при просмотре через окуляр ×10 и объектив ×40. Вычислите реальную ширину клетки в микрометрах (мкм).',
        steps: [
          {
            labelEN: 'Step 1 — Find Total Magnification',
            labelRU: 'Шаг 1 — Найти общее увеличение',
            detailEN: 'Total Magnification = 10 × 40 = ×400.',
            detailRU: 'Общее увеличение = 10 × 40 = ×400.',
          },
          {
            labelEN: 'Step 2 — Convert Image Size from mm to µm',
            labelRU: 'Шаг 2 — Перевести мм в мкм',
            detailEN: 'Image Size (I) = 24 mm × 1,000 = 24,000 µm.',
            detailRU: 'Размер изображения (I) = 24 мм × 1 000 = 24 000 мкм.',
          },
          {
            labelEN: 'Step 3 — Calculate Actual Size',
            labelRU: 'Шаг 3 — Вычислить реальный размер',
            detailEN: 'Actual Size (A) = I ÷ M = 24,000 µm ÷ 400 = 60 µm.',
            detailRU: 'Реальный размер (A) = I ÷ M = 24 000 мкм ÷ 400 = 60 мкм.',
          },
        ],
        answerEN: 'Actual width of the cheek cell = 60 µm',
        answerRU: 'Реальная ширина клетки щеки = 60 мкм',
      },
      {
        titleEN: 'Worked Example 2: Finding Magnification from Mixed Units',
        titleRU: 'Пример 2: Поиск увеличения при разных единицах измерения',
        problemEN:
          'A real onion cell has an actual length of 250 µm. A student draws it in their notebook with an image length of 50 mm. Calculate the magnification of the drawing.',
        problemRU:
          'Реальная длина клетки лука равна 250 мкм. Ученик нарисовал её длиной 50 мм. Вычислите увеличение рисунка.',
        steps: [
          {
            labelEN: 'Step 1 — Match the units (convert mm → µm)',
            labelRU: 'Шаг 1 — Привести к одной единице (мм → мкм)',
            detailEN: 'Image length = 50 mm × 1,000 = 50,000 µm.',
            detailRU: 'Длина рисунка = 50 мм × 1 000 = 50 000 мкм.',
          },
          {
            labelEN: 'Step 2 — Apply M = I ÷ A',
            labelRU: 'Шаг 2 — Подставить в формулу M = I ÷ A',
            detailEN: 'Magnification = 50,000 µm ÷ 250 µm = 200.',
            detailRU: 'Увеличение = 50 000 мкм ÷ 250 мкм = 200.',
          },
        ],
        answerEN: 'Magnification = ×200',
        answerRU: 'Увеличение рисунка = ×200',
      },
    ],
  },
  practical: {
    titleEN: 'Preparing & Observing Onion Epidermis Cells Under a Light Microscope',
    titleRU: 'Лабораторная работа: Приготовление и изучение препарата кожицы лука',
    aimEN:
      'To prepare a stained wet-mount slide of onion epidermis and observe, measure, and draw plant cell structures using a light microscope.',
    aimRU:
      'Приготовить окрашенный микропрепарат кожицы лука, рассмотреть и измерить растительные клетки под световым микроскопом.',
    apparatus: [
      {en: 'Fresh onion bulb segment & fine forceps', ru: 'Долька репчатого лука и пинцет'},
      {en: 'Glass microscope slide & thin coverslip', ru: 'Предметное и покровное стёкла'},
      {en: 'Dilute iodine solution in dropper bottle', ru: 'Слабый раствор йода с пипеткой'},
      {en: 'Mounted needle & blotting paper', ru: 'Препаровальная игла и фильтровальная бумага'},
      {en: 'Compound light microscope (×10 eyepiece; ×4, ×10, ×40 objectives)', ru: 'Световой микроскоп (окуляр ×10; объективы ×4, ×10, ×40)'},
    ],
    methodSteps: [
      {
        en: 'Use forceps to peel a tiny, transparent single-cell-thick sheet of inner epidermis from the concave side of an onion scale.',
        ru: 'Пинцетом аккуратно снимите тончайший прозрачный слой кожицы с внутренней стороны чешуи лука.',
      },
      {
        en: 'Lay the onion tissue flat in a small drop of water on a clean glass slide so it does not fold over.',
        ru: 'Расправьте кожицу в капле воды на чистом предметном стекле без складок.',
      },
      {
        en: 'Add 1–2 drops of iodine solution to stain the nuclei and cell walls amber-brown.',
        ru: 'Добавьте 1–2 капли раствора йода для окрашивания ядер и клеточных стенок.',
      },
      {
        en: 'Lower a glass coverslip slowly at a 45° angle using a mounted needle to avoid trapping air bubbles.',
        ru: 'Медленно опустите покровное стекло под углом 45° с помощью иглы, чтобы не попали пузырьки воздуха.',
      },
      {
        en: 'Clip the slide onto the stage, select the lowest-power objective (×4), focus upwards with the coarse wheel, then switch to ×10 or ×40 and sharpen with the fine wheel.',
        ru: 'Закрепите стекло на столике, выберите минимальный объектив (×4), настройте резкость грубым винтом, затем перейдите на ×10/×40 и уточните тонким винтом.',
      },
    ],
    iv: {
      en: 'Objective lens magnification selected (×4, ×10, ×40) or stain used (water vs. iodine)',
      ru: 'Выбранный объектив (×4, ×10, ×40) или наличие красителя (вода vs йод)',
    },
    dv: {
      en: 'Visibility of cell organelles & apparent cell width in eyepiece graticule units',
      ru: 'Чёткость видимых органелл и видимый размер клеток',
    },
    cv: [
      {en: 'Single-cell-thick onion epidermis specimen', ru: 'Толщина препарата (ровно 1 слой клеток)'},
      {en: 'Same microscope light brightness & eyepiece lens (×10)', ru: 'Одинаковая яркость подсветки и окуляр (×10)'},
    ],
    safety: [
      {
        en: 'Iodine is an irritant and stains skin/clothing—wear goggles and wash splashes immediately.',
        ru: 'Йод вызывает раздражение и оставляет пятна — работайте в очках и смывайте капли водой.',
      },
      {
        en: 'Glass coverslips are razor-thin; handle by the edges and never force the objective lens down onto the slide.',
        ru: 'Покровные стёкла очень хрупкие — берите за края и никогда не опускайте объектив вслепую на стекло.',
      },
    ],
    tableTitleEN: 'Sample Practical Log: Onion Cells Observed at Different Objective Lenses',
    tableTitleRU: 'Образец журнала наблюдений: клетки лука при разном увеличении',
    tableHeaders: [
      {en: 'Objective Lens', ru: 'Объектив'},
      {en: 'Total Magnification', ru: 'Общее увеличение'},
      {en: 'Cells Across Field of View', ru: 'Клеток в поле зрения'},
      {en: 'Visible Structures', ru: 'Видимые структуры'},
    ],
    tableRows: [
      ['×4', '×40', '28', 'Brick-like cell walls only'],
      ['×10', '×100', '11', 'Cell walls + stained nuclei'],
      ['×40', '×400', '3', 'Cell wall, membrane, cytoplasm, nucleus'],
    ],
    dataQuestions: [
      {
        id: 'b1-dq1',
        qEN: 'Why do fewer cells fit across the field of view when you switch from ×40 to ×400 total magnification?',
        qRU: 'Почему при переходе с ×40 на ×400 в поле зрения помещается меньше клеток?',
        options: [
          {en: 'Higher magnification zooms into a much smaller area of the slide, making each cell look larger', ru: 'Большее увеличение приближает меньший участок препарата, поэтому каждая клетка выглядит крупнее'},
          {en: 'Iodine shrinks the number of cells on the glass slide', ru: 'Йод уничтожает клетки на стекле'},
          {en: 'The microscope turns off half of the cells', ru: 'Микроскоп выключает часть клеток'},
        ],
        correct: 0,
        expEN: 'As magnification increases 10× (from ×40 to ×400), the field of view diameter narrows 10×, so fewer cells are visible at once.',
        expRU: 'При росте увеличения в 10 раз диаметр видимого участка уменьшается в 10 раз, поэтому в кадр входит меньше клеток.',
      },
      {
        id: 'b1-dq2',
        qEN: 'Why were NO green chloroplasts visible inside the onion epidermis cells even at ×400?',
        qRU: 'Почему в клетках кожицы лука не было видно зелёных хлоропластов даже при ×400?',
        options: [
          {en: 'Onion bulbs grow underground in the dark, so they do not photosynthesise and lack chloroplasts', ru: 'Луковица растёт под землёй в темноте, фотосинтез там не идёт, и хлоропласты не образуются'},
          {en: 'Iodine turns green chloroplasts invisible', ru: 'Йод делает хлоропласты невидимыми'},
          {en: 'Onions are actually animal organisms', ru: 'Лук относится к животным'},
        ],
        correct: 0,
        expEN: 'Underground plant cells (onion bulb, root hair cells) receive no sunlight and therefore do not contain chloroplasts.',
        expRU: 'Подземные клетки растений (луковицы, корни) не получают света и поэтому не содержат хлоропластов.',
      },
    ],
  },
  glossary: [
    {
      id: 'b1-g1',
      termEN: 'Nucleus',
      termRU: 'Ядро',
      partOfSpeech: 'noun',
      definitionEN: 'Organelle containing DNA that controls all genetic instructions and activities of a cell.',
      definitionRU: 'Органелла с ДНК, управляющая генетической программой и процессами клетки.',
      contextEN: 'Iodine darkened the oval nucleus inside every onion epidermis cell under the ×40 objective.',
      contextRU: 'Йод окрасил овальное ядро в каждой клетке кожицы лука под объективом ×40.',
    },
    {
      id: 'b1-g2',
      termEN: 'Mitochondria',
      termRU: 'Митохондрии',
      partOfSpeech: 'noun (plural)',
      definitionEN: 'Sub-cellular structures where aerobic respiration releases energy from glucose.',
      definitionRU: 'Органеллы, в которых при аэробном дыхании из глюкозы выделяется энергия.',
      contextEN: 'Active heart muscle cells contain thousands of mitochondria to power continuous pumping.',
      contextRU: 'Клетки сердечной мышцы содержат тысячи митохондрий для непрерывной работы сердца.',
    },
    {
      id: 'b1-g3',
      termEN: 'Cell Membrane',
      termRU: 'Клеточная мембрана',
      partOfSpeech: 'noun',
      definitionEN: 'A selectively permeable boundary surrounding the cytoplasm that controls what enters and leaves.',
      definitionRU: 'Избирательно проницаемая оболочка вокруг цитоплазмы, регулирующая вход и выход веществ.',
      contextEN: 'Oxygen passes freely across the thin cell membrane by diffusion into respiring cells.',
      contextRU: 'Кислород свободно проходит через тонкую клеточную мембрану путём диффузии.',
    },
    {
      id: 'b1-g4',
      termEN: 'Chloroplast',
      termRU: 'Хлоропласт',
      partOfSpeech: 'noun',
      definitionEN: 'Plant organelle packed with green chlorophyll that absorbs light energy for photosynthesis.',
      definitionRU: 'Растительная органелла с хлорофиллом, поглощающая свет для фотосинтеза.',
      contextEN: 'Palisade leaf cells contain dozens of chloroplasts, whereas underground root hair cells have none.',
      contextRU: 'Клетки листа содержат десятки хлоропластов, тогда как в подземных клетках корня их нет.',
    },
    {
      id: 'b1-g5',
      termEN: 'Cell Wall',
      termRU: 'Клеточная стенка',
      partOfSpeech: 'noun',
      definitionEN: 'A rigid outer layer made of cellulose surrounding plant cells for structural support.',
      definitionRU: 'Жёсткая наружная оболочка растительных клеток из целлюлозы для прочности и формы.',
      contextEN: 'Because of its tough cellulose cell wall, a plant cell does not burst when absorbing water.',
      contextRU: 'Благодаря прочной клеточной стенке из целлюлозы растительная клетка не лопается при впитывании воды.',
    },
    {
      id: 'b1-g6',
      termEN: 'Permanent Vacuole',
      termRU: 'Постоянная вакуоль',
      partOfSpeech: 'noun',
      definitionEN: 'A large sap-filled sac inside mature plant cells that keeps the cell firm and turgid.',
      definitionRU: 'Крупный пузырёк с клеточным соком в растительной клетке, поддерживающий её упругость.',
      contextEN: 'When a plant is watered, its permanent vacuole swells and pushes the membrane tight against the cell wall.',
      contextRU: 'При поливе растения постоянная вакуоль набухает и плотно прижимает мембрану к клеточной стенке.',
    },
    {
      id: 'b1-g7',
      termEN: 'Diffusion',
      termRU: 'Диффузия',
      partOfSpeech: 'noun',
      definitionEN: 'Net movement of particles from high concentration to low concentration down a gradient.',
      definitionRU: 'Перемещение частиц из области высокой концентрации в область низкой концентрации.',
      contextEN: 'Carbon dioxide enters leaf cells by diffusion from the air spaces inside the leaf.',
      contextRU: 'Углекислый газ поступает в клетки листа путём диффузии из воздушных полостей.',
    },
    {
      id: 'b1-g8',
      termEN: 'Specialised Cell',
      termRU: 'Специализированная клетка',
      partOfSpeech: 'noun',
      definitionEN: 'A cell with particular structural features adapted to carry out one specific function.',
      definitionRU: 'Клетка с особым строением и формой, приспособленная для выполнения конкретной задачи.',
      contextEN: 'A root hair cell is a specialised cell whose long extension increases surface area for water uptake.',
      contextRU: 'Клетка корневого волоска — специализированная клетка с длинным выростом для всасывания воды.',
    },
    {
      id: 'b1-g9',
      termEN: 'Tissue',
      termRU: 'Ткань',
      partOfSpeech: 'noun',
      definitionEN: 'A group of similar cells working together to perform a shared biological function.',
      definitionRU: 'Группа сходных по строению клеток, совместно выполняющих одну функцию.',
      contextEN: 'Ciliated epithelial tissue lines the trachea and sweeps mucus away from the lungs.',
      contextRU: 'Мерцательная эпителиальная ткань выстилает трахею и выводит слизь из лёгких.',
    },
    {
      id: 'b1-g10',
      termEN: 'Organ System',
      termRU: 'Система органов',
      partOfSpeech: 'noun',
      definitionEN: 'Multiple organs collaborating to carry out a major life process in an organism.',
      definitionRU: 'Совокупность органов, выполняющих общую жизненно важную функцию организма.',
      contextEN: 'The mouth, oesophagus, stomach, and intestines form the human digestive organ system.',
      contextRU: 'Рот, пищевод, желудок и кишечник образуют пищеварительную систему органов человека.',
    },
    {
      id: 'b1-g11',
      termEN: 'Micrometre (µm)',
      termRU: 'Микрометр (мкм)',
      partOfSpeech: 'noun',
      definitionEN: 'A microscopic unit of length equal to one-thousandth of a millimetre (1 mm = 1,000 µm).',
      definitionRU: 'Микроскопическая единица длины, равная одной тысячной доле миллиметра (1 мм = 1 000 мкм).',
      contextEN: 'A typical human red blood cell is only about 7 µm in diameter.',
      contextRU: 'Диаметр обычного эритроцита человека составляет всего около 7 мкм.',
    },
  ],
  exam: {
    level1: [
      {
        id: 'b1-l1-1',
        tier: 1,
        marks: 1,
        command: 'State',
        qEN: 'State the organelle inside a cell where aerobic respiration takes place to release energy.',
        qRU: 'Назовите органеллу клетки, в которой при дыхании выделяется энергия.',
        options: [
          {en: 'Mitochondria', ru: 'Митохондрии'},
          {en: 'Permanent vacuole', ru: 'Постоянная вакуоль'},
          {en: 'Cell wall', ru: 'Клеточная стенка'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Mitochondria (or mitochondrion).',
        markSchemeRU: '1 балл: митохондрии.',
      },
      {
        id: 'b1-l1-2',
        tier: 1,
        marks: 2,
        command: 'Identify',
        qEN: 'Identify the chemical stains used when preparing (a) onion cells and (b) human cheek cells for light microscopy.',
        qRU: 'Назовите красители, используемые для (а) клеток лука и (б) клеток щеки под микроскопом.',
        options: [
          {en: '(a) Iodine solution and (b) Methylene blue', ru: '(а) Раствор йода и (б) Метиленовый синий'},
          {en: '(a) Ethanol and (b) Hydrochloric acid', ru: '(а) Этанол и (б) Соляная кислота'},
          {en: '(a) Distilled water and (b) Cooking oil', ru: '(а) Дистиллированная вода и (б) Масло'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Iodine for onion; 1 mark: Methylene blue for cheek cells.',
        markSchemeRU: '1 балл: йод для лука; 1 балл: метиленовый синий для клеток щеки.',
      },
      {
        id: 'b1-l1-3',
        tier: 1,
        marks: 1,
        command: 'State',
        qEN: 'Put the five levels of organisation in order from smallest to largest.',
        qRU: 'Расположите пять уровней организации от самого маленького к самому большому.',
        options: [
          {en: 'Cell → Tissue → Organ → Organ system → Organism', ru: 'Клетка → Ткань → Орган → Система органов → Организм'},
          {en: 'Tissue → Cell → Organ → Organism → Organ system', ru: 'Ткань → Клетка → Орган → Организм → Система органов'},
          {en: 'Organ → Tissue → Cell → Organ system → Organism', ru: 'Орган → Ткань → Клетка → Система органов → Организм'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Cell → Tissue → Organ → Organ system → Organism.',
        markSchemeRU: '1 балл: Клетка → Ткань → Орган → Система органов → Организм.',
      },
    ],
    level2: [
      {
        id: 'b1-l2-1',
        tier: 2,
        marks: 3,
        command: 'Calculate',
        qEN: 'A palisade cell has an actual length of 80 µm. Under a microscope with a ×10 eyepiece and ×25 objective, calculate the image length in millimetres (mm).',
        qRU: 'Реальная длина клетки листа равна 80 мкм. При окуляре ×10 и объективе ×25 вычислите размер изображения в миллиметрах (мм).',
        options: [
          {en: 'Total mag = ×250; Image = 80 µm × 250 = 20,000 µm = 20 mm', ru: 'Увеличение = ×250; Изображение = 80 × 250 = 20 000 мкм = 20 мм'},
          {en: 'Image = 80 ÷ 25 = 3.2 mm', ru: 'Изображение = 3.2 мм'},
          {en: 'Image = 80 × 10 = 800 mm', ru: 'Изображение = 800 мм'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Total mag = 10 × 25 = 250; 1 mark: 80 × 250 = 20,000 µm; 1 mark: ÷ 1,000 = 20 mm.',
        markSchemeRU: '1 балл: общее увеличение ×250; 1 балл: 20 000 мкм; 1 балл: перевод в 20 мм.',
      },
      {
        id: 'b1-l2-2',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'Explain TWO ways a root hair cell is adapted to absorb water rapidly from damp soil.',
        qRU: 'Объясните ДВА способа, которыми клетка корневого волоска приспособлена для быстрого всасывания воды из почвы.',
        options: [
          {en: 'It has a long hair-like projection giving a large surface area, and a thin membrane/wall for a short diffusion path', ru: 'Длинный вырост даёт большую площадь поверхности, а тонкая оболочка обеспечивает короткий путь диффузии'},
          {en: 'It has 50 green chloroplasts and a thick waxy cuticle', ru: 'В ней 50 хлоропластов и толстый восковой слой'},
          {en: 'It has a swimming tail and no vacuole', ru: 'У неё есть жгутик и нет вакуоли'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Long extension; 1 mark: increases surface area; 1 mark: thin wall/large vacuole for rapid water uptake.',
        markSchemeRU: '1 балл: длинный вырост; 1 балл: увеличивает площадь поверхности; 1 балл: тонкая стенка ускоряет всасывание.',
      },
    ],
    level3: {
      id: 'b1-l3-1',
      marks: 6,
      command: 'Compare & Explain (6 Marks)',
      promptEN:
        'Compare the structure of an animal cell and a green leaf palisade cell, and explain how the differences allow the plant cell to survive and stay upright.',
      promptRU:
        'Сравните строение животной клетки и зелёной клетки листа растения, а также объясните, как различия помогают растению выживать и сохранять вертикальную форму.',
      guidanceEN:
        'Use Compare language ("both", "whereas"). Name shared structures, plant-only structures, and explain the job of each plant-only organelle.',
      guidanceRU:
        'Используйте слова сравнения («оба», «в то время как»). Назовите общие структуры, отличия растительной клетки и объясните роль каждой дополнительной органеллы.',
      rubricPoints: [
        {
          id: 'r1',
          pointEN: 'States similarities: both cells have a nucleus, cytoplasm, cell membrane, mitochondria, and ribosomes.',
          pointRU: 'Указаны сходства: обе клетки имеют ядро, цитоплазму, мембрану, митохондрии и рибосомы.',
        },
        {
          id: 'r2',
          pointEN: 'States differences: only the palisade plant cell has a cell wall, permanent vacuole, and chloroplasts.',
          pointRU: 'Указаны отличия: только у растительной клетки есть клеточная стенка, постоянная вакуоль и хлоропласты.',
        },
        {
          id: 'r3',
          pointEN: 'Explains cell wall: made of cellulose, gives rigid support and prevents the cell from bursting.',
          pointRU: 'Объяснена клеточная стенка: состоит из целлюлозы, придаёт жёсткость и не даёт клетке лопнуть.',
        },
        {
          id: 'r4',
          pointEN: 'Explains permanent vacuole: contains cell sap that pushes outward to keep the cell turgid/firm.',
          pointRU: 'Объяснена вакуоль: содержит клеточный сок и давит изнутри, поддерживая упругость (тургор).',
        },
        {
          id: 'r5',
          pointEN: 'Explains chloroplasts: contain chlorophyll to absorb light energy for photosynthesis (making glucose).',
          pointRU: 'Объяснены хлоропласты: содержат хлорофилл, улавливающий свет для фотосинтеза (создания глюкозы).',
        },
        {
          id: 'r6',
          pointEN: 'Clear comparative structure (uses "both" and "whereas" / "however") with accurate spelling.',
          pointRU: 'Чёткое сравнение с использованием связок («оба», «тогда как») и правильной терминологии.',
        },
      ],
      modelAnswerEN:
        'Both an animal cell and a green palisade plant cell contain a nucleus (to control the cell), cytoplasm (for chemical reactions), a cell membrane (to regulate substances entering and leaving), mitochondria (for aerobic respiration), and ribosomes (to build proteins). However, whereas animal cells have an irregular flexible shape, palisade plant cells also possess three extra structures. First, they have a tough cellulose cell wall that supports the cell and stops it from bursting when full of water. Second, they contain a large permanent vacuole filled with cell sap that presses outward against the cell wall, keeping the leaf and stem firm and upright. Finally, palisade cells are packed with chloroplasts containing green chlorophyll, which captures sunlight so the plant can make its own glucose food via photosynthesis.',
      modelAnswerRU:
        'Как животная, так и растительная клетка листа содержат ядро (управление клеткой), цитоплазму (среда реакций), клеточную мембрану (контроль транспорта), митохондрии (дыхание) и рибосомы (синтез белков). Однако, в отличие от животной клетки с изменчивой формой, у растительной клетки есть три дополнительные структуры. Во-первых, прочная целлюлозная клеточная стенка защищает её и не даёт лопнуть при избытке воды. Во-вторых, крупная постоянная вакуоль с клеточным соком создаёт внутреннее давление на стенку, поддерживая лист и стебель упругими и вертикальными. Наконец, хлоропласты с хлорофиллом поглощают солнечный свет, позволяя растению производить глюкозу в процессе фотосинтеза.',
    },
  },
};
