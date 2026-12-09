import {TextbookUnit} from '../types/textbook';

export const UNIT_P3: TextbookUnit = {
  id: 'p3',
  code: 'Unit P3',
  term: 'Term 3',
  weeks: 'Weeks 34–36',
  subject: 'Physics',
  titleEN: 'Sound Waves, Light & Space',
  titleRU: 'Звуковые и световые волны, космос и смена сезонов',
  subtitleEN:
    'Transverse vs. longitudinal waves, sound speed and oscilloscopes, ear hearing range, light reflection/refraction/dispersion, coloured filters, gravity orbits, and 23.5° axial tilt seasons.',
  subtitleRU:
    'Поперечные и продольные волны, скорость звука и осциллограф, слух (20–20 000 Гц), отражение, преломление и дисперсия света, орбиты, фазы Луны и наклон оси 23.5°.',
  isPopulated: true,
  concepts: {
    paragraphs: [
      {
        headingEN: '1. Sound Waves, Medium Speed, Oscilloscopes & Human Hearing',
        headingRU: '1. Звуковые волны, осциллограф и строение уха (20–20 000 Гц)',
        bodyEN:
          'Waves transfer energy and information WITHOUT transferring matter. In transverse waves (light, water ripples), vibrations move perpendicular (90°) to the wave travel direction; in longitudinal waves (sound), particles vibrate parallel (back-and-forth) along the travel direction creating squashed compressions and stretched rarefactions. Sound is produced by vibrating objects and MUST have a particle medium to travel through—so outer space is completely silent! Sound travels fastest where particles pack closest together: Solids (~5,000 m/s in steel) > Liquids (~1,500 m/s in water) > Gases (~330 m/s in air). A microphone + oscilloscope draws sound vibrations as a trace: wave height (amplitude) measures LOUDNESS, while the number of complete waves per second (frequency in Hertz, Hz) measures PITCH (taller trace = louder; squashed closer waves = higher pitch!). In your ear, the pinna funnels sound into the ear canal to vibrate the eardrum, three tiny ossicle bones amplify vibrations into the fluid-filled cochlea, and microscopic hair cells send nerve impulses to the brain. Humans hear 20 Hz to 20,000 Hz (frequencies above 20,000 Hz are ultrasound); loud sounds above 85 dB permanently damage cochlea hair cells.',
        bodyRU:
          'Волны переносят энергию без переноса вещества. В поперечных волнах (свет, рябь на воде) колебания перпендикулярны (90°) направлению волны; в продольных волнах (звук) частицы колеблются вдоль распространения волны, создавая сжатия и разрежения. Звук рождается вибрацией тела и НЕ может распространяться в вакууме космоса — ему нужна среда частиц! Быстрее всего звук идёт там, где частицы ближе друг к другу: Твёрдые тела (~5 000 м/с в стали) > Жидкости (~1 500 м/с в воде) > Газы (~330 м/с в воздухе). На экране осциллографа высота гребня (амплитуда) показывает ГРОМКОСТЬ, а число полных волн в секунду (частота в Герцах, Гц) — ВЫСОТУ ТОНА (чем чаще гребни, тем выше звук). Ухо улавливает звук раковиной, барабанная перепонка передаёт колебания через три косточки в улитку (cochlea), где волосковые клетки превращают их в сигналы мозга. Диапазон слуха человека: 20 Гц – 20 000 Гц (выше — ультразвук); громкость выше 85 дБ необратимо повреждает клетки улитки.',
        exampleEN:
          'Real-world example: Lightning and thunder occur together, yet you see the flash first and hear thunder 3 seconds later per kilometre—because light flies at 300,000,000 m/s while sound crawls at ~330 m/s!',
        exampleRU:
          'Пример из жизни: молния и гром возникают одновременно, но вспышку мы видим мгновенно (300 000 000 м/с), а гром слышим с задержкой ~3 секунды на каждый километр (330 м/с).',
      },
      {
        headingEN: '2. Light Reflection, Refraction, Prism Dispersion & Coloured Filters',
        headingRU: '2. Отражение, преломление, дисперсия света в призме и светофильтры',
        bodyEN:
          'Light travels in straight lines as a transverse electromagnetic wave capable of crossing empty space at 300,000,000 m/s. Luminous sources emit their own light (Sun, lamp), while non-luminous objects (Moon, book) are seen only when light reflects off them into our eyes. Whenever light bounces off a flat plane mirror, it obeys the Law of Reflection: the Angle of Incidence (i) ALWAYS equals the Angle of Reflection (r), with BOTH angles measured strictly from the dashed 90° NORMAL line—never from the mirror surface! When light crosses into a denser transparent medium like glass or water, it slows down and bends TOWARDS the normal (refraction); exiting back into air, it speeds up and bends AWAY from the normal (making a straw in a glass look bent!). Passing white light through a triangular glass prism causes dispersion into seven rainbow colours (Red, Orange, Yellow, Green, Blue, Indigo, Violet) because violet slows and refracts more than red. Coloured filters work by absorption: a pure red filter transmits ONLY red light and absorbs all other wavelengths—so a red apple shines red in white/red light, yet looks pitch BLACK under pure blue light because no red light exists to reflect!',
        bodyRU:
          'Свет — поперечная электромагнитная волна, распространяющаяся прямолинейно даже через вакуум со скоростью 300 000 000 м/с. От плоского зеркала свет отражается по Закону отражения: угол падения (i) ВСЕГДА равен углу отражения (r), причём оба угла отсчитывают строго от ПЕРПЕНДИКУЛЯРА (нормали 90°) к зеркалу! При переходе из воздуха в более плотное стекло или воду свет замедляется и преломляется К нормали, а при выходе в воздух ускоряется и отклоняется ОТ нормали (поэтому соломинка в стакане кажется надломленной). Стеклянная призма раскладывает белый свет в спектр радуги (дисперсия), так как фиолетовые волны замедляются и преломляются сильнее красных. Цветной светофильтр пропускает только свой цвет и поглощает остальные — поэтому красное яблоко при чисто синем освещении выглядит ЧЁРНЫМ (ему нечего отражать)!',
        exampleEN:
          'Real-world example: A blue swimming pool looks shallower than it really is because light rays leaving the pool tiles refract away from the normal at the water–air surface before reaching your eyes.',
        exampleRU:
          'Пример из жизни: бассейн кажется мельче, чем на самом деле, из-за преломления лучей света ОТ нормали при выходе из воды в воздух.',
      },
      {
        headingEN: '3. Gravity, Orbits, Day/Night & The True Cause of Seasons (23.5° Tilt)',
        headingRU: '3. Гравитация, орбиты, смена дня и ночи и причина времён года (наклон 23.5°)',
        bodyEN:
          'In our Solar System, eight planets orbit the Sun (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune—plus asteroid belts and moons). The non-contact force of gravity pulls every planet inward toward the Sun while each planet’s sideways speed keeps it moving along a near-circular elliptical orbit instead of crashing straight into the Sun. Day and night happen because Earth spins (rotates) once on its axis every 24 hours: the hemisphere facing the Sun has daytime while the away-facing half experiences night. Why do we get Summer, Autumn, Winter, and Spring over a 365.25-day orbit? Because Earth’s rotational axis is tilted at 23.5°! During UK Summer (June), the Northern Hemisphere tilts TOWARD the Sun: sunlight strikes Britain more steeply (concentrating solar energy onto a smaller ground area per square metre) AND daytime lasts ~16 hours! Six months later in December, the Northern Hemisphere tilts AWAY from the Sun: low-angle winter rays spread thinly over a wider ground area and nights are long—giving winter.',
        bodyRU:
          'Восемь планет Солнечной системы движутся по эллиптическим орбитам вокруг Солнца: гравитация тянет планеты к Солнцу, а огромная орбитальная скорость не даёт им упасть на него. Смена дня и ночи происходит за счёт вращения Земли вокруг своей оси каждые 24 часа. А смена времён года (длительность года — 365.25 суток) вызвана исключительно НАКЛОНОМ земной оси на 23.5°! В июне Северное полушарие наклонено К Солнцу: лучи падают круче (концентрируя больше солнечной энергии на каждый квадратный метр поверхности), а световой день длится до 16 часов — наступает лето. В декабре Северное полушарие наклонено ОТ Солнца: косые лучи «размазываются» по большей площади, и день короток — наступает зима.',
        exampleEN:
          'Real-world example: Because seasons depend on tilt, whenever the UK experiences chilly December winter, Australia in the Southern Hemisphere is tilted TOWARD the Sun enjoying summer beaches!',
        exampleRU:
          'Пример из жизни: из-за наклона оси сезоны в полушариях противоположны — когда в Лондоне декабрьская зима, в Австралии разгар солнечного лета!',
      },
      {
        headingEN: '4. Moon Phases & Solar vs. Lunar Eclipses',
        headingRU: '4. Фазы Луны, солнечные и лунные затмения',
        bodyEN:
          'The Moon is Earth’s natural satellite—a rocky non-luminous sphere that emits zero light of its own. Instead, sunlight always illuminates exactly half of the Moon facing the Sun! As the Moon completes one orbit around Earth roughly every 28 days (29.5 days between Full Moons), we look at the Moon from changing angles, producing the Moon phases: New Moon (lit side faces away from Earth → dark), Waxing Crescent, First Quarter, Full Moon (Earth sits between Sun and Moon without blocking it → full bright circle), Last Quarter, and Waning Crescent. Occasionally, the three bodies line up along an exact straight line: during a SOLAR ECLIPSE, the Moon passes directly between the Sun and Earth, casting a narrow dark shadow onto Earth’s day side; during a LUNAR ECLIPSE, Earth moves between the Sun and Moon, casting Earth’s shadow across the Full Moon!',
        bodyRU:
          'Луна — естественный спутник Земли; это тёмное каменистое тело, не излучающее собственного света. Солнце всегда освещает ровно половину Луны. За цикл около 28–29.5 дней, пока Луна облетает Землю, мы видим её освещённую половину под разными углами — так сменяются фазы: Новолуние (освещённая сторона отвёрнута от нас), растущий серп, первая четверть, Полнолуние (мы видим всю освещённую половину целиком) и убывающий серп. Когда три тела выстраиваются строго на одной прямой, происходят затмения: при СОЛНЕЧНОМ затмении Луна оказывается между Солнцем и Землёй и отбрасывает тень на Землю; при ЛУННОМ затмении Земля заслоняет свет Солнца от полной Луны.',
        exampleEN:
          'Real-world example: A total solar eclipse can happen on Earth only because by cosmic coincidence the Sun is ~400× wider than the Moon AND almost ~400× farther away, making both discs look identical in size in our sky!',
        exampleRU:
          'Пример из жизни: полное солнечное затмение выглядит так эффектно из-за удивительного совпадения — Солнце в ~400 раз больше Луны, но и в ~400 раз дальше, поэтому их диски на небе кажутся одинаковыми!',
      },
    ],
    misconception: {
      wrongIdeaEN:
        'Students almost universally bring two major astronomy/physics myths into Year 7: (1) "Summer is hot because Earth orbits closer to the Sun in June and winter happens when Earth moves far away"; and (2) "Reflection angles are measured between the ray and the flat mirror surface."',
      wrongIdeaRU:
        'Ученики почти всегда приносят два стойких мифа: (1) «Летом жарко, потому что Земля подлетает ближе к Солнцу, а зимой отлетает дальше»; (2) «Угол падения на зеркало измеряется между лучом и самой поверхностью зеркала».',
      correctionEN:
        'Earth is actually CLOSEST to the Sun in early January (Northern winter!)—if distance caused seasons, Britain and Australia would share summer together! Seasons happen ONLY because Earth’s 23.5° axial tilt concentrates steep rays + creates longer days in whichever hemisphere leans toward the Sun. And reflection/refraction angles are ALWAYS measured from the 90° NORMAL line!',
      correctionRU:
        'На самом деле Земля ближе всего к Солнцу в январе (когда в России и Британии зима!), да и иначе в Австралии не было бы лета одновременно с нашей зимой! Сезоны зависят только от наклона оси 23.5°. А углы в оптике ВСЕГДА измеряют от нормали (перпендикуляра 90° к зеркалу)!',
    },
  },
  formulas: {
    cards: [
      {
        nameEN: 'Wave Frequency & Time Period',
        nameRU: 'Частота волны (Гц) и период колебаний',
        equation: 'Frequency (f) = Number of Complete Waves ÷ Time (s)',
        unitsEN: 'Frequency measured in Hertz (Hz)   |   1 Hz = 1 wave per second',
        unitsRU: 'Частота в Герцах (Гц)   |   1 Гц = 1 полное колебание в секунду',
        conversionNoteEN:
          'Hearing range: 20 Hz to 20,000 Hz (20 kHz). Higher frequency = higher musical pitch!',
        conversionNoteRU:
          'Слух человека: 20 – 20 000 Гц (20 кГц). Чем выше частота, тем выше тон звука!',
      },
      {
        nameEN: 'Sound Speed & Echo Distance Formula',
        nameRU: 'Скорость звука и расчёт расстояния по эху',
        equation: 'Speed (v) = Distance (d) ÷ Time (t)   |   Echo Wall Distance = (v × t) ÷ 2',
        unitsEN: 'Speed of sound in air ≈ 330 m/s   |   Remember echoes travel THERE AND BACK (÷ 2)!',
        unitsRU: 'Скорость звука в воздухе ≈ 330 м/с   |   Для эха путь делят на 2 (туда и обратно)!',
      },
      {
        nameEN: 'Law of Reflection & Weight on Planets',
        nameRU: 'Закон отражения света и гравитация на планетах',
        equation: 'Angle of Incidence (i) = Angle of Reflection (r)   |   W = m × g',
        unitsEN: 'Angles i & r measured in degrees (°) from the 90° Normal line',
        unitsRU: 'Углы i и r измеряются в градусах (°) от нормали (перпендикуляра)',
      },
    ],
    workedExamples: [
      {
        titleEN: 'Worked Example 1: Measuring Cliff Distance Using an Echo',
        titleRU: 'Пример 1: Измерение расстояния до скалы по времени эха',
        problemEN:
          'A hiker shouts loudly toward a distant vertical cliff and hears her echo return 1.8 seconds later. Taking the speed of sound in air as 330 m/s, calculate how far away the cliff is.',
        problemRU:
          'Турист крикнул в сторону вертикальной скалы и услышал эхо через 1.8 секунды. При скорости звука 330 м/с вычислите расстояние до скалы.',
        steps: [
          {
            labelEN: 'Step 1 — Calculate TOTAL round-trip sound distance',
            labelRU: 'Шаг 1 — Полный путь звука туда и обратно',
            detailEN: 'Total distance = v × t = 330 m/s × 1.8 s = 594 m.',
            detailRU: 'Общий путь = 330 м/с × 1.8 с = 594 м.',
          },
          {
            labelEN: 'Step 2 — Divide by 2 for one-way distance to cliff!',
            labelRU: 'Шаг 2 — Разделите на 2, так как звук шёл до скалы и обратно!',
            detailEN: 'Cliff distance = 594 ÷ 2 = 297 m.',
            detailRU: 'Расстояние до скалы = 594 ÷ 2 = 297 м.',
          },
        ],
        answerEN: 'Distance to cliff = 297 m',
        answerRU: 'Расстояние до скалы = 297 м',
      },
      {
        titleEN: 'Worked Example 2: Finding Ray Angle of Reflection & Frequency in Hz',
        titleRU: 'Пример 2: Частота звуковой волны (Гц) и угол отражения от зеркала',
        problemEN:
          '(a) A violin string completes 880 vibrations in 2.0 seconds—calculate its frequency in Hz. (b) A laser ray strikes a mirror at an angle of 35° to the MIRROR SURFACE—calculate the angle of reflection (r).',
        problemRU:
          '(а) Струна скрипки совершает 880 колебаний за 2.0 секунды — найдите частоту (Гц). (б) Луч лазера падает под углом 35° к ПОВЕРХНОСТИ зеркала — найдите угол отражения (r).',
        steps: [
          {
            labelEN: 'Step 1 — Frequency = waves ÷ time',
            labelRU: 'Шаг 1 — Частота = число колебаний ÷ время',
            detailEN: 'f = 880 ÷ 2.0 s = 440 Hz (concert pitch note A4!).',
            detailRU: 'f = 880 ÷ 2.0 с = 440 Гц (нота «ля» первой октавы!).',
          },
          {
            labelEN: 'Step 2 — Convert mirror-surface angle to Normal angle first!',
            labelRU: 'Шаг 2 — Сначала найдите угол от нормали (90° − угол к зеркалу)!',
            detailEN: 'Angle of incidence i = 90° − 35° = 55° from normal → Angle of reflection r = 55°.',
            detailRU: 'Угол падения i = 90° − 35° = 55° от нормали → Угол отражения r = 55°.',
          },
        ],
        answerEN: '(a) f = 440 Hz; (b) Angle of reflection r = 55°',
        answerRU: '(a) f = 440 Гц; (b) Угол отражения r = 55°',
      },
    ],
  },
  practical: {
    titleEN: 'Ray-Box Optics Practical: Verifying the Law of Reflection & Glass Refraction',
    titleRU: 'Лабораторная работа: Проверка закона отражения и преломления света в стекле',
    aimEN:
      'To use a ray box, protractor, plane mirror, and rectangular Perspex/glass block to test whether angle of reflection equals angle of incidence (i = r) and measure refraction angles.',
    aimRU:
      'С помощью светового луча, транспортира, зеркала и стеклянной пластины проверить равенство углов падения и отражения (i = r) и измерить преломление.',
    apparatus: [
      {en: '12 V ray box with single-slit plate + power pack', ru: 'Осветитель (ray box) с узкой щелью и блоком питания 12 В'},
      {en: 'Plane glass mirror on wooden blocks + transparent rectangular Perspex block', ru: 'Плоское зеркало на подставке и прозрачный прямоугольный блок'},
      {en: 'Plain white A4 paper, sharp pencil, 30 cm ruler & 180° protractor', ru: 'Белая бумага, острый карандаш, линейка и транспортир'},
    ],
    methodSteps: [
      {
        en: 'Stand the plane mirror vertically along a drawn straight mirror line on white paper and use a protractor to draw a dashed Normal line at exactly 90° to the mirror.',
        ru: 'Поставьте плоское зеркало по прямой линии на листе и с помощью транспортира проведите пунктирную нормаль строго под 90° к зеркалу.',
      },
      {
        en: 'Aim a narrow light ray onto the point where the normal meets the mirror at an angle of incidence i = 20° (measured from the normal!).',
        ru: 'Направьте узкий луч в точку пересечения нормали с зеркалом под углом падения i = 20° (измеряя от нормали!).',
      },
      {
        en: 'Mark two neat pencil crosses along the reflected ray, remove the mirror, join the crosses with a ruler, and measure the angle of reflection r with the protractor.',
        ru: 'Отметьте два карандашных крестика вдоль отражённого луча, соедините линейкой и измерьте угол отражения r транспортиром.',
      },
      {
        en: 'Repeat for angles i = 30°, 40°, 50°, and 60°. Then replace the mirror with the rectangular glass block and measure refracted angles inside the glass.',
        ru: 'Повторите для i = 30°, 40°, 50° и 60°. Затем замените зеркало стеклянным блоком и измерьте углы преломления внутри стекла.',
      },
    ],
    iv: {en: 'Angle of incidence i measured from the normal line (20° to 60°)', ru: 'Угол падения i, измеренный от нормали (от 20° до 60°)'},
    dv: {en: 'Angle of reflection r (and angle of refraction inside glass) (°)', ru: 'Угол отражения r и угол преломления внутри стекла (°)'},
    cv: [
      {en: 'Narrow single slit beam aimed at the exact normal intersection point', ru: 'Узкий луч, попадающий точно в точку основания нормали'},
      {en: 'Same plane mirror / Perspex block positioned flat along the traced outline', ru: 'То же зеркало/блок, строго совмещённое с контуром на бумаге'},
    ],
    safety: [
      {
        en: 'Ray boxes get very hot after 5 minutes—switch off between readings and lift by the cool plastic side handles; never shine bright rays directly into eyes.',
        ru: 'Осветитель сильно нагревается за 5 минут — выключайте между замерами и не светите лучом в глаза.',
      },
    ],
    tableTitleEN: 'Sample Optics Results: Plane Mirror & Perspex Block',
    tableTitleRU: 'Образец результатов оптики (зеркало и стеклянный блок)',
    tableHeaders: [
      {en: 'Angle of Incidence i (°)', ru: 'Угол падения i (°)'},
      {en: 'Reflected Angle r (°)', ru: 'Угол отражения r (°)'},
      {en: 'Refracted Angle in Glass (°)', ru: 'Преломлённый угол в стекле (°)'},
      {en: 'Emergent Ray Leaving Glass (°)', ru: 'Выходящий луч в воздух (°)'},
    ],
    tableRows: [
      ['20', '20', '13', '20'],
      ['30', '30', '19', '30'],
      ['40', '40', '25', '40'],
      ['50', '50', '31', '50'],
      ['60', '60', '35', '60'],
    ],
    dataQuestions: [
      {
        id: 'p3-dq1',
        qEN: 'Look at the Reflected Angle column vs. Angle of Incidence, and compare Refracted Angle in glass to i. Which conclusion matches BOTH patterns?',
        qRU: 'Сравните столбцы отражения и преломления со столбцом падения. Какой вывод подтверждается таблицей?',
        options: [
          {en: 'In reflection r always equals i; in refraction into denser glass the ray slows and bends TOWARDS the normal (angle < i), then bends back to i on exit', ru: 'При отражении r всегда равно i; при входе в стекло луч замедляется и гнётся К нормали (угол < i), а при выходе возвращается к углу i'},
          {en: 'Light speeds up inside glass and bends away from the normal', ru: 'Свет ускоряется в стекле'},
          {en: 'Angle of reflection is always half the angle of incidence', ru: 'Угол отражения вдвое меньше'},
        ],
        correct: 0,
        expEN: 'Every row shows r = i for the mirror, while glass refraction angles (13°, 19°, 25°...) are always smaller than i because light slows down.',
        expRU: 'В каждой строке r = i для зеркала, а угол в стекле (13°, 19°, 25°...) всегда меньше i из-за замедления света.',
      },
      {
        id: 'p3-dq2',
        qEN: 'Why does darkening the laboratory room improve the accuracy of ray-box cross markings?',
        qRU: 'Почему затемнение класса повышает точность отметки крестиков по лучу?',
        options: [
          {en: 'High contrast makes the narrow edge of the light beam sharp so pencil crosses sit exactly along its centre', ru: 'Высокий контраст делает луч чётким, позволяя ставить крестики точно по его центру'},
          {en: 'Light travels faster in the dark', ru: 'Свет движется быстрее в темноте'},
          {en: 'Because mirrors only reflect in dark rooms', ru: 'Зеркала отражают только в темноте'},
        ],
        correct: 0,
        expEN: 'Dimmed lighting reduces stray reflections, sharpening the light ray for precise protractor measurement.',
        expRU: 'В затемнённом классе границы луча резче, что снижает погрешность измерения углов транспортиром.',
      },
    ],
  },
  glossary: [
    {
      id: 'p3-g1',
      termEN: 'Transverse vs. Longitudinal Wave',
      termRU: 'Поперечная и продольная волны',
      partOfSpeech: 'noun phrases',
      definitionEN: 'Transverse waves vibrate at 90° to wave travel (light); longitudinal waves vibrate parallel to wave travel (sound).',
      definitionRU: 'В поперечной волне колебания перпендикулярны ходу волны (свет); в продольной — параллельны ему (звук).',
      contextEN: 'Sound cannot travel through vacuum as a longitudinal wave because it relies on vibrating particles colliding.',
      contextRU: 'Звук как продольная волна требует частиц среды и не может идти через вакуум.',
    },
    {
      id: 'p3-g2',
      termEN: 'Amplitude',
      termRU: 'Амплитуда',
      partOfSpeech: 'noun',
      definitionEN: 'The maximum height of a wave from its rest centre line to a peak or trough; determines sound loudness.',
      definitionRU: 'Максимальное отклонение волны от средней линии до пика или впадины; определяет громкость звука.',
      contextEN: 'Turning up a guitar amplifier increases the amplitude of the oscilloscope trace without changing pitch.',
      contextRU: 'Увеличение громкости гитары делает гребни на осциллографе выше (растёт амплитуда), не меняя ноту.',
    },
    {
      id: 'p3-g3',
      termEN: 'Frequency (Hertz, Hz)',
      termRU: 'Частота (Герц, Гц)',
      partOfSpeech: 'noun',
      definitionEN: 'The number of complete waves passing a point every second; determines musical pitch (high Hz = high pitch).',
      definitionRU: 'Число полных колебаний в секунду; определяет высоту тона звука (больше Гц = выше звук).',
      contextEN: 'A mosquito wing buzzes at a higher frequency (~600 Hz) than a deep bass drum (~80 Hz).',
      contextRU: 'Крылья комара вибрируют с более высокой частотой (~600 Гц), чем низкий удар барабана (~80 Гц).',
    },
    {
      id: 'p3-g4',
      termEN: 'Cochlea',
      termRU: 'Улитка (внутреннее ухо)',
      partOfSpeech: 'noun',
      definitionEN: 'The spiral fluid-filled organ in the inner ear containing tiny hair cells that convert sound vibrations into nerve signals.',
      definitionRU: 'Спиральный орган внутреннего уха с волосковыми клетками, превращающими звуковые колебания в нервные импульсы.',
      contextEN: 'Prolonged exposure to loud concerts can permanently flatten delicate hair cells inside the cochlea.',
      contextRU: 'Громкая музыка способна необратимо повредить чувствительные волоски внутри улитки.',
    },
    {
      id: 'p3-g5',
      termEN: 'Normal Line',
      termRU: 'Нормаль (перпендикуляр)',
      partOfSpeech: 'noun phrase',
      definitionEN: 'An imaginary construction line drawn perpendicular (90°) to a mirror or glass surface where a light ray strikes.',
      definitionRU: 'Воображаемая линия под углом строго 90° к поверхности зеркала или стекла в точке падения луча.',
      contextEN: 'Always measure both the angle of incidence and angle of reflection from the dashed normal line.',
      contextRU: 'Угол падения и угол отражения всегда отсчитываются от пунктирной нормали.',
    },
    {
      id: 'p3-g6',
      termEN: 'Refraction',
      termRU: 'Преломление света',
      partOfSpeech: 'noun',
      definitionEN: 'The bending of light as it changes speed crossing at an angle between two media of different optical density.',
      definitionRU: 'Изменение направления луча света на границе двух сред из-за изменения его скорости.',
      contextEN: 'Light slows down entering water and undergoes refraction, bending toward the normal.',
      contextRU: 'Входя в воду, свет замедляется и испытывает преломление, приближаясь к нормали.',
    },
    {
      id: 'p3-g7',
      termEN: 'Dispersion',
      termRU: 'Дисперсия света',
      partOfSpeech: 'noun',
      definitionEN: 'The splitting of white light into its seven spectrum colours (ROYGBIV) by a glass prism because each wavelength refracts differently.',
      definitionRU: 'Разложение белого света стеклянной призмой на 7 цветов радуги из-за разного угла преломления волн.',
      contextEN: 'Violet light refracts more strongly than red light during dispersion inside a glass prism.',
      contextRU: 'При дисперсии в призме фиолетовый цвет отклоняется сильнее красного.',
    },
    {
      id: 'p3-g8',
      termEN: 'Gravity & Orbit',
      termRU: 'Гравитация и Орбита',
      partOfSpeech: 'nouns',
      definitionEN: 'Gravity is the non-contact attraction between masses keeping planets and moons moving along curved orbits.',
      definitionRU: 'Гравитация — бесконтактное притяжение масс, удерживающее планеты и спутники на замкнутых орбитах.',
      contextEN: 'Without the Sun’s inward pull of gravity, Earth would fly off into deep space in a straight line.',
      contextRU: 'Без гравитационного притяжения Солнца Земля улетела бы в открытый космос по прямой линии.',
    },
    {
      id: 'p3-g9',
      termEN: 'Axial Tilt (23.5°)',
      termRU: 'Наклон земной оси (23.5°)',
      partOfSpeech: 'noun phrase',
      definitionEN: 'The 23.5° lean of Earth’s spin axis relative to its orbit plane, causing seasonal changes in day length and sunlight angle.',
      definitionRU: 'Угол наклона оси вращения Земли (23.5°), вызывающий смену времён года из-за разного угла лучей и длины дня.',
      contextEN: 'Earth’s 23.5° axial tilt concentrates steep summer sunlight in the hemisphere leaning toward the Sun.',
      contextRU: 'Именно наклон оси на 23.5° даёт жаркое лето полушарию, наклонённому к Солнцу.',
    },
    {
      id: 'p3-g10',
      termEN: 'Lunar vs. Solar Eclipse',
      termRU: 'Лунное и солнечное затмение',
      partOfSpeech: 'noun phrases',
      definitionEN: 'Solar eclipse = Moon blocks Sun casting shadow on Earth; Lunar eclipse = Earth blocks Sun casting shadow onto Full Moon.',
      definitionRU: 'Солнечное = Луна закрывает Солнце; Лунное = тень Земли падает на полную Луну.',
      contextEN: 'During a solar eclipse, daytime briefly turns dark along the narrow path of the Moon’s shadow.',
      contextRU: 'При полном солнечном затмении в узкой полосе лунной тени днём на несколько минут темнеет небо.',
    },
  ],
  exam: {
    level1: [
      {
        id: 'p3-l1-1',
        tier: 1,
        marks: 1,
        command: 'State',
        qEN: 'Through which state of matter—steel (solid), water (liquid), or air (gas)—does sound travel fastest, and why?',
        qRU: 'В какой среде звук идёт быстрее всего (сталь, вода или воздух) и почему?',
        options: [
          {en: 'Steel (solid), because particles are packed closest together to pass vibrations rapidly', ru: 'В стали (твёрдом теле), так как частицы расположены плотнее всего и быстрее передают колебания'},
          {en: 'Air (gas), because particles move furthest apart', ru: 'В воздухе, так как частицы далеко друг от друга'},
          {en: 'Vacuum of outer space, where nothing blocks sound', ru: 'В вакууме космоса'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Solid / steel because particles are closest together.',
        markSchemeRU: '1 балл: твёрдое тело / сталь из-за тесного контакта частиц.',
      },
      {
        id: 'p3-l1-2',
        tier: 1,
        marks: 2,
        command: 'Identify',
        qEN: 'A green traffic light shines pure green light onto a pure RED toy car. What colour does the car appear and why?',
        qRU: 'На чистую КРАСНУЮ машинку светит чисто ЗЕЛЁНЫЙ фонарь. Какого цвета покажется машинка и почему?',
        options: [
          {en: 'Black — the red paint absorbs green light and has no red light to reflect', ru: 'Чёрной — красная краска поглотит зелёный свет, а красных лучей для отражения нет'},
          {en: 'Yellow — green and red mix together', ru: 'Жёлтой'},
          {en: 'Bright green', ru: 'Ярко-зелёной'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Black; 1 mark: Red surface absorbs green wavelengths and reflects none.',
        markSchemeRU: '1 балл: чёрной; 1 балл: красная поверхность поглощает зелёный свет и ничего не отражает.',
      },
      {
        id: 'p3-l1-3',
        tier: 1,
        marks: 2,
        command: 'Describe',
        qEN: 'On an oscilloscope screen, how does a HIGH-PITCHED QUIET sound compare to a LOW-PITCHED LOUD sound?',
        qRU: 'Как на осциллографе выглядит ТИХИЙ ВЫСОКИЙ звук по сравнению с ГРОМКИМ НИЗКИМ звуком?',
        options: [
          {en: 'Smaller amplitude (shorter waves) and higher frequency (more waves squeezed closer together)', ru: 'Меньшая амплитуда (низкие гребни) и более высокая частота (волны сжаты плотнее)'},
          {en: 'Taller waves spaced very far apart', ru: 'Высокие и редкие волны'},
          {en: 'A completely flat horizontal line', ru: 'Прямая горизонтальная линия'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Smaller amplitude = quieter; 1 mark: Higher frequency / closer crests = higher pitch.',
        markSchemeRU: '1 балл: меньше амплитуда = тише; 1 балл: больше частота (чаще волны) = выше тон.',
      },
    ],
    level2: [
      {
        id: 'p3-l2-1',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'An explosion occurs on a distant spaceship in the vacuum of space. Astronauts inside a nearby shuttle see the bright flash immediately yet hear NO boom. Explain both observations.',
        qRU: 'В вакууме космоса взорвался аппарат. Космонавты на соседнем корабле сразу видят вспышку, но НЕ слышат звука взрыва. Объясните оба факта.',
        options: [
          {en: 'Light is a transverse electromagnetic wave that needs no medium and crosses vacuum at 300,000,000 m/s; sound is a longitudinal mechanical vibration requiring particles so it cannot cross empty vacuum', ru: 'Свет — электромагнитная волна, не требующая среды (идёт сквозь вакуум); звук — механическая волна частиц, невозможная в пустоте'},
          {en: 'Sound travels slower than light and arrives 10 hours later through space', ru: 'Звук прилетит позже'},
          {en: 'Astronaut helmets block light rays', ru: 'Шлемы блокируют свет'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Light does not need a medium / travels through vacuum; 1 mark: Sound needs particles (medium) to vibrate; 1 mark: Vacuum has no particles.',
        markSchemeRU: '1 балл: свет идёт через вакуум; 1 балл: звуку нужна среда частиц; 1 балл: в вакууме нет частиц.',
      },
      {
        id: 'p3-l2-2',
        tier: 2,
        marks: 3,
        command: 'Calculate',
        qEN: 'A dolphin sends a 40,000 Hz ultrasound click toward a fish shoal and detects the echo 0.20 s later. Taking speed of sound in seawater = 1,500 m/s: (a) Why cannot humans hear 40,000 Hz? (b) How far away are the fish?',
        qRU: 'Дельфин издал ультразвуковой сигнал 40 000 Гц и поймал эхо через 0.20 с (скорость звука в воде 1 500 м/с). Почему человек это не слышит, и как далеко стая рыб?',
        options: [
          {en: '(a) Above human upper hearing limit of 20,000 Hz; (b) Total = 1,500 × 0.20 = 300 m → Fish distance = 300 ÷ 2 = 150 m', ru: '(а) Выше предела слуха 20 000 Гц; (б) Путь туда-обратно = 300 м → до рыб 300 ÷ 2 = 150 м'},
          {en: '(a) Below 20 Hz; (b) 300 m', ru: 'Ниже 20 Гц; 300 м'},
          {en: '(a) Too quiet; (b) 7,500 m', ru: 'Слишком тихо; 7 500 м'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Above 20,000 Hz human limit; 1 mark: 1,500 × 0.20 = 300 m total; 1 mark: Divided by 2 = 150 m.',
        markSchemeRU: '1 балл: выше 20 000 Гц; 1 балл: полный путь 300 м; 1 балл: деление на 2 = 150 м.',
      },
    ],
    level3: {
      id: 'p3-l3-1',
      marks: 6,
      command: 'Explain & Debunk (6 Marks)',
      promptEN:
        'A student says: "Britain is warm in June because Earth orbits much closer to the Sun in Summer and moves far away in December." Explain why this idea is scientifically wrong (using evidence from the Southern Hemisphere!) and give a full scientific explanation of why the UK experiences warm summers and cold winters.',
      promptRU:
        'Ученик утверждает: «В Британии тепло в июне, потому что летом Земля подлетает ближе к Солнцу, а в декабре отлетает дальше». Опровергните это заблуждение (приведя в пример Южное полушарие) и дайте полное научное объяснение смены лета и зимы.',
      guidanceEN:
        'Include 23.5° axial tilt, steepness/concentration of solar rays per m², day length (~16 h vs ~8 h), and opposite seasons in Australia!',
      guidanceRU:
        'Упомяните наклон оси 23.5°, угол падения и концентрацию энергии лучей на 1 м², продолжительность светового дня и противоположные сезоны в Австралии.',
      rubricPoints: [
        {
          id: 'r1',
          pointEN: 'Refutes distance myth: When the UK has cold winter (December/January), Australia in the Southern Hemisphere has hot summer—meaning distance to the Sun cannot explain seasons.',
          pointRU: 'Опровержение мифа: в декабре/январе, когда в Британии зима, в Австралии (Южное полушарие) разгар лета — значит дело не в расстоянии от Солнца.',
        },
        {
          id: 'r2',
          pointEN: 'States Earth’s axis is tilted at 23.5° relative to its orbital plane around the Sun.',
          pointRU: 'Указан наклон земной оси на 23.5° относительно плоскости орбиты.',
        },
        {
          id: 'r3',
          pointEN: 'UK Summer (June): The Northern Hemisphere tilts TOWARD the Sun.',
          pointRU: 'Лето (июнь): Северное полушарие наклонено К Солнцу.',
        },
        {
          id: 'r4',
          pointEN: 'Concentrated rays: Sunlight strikes the UK at a steep (high) angle, concentrating solar energy onto a smaller surface area per square metre.',
          pointRU: 'Концентрация лучей: свет падает под более крутым углом, концентрируя энергию на меньшей площади.',
        },
        {
          id: 'r5',
          pointEN: 'Longer day length: UK spends more hours on the lit side of Earth (~16 hours daylight vs ~8 hours night), giving extra hours of heating.',
          pointRU: 'Долгий день: в июне в Британии длинный световой день (~16 часов), Земля дольше нагревается.',
        },
        {
          id: 'r6',
          pointEN: 'UK Winter (December): Northern Hemisphere tilts AWAY from the Sun → shallow low-angle rays spread thinly over a wide area + short days (~8 h) → colder temperatures.',
          pointRU: 'Зима (декабрь): Северное полушарие наклонено ОТ Солнца — косые лучи рассеиваются по большей площади, а день короткий.',
        },
      ],
      modelAnswerEN:
        'The student’s distance idea is false: if distance from the Sun controlled seasons, the entire planet would have summer at the same time—yet in December, when the UK freezes in winter, Australia in the Southern Hemisphere experiences hot summer! (In fact, Earth is slightly closer to the Sun in early January.) Seasons happen because Earth rotates around a 23.5° tilted axis while orbiting the Sun over 365.25 days. In June (UK Summer), the Northern Hemisphere tilts TOWARD the Sun. Sunlight hits Britain at a steep high angle, concentrating solar energy onto a smaller ground area per square metre, while the Sun stays above the horizon for ~16 hours a day, warming land and air strongly. Six months later in December (UK Winter), the Northern Hemisphere tilts AWAY from the Sun: sunlight strikes at a low shallow angle—spreading the same energy thinly over a much wider area—and daylight lasts only ~8 hours, producing cold winter weather while Australia tilts toward the Sun.',
      modelAnswerRU:
        'Предположение о расстоянии неверно: если бы сезоны зависели от близости к Солнцу, лето наступало бы одновременно по всей Земле, однако в декабре, когда в Британии зима, в Австралии стоит жаркое лето (более того, Земля ближе всего к Солнцу как раз в январе!). Причина смены сезонов — постоянный наклон оси вращения Земли на 23.5°. В июне Северное полушарие наклонено К Солнцу: солнечные лучи падают под более крутым углом, концентрируя больше энергии на каждый квадратный метр поверхности, а световой день длится ~16 часов, обеспечивая длительный прогрев. Спустя полгода, в декабре, Северное полушарие наклоняется ОТ Солнца: лучи скользят под острым углом, распределяясь по большей площади, а день сокращается до ~8 часов — поэтому в северных странах наступает зима.',
    },
  },
};
