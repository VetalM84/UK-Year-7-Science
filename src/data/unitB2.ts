import {TextbookUnit} from '../types/textbook';

export const UNIT_B2: TextbookUnit = {
  id: 'b2',
  code: 'Unit B2',
  term: 'Term 2',
  weeks: 'Weeks 13–15',
  subject: 'Biology',
  titleEN: 'Skeletal, Muscular & Gas Exchange Systems',
  titleRU: 'Опорно-двигательная и дыхательная системы',
  subtitleEN:
    'The four functions of the skeleton, joints and connective tissues, antagonistic muscle pairs, bell-jar breathing mechanics, alveoli adaptations, exercise, and smoking.',
  subtitleRU:
    'Четыре функции скелета, суставы и связки, мышцы-антагонисты, модель лёгких и давление, адаптация альвеол, влияние спорта и курения.',
  isPopulated: true,
  concepts: {
    paragraphs: [
      {
        headingEN: '1. The Human Skeleton: Four Vital Functions & Joint Types',
        headingRU: '1. Скелет человека: четыре функции, хрящи, связки и виды суставов',
        bodyEN:
          'An adult human skeleton contains 206 living bones—dense, mineral-rich tissue that grows and repairs itself throughout life. The skeleton performs four essential functions: (1) Support—the vertebral column (backbone) and leg bones hold the body upright against gravity; (2) Protection—the rigid skull shields the brain, while the ribcage encloses the heart and lungs; (3) Movement—bones act as rigid levers pulled by attached muscles; and (4) Making Blood Cells—soft red bone marrow inside large bones like the femur and pelvis manufactures millions of red blood cells, white blood cells, and platelets every second. Where two or more bones meet, they form a joint. Fixed joints (such as the fused plates of the skull) allow zero movement. Hinge joints (elbow and knee) swing smoothly in one plane like a door hinge. Ball-and-socket joints (shoulder and hip) allow wide rotation in all directions. Inside movable joints, smooth rubbery cartilage coats the bone ends to absorb shock and cut friction, lubricated by synovial fluid, while tough elastic ligaments hold bones securely together.',
        bodyRU:
          'Скелет взрослого человека состоит из 206 живых костей — прочной, богатой минералами ткани, способной расти и срастаться после переломов. Скелет выполняет четыре главные функции: (1) Опора — позвоночник и кости ног поддерживают тело вертикально; (2) Защита — прочный череп оберегает мозг, а грудная клетка защищает сердце и лёгкие; (3) Движение — кости служат твёрдыми рычагами для мышц; (4) Кроветворение — красный костный мозг внутри крупных костей (например, бедренной и тазовых) каждую секунду производит миллионы эритроцитов, лейкоцитов и тромбоцитов. Места соединения костей называются суставами. Неподвижные швы черепа не двигаются; шарнирные (блоковидные) суставы (локоть и колено) сгибаются в одной плоскости, как дверная петля; а шаровидные суставы (плечо и бедро) позволяют вращаться во всех направлениях. Гладкий хрящ на концах костей гасит удары и снижает трение, синовиальная жидкость смазывает сустав, а прочные связки удерживают кости вместе.',
        exampleEN:
          'Real-world example: When you throw a cricket ball overarm, your shoulder ball-and-socket joint rotates in a full circle while your elbow hinge joint snaps straight to accelerate the ball.',
        exampleRU:
          'Пример из жизни: при броске мяча сверху плечевой шаровидный сустав вращается по кругу, а локтевой шарнирный сустав резко разгибается, придавая мячу ускорение.',
      },
      {
        headingEN: '2. Tendons & Antagonistic Muscle Pairs (Biceps & Triceps)',
        headingRU: '2. Сухожилия и пары мышц-антагонистов (бицепс и трицепс)',
        bodyEN:
          'Bones cannot move themselves; they are pulled by skeletal muscles joined to bones by tough, non-stretchy cords called tendons (unlike ligaments, which connect bone to bone). Crucially, muscle cells can only exert force by contracting (shortening and bulging thicker)—a muscle can PULL a bone, never PUSH it back! Because muscles only pull in one direction, they must work in opposing pairs around a joint called antagonistic muscles. In your upper arm, the biceps sits on the front of the humerus and the triceps sits on the back. To bend (flex) your arm at the elbow, your biceps contracts and pulls the radius bone upward while the triceps simultaneously relaxes and stretches long. To straighten (extend) your arm, the roles swap completely: the triceps contracts to pull the ulna downward while the biceps relaxes. Without an opposing partner, a flexed arm would stay stuck bent forever!',
        bodyRU:
          'Кости не могут двигаться сами — их тянут скелетные мышцы, прикреплённые к костям прочными нерастяжимыми шнурами — сухожилиями (в отличие от связок, соединяющих кость с костью). Важнейшее правило биомеханики: мышечное волокно умеет только сокращаться (укорачиваться и утолщаться) — мышца способна ТЯНУТЬ кость, но никогда не может ТОЛКАТЬ её! Поэтому мышцы вокруг сустава работают парами в противоположных направлениях — как мышцы-антагонисты. На передней стороне плеча находится бицепс (двуглавая мышца), а на задней — трицепс (трёхглавая мышца). Чтобы согнуть руку в локте, бицепс сокращается и тянет предплечье вверх, а трицепс в этот момент расслабляется и растягивается. Чтобы разогнуть руку, всё происходит наоборот: трицепс сокращается и тянет кость вниз, пока бицепс расслаблен.',
        exampleEN:
          'Real-world example: Feel the front and back of your upper arm while lifting a schoolbag—the biceps goes hard and bulges while the triceps feels soft; push down on a desk and the triceps turns firm while the biceps softens.',
        exampleRU:
          'Пример из жизни: потрогайте плечо, поднимая портфель — бицепс становится твёрдым и выпуклым, а трицепс мягким; если упереться ладонью в стол и надавить вниз, напряжётся трицепс.',
      },
      {
        headingEN: '3. Ventilation Mechanics & the Bell-Jar Lung Model',
        headingRU: '3. Механизм вдоха и выдоха и модель лёгких (колокол)',
        bodyEN:
          'Breathing (ventilation) moves air into and out of the lungs using changes in chest volume and air pressure. Air travels down the trachea (windpipe, reinforced with C-shaped cartilage rings so it never collapses), splits into two bronchi, branches into narrower bronchioles, and ends in millions of microscopic air sacs called alveoli. During inhalation (breathing in), the external intercostal muscles contract to pull the ribcage UP and OUT, while the muscular diaphragm sheet below contracts and FLATTENS downward. Together, they increase the chest cavity volume, which drops the air pressure inside the lungs below outside atmospheric pressure—so air rushes in through your nose and mouth. During exhalation, the intercostal muscles and diaphragm relax: the ribs move down and in, the diaphragm domes upward, chest volume shrinks, lung pressure rises above outside air, and air is pushed out. Teachers demonstrate diaphragm pressure using a glass bell-jar model: pulling the rubber sheet down expands the balloons inside. However, remember its key limitation: glass walls are rigid and cannot move up and out like a real ribcage!',
        bodyRU:
          'Дыхание (вентиляция лёгких) перемещает воздух за счёт изменения объёма грудной клетки и давления. Воздух проходит по трахее (укреплённой хрящевыми полукольцами), делится на два бронха, переходит в тонкие бронхиолы и достигает миллионов микроскопических пузырьков — альвеол. При вдохе наружные межрёберные мышцы сокращаются и поднимают ребра ВВЕРХ и ВПЕРЁД, а куполообразная диафрагма сокращается и УПЛОЩАЕТСЯ вниз. Объём грудной полости растёт, давление в лёгких падает ниже атмосферного — и воздух устремляется внутрь. При выдохе мышцы расслабляются, рёбра опускаются, диафрагма поднимается куполом, объём уменьшается, давление растёт выше наружного — и воздух выталкивается наружу. В опыте со стеклянным колоколом резиновая мембрана снизу изображает диафрагму, а шарики — лёгкие; но у модели есть ограничение: стеклянные стенки неподвижны, в отличие от настоящей грудной клетки.',
        exampleEN:
          'Real-world example: A bicycle pump works by the exact same Boyle’s Law principle—pulling the handle out increases cylinder volume, lowers internal pressure, and sucks air in.',
        exampleRU:
          'Пример из жизни: велосипедный насос работает по тому же закону: вытягивание поршня увеличивает объём, понижает давление внутри и втягивает воздух.',
      },
      {
        headingEN: '4. Gas Exchange in Alveoli, Exercise & Effects of Smoking',
        headingRU: '4. Газообмен в альвеолах, влияние спорта и вреда курения',
        bodyEN:
          'Inside the lungs, gas exchange takes place across roughly 300 million alveoli by diffusion (net movement of gas particles from high concentration to low concentration). Oxygen diffuses from alveolar air into deoxygenated blood in surrounding capillaries, while carbon dioxide waste diffuses from the blood into the alveoli to be exhaled. Alveoli have four textbook adaptations for rapid diffusion: (1) a huge combined surface area (around 70 m²—half a tennis court!) created by grape-like clusters; (2) walls only one cell thick, keeping the diffusion distance tiny; (3) a thin moist lining so gases dissolve before diffusing; and (4) a dense network of blood capillaries constantly flowing to keep the concentration gradient steep. During vigorous exercise, muscle cells respire faster, so your breathing rate (breaths per minute) and tidal volume (breath depth) increase to supply more oxygen and clear extra carbon dioxide. Tobacco smoke severely damages this system: sticky tar coats alveoli and paralyses tiny airway hairs (cilia), causing mucus buildup and "smoker’s cough" plus emphysema (broken alveoli walls); poisonous carbon monoxide binds permanently to haemoglobin in red blood cells, starving body cells of oxygen; and nicotine narrows blood vessels and triggers addiction.',
        bodyRU:
          'Внутри лёгких примерно в 300 миллионах альвеол идёт газообмен путём диффузии (движения молекул газа из области высокой концентрации в область низкой). Кислород проникает из альвеолярного воздуха в кровь капилляров, а углекислый газ выходит из крови в альвеолы для выдоха. Альвеолы идеально приспособлены к быстрому обмену: (1) огромная суммарная площадь (~70 м², как половина теннисного корта); (2) стенки толщиной всего в 1 клетку (минимальный путь диффузии); (3) влажная внутренняя плёнка для растворения газов; (4) густая сеть капилляров, постоянно обновляющих кровь и сохраняющих крутой перепад концентраций. При нагрузке мышцы дышат чаще, поэтому учащаются частота и глубина вдохов. Табачный дым разрушает эту систему: смола (tar) склеивает альвеолы и парализует реснички бронхов (вызывая хронический кашель и эмфизему), угарный газ (CO) связывается с гемоглобином вместо кислорода, а никотин вызывает зависимость и сужает сосуды.',
        exampleEN:
          'Real-world example: A resting Year 7 student breathes about 14 times per minute (0.5 dm³ per breath), rising to 32 breaths per minute and 2.2 dm³ per breath during a 400 m sprint.',
        exampleRU:
          'Пример из жизни: в покое семиклассник делает около 14 вдохов в минуту (по 0.5 л), а во время спринта на 400 м частота подскакивает до 32 вдохов по 2.2 л.',
      },
    ],
    misconception: {
      wrongIdeaEN:
        'Students frequently write two incorrect statements in UK exams: (1) "Air rushes into the lungs first, forcing the ribcage and diaphragm to expand like inflating a balloon"; and (2) "When lowering your arm, the biceps pushes the forearm back down."',
      wrongIdeaRU:
        'Ученики часто допускают две ошибки: (1) «Воздух сам врывается в лёгкие и раздувает грудную клетку»; (2) «При опускании руки бицепс толкает предплечье обратно вниз».',
      correctionEN:
        'Cause and effect are the opposite! First, muscles (diaphragm & external intercostals) contract to EXPAND chest volume, which lowers pressure inside the lungs—only THEN does outside air flow in down the pressure gradient. Similarly, muscles can ONLY pull: your triceps contracts to pull the forearm straight while the biceps relaxes.',
      correctionRU:
        'Причина и следствие устроены наоборот! Сначала мышцы грудной клетки и диафрагма сокращаются и УВЕЛИЧИВАЮТ объём, давление в лёгких падает, и только ПОТОМ воздух затягивается внутрь. И мышцы умеют только ТЯНУТЬ: при разгибании руки работает трицепс, а бицепс полностью расслабляется.',
    },
  },
  formulas: {
    cards: [
      {
        nameEN: 'Minute Ventilation (Air Breathed per Minute)',
        nameRU: 'Минутный объём дыхания',
        equation: 'Minute Ventilation = Tidal Volume × Breathing Rate',
        unitsEN: 'Volume in dm³ (litres) per min   |   Breathing Rate in breaths/min',
        unitsRU: 'Объём в дм³/мин (л/мин)   |   Частота дыхания в вдохах/мин',
        conversionNoteEN:
          'Note: 1 dm³ = 1 litre = 1,000 cm³. Tidal volume is the air moved in a single normal breath.',
        conversionNoteRU:
          'Памятка: 1 дм³ = 1 литр = 1 000 см³. Дыхательный объём (tidal volume) — объём одного вдоха.',
      },
      {
        nameEN: 'Percentage Increase in Breathing Rate',
        nameRU: 'Процентное увеличение частоты дыхания',
        equation: '% Increase = ((New Rate − Resting Rate) ÷ Resting Rate) × 100',
        unitsEN: 'Rates in breaths/min   |   Answer in %',
        unitsRU: 'Частота в вдохах/мин   |   Ответ в %',
      },
      {
        nameEN: 'Antagonistic Arm Lever Estimate',
        nameRU: 'Рычаг руки: усилие бицепса при подъёме груза',
        equation: 'Biceps Pull ≈ Load Weight × (Forearm Length ÷ Tendon Distance)',
        unitsEN: 'Forces in Newtons (N)   |   Lengths in cm or m',
        unitsRU: 'Сила в Ньютонах (Н)   |   Длины в см или м',
        conversionNoteEN:
          'Because the biceps tendon attaches ~4 cm from the elbow while the hand is ~32 cm away, the biceps must pull ~8× harder than the weight held!',
        conversionNoteRU:
          'Так как сухожилие бицепса крепится в ~4 см от локтя, а кисть — в ~32 см, бицепс тянет примерно в 8 раз сильнее веса груза!',
      },
    ],
    workedExamples: [
      {
        titleEN: 'Worked Example 1: Minute Ventilation Before & During Exercise',
        titleRU: 'Пример 1: Минутный объём дыхания в покое и при беге',
        problemEN:
          'At rest, Maya takes 14 breaths per minute with a tidal volume of 0.5 dm³ per breath. During a hockey match, her breathing rate rises to 30 breaths per minute and her tidal volume increases to 1.8 dm³. Calculate her minute ventilation at rest and during hockey.',
        problemRU:
          'В покое Майя делает 14 вдохов в минуту объёмом по 0.5 дм³. Во время игры в хоккей частота растёт до 30 вдохов/мин, а объём каждого вдоха — до 1.8 дм³. Найдите минутный объём дыхания в обоих случаях.',
        steps: [
          {
            labelEN: 'Step 1 — Calculate resting minute ventilation',
            labelRU: 'Шаг 1 — Минутный объём в покое',
            detailEN: 'Resting = 0.5 dm³ × 14 breaths/min = 7.0 dm³/min.',
            detailRU: 'В покое = 0.5 дм³ × 14 вдох/мин = 7.0 дм³/мин.',
          },
          {
            labelEN: 'Step 2 — Calculate exercise minute ventilation',
            labelRU: 'Шаг 2 — Минутный объём при нагрузке',
            detailEN: 'Exercise = 1.8 dm³ × 30 breaths/min = 54.0 dm³/min.',
            detailRU: 'При беге = 1.8 дм³ × 30 вдох/мин = 54.0 дм³/мин.',
          },
          {
            labelEN: 'Step 3 — Compare factor increase',
            labelRU: 'Шаг 3 — Сравните во сколько раз выросло',
            detailEN: '54.0 ÷ 7.0 ≈ 7.7 times more air per minute to supply extra O₂ to muscles.',
            detailRU: '54.0 ÷ 7.0 ≈ в 7.7 раза больше воздуха для снабжения мышц кислородом.',
          },
        ],
        answerEN: 'At rest = 7.0 dm³/min; During exercise = 54.0 dm³/min',
        answerRU: 'В покое = 7.0 дм³/мин; При игре = 54.0 дм³/мин',
      },
      {
        titleEN: 'Worked Example 2: Percentage Increase in Breathing Rate',
        titleRU: 'Пример 2: Процент роста частоты дыхания после приседаний',
        problemEN:
          'Leo’s resting breathing rate is 15 breaths/min. Immediately after 2 minutes of star jumps, his breathing rate reaches 36 breaths/min. Calculate the percentage increase.',
        problemRU:
          'В покое частота дыхания Лео равна 15 вдохов/мин. Сразу после 2 минут прыжков она составила 36 вдохов/мин. Вычислите процент увеличения.',
        steps: [
          {
            labelEN: 'Step 1 — Find the increase in breaths/min',
            labelRU: 'Шаг 1 — Найдите прирост',
            detailEN: 'Increase = 36 − 15 = 21 breaths/min.',
            detailRU: 'Прирост = 36 − 15 = 21 вдох/мин.',
          },
          {
            labelEN: 'Step 2 — Divide by original resting rate & multiply by 100',
            labelRU: 'Шаг 2 — Разделите на исходную величину и умножьте на 100%',
            detailEN: '% Increase = (21 ÷ 15) × 100 = 1.4 × 100 = 140%.',
            detailRU: '% роста = (21 ÷ 15) × 100 = 1.4 × 100 = 140%.',
          },
        ],
        answerEN: 'Percentage increase = 140%',
        answerRU: 'Процент увеличения = 140%',
      },
    ],
  },
  practical: {
    titleEN: 'Investigating the Effect of Exercise Duration on Breathing Rate & Recovery',
    titleRU: 'Лабораторная работа: Влияние физической нагрузки на частоту дыхания',
    aimEN:
      'To measure how different durations of step-ups affect human breathing rate immediately after exercise and track recovery back to resting rate.',
    aimRU:
      'Измерить, как длительность степ-упражнений влияет на частоту дыхания сразу после нагрузки и скорость восстановления до нормы.',
    apparatus: [
      {en: 'Digital stopwatch', ru: 'Цифровой секундомер'},
      {en: 'Sturdy gym bench or low step box (20 cm high)', ru: 'Устойчивая гимнастическая скамья или степ-платформа (20 см)'},
      {en: 'Results clipboard & graph paper', ru: 'Таблица для записи результатов и миллиметровая бумага'},
    ],
    methodSteps: [
      {
        en: 'Sit quietly for 3 minutes, then count the number of full breaths taken in 30 seconds and multiply by 2 to record resting breathing rate (breaths/min).',
        ru: 'Посидите спокойно 3 минуты, затем сосчитайте число вдохов за 30 секунд и умножьте на 2 (частота в покое, вдох/мин).',
      },
      {
        en: 'Perform steady step-ups onto the 20 cm box at a constant metronome pace (1 step every 2 seconds) for 1 minute.',
        ru: 'Выполняйте шаги на платформу 20 см в ровном темпе (1 шаг каждые 2 секунды) в течение 1 минуты.',
      },
      {
        en: 'Immediately sit down and measure breathing rate over 30 seconds (× 2) at 0 min, 2 min, and 4 min post-exercise until recovered.',
        ru: 'Сразу сядьте и замеряйте частоту дыхания через 0 мин, 2 мин и 4 мин после нагрузки до возвращения к норме.',
      },
      {
        en: 'Rest until back at baseline, then repeat using 2 minutes and 3 minutes of step-ups at the exact same stepping speed.',
        ru: 'Отдохните до полного восстановления и повторите опыт с длительностью 2 и 3 минуты при той же скорости шага.',
      },
    ],
    iv: {en: 'Duration of step-up exercise (0, 1, 2, 3 minutes)', ru: 'Длительность физической нагрузки (0, 1, 2, 3 минуты)'},
    dv: {en: 'Breathing rate immediately after exercise (breaths/min)', ru: 'Частота дыхания сразу после нагрузки (вдохов/мин)'},
    cv: [
      {en: 'Height of the step box (20 cm) & same person tested', ru: 'Высота платформы (20 см) и один и тот же испытуемый'},
      {en: 'Stepping pace (30 steps per minute) & resting fully to baseline between runs', ru: 'Одинаковый темп шагов и полный отдых до исходной нормы между подходами'},
    ],
    safety: [
      {
        en: 'Check participants have no asthma flare-ups or knee injuries; keep shoelaces tied and use a non-slip bench.',
        ru: 'Убедитесь в отсутствии приступов астмы или травм колен; завяжите шнурки и используйте устойчивую скамью.',
      },
    ],
    tableTitleEN: 'Sample Breathing Rate & Recovery Data',
    tableTitleRU: 'Образец данных: частота дыхания и восстановление',
    tableHeaders: [
      {en: 'Exercise Duration (min)', ru: 'Время нагрузки (мин)'},
      {en: 'Resting Rate (/min)', ru: 'В покое (/мин)'},
      {en: 'Rate at 0 min (/min)', ru: 'Сразу 0 мин (/мин)'},
      {en: 'Rate at 2 min (/min)', ru: 'Через 2 мин (/мин)'},
      {en: 'Rate at 4 min (/min)', ru: 'Через 4 мин (/мин)'},
    ],
    tableRows: [
      ['1', '14', '22', '16', '14'],
      ['2', '14', '28', '19', '15'],
      ['3', '14', '34', '23', '16'],
    ],
    dataQuestions: [
      {
        id: 'b2-dq1',
        qEN: 'Why does breathing rate remain above resting level 2 minutes after stopping the 3-minute step-ups?',
        qRU: 'Почему через 2 минуты после 3-минутной нагрузки частота дыхания всё ещё выше нормы покоя?',
        options: [
          {en: 'Extra oxygen is still needed to repay oxygen debt and clear built-up carbon dioxide/lactic acid from muscle cells', ru: 'Дополнительный кислород всё ещё нужен для погашения кислородного долга и выведения CO₂/молочной кислоты'},
          {en: 'Because the lungs forgot to relax', ru: 'Потому что лёгкие забыли расслабиться'},
          {en: 'Because blood stops flowing to muscles', ru: 'Потому что кровь перестаёт течь к мышцам'},
        ],
        correct: 0,
        expEN: 'Muscles need extra oxygen after heavy exercise to break down lactic acid and restore normal CO₂ levels in the blood.',
        expRU: 'После нагрузки мышцам требуется дополнительный кислород для переработки молочной кислоты и выведения лишнего CO₂.',
      },
      {
        id: 'b2-dq2',
        qEN: 'What happens to a student’s recovery time if they become fitter through regular training?',
        qRU: 'Как изменится время восстановления дыхания при регулярных спортивных тренировках?',
        options: [
          {en: 'Recovery time becomes shorter because heart and lungs supply oxygen more efficiently', ru: 'Время восстановления сокращается, так как сердце и лёгкие работают эффективнее'},
          {en: 'Recovery time gets much longer', ru: 'Время восстановления резко увеличивается'},
          {en: 'Resting breathing rate doubles', ru: 'Частота дыхания в покое удваивается'},
        ],
        correct: 0,
        expEN: 'Fitter students have stronger hearts and higher lung tidal volume, returning to resting rate much faster.',
        expRU: 'Тренированное сердце и более глубокое дыхание позволяют быстрее вернуть показатели в норму.',
      },
    ],
  },
  glossary: [
    {
      id: 'b2-g1',
      termEN: 'Antagonistic Muscles',
      termRU: 'Мышцы-антагонисты',
      partOfSpeech: 'noun (plural)',
      definitionEN: 'A pair of muscles acting across a joint in opposite directions; when one contracts, the other relaxes.',
      definitionRU: 'Пара мышц у сустава, тянущих кость в противоположные стороны: при сокращении одной другая расслабляется.',
      contextEN: 'The biceps and triceps work as antagonistic muscles to bend and straighten the forearm at the elbow.',
      contextRU: 'Бицепс и трицепс работают как мышцы-антагонисты, сгибая и разгибая руку в локте.',
    },
    {
      id: 'b2-g2',
      termEN: 'Tendon',
      termRU: 'Сухожилие',
      partOfSpeech: 'noun',
      definitionEN: 'A tough, inelastic cord of connective tissue joining a skeletal muscle to a bone.',
      definitionRU: 'Прочный нерастяжимый тяж соединительной ткани, прикрепляющий мышцу к кости.',
      contextEN: 'When the calf muscle contracts, the Achilles tendon pulls the heel bone upward so you stand on tiptoe.',
      contextRU: 'При сокращении икроножной мышцы ахиллово сухожилие тянет пяточную кость вверх, позволяя встать на носки.',
    },
    {
      id: 'b2-g3',
      termEN: 'Ligament',
      termRU: 'Связка',
      partOfSpeech: 'noun',
      definitionEN: 'A strong, slightly elastic band of tissue connecting bone to bone across a joint to stabilise it.',
      definitionRU: 'Прочная, слегка эластичная полоса ткани, соединяющая кости между собой и укрепляющая сустав.',
      contextEN: 'Twisting a knee during football can stretch or tear the cruciate ligaments holding the femur and tibia together.',
      contextRU: 'Резкий поворот колена в футболе может растянуть или порвать связки, соединяющие кости сустава.',
    },
    {
      id: 'b2-g4',
      termEN: 'Cartilage',
      termRU: 'Хрящ',
      partOfSpeech: 'noun',
      definitionEN: 'Smooth, rubbery tissue covering bone ends inside a joint to absorb shock and reduce friction.',
      definitionRU: 'Гладкая упругая ткань, покрывающая концы костей в суставе для амортизации и снижения трения.',
      contextEN: 'Without healthy cartilage, rough bone surfaces rub painfully together at every step.',
      contextRU: 'При износе хряща шероховатые кости трутся друг о друга при каждом шаге.',
    },
    {
      id: 'b2-g5',
      termEN: 'Bone Marrow',
      termRU: 'Костный мозг',
      partOfSpeech: 'noun',
      definitionEN: 'Soft tissue inside large bones that produces red blood cells, white blood cells, and platelets.',
      definitionRU: 'Мягкая ткань внутри крупных костей, производящая эритроциты, лейкоциты и тромбоциты.',
      contextEN: 'Red bone marrow inside the pelvis and thigh bone continuously replaces ageing red blood cells.',
      contextRU: 'Красный костный мозг в костях таза и бедра постоянно производит новые клетки крови.',
    },
    {
      id: 'b2-g6',
      termEN: 'Diaphragm',
      termRU: 'Диафрагма',
      partOfSpeech: 'noun',
      definitionEN: 'A dome-shaped sheet of muscle below the lungs that flattens when contracting to draw air in.',
      definitionRU: 'Куполообразная мышца под лёгкими, которая уплощается при сокращении, обеспечивая вдох.',
      contextEN: 'Pulling down the rubber sheet in a bell-jar model imitates the diaphragm contracting during inhalation.',
      contextRU: 'Оттягивание резиновой плёнки вниз в модели колокола имитирует сокращение диафрагмы на вдохе.',
    },
    {
      id: 'b2-g7',
      termEN: 'Alveoli',
      termRU: 'Альвеолы',
      partOfSpeech: 'noun (plural)',
      definitionEN: 'Millions of tiny, thin-walled moist air sacs in the lungs where oxygen and carbon dioxide diffuse.',
      definitionRU: 'Миллионы крошечных влажных легочных пузырьков со стенками в 1 клетку, где идёт газообмен.',
      contextEN: 'Dense capillary networks wrap around alveoli to keep the diffusion gradient steep for fast gas exchange.',
      contextRU: 'Густая сеть капилляров оплетает альвеолы, поддерживая высокий градиент концентрации для быстрого газообмена.',
    },
    {
      id: 'b2-g8',
      termEN: 'Intercostal Muscles',
      termRU: 'Межрёберные мышцы',
      partOfSpeech: 'noun (plural)',
      definitionEN: 'Muscles between the ribs that contract during inhalation to pull the ribcage upward and outward.',
      definitionRU: 'Мышцы между рёбрами, которые при вдохе сокращаются, поднимая грудную клетку вверх и наружу.',
      contextEN: 'Unlike the rigid glass wall of a bell jar, real intercostal muscles actively expand the human ribcage.',
      contextRU: 'В отличие от неподвижного стеклянного колокола, реальные межрёберные мышцы активно расширяют грудную клетку.',
    },
    {
      id: 'b2-g9',
      termEN: 'Ventilation',
      termRU: 'Вентиляция лёгких (дыхание)',
      partOfSpeech: 'noun',
      definitionEN: 'The mechanical process of moving air into (inhalation) and out of (exhalation) the lungs via pressure changes.',
      definitionRU: 'Механический процесс перемещения воздуха в лёгкие и из них за счёт перепадов давления.',
      contextEN: 'Ventilation refreshes alveolar air so oxygen concentration inside the lungs stays higher than in the blood.',
      contextRU: 'Вентиляция обновляет воздух в альвеолах, чтобы концентрация кислорода там оставалась выше, чем в крови.',
    },
    {
      id: 'b2-g10',
      termEN: 'Cilia',
      termRU: 'Реснички (эпителия)',
      partOfSpeech: 'noun (plural)',
      definitionEN: 'Microscopic hair-like projections lining the trachea and bronchi that sweep trapped dust and mucus out.',
      definitionRU: 'Микроскопические волоски на клетках трахеи и бронхов, выметающие слизь с пылью и микробами.',
      contextEN: 'Chemicals in cigarette smoke paralyse cilia, forcing smokers to cough to clear tar-laden mucus.',
      contextRU: 'Ядовитые вещества табачного дыма парализуют реснички, вызывая у курильщиков утренний кашель.',
    },
  ],
  exam: {
    level1: [
      {
        id: 'b2-l1-1',
        tier: 1,
        marks: 1,
        command: 'State',
        qEN: 'Which type of connective tissue attaches a muscle directly to a bone?',
        qRU: 'Какая соединительная ткань прикрепляет мышцу непосредственно к кости?',
        options: [
          {en: 'Tendon', ru: 'Сухожилие'},
          {en: 'Ligament', ru: 'Связка'},
          {en: 'Cartilage', ru: 'Хрящ'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Tendon (ligaments join bone to bone).',
        markSchemeRU: '1 балл: Сухожилие (связки соединяют кость с костью).',
      },
      {
        id: 'b2-l1-2',
        tier: 1,
        marks: 2,
        command: 'Identify',
        qEN: 'Identify the joint types at the shoulder and the knee.',
        qRU: 'Определите типы суставов в плече и в колене.',
        options: [
          {en: 'Shoulder = ball-and-socket joint; Knee = hinge joint', ru: 'Плечо = шаровидный сустав; Колено = шарнирный сустав'},
          {en: 'Shoulder = hinge joint; Knee = fixed joint', ru: 'Плечо = шарнирный; Колено = неподвижный'},
          {en: 'Both are fixed joints', ru: 'Оба неподвижные'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Shoulder = ball-and-socket; 1 mark: Knee = hinge.',
        markSchemeRU: '1 балл: плечо — шаровидный; 1 балл: колено — шарнирный.',
      },
      {
        id: 'b2-l1-3',
        tier: 1,
        marks: 2,
        command: 'State',
        qEN: 'State which harmful chemical in cigarette smoke binds to haemoglobin and which causes addiction.',
        qRU: 'Укажите, какое вещество табачного дыма связывается с гемоглобином, а какое вызывает зависимость.',
        options: [
          {en: 'Carbon monoxide binds to haemoglobin; Nicotine causes addiction', ru: 'Угарный газ связывается с гемоглобином; Никотин вызывает зависимость'},
          {en: 'Tar binds to haemoglobin; Carbon monoxide causes addiction', ru: 'Смола связывается с гемоглобином; CO вызывает зависимость'},
          {en: 'Oxygen binds to haemoglobin; Tar causes addiction', ru: 'Кислород и смола'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Carbon monoxide (reduces O₂ transport); 1 mark: Nicotine (addictive).',
        markSchemeRU: '1 балл: угарный газ (снижает перенос O₂); 1 балл: никотин (зависимость).',
      },
    ],
    level2: [
      {
        id: 'b2-l2-1',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'Explain why muscles must work in antagonistic pairs, using the biceps and triceps when lowering a dumbbell.',
        qRU: 'Объясните, почему мышцы работают парами-антагонистами, на примере бицепса и трицепса при опускании гантели.',
        options: [
          {en: 'Muscles can only pull (contract) and cannot push; to straighten the arm, the triceps contracts while the biceps relaxes', ru: 'Мышцы могут только тянуть (сокращаться), но не толкать; для разгибания трицепс сокращается, а бицепс расслабляется'},
          {en: 'The biceps pushes the radius down while the triceps pulls upward', ru: 'Бицепс толкает кость вниз, а трицепс тянет вверх'},
          {en: 'Both muscles contract tightly at the same time to bend the arm', ru: 'Обе мышцы сокращаются одновременно'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Muscles only pull/contract; 1 mark: Triceps contracts; 1 mark: Biceps relaxes.',
        markSchemeRU: '1 балл: мышцы только тянут; 1 балл: трицепс сокращается; 1 балл: бицепс расслабляется.',
      },
      {
        id: 'b2-l2-2',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'A bell-jar lung model uses a rubber sheet and balloons inside a glass jar. Describe how pulling the sheet down inflates the balloons and state one limitation of this model.',
        qRU: 'В модели лёгких под стеклянным колоколом тянут резиновую мембрану вниз. Объясните, почему шарики надуваются, и укажите один недостаток модели.',
        options: [
          {en: 'Pulling down increases jar volume and lowers pressure inside below atmospheric pressure so air enters; limitation: glass jar walls are rigid and cannot move like ribs', ru: 'Увеличение объёма снижает давление внутри ниже атмосферного, воздух входит; недостаток: стенки колокола неподвижны в отличие от рёбер'},
          {en: 'Pulling down pushes air out of the balloons; limitation: balloons have no colour', ru: 'Выталкивает воздух; недостаток — цвет шариков'},
          {en: 'Pulling down increases pressure inside the jar; limitation: glass is too transparent', ru: 'Повышает давление; недостаток — прозрачность'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Volume increases; 1 mark: Internal pressure drops below outside air; 1 mark: Rigid glass walls cannot mimic ribcage/intercostal movement.',
        markSchemeRU: '1 балл: объём растёт; 1 балл: давление падает; 1 балл: жёсткое стекло не имитирует движение рёбер.',
      },
    ],
    level3: {
      id: 'b2-l3-1',
      marks: 6,
      command: 'Explain & Evaluate (6 Marks)',
      promptEN:
        'Describe how human lungs are adapted for rapid gas exchange across the alveoli, and explain how heavy smoking reduces the efficiency of gas exchange.',
      promptRU:
        'Опишите, как альвеолы лёгких приспособлены к быстрому газообмену, и объясните, каким образом курение снижает эффективность этого газообмена.',
      guidanceEN:
        'Include all 4 alveoli adaptations (diffusion mechanism) plus at least 2 specific effects of cigarette smoke (tar/emphysema, cilia, or carbon monoxide).',
      guidanceRU:
        'Обязательно укажите все 4 адаптации альвеол (упомянув диффузию) и минимум 2 последствия курения (смола/эмфизема, реснички или угарный газ).',
      rubricPoints: [
        {
          id: 'r1',
          pointEN: 'States gas exchange occurs by diffusion (O₂ into blood capillaries, CO₂ into alveoli).',
          pointRU: 'Указана диффузия газов (кислород в кровь капилляров, CO₂ в альвеолы).',
        },
        {
          id: 'r2',
          pointEN: 'Large surface area: millions of grape-like alveoli provide huge area (~70 m²) for collisions.',
          pointRU: 'Большая площадь поверхности: миллионы альвеол создают огромную площадь обмена.',
        },
        {
          id: 'r3',
          pointEN: 'Thin walls (one cell thick): creates a very short diffusion distance for gases.',
          pointRU: 'Стенки толщиной в 1 клетку обеспечивают минимальное расстояние диффузии.',
        },
        {
          id: 'r4',
          pointEN: 'Dense capillary network + moist lining: blood flow keeps concentration gradient steep and moisture dissolves gases.',
          pointRU: 'Густая сеть капилляров поддерживает градиент концентраций, а влажная плёнка растворяет газы.',
        },
        {
          id: 'r5',
          pointEN: 'Tar coats alveoli (thickening diffusion barrier) and paralyses cilia, causing mucus buildup/infections; emphysema breaks down alveolar walls reducing surface area.',
          pointRU: 'Смола покрывает альвеолы (затрудняя диффузию) и парализует реснички; эмфизема разрушает перегородки и уменьшает площадь.',
        },
        {
          id: 'r6',
          pointEN: 'Carbon monoxide binds irreversibly to haemoglobin in red blood cells, lowering oxygen carried to respiring tissues.',
          pointRU: 'Угарный газ связывается с гемоглобином, снижая доставку кислорода к тканям.',
        },
      ],
      modelAnswerEN:
        'Gas exchange in the lungs happens across the alveoli by diffusion: oxygen moves down its concentration gradient from alveolar air into the blood, while carbon dioxide diffuses out into the lungs. Alveoli are adapted for maximum speed in four ways: first, millions of clustered air sacs create an enormous total surface area (~70 m²); second, alveolar and capillary walls are each only one cell thick, giving a tiny diffusion distance; third, a moist lining dissolves oxygen so it can diffuse easily; and fourth, a dense capillary network carries oxygenated blood away immediately, keeping a steep concentration gradient. Heavy smoking severely impairs this process. Sticky tar coats the inside of alveoli—increasing the diffusion barrier—and paralyses airway cilia, allowing mucus and bacteria to accumulate. Over time, smoke damages elastic alveolar walls (emphysema), merging small sacs into large empty spaces and dramatically shrinking the surface area. Meanwhile, carbon monoxide binds tightly to haemoglobin in red blood cells, reducing how much oxygen blood can transport to muscle cells.',
      modelAnswerRU:
        'Газообмен в лёгких происходит в альвеолах путём диффузии: кислород переходит из воздуха альвеол в кровь, а углекислый газ — из крови в альвеолы. Альвеолы приспособлены четырьмя способами: миллионы пузырьков дают огромную площадь поверхности (~70 м²); стенки толщиной в одну клетку сокращают путь диффузии; влажная плёнка растворяет газы; а густая сеть капилляров с быстрым кровотоком сохраняет крутой перепад концентраций. Курение нарушает все эти механизмы. Смола оседает на альвеолах, утолщая барьер для газов, и парализует реснички бронхов, из-за чего скапливается слизь с бактериями. При эмфиземе разрушаются тонкие стенки альвеол, что резко сокращает площадь газообмена. Одновременно угарный газ связывается с гемоглобином эритроцитов, уменьшая количество кислорода, доставляемого к органам и мышцам.',
    },
  },
};
