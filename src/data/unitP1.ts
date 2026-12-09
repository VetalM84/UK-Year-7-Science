import {TextbookUnit} from '../types/textbook';

export const UNIT_P1: TextbookUnit = {
  id: 'p1',
  code: 'Unit P1',
  term: 'Term 1',
  weeks: 'Weeks 10–12',
  subject: 'Physics',
  titleEN: 'Forces & Motion',
  titleRU: 'Силы, равнодействующая и движение',
  subtitleEN:
    'Contact vs. non-contact forces, scaled force arrows, balanced/unbalanced resultant force, mass vs. weight, speed (v = d/t), and distance-time graphs.',
  subtitleRU:
    'Контактные и бесконтактные силы, векторы сил, равнодействующая, масса и вес (W = m × g), скорость и графики пути от времени.',
  isPopulated: true,
  concepts: {
    paragraphs: [
      {
        headingEN: '1. Contact vs. Non-Contact Forces & Force Diagrams',
        headingRU: '1. Контактные и бесконтактные силы и векторы сил',
        bodyEN:
          'A force is a push, pull, or twist acting on an object when it interacts with another object, measured in Newtons (N) using a Newton meter. Scientists divide forces into two families. Contact forces require two objects to physically touch: friction opposes sliding between surfaces; air resistance (drag) pushes back against moving vehicles or skydivers; upthrust supports floating boats in water; tension pulls along a stretched rope; and the normal contact force pushes straight up from a table supporting a book. Non-contact forces act across empty space without touching: gravity pulls masses toward Earth, magnetism attracts or repels magnetic poles, and electrostatic force acts between charged balloons or hair. On diagrams, forces are drawn as straight arrows touching the object: the direction shows which way the force acts, and the arrow length represents its size in Newtons.',
        bodyRU:
          'Сила — это толчок, тяга или вращение при взаимодействии тел, измеряемое в Ньютонах (Н) с помощью динамометра. Контактные силы действуют только при касании: трение (friction) тормозит скольжение; сопротивление воздуха (drag) мешает движению машин и парашютистов; выталкивающая сила (upthrust) удерживает лодки на воде; натяжение (tension) действует в канате; а сила реакции опоры (normal contact force) толкает книгу вверх от стола. Бесконтактные силы действуют на расстоянии через пустоту: гравитация, магнетизм и электростатическая сила. На схемах силы рисуют прямыми стрелками от тела: направление стрелки показывает направление силы, а длина — её величину в Ньютонах.',
        exampleEN:
          'Real-world example: A streamlined racing cyclist wears a teardrop helmet and tucks low over the handlebars to shrink frontal area and reduce air resistance (drag).',
        exampleRU:
          'Пример из жизни: велогонщик надевает обтекаемый шлем и пригибается к рулю, чтобы уменьшить площадь сопротивления встречному воздуху.',
      },
      {
        headingEN: '2. Balanced vs. Unbalanced Forces & Resultant Force',
        headingRU: '2. Уравновешенные, неуравновешенные силы и равнодействующая',
        bodyEN:
          'Multiple forces usually act on an object simultaneously. We combine forces along a line into a single overall resultant force: add forces pointing the same way and subtract opposing forces. When opposing forces are equal in size and opposite in direction, the resultant force equals 0 N—the forces are BALANCED. According to Newton’s First Law intuition, if a stationary object has balanced forces, it stays motionless; crucially, if an object is ALREADY moving when forces become balanced, it keeps moving at the exact same constant speed and direction! Whenever opposing forces are unequal (resultant force ≠ 0 N), the forces are UNBALANCED: the object will speed up (accelerate), slow down (decelerate), change direction, or change shape in the direction of the resultant force.',
        bodyRU:
          'На тело обычно действует сразу несколько сил. Их заменяют одной суммарной равнодействующей силой (resultant force): силы в одну сторону складывают, а противоположные — вычитают. Если противоположные силы равны по величине, равнодействующая равна 0 Н — силы УРАВНОВЕШЕНЫ (balanced). По первому закону Ньютона: если покоящееся тело имеет равнодействующую 0 Н, оно остаётся на месте; но если тело УЖЕ двигалось, оно продолжает двигаться с постоянной скоростью и в том же направлении! Если же силы не равны (равнодействующая ≠ 0 Н), силы НЕУРАВНОВЕШЕНЫ (unbalanced): тело ускоряется, тормозит, меняет направление или форму.',
        exampleEN:
          'Real-world example: A skydiver reaches terminal velocity when upward air resistance grows large enough to equal downward weight (e.g. 700 N up = 700 N down); she falls at a steady speed, NOT stopping in mid-air!',
        exampleRU:
          'Пример из жизни: парашютист достигает предельной скорости, когда сопротивление воздуха вверх сравнивается с его весом вниз (700 Н = 700 Н) — он продолжает лететь вниз с постоянной скоростью, а не зависает в воздухе.',
      },
      {
        headingEN: '3. Mass vs. Weight Across the Solar System',
        headingRU: '3. Масса (кг) и Вес (Н) на Земле и в космосе',
        bodyEN:
          'In everyday shopping people say "I weigh 45 kg", which mixes up two completely different scientific quantities! Mass (measured in kilograms, kg) is the amount of matter inside an object—meaning how many atoms make up your body. Your mass stays identical whether you stand in London, float on the Moon, or drift in deep space. Weight, by contrast, is a downward gravitational FORCE measured in Newtons (N) using a Newton meter. Weight depends on both your mass and the planet’s gravitational field strength (g), calculated by W = m × g. On Earth, g ≈ 10 N/kg (more precisely 9.8 N/kg); on the Moon, gravity is roughly six times weaker (g ≈ 1.6 N/kg). Therefore, a 60 kg astronaut still has a mass of 60 kg on the Moon, but their weight drops from 600 N on Earth to only 96 N on the Moon!',
        bodyRU:
          'В быту часто говорят «я вешу 45 кг», смешивая две совершенно разные физические величины! Масса (в килограммах, кг) — это количество материи в теле; она остаётся абсолютно одинаковой в Лондоне, на Луне и в открытом космосе. А вес (Weight) — это гравитационная СИЛА притяжения, измеряемая в Ньютонах (Н)! Вес зависит от массы и напряжённости гравитационного поля планеты g: W = m × g. На Земле g ≈ 10 Н/кг (точнее 9.8 Н/кг), а на Луне притяжение в 6 раз слабее (g ≈ 1.6 Н/кг). Поэтому у космонавта массой 60 кг на Луне масса останется 60 кг, а вес снизится с 600 Н на Земле до 96 Н.',
        exampleEN:
          'Real-world example: A heavy bowling ball is just as hard to kick sideways (accelerate) on the Moon as on Earth because its mass (inertia) has not changed, even though it feels six times lighter to lift.',
        exampleRU:
          'Пример из жизни: тяжёлый шар для боулинга на Луне поднимать в 6 раз легче (меньше вес), но пинать его вбок так же тяжело, потому что его масса (инертность) не изменилась.',
      },
      {
        headingEN: '4. Speed & Interpreting Distance–Time Graphs',
        headingRU: '4. Скорость и чтение графиков «путь–время»',
        bodyEN:
          'Speed measures how much distance an object covers each second: Speed = Distance ÷ Time (v = d / t), normally measured in metres per second (m/s) or kilometres per hour (km/h). We visualise journeys using distance–time graphs with Time on the horizontal x-axis and Distance from start on the vertical y-axis. The steepness (gradient) of the line equals the speed: a steep straight diagonal line represents fast constant speed, whereas a gentle straight line shows slower constant speed. A completely flat horizontal line means distance is NOT changing as time passes—the object is stationary (0 m/s). A line sloping downwards back towards zero means the object is returning to the start, while an upward-curving line getting steeper shows acceleration (increasing speed).',
        bodyRU:
          'Скорость показывает, какое расстояние тело проходит за единицу времени: v = d / t (обычно в м/с или км/ч). Движение удобно отображать на графике «путь–время», где время откладывают по оси X, а расстояние — по оси Y. Крутизна (наклон, градиент) линии равна скорости: крутая прямая — быстрая постоянная скорость, пологая прямая — медленная постоянная скорость. Горизонтальный плоский участок означает, что расстояние не меняется со временем — тело стоит на месте (0 м/с). Линия, идущая вниз к нулю, показывает возвращение назад, а плавная кривая, становящаяся всё круче вверх — ускорение.',
        exampleEN:
          'Real-world example: On a 45-minute train journey, the distance–time graph turns flat for 3 minutes every time the train stops at a station platform.',
        exampleRU:
          'Пример из жизни: на графике поездки поезда участок становится горизонтальным на 3 минуты каждый раз, когда поезд стоит на платформе станции.',
      },
    ],
    misconception: {
      wrongIdeaEN:
        'Students commonly believe two major myths: (1) a moving object ALWAYS needs an unbalanced forward force to keep moving, so balanced forces make it stop; and (2) mass and weight are the same thing measured in kilograms.',
      wrongIdeaRU:
        'Ученики часто верят в два мифа: (1) движущемуся телу всегда нужна перевешивающая сила вперёд, а при равнодействующей 0 Н оно остановится; (2) масса и вес — одно и то же и измеряются в кг.',
      correctionEN:
        'An object moving with balanced forces (resultant = 0 N) keeps moving at constant speed forever unless friction/braking creates an opposing unbalanced force! And remember: Mass is in kg (constant everywhere), whereas Weight is a force in Newtons (W = m × g).',
      correctionRU:
        'При уравновешенных силах (0 Н) движущееся тело продолжает ехать с постоянной скоростью — останавливает его именно неуравновешенная сила трения! А масса измеряется в кг (не меняется во Вселенной), тогда как вес — это сила в Ньютонах (W = m × g).',
    },
  },
  formulas: {
    cards: [
      {
        nameEN: 'Average Speed Formula (v = d / t)',
        nameRU: 'Формула средней скорости (v = d / t)',
        equation: 'Speed (v) = Distance (d) ÷ Time (t)',
        unitsEN: 'Speed in m/s (or km/h)   |   Distance in m   |   Time in s',
        unitsRU: 'Скорость в м/с (или км/ч)   |   Путь в м   |   Время в с',
        conversionNoteEN:
          'Rearranged: Distance = Speed × Time (d = v × t)   |   Time = Distance ÷ Speed (t = d / v). Convert minutes to seconds (× 60) and km to m (× 1,000)!',
        conversionNoteRU:
          'Производные: Путь = Скорость × Время   |   Время = Путь ÷ Скорость. Переводите минуты в секунды (× 60), а км в метры (× 1 000)!',
      },
      {
        nameEN: 'Weight & Gravitational Field Strength',
        nameRU: 'Формула веса (силы тяжести)',
        equation: 'Weight (W) = Mass (m) × Gravitational Field Strength (g)',
        unitsEN: 'Weight in Newtons (N)   |   Mass in kg   |   g on Earth ≈ 10 N/kg',
        unitsRU: 'Вес в Ньютонах (Н)   |   Масса в кг   |   на Земле g ≈ 10 Н/кг',
      },
      {
        nameEN: 'Resultant Force Along One Line',
        nameRU: 'Равнодействующая сила на одной прямой',
        equation: 'Resultant Force = Larger Force − Smaller Opposing Force',
        unitsEN: 'Newtons (N) + direction (e.g. 250 N right)',
        unitsRU: 'Ньютоны (Н) + направление (например, 250 Н вправо)',
      },
    ],
    workedExamples: [
      {
        titleEN: 'Worked Example 1: Speed Calculation with Unit Conversion',
        titleRU: 'Пример 1: Расчёт скорости с переводом единиц (км и мин → м/с)',
        problemEN:
          'A commuter cycles 1.8 km to school in 5 minutes. Calculate the cyclist’s average speed in metres per second (m/s).',
        problemRU:
          'Школьник проехал на велосипеде 1.8 км за 5 минут. Вычислите среднюю скорость в метрах в секунду (м/с).',
        steps: [
          {
            labelEN: 'Step 1 — Convert km to metres',
            labelRU: 'Шаг 1 — Перевод км в метры',
            detailEN: 'd = 1.8 km × 1,000 = 1,800 m.',
            detailRU: 'd = 1.8 км × 1 000 = 1 800 м.',
          },
          {
            labelEN: 'Step 2 — Convert minutes to seconds',
            labelRU: 'Шаг 2 — Перевод минут в секунды',
            detailEN: 't = 5 min × 60 = 300 s.',
            detailRU: 't = 5 мин × 60 = 300 с.',
          },
          {
            labelEN: 'Step 3 — Divide distance by time',
            labelRU: 'Шаг 3 — Деление пути на время',
            detailEN: 'v = d ÷ t = 1,800 m ÷ 300 s = 6 m/s.',
            detailRU: 'v = d ÷ t = 1 800 м ÷ 300 с = 6 м/с.',
          },
        ],
        answerEN: 'Average speed = 6 m/s',
        answerRU: 'Средняя скорость = 6 м/с',
      },
      {
        titleEN: 'Worked Example 2: Mass, Weight on Mars & Resultant Force',
        titleRU: 'Пример 2: Масса и вес марсохода на Земле и на Марсе',
        problemEN:
          'A space rover has a mass of 120 kg. Taking g = 10 N/kg on Earth and g = 3.7 N/kg on Mars, calculate its weight on Earth and on Mars.',
        problemRU:
          'Марсоход имеет массу 120 кг. При g = 10 Н/кг на Земле и g = 3.7 Н/кг на Марсе вычислите его вес на обеих планетах.',
        steps: [
          {
            labelEN: 'Step 1 — Calculate Weight on Earth',
            labelRU: 'Шаг 1 — Вес на Земле',
            detailEN: 'W_Earth = m × g = 120 kg × 10 N/kg = 1,200 N.',
            detailRU: 'W_Земля = 120 кг × 10 Н/кг = 1 200 Н.',
          },
          {
            labelEN: 'Step 2 — Mass stays 120 kg on Mars!',
            labelRU: 'Шаг 2 — На Марсе масса остаётся 120 кг!',
            detailEN: 'W_Mars = 120 kg × 3.7 N/kg = 444 N.',
            detailRU: 'W_Марс = 120 кг × 3.7 Н/кг = 444 Н.',
          },
        ],
        answerEN: 'Earth weight = 1,200 N; Mars weight = 444 N (mass = 120 kg on both)',
        answerRU: 'Вес на Земле = 1 200 Н; на Марсе = 444 Н (масса везде 120 кг)',
      },
    ],
  },
  practical: {
    titleEN: 'Investigating Friction Across Different Surfaces Using a Newton Meter',
    titleRU: 'Лабораторная работа: Исследование силы трения на разных поверхностях',
    aimEN:
      'To measure how the surface texture beneath a weighted wooden block affects the pulling force needed to overcome friction and move it at a steady speed.',
    aimRU:
      'Измерить, как тип поверхности влияет на силу тяги, необходимую для равномерного скольжения деревянного бруска (преодоления трения).',
    apparatus: [
      {en: 'Wooden block with metal hook + 500 g mass stack', ru: 'Деревянный брусок с крючком и груз 500 г'},
      {en: '0–10 N spring Newton meter', ru: 'Динамометр на 0–10 Н'},
      {en: 'Test surfaces: smooth lab bench, coarse sandpaper, bubble wrap, oiled tile', ru: 'Поверхности: гладкий стол, наждачная бумага, плёнка, смазанная плитка'},
    ],
    methodSteps: [
      {
        en: 'Place the wooden block with a fixed 500 g mass on top onto the smooth lab bench and hook the Newton meter horizontally.',
        ru: 'Положите брусок с грузом 500 г на гладкий стол и зацепите динамометр строго горизонтально.',
      },
      {
        en: 'Pull the Newton meter horizontally at a slow, steady constant speed (balanced forces: pulling force = friction).',
        ru: 'Тяните динамометр горизонтально с постоянной скоростью (силы уравновешены: тяга = трение).',
      },
      {
        en: 'Read the steady force in Newtons (N) while moving, repeat 3 times, and calculate the mean.',
        ru: 'Запишите показание динамометра (Н) во время движения, повторите 3 раза и вычислите среднее.',
      },
      {
        en: 'Repeat on sandpaper, bubble wrap, and the oiled ceramic tile without changing the block or 500 g mass.',
        ru: 'Повторите на наждачной бумаге, плёнке и смазанной плитке, не меняя брусок и груз 500 г.',
      },
    ],
    iv: {en: 'Type of surface beneath the wooden block', ru: 'Тип поверхности под бруском'},
    dv: {en: 'Force needed to pull at steady speed / Friction (N)', ru: 'Сила тяги при равномерном движении / Трение (Н)'},
    cv: [
      {en: 'Total mass on block (500 g + block)', ru: 'Общая масса бруска с грузом'},
      {en: 'Pulling horizontally at the same slow steady speed', ru: 'Горизонтальное направление и постоянная скорость тяги'},
    ],
    safety: [
      {
        en: 'Keep the 500 g mass centered so it cannot slide off onto feet; wipe up any oil spills immediately to prevent slipping.',
        ru: 'Следите, чтобы груз не упал на ноги; сразу вытирайте капли масла с пола и стола.',
      },
    ],
    tableTitleEN: 'Sample Friction Investigation Results',
    tableTitleRU: 'Образец результатов: сила трения на поверхностях',
    tableHeaders: [
      {en: 'Surface Type', ru: 'Поверхность'},
      {en: 'Trial 1 (N)', ru: 'Опыт 1 (Н)'},
      {en: 'Trial 2 (N)', ru: 'Опыт 2 (Н)'},
      {en: 'Trial 3 (N)', ru: 'Опыт 3 (Н)'},
      {en: 'Mean Friction (N)', ru: 'Среднее трение (Н)'},
    ],
    tableRows: [
      ['Oiled ceramic tile', '0.8', '0.9', '0.7', '0.8'],
      ['Smooth lab bench', '2.1', '2.2', '2.0', '2.1'],
      ['Bubble wrap', '3.6', '3.5', '3.7', '3.6'],
      ['Coarse sandpaper', '5.8', '6.0', '5.9', '5.9'],
    ],
    dataQuestions: [
      {
        id: 'p1-dq1',
        qEN: 'Which graph type must you plot for Surface Type (IV) vs. Mean Friction (DV)?',
        qRU: 'Какой тип графика нужно построить для типа поверхности (IV) и среднего трения (DV)?',
        options: [
          {en: 'A bar chart (because Surface Type is a categoric variable)', ru: 'Столбчатую диаграмму (так как тип поверхности — категориальная переменная)'},
          {en: 'A continuous distance-time curve', ru: 'Непрерывный график путь–время'},
          {en: 'A line of best fit joining the surfaces', ru: 'Линию тренда'},
        ],
        correct: 0,
        expEN: 'Surface types are discrete categories in words, so a bar chart with gaps between bars is required.',
        expRU: 'Типы поверхностей — это категории словами, поэтому строят столбчатую диаграмму с промежутками.',
      },
      {
        id: 'p1-dq2',
        qEN: 'Why must the student pull the wooden block at a steady constant speed when reading the Newton meter?',
        qRU: 'Почему при снятии показаний динамометра брусок нужно тянуть с постоянной скоростью?',
        options: [
          {en: 'At constant speed, forces are balanced, so the forward pulling force equals the backward friction force', ru: 'При постоянной скорости силы уравновешены, и сила тяги точно равна силе трения'},
          {en: 'Because friction disappears when moving at steady speed', ru: 'Потому что при постоянной скорости трение исчезает'},
          {en: 'To double the mass of the wooden block', ru: 'Чтобы удвоить массу бруска'},
        ],
        correct: 0,
        expEN: 'If the block accelerates, pulling force > friction. Only at constant speed (resultant = 0 N) does Newton meter reading equal friction.',
        expRU: 'При ускорении тяга больше трения; только при равномерном движении (равнодействующая = 0 Н) динамометр показывает точную силу трения.',
      },
    ],
  },
  glossary: [
    {
      id: 'p1-g1',
      termEN: 'Resultant Force',
      termRU: 'Равнодействующая сила',
      partOfSpeech: 'noun',
      definitionEN: 'The single overall force that has the same effect as all individual forces acting together.',
      definitionRU: 'Единая суммарная сила, заменяющая совместное действие всех отдельных сил на тело.',
      contextEN: 'With 600 N pushing forward and 200 N friction backward, the resultant force is 400 N forward.',
      contextRU: 'При тяге 600 Н вперёд и трении 200 Н назад равнодействующая сила равна 400 Н вперёд.',
    },
    {
      id: 'p1-g2',
      termEN: 'Balanced Forces',
      termRU: 'Уравновешенные силы',
      partOfSpeech: 'noun (plural)',
      definitionEN: 'Forces equal in magnitude and opposite in direction (resultant = 0 N), causing zero change in motion.',
      definitionRU: 'Равные и противоположные силы (сумма = 0 Н), не меняющие скорость или направление движения тела.',
      contextEN: 'A parked car experiences balanced forces: downward weight equals the upward normal contact force.',
      contextRU: 'На стоящий автомобиль действуют уравновешенные силы: вес вниз равен реакции опоры вверх.',
    },
    {
      id: 'p1-g3',
      termEN: 'Friction',
      termRU: 'Сила трения',
      partOfSpeech: 'noun',
      definitionEN: 'A contact force opposing motion when microscopic bumps on two surfaces rub against each other.',
      definitionRU: 'Контактная сила, препятствующая движению из-за сцепления микронеровностей двух поверхностей.',
      contextEN: 'Adding oil between gear teeth reduces friction and prevents parts from overheating.',
      contextRU: 'Смазка маслом между зубьями шестерёнок снижает трение и защищает детали от перегрева.',
    },
    {
      id: 'p1-g4',
      termEN: 'Air Resistance (Drag)',
      termRU: 'Сопротивление воздуха',
      partOfSpeech: 'noun',
      definitionEN: 'A frictional force caused by an object colliding with air molecules as it moves.',
      definitionRU: 'Сила торможения, возникающая при столкновении движущегося тела с молекулами воздуха.',
      contextEN: 'Opening a parachute dramatically increases surface area and air resistance, slowing the descent.',
      contextRU: 'Раскрытие парашюта резко увеличивает площадь и сопротивление воздуха, замедляя падение.',
    },
    {
      id: 'p1-g5',
      termEN: 'Non-contact Force',
      termRU: 'Бесконтактная сила',
      partOfSpeech: 'noun',
      definitionEN: 'A force acting between objects separated by space without physically touching (gravity, magnetism, electrostatic).',
      definitionRU: 'Сила, действующая на расстоянии без физического контакта (гравитация, магнетизм, электростатика).',
      contextEN: 'Gravity is a non-contact force that keeps the Moon orbiting Earth across 384,000 km of vacuum.',
      contextRU: 'Гравитация — бесконтактная сила, удерживающая Луну на орбите Земли на расстоянии 384 000 км.',
    },
    {
      id: 'p1-g6',
      termEN: 'Mass',
      termRU: 'Масса',
      partOfSpeech: 'noun',
      definitionEN: 'The amount of matter in an object measured in kilograms (kg), which remains constant anywhere in space.',
      definitionRU: 'Количество вещества в теле, измеряемое в килограммах (кг) и неизменное в любой точке Вселенной.',
      contextEN: 'An astronaut’s mass remains 70 kg on both Earth and the International Space Station.',
      contextRU: 'Масса космонавта остаётся 70 кг как на Земле, так и на Международной космической станции.',
    },
    {
      id: 'p1-g7',
      termEN: 'Weight',
      termRU: 'Вес',
      partOfSpeech: 'noun',
      definitionEN: 'The downward gravitational force acting on a mass, measured in Newtons (W = m × g).',
      definitionRU: 'Гравитационная сила притяжения тела к планете, измеряемая в Ньютонах (W = m × g).',
      contextEN: 'A 1 kg bag of sugar has a weight of approximately 10 N on Earth.',
      contextRU: 'Пакет сахара массой 1 кг имеет на Земле вес около 10 Н.',
    },
    {
      id: 'p1-g8',
      termEN: 'Gradient (on Distance–Time Graph)',
      termRU: 'Наклон / Градиент (на графике путь–время)',
      partOfSpeech: 'noun',
      definitionEN: 'The steepness of a distance–time line (change in distance ÷ change in time), equal to speed.',
      definitionRU: 'Крутизна линии на графике «путь–время» (прирост пути ÷ прирост времени), равная скорости.',
      contextEN: 'A steeper gradient on the distance–time graph shows that the sprinter ran faster during the first 5 seconds.',
      contextRU: 'Более крутой наклон графика показывает, что спринтер бежал быстрее в первые 5 секунд.',
    },
    {
      id: 'p1-g9',
      termEN: 'Stationary',
      termRU: 'Неподвижный (покоится)',
      partOfSpeech: 'adjective',
      definitionEN: 'Completely still with speed equal to 0 m/s, shown by a flat horizontal line on a distance–time graph.',
      definitionRU: 'Находящийся в покое (скорость = 0 м/с), что на графике «путь–время» выглядит как горизонтальная линия.',
      contextEN: 'The bus remained stationary at the traffic lights from 20 s to 35 s.',
      contextRU: 'Автобус оставался неподвижным на светофоре с 20-й по 35-ю секунду.',
    },
  ],
  exam: {
    level1: [
      {
        id: 'p1-l1-1',
        tier: 1,
        marks: 1,
        command: 'State',
        qEN: 'State the standard scientific unit used to measure weight and resultant force.',
        qRU: 'Назовите стандартную научную единицу измерения веса и равнодействующей силы.',
        options: [
          {en: 'Newton (N)', ru: 'Ньютон (Н)'},
          {en: 'Kilogram (kg)', ru: 'Килограмм (кг)'},
          {en: 'Metre per second (m/s)', ru: 'Метр в секунду (м/с)'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Newton (N).',
        markSchemeRU: '1 балл: Ньютон (Н).',
      },
      {
        id: 'p1-l1-2',
        tier: 1,
        marks: 2,
        command: 'Identify',
        qEN: 'Sort these two forces into contact and non-contact: Tension in a rope and Electrostatic attraction.',
        qRU: 'Распределите две силы на контактную и бесконтактную: натяжение верёвки и электростатическое притяжение.',
        options: [
          {en: 'Tension = contact; Electrostatic = non-contact', ru: 'Натяжение = контактная; Электростатическая = бесконтактная'},
          {en: 'Both are non-contact forces', ru: 'Обе бесконтактные'},
          {en: 'Tension = non-contact; Electrostatic = contact', ru: 'Натяжение = бесконтактная; Электростатическая = контактная'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Tension is contact; 1 mark: Electrostatic is non-contact.',
        markSchemeRU: '1 балл: натяжение — контактная; 1 балл: электростатика — бесконтактная.',
      },
      {
        id: 'p1-l1-3',
        tier: 1,
        marks: 1,
        command: 'Describe',
        qEN: 'On a distance–time graph, what is the motion of a car during a flat horizontal section?',
        qRU: 'Что происходит с автомобилем на горизонтальном участке графика «путь–время»?',
        options: [
          {en: 'The car is stationary (not moving, speed = 0 m/s)', ru: 'Автомобиль стоит на месте (скорость = 0 м/с)'},
          {en: 'The car is moving at top constant speed', ru: 'Автомобиль едет с максимальной постоянной скоростью'},
          {en: 'The car is accelerating', ru: 'Автомобиль ускоряется'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Stationary / stopped / 0 m/s.',
        markSchemeRU: '1 балл: неподвижен / остановился / 0 м/с.',
      },
    ],
    level2: [
      {
        id: 'p1-l2-1',
        tier: 2,
        marks: 3,
        command: 'Calculate',
        qEN: 'A sprinter runs 200 m in 25 s, rests stationary for 10 s, and walks 50 m in 25 s. Calculate the speed during the sprint stage and the overall average speed for the whole 60 s.',
        qRU: 'Бегун пробежал 200 м за 25 с, отдыхал 10 с и прошёл 50 м за 25 с. Вычислите скорость на первом участке и среднюю скорость за все 60 с.',
        options: [
          {en: 'Sprint = 200 ÷ 25 = 8 m/s; Overall average = 250 ÷ 60 ≈ 4.17 m/s', ru: 'Спринт = 8 м/с; Средняя за всё время = 250 ÷ 60 ≈ 4.17 м/с'},
          {en: 'Sprint = 10 m/s; Overall = 5 m/s', ru: 'Спринт = 10 м/с; Общая = 5 м/с'},
          {en: 'Sprint = 200 × 25 = 5,000 m/s', ru: 'Спринт = 5 000 м/с'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: 200 ÷ 25 = 8 m/s; 1 mark: Total distance 250 m & total time 60 s; 1 mark: 4.17 m/s.',
        markSchemeRU: '1 балл: 8 м/с; 1 балл: общий путь 250 м и время 60 с; 1 балл: 4.17 м/с.',
      },
      {
        id: 'p1-l2-2',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'A submarine moving underwater has 12,000 N forward thrust and 12,000 N water drag. Explain what happens to its horizontal speed.',
        qRU: 'Подводная лодка под водой имеет тягу вперёд 12 000 Н и сопротивление воды 12 000 Н. Объясните, что происходит с её скоростью.',
        options: [
          {en: 'Resultant force is 0 N (balanced), so the submarine continues moving forward at a constant speed', ru: 'Равнодействующая равна 0 Н (силы уравновешены), поэтому лодка продолжает плыть с постоянной скоростью'},
          {en: 'It stops instantly in the water', ru: 'Она мгновенно останавливается'},
          {en: 'It accelerates faster and faster', ru: 'Она ускоряется всё быстрее'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Resultant = 0 N / balanced; 1 mark: already moving; 1 mark: continues at constant speed.',
        markSchemeRU: '1 балл: равнодействующая 0 Н; 1 балл: лодка уже двигалась; 1 балл: движется с постоянной скоростью.',
      },
    ],
    level3: {
      id: 'p1-l3-1',
      marks: 6,
      command: 'Explain & Compare (6 Marks)',
      promptEN:
        'A 75 kg skydiver jumps from a plane. At first, her weight pulls her downward faster and faster. After 10 seconds, she reaches a steady terminal velocity, and then she opens her parachute. Explain the forces acting on her (including weight, air resistance, and resultant force) at each of these three stages.',
      promptRU:
        'Парашютист массой 75 кг прыгает из самолёта. Сначала он ускоряется вниз, через 10 с достигает постоянной предельной скорости, а затем раскрывает парашют. Объясните действующие силы (вес, сопротивление воздуха, равнодействующую) на каждом из трёх этапов.',
      guidanceEN:
        'Calculate weight (W = 75 × 10 = 750 N) and clearly state whether forces are balanced or unbalanced at each stage!',
      guidanceRU:
        'Вычислите вес (75 × 10 = 750 Н) и чётко укажите для каждого этапа, уравновешены ли силы и куда направлена равнодействующая.',
      rubricPoints: [
        {
          id: 'r1',
          pointEN: 'Calculates weight accurately: W = m × g = 75 kg × 10 N/kg = 750 N downward (constant throughout).',
          pointRU: 'Вычислен вес: W = 75 × 10 = 750 Н вниз (остаётся постоянным).',
        },
        {
          id: 'r2',
          pointEN: 'Stage 1 (just jumped): Air resistance is very small, so downward weight (750 N) > air resistance → unbalanced downward resultant force → accelerates.',
          pointRU: 'Этап 1: Сопротивление воздуха мало, вес 750 Н больше сопротивления → равнодействующая вниз → ускорение.',
        },
        {
          id: 'r3',
          pointEN: 'Explains why drag grows: as speed rises, the skydiver hits more air molecules per second, increasing upward air resistance.',
          pointRU: 'Объяснён рост сопротивления: с ростом скорости тело сталкивается с большим числом молекул воздуха в секунду.',
        },
        {
          id: 'r4',
          pointEN: 'Stage 2 (terminal velocity): Upward air resistance equals 750 N weight → resultant force = 0 N (balanced) → falls at constant speed.',
          pointRU: 'Этап 2 (предельная скорость): Сопротивление вверх = 750 Н → равнодействующая 0 Н → падение с постоянной скоростью.',
        },
        {
          id: 'r5',
          pointEN: 'Stage 3 (parachute opens): Huge surface area causes air resistance > 750 N → unbalanced upward resultant force → skydiver decelerates (slows down).',
          pointRU: 'Этап 3 (раскрытие парашюта): Огромная площадь резко повышает сопротивление > 750 Н → равнодействующая вверх → торможение.',
        },
        {
          id: 'r6',
          pointEN: 'Notes new lower terminal velocity reached once air resistance drops back to 750 N at slower speed.',
          pointRU: 'Отмечено достижение новой, более медленной постоянной скорости при повторном выравнивании сил до 750 Н.',
        },
      ],
      modelAnswerEN:
        'Throughout the jump, the skydiver’s downward weight stays constant at W = m × g = 75 kg × 10 N/kg = 750 N. Stage 1: Immediately after leaving the plane, her vertical speed and upward air resistance are close to zero. Because 750 N downward is much larger than upward drag, the forces are unbalanced with a large downward resultant force, so she accelerates rapidly. As she speeds up, she collides with more air molecules every second, causing upward air resistance to increase. Stage 2: Eventually air resistance reaches 750 N upward, balancing her 750 N weight. Now resultant force = 0 N, so she stops accelerating and falls at a steady terminal velocity. Stage 3: Opening the parachute vastly increases her surface area, making upward air resistance shoot well above 750 N. The resultant force now acts upward (unbalanced), causing her to decelerate safely until drag falls back to 750 N at a much slower, survivable landing speed.',
      modelAnswerRU:
        'На протяжении всего прыжка вес парашютиста вниз остаётся постоянным: W = 75 кг × 10 Н/кг = 750 Н. Этап 1: сразу после прыжка скорость и сопротивление воздуха почти равны нулю. Вес 750 Н намного больше сопротивления, поэтому силы неуравновешены, равнодействующая направлена вниз, и парашютист быстро ускоряется. По мере разгона он сталкивается с всё большим количеством молекул воздуха, и сопротивление вверх растёт. Этап 2: сопротивление воздуха достигает 750 Н вверх и уравновешивает вес 750 Н. Равнодействующая становится 0 Н — ускорение прекращается, и падение идёт с постоянной предельной скоростью. Этап 3: при раскрытии парашюта площадь резко возрастает, сопротивление воздуха становится намного больше 750 Н. Равнодействующая направлена вверх, что вызывает быстрое торможение до новой, безопасной постоянной скорости приземления.',
    },
  },
};
