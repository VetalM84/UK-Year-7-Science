import {TextbookUnit} from '../types/textbook';

export const UNIT_C3: TextbookUnit = {
  id: 'c3',
  code: 'Unit C3',
  term: 'Term 3',
  weeks: 'Weeks 28–30',
  subject: 'Chemistry',
  titleEN: 'Atoms, Elements, Compounds & Periodic Table',
  titleRU: 'Атомы, элементы, соединения и Периодическая таблица',
  subtitleEN:
    'Dalton’s atomic theory, elements and chemical symbols, compounds vs. mixtures, -ide and -ate naming rules, counting atoms in formulae, and Periodic Table trends.',
  subtitleRU:
    'Атомная теория Дальтона, элементы и символы, соединения и смеси, суффиксы -ide/-ate, подсчёт атомов в формулах и структура таблицы Менделеева.',
  isPopulated: true,
  concepts: {
    paragraphs: [
      {
        headingEN: '1. Dalton’s Atomic Model, Elements & Chemical Symbols',
        headingRU: '1. Атомная теория Дальтона, химические элементы и символы',
        bodyEN:
          'Around 1803, English chemist John Dalton proposed that all matter is built from tiny indivisible spheres called atoms. In Dalton’s model: (1) all atoms of a single element are identical in mass and size; (2) atoms of different elements have different masses and properties; and (3) during chemical reactions, atoms are NEVER created or destroyed—they simply rearrange into new combinations! An element is a pure substance containing ONLY ONE type of atom (around 118 elements exist, ~92 naturally). Every element has an international 1- or 2-letter chemical symbol—critically, the FIRST letter is ALWAYS CAPITAL and any second letter is ALWAYS lowercase (e.g., C = carbon, Co = cobalt, whereas CO = carbon + oxygen!). Some elements exist as single atoms (Helium, He), while others pair into two-atom molecules of the same element (Oxygen gas O₂, Nitrogen N₂, Hydrogen H₂).',
        bodyRU:
          'Около 1803 года английский химик Джон Дальтон сформулировал атомную теорию: вся материя состоит из мельчайших неделимых частиц — атомов. По модели Дальтона: (1) все атомы одного элемента одинаковы; (2) атомы разных элементов отличаются массой; (3) в химических реакциях атомы НЕ возникают из ниоткуда и не исчезают, а лишь перегруппировываются в новые вещества! Элемент — это чистое вещество, состоящее из атомов ТОЛЬКО ОДНОГО вида (всего известно около 118 элементов). Каждый элемент имеет международный символ из 1 или 2 букв: ПЕРВАЯ буква ВСЕГДА ЗАГЛАВНАЯ, а вторая ВСЕГДА строчная (например, Co — кобальт, но CO — уже соединение углерода и кислорода!). Газы вроде кислорода O₂ образуют молекулы из двух одинаковых атомов — и всё равно считаются простым веществом (элементом).',
        exampleEN:
          'Real-world example: A gold ring contains billions of identical gold (Au) atoms; no chemical reaction can break gold down into simpler elements.',
        exampleRU:
          'Пример из жизни: золотое кольцо состоит из миллиардов одинаковых атомов золота (Au); никакой химической реакцией его нельзя разложить на более простые элементы.',
      },
      {
        headingEN: '2. Compounds vs. Mixtures & Chemical Word Equations',
        headingRU: '2. Химические соединения против смесей и уравнения реакций',
        bodyEN:
          'How does a compound differ from a mixture? Suppose you stir yellow sulfur powder and grey iron filings together in a dish: that is a MIXTURE—no chemical bonds formed, atoms sit in any random ratio, each keeps its own properties (a magnet easily pulls iron right back out!), and it separates easily. Now heat that mixture with a Bunsen burner until it glows bright orange! A chemical reaction joins iron and sulfur atoms in a strict 1:1 fixed ratio via strong chemical bonds to form iron sulfide (FeS), a black non-magnetic COMPOUND whose properties are completely different from both iron and sulfur (just as explosive sodium metal + poisonous green chlorine gas bond to form safe white table salt, NaCl!). We write chemical reactions as word equations with reactants on the left and products on the right separated by a single arrow (never an equals sign =): Iron + Sulfur → Iron Sulfide.',
        bodyRU:
          'Чем химическое соединение (compound) отличается от смеси (mixture)? Если просто перемешать жёлтую серу и серые железные опилки — получится СМЕСЬ: химических связей нет, пропорции могут быть любыми, железо по-прежнему притягивается магнитом и легко отделяется. Но если нагреть эту пробирку на горелке, пройдёт бурная химическая реакция! Атомы железа и серы соединятся прочными химическими связями в строгом соотношении 1:1, образуя новое вещество — чёрный немагнитный сульфид железа (FeS). Свойства соединения совершенно новые (как взрывной натрий и ядовитый хлор образуют безопасную поваренную соль NaCl!). Реакции записывают стрелкой → (а не знаком «=»): Железо + Сера → Сульфид железа.',
        exampleEN:
          'Real-world example: Hydrogen gas is explosive and oxygen gas feeds fires, yet chemically bonded together as H₂O they form liquid water that puts fires out!',
        exampleRU:
          'Пример из жизни: водород взрывоопасен, а кислород поддерживает горение, но химически соединённые в молекулу H₂O, они превращаются в воду, тушащую пожары!',
      },
      {
        headingEN: '3. Naming Compounds (-ide vs. -ate) & Counting Atoms in Formulae',
        headingRU: '3. Правила названий (-ide и -ate) и подсчёт атомов в химических формулах',
        bodyEN:
          'British KS3 naming rules follow an exact pattern: (1) Compounds containing ONLY TWO elements (usually a metal + non-metal) end in "-ide": Sodium + Chlorine → Sodium chlorIDE (NaCl); Magnesium + Oxygen → Magnesium oxIDE (MgO). (2) Compounds containing THREE elements where the third is OXYGEN usually end in "-ate": Copper + Carbon + Oxygen → Copper carbonATE (CuCO₃); Calcium + Sulfur + Oxygen → Calcium sulfATE (CaSO₄)! Exceptions to memorise are hydroxides (-OH, like NaOH) which contain oxygen and hydrogen. To decode chemical formulae, a subscript number applies ONLY to the element (or bracket) immediately before it: H₂SO₄ contains 2 Hydrogen, 1 Sulfur, and 4 Oxygen = 7 atoms total across 3 elements. When brackets appear, like Ca(OH)₂, multiply everything inside the bracket by the outside subscript: 1 Calcium + (1×2) Oxygen + (1×2) Hydrogen = 5 atoms total!',
        bodyRU:
          'В английской химической номенклатуре действуют строгие правила окончаний: (1) Соединения из ДВУХ элементов заканчиваются на суффикс «-ide» (хлорид, оксид, сульфид): Magnesium + Oxygen → Magnesium oxIDE (MgO). (2) Соединения из ТРЁХ элементов, где третий — КИСЛОРОД, заканчиваются на «-ate» (карбонат, сульфат, нитрат): Copper + Sulfur + Oxygen → Copper sulfATE (CuSO₄)! Для чтения формул помните: маленькая цифра внизу (индекс) относится только к элементу или скобке сразу ПЕРЕД ней. Например, в H₂SO₄ содержится 2 атома H, 1 атом S и 4 атома O = 7 атомов (3 элемента). Если есть скобки, например Ca(OH)₂, индекс за скобкой умножает всё внутри неё: 1 Ca + 2 O + 2 H = всего 5 атомов!',
        exampleEN:
          'Real-world example: Chalk and marble cliffs are mostly calcium carbonate, CaCO₃—three elements (1 Ca, 1 C, 3 O = 5 atoms per unit), ending in -ate because oxygen is present.',
        exampleRU:
          'Пример из жизни: мел и мрамор состоят из карбоната кальция CaCO₃ (1 Ca, 1 C, 3 O = 5 атомов, 3 элемента) — окончание -ate указывает на присутствие кислорода.',
      },
      {
        headingEN: '4. The Periodic Table: Groups, Periods & Metals vs. Non-Metals',
        headingRU: '4. Периодическая таблица: группы, периоды, металлы и неметаллы',
        bodyEN:
          'In 1869, Russian chemist Dmitri Mendeleev arranged elements by atomic weight and repeating chemical behaviour, famously leaving gaps to predict undiscovered elements! In the modern Periodic Table, elements sit in order of increasing atomic (proton) number. Vertical columns are called GROUPS (numbered 1 to 7, plus Group 0 on the far right): elements in the same vertical group have SIMILAR chemical properties because they share the same outer-shell arrangement (e.g. Group 1 Alkali Metals—Li, Na, K—all fizz violently with water; Group 7 Halogens form colourful toxic molecules; Group 0 Noble Gases like Helium and Neon are totally unreactive!). Horizontal rows are called PERIODS (Properties gradually change from left to right). A stepped diagonal staircase on the right separates METALS (left/centre—about 80% of all elements: shiny, high melting point, malleable, ductile, high density, great thermal and electrical conductors) from NON-METALS (top right: dull, brittle solids or low-boiling gases, poor conductors/insulators except graphite carbon!).',
        bodyRU:
          'В 1869 году великий русский химик Дмитрий Менделеев расположил элементы по массе и повторяемости свойств, гениально оставив пустые клетки для ещё не открытых элементов! В современной таблице элементы стоят по возрастанию атомного номера. Вертикальные столбцы называются ГРУППАМИ (1–7 и Группа 0 справа): элементы одной группы имеют СХОЖИЕ химические свойства (например, щелочные металлы 1-й группы Li, Na, K бурно реагируют с водой, а инертные газы 0-й группы He, Ne почти не вступают в реакции). Горизонтальные ряды называются ПЕРИОДАМИ (свойства плавно меняются слева направо). Ступенчатая диагональ справа разделяет МЕТАЛЛЫ (слева и в центре: блестящие, ковкие, плотные, с высокой температурой плавления, отличные проводники тепла и тока) и НЕМЕТАЛЛЫ (справа вверху: хрупкие твёрдые вещества или газы, тусклые, плохие проводники-изоляторы, кроме графита).',
        exampleEN:
          'Real-world example: Electrical cables pair a copper (Cu, Group/transition metal) core to conduct electricity with a non-metal PVC plastic jacket to insulate your fingers safely.',
        exampleRU:
          'Пример из жизни: в проводах используется жила из металла меди (отличный проводник тока) и изоляция из неметаллического пластика.',
      },
    ],
    misconception: {
      wrongIdeaEN:
        'Students frequently treat CO (cobalt? no!) as an element, forget to multiply BOTH elements inside brackets like Ca(OH)₂, and assume ALL metals are magnetic and solid at room temperature.',
      wrongIdeaRU:
        'Ученики часто принимают CO за один элемент (путая с Co), забывают умножить ОБА элемента внутри скобки Ca(OH)₂, а также думают, что ВСЕ металлы притягиваются магнитом и твёрдые при комнатной температуре.',
      correctionEN:
        'Look at capital letters: Co (one capital = Cobalt element), CO (two capitals = Carbon Monoxide compound!). In Ca(OH)₂, the subscript 2 multiplies both O and H (2 O + 2 H + 1 Ca = 5 atoms). And remember: only Iron, Nickel, and Cobalt (plus steel) are magnetic, while Mercury (Hg) is a LIQUID metal at 20 °C!',
      correctionRU:
        'Считайте заглавные буквы: Co — кобальт (1 элемент), а CO — угарный газ (2 элемента: C и O!). В формуле Ca(OH)₂ индекс 2 умножает и O, и H (всего 5 атомов). И помните: магнитятся только Fe, Ni и Co, а ртуть (Hg) — жидкий при 20 °C металл!',
    },
  },
  formulas: {
    cards: [
      {
        nameEN: 'Counting Atoms Inside Chemical Formulae',
        nameRU: 'Подсчёт числа атомов и элементов по формуле',
        equation: 'Total Atoms = Sum of Subscripts (× Bracket Multiplier)',
        unitsEN: 'No subscript written = 1 atom   |   Count distinct Capital Letters = Elements',
        unitsRU: 'Если цифры нет = 1 атом   |   Число разных заглавных букв = число элементов',
        conversionNoteEN:
          'Example: Al₂(SO₄)₃ → 2 Al + (1×3) S + (4×3) O = 2 + 3 + 12 = 17 atoms (3 elements).',
        conversionNoteRU:
          'Пример: Al₂(SO₄)₃ → 2 Al + 3 S + 12 O = всего 17 атомов (3 элемента).',
      },
      {
        nameEN: 'Conservation of Mass in Chemical Reactions',
        nameRU: 'Закон сохранения массы в химических реакциях',
        equation: 'Total Mass of Reactants = Total Mass of Products',
        unitsEN: 'Mass in grams (g) — because no atoms are created or destroyed!',
        unitsRU: 'Масса в граммах (г) — так как число атомов до и после реакции равно!',
      },
      {
        nameEN: 'Compound Naming Quick Rule',
        nameRU: 'Быстрое правило названий соединений',
        equation: '2 Elements → "-ide"   |   3 Elements (with Oxygen) → "-ate"',
        unitsEN: 'e.g. NaCl = Sodium chloride   |   CuCO₃ = Copper carbonate',
        unitsRU: 'Напр.: NaCl — хлорид натрия   |   CuCO₃ — карбонат меди',
      },
    ],
    workedExamples: [
      {
        titleEN: 'Worked Example 1: Decoding Brackets & Subscripts in Calcium Hydroxide',
        titleRU: 'Пример 1: Подсчёт атомов и элементов в Ca(OH)₂ и MgSO₄',
        problemEN:
          'State how many different elements and total atoms are present in one formula unit of: (a) Magnesium sulfate, MgSO₄; and (b) Calcium hydroxide, Ca(OH)₂.',
        problemRU:
          'Определите число разных элементов и общее количество атомов в формулах: (а) MgSO₄; (б) Ca(OH)₂.',
        steps: [
          {
            labelEN: 'Step 1 — Decode MgSO₄ (no brackets)',
            labelRU: 'Шаг 1 — Разберите MgSO₄ (без скобок)',
            detailEN: 'Elements: Mg (1), S (1), O (4) → 3 distinct elements; Total = 1 + 1 + 4 = 6 atoms.',
            detailRU: 'Элементы: Mg (1), S (1), O (4) → 3 элемента; Всего = 1 + 1 + 4 = 6 атомов.',
          },
          {
            labelEN: 'Step 2 — Decode Ca(OH)₂ (multiply bracket by 2)',
            labelRU: 'Шаг 2 — Разберите Ca(OH)₂ (умножьте скобку на 2)',
            detailEN: 'Elements: Ca (1), O (1×2 = 2), H (1×2 = 2) → 3 distinct elements; Total = 1 + 2 + 2 = 5 atoms.',
            detailRU: 'Элементы: Ca (1), O (2), H (2) → 3 элемента; Всего = 1 + 2 + 2 = 5 атомов.',
          },
        ],
        answerEN: 'MgSO₄ = 3 elements, 6 atoms; Ca(OH)₂ = 3 elements, 5 atoms',
        answerRU: 'MgSO₄ = 3 элемента, 6 атомов; Ca(OH)₂ = 3 элемента, 5 атомов',
      },
      {
        titleEN: 'Worked Example 2: Conservation of Mass When Burning Magnesium Ribbon',
        titleRU: 'Пример 2: Закон сохранения массы при горении магния на воздухе',
        problemEN:
          'A student burns 2.4 g of shiny magnesium ribbon completely in a crucible with oxygen gas from the air. The white magnesium oxide ash weighs 4.0 g. Calculate the exact mass of oxygen gas that combined with the magnesium.',
        problemRU:
          'Ученик сжёг 2.4 г магния в открытом тигле на воздухе. Получившийся белый оксид магния весит 4.0 г. Вычислите массу кислорода, вступившего в реакцию.',
        steps: [
          {
            labelEN: 'Step 1 — Write the word equation',
            labelRU: 'Шаг 1 — Запишите уравнение реакции',
            detailEN: 'Magnesium + Oxygen → Magnesium oxide.',
            detailRU: 'Магний + Кислород → Оксид магния.',
          },
          {
            labelEN: 'Step 2 — Apply Total Reactants = Total Products',
            labelRU: 'Шаг 2 — Примените закон сохранения массы',
            detailEN: '2.4 g + Mass of Oxygen = 4.0 g → Oxygen = 4.0 − 2.4 = 1.6 g.',
            detailRU: '2.4 г + Масса кислорода = 4.0 г → Кислород = 4.0 − 2.4 = 1.6 г.',
          },
        ],
        answerEN: 'Mass of oxygen combined = 1.6 g',
        answerRU: 'Масса прореагировавшего кислорода = 1.6 г',
      },
    ],
  },
  practical: {
    titleEN: 'Investigating Physical & Chemical Changes: Iron + Sulfur Mixture vs. Iron Sulfide',
    titleRU: 'Лабораторная работа: Сравнение смеси железа и серы с соединением (сульфидом железа)',
    aimEN:
      'To test how the properties of an unreacted iron–sulfur mixture differ from the chemically bonded compound iron sulfide (FeS) formed after strong heating.',
    aimRU:
      'Сравнить свойства механической смеси железа и серы со свойствами химического соединения сульфида железа (FeS), полученного при нагревании.',
    apparatus: [
      {en: '7 g fine iron filings + 4 g flowers of sulfur mixed in a borosilicate test tube', ru: '7 г железных опилок и 4 г серы в термостойкой пробирке'},
      {en: 'Bar magnet wrapped in a clear polythene bag', ru: 'Полосовой магнит в пластиковом пакетике'},
      {en: 'Bunsen burner, clamp stand, mineral wool plug & safety fume screen', ru: 'Горелка Бунзена, штатив, пробка из минеральной ваты и защитный экран'},
    ],
    methodSteps: [
      {
        en: 'Examine a small pinch of the unheated iron + sulfur mixture on a watch glass using the wrapped bar magnet—note whether iron separates easily.',
        ru: 'Поднесите завёрнутый в пакетик магнит к небольшой порции холодной смеси железа и серы — проверьте, отделяется ли железо.',
      },
      {
        en: 'Place the remaining mixture into a borosilicate test tube plugged loosely with mineral wool inside a fume cupboard to trap any toxic sulfur dioxide fumes.',
        ru: 'Поместите остальную смесь в пробирку, слегка прикройте ватой (под вытяжкой!) для улавливания паров серы.',
      },
      {
        en: 'Heat the bottom strongly with a roaring blue Bunsen flame until an orange glow begins spreading through the powder—then turn off the Bunsen immediately!',
        ru: 'Сильно нагревайте дно синим пламенем горелки до появления оранжевого свечения, распространяющегося само по смеси — затем сразу выключите горелку!',
      },
      {
        en: 'Wait until completely cool, wrap tube in a cloth to carefully tap out the black solid product (FeS), and test it with the magnet.',
        ru: 'Дождитесь полного остывания, извлеките образовавшееся чёрное твёрдое вещество (FeS) и снова проверьте его магнитом.',
      },
    ],
    iv: {en: 'Whether the iron + sulfur sample is heated (Mixture vs. Compound)', ru: 'Была ли смесь нагрета (Смесь против Химического соединения)'},
    dv: {en: 'Appearance (colour/texture) and magnetic attraction of the product', ru: 'Внешний вид (цвет) и притяжение к магниту'},
    cv: [
      {en: 'Exact starting mass ratio (7 g Fe : 4 g S) & same bar magnet strength', ru: 'Одинаковая пропорция реагентов (7 г Fe : 4 г S) и тот же магнит'},
      {en: 'Same sample quantity tested at room temperature after cooling', ru: 'Одинаковая температура образца при проверке магнитом после остывания'},
    ],
    safety: [
      {
        en: 'Perform heating inside a working fume cupboard (avoid inhaling irritating SO₂ gas), wear safety goggles, and allow hot glass to cool 10 minutes before handling.',
        ru: 'Проводите нагревание под вытяжкой (чтобы не вдыхать раздражающий газ SO₂), в защитных очках, и не берите горячее стекло руками.',
      },
    ],
    tableTitleEN: 'Sample Observations: Mixture vs. Chemically Bonded Compound',
    tableTitleRU: 'Образец наблюдений: Смесь и Соединение (FeS)',
    tableHeaders: [
      {en: 'Test Property', ru: 'Свойство / Тест'},
      {en: 'Unheated Iron + Sulfur (Mixture)', ru: 'Холодная смесь (Fe + S)'},
      {en: 'Heated Product: Iron Sulfide (Compound)', ru: 'После нагрева: FeS (Соединение)'},
    ],
    tableRows: [
      ['Colour & Appearance', 'Speckled grey & yellow powder', 'Uniform black solid lump'],
      ['Response to Bar Magnet', 'Iron filings pulled cleanly out; yellow sulfur left behind', 'Not attracted to magnet at all'],
      ['Chemical Bonds Present?', 'No — separate Fe and S atoms', 'Yes — Fe and S bonded in 1:1 ratio'],
      ['Can it be separated physically?', 'Yes (magnet)', 'No (needs chemical reaction)'],
    ],
    dataQuestions: [
      {
        id: 'c3-dq1',
        qEN: 'Why did the orange glow continue spreading across the tube AFTER the teacher switched off the Bunsen burner?',
        qRU: 'Почему оранжевое свечение продолжило распространяться по пробирке ПОСЛЕ выключения горелки?',
        options: [
          {en: 'Joining iron and sulfur atoms into iron sulfide is an exothermic chemical reaction that releases thermal energy', ru: 'Образование химической связи в сульфиде железа — экзотермическая реакция, выделяющая собственное тепло'},
          {en: 'Because the glass tube stored heat like a battery', ru: 'Потому что стекло хранит тепло как батарейка'},
          {en: 'Because sulfur froze into ice', ru: 'Потому что сера замёрзла'},
        ],
        correct: 0,
        expEN: 'The Bunsen only provided activation heat to start the reaction; once begun, bonding Fe and S releases plenty of heat to sustain itself.',
        expRU: 'Горелка лишь дала начальный толчок; затем сама реакция образования сульфида железа выделяет тепло и идёт самостоятельно.',
      },
      {
        id: 'c3-dq2',
        qEN: 'What proves scientifically that the cooled black solid is a new COMPOUND rather than a darkened mixture?',
        qRU: 'Что научно доказывает, что чёрное вещество — это новое ХИМИЧЕСКОЕ СОЕДИНЕНИЕ, а не просто тёмная смесь?',
        options: [
          {en: 'It lost iron’s magnetic property and cannot be separated using a magnet (new properties & chemical bonds)', ru: 'Оно утратило магнитные свойства железа и не разделяется магнитом (возникли новые свойства и химические связи)'},
          {en: 'It turned warm when heated', ru: 'Оно нагрелось от пламени'},
          {en: 'It was inside a test tube', ru: 'Оно находилось в пробирке'},
        ],
        correct: 0,
        expEN: 'A compound always displays different physical/chemical properties from its constituent elements and cannot be separated physically.',
        expRU: 'Соединение всегда обладает новыми свойствами, отличными от исходных элементов, и не разделяется физическими методами.',
      },
    ],
  },
  glossary: [
    {
      id: 'c3-g1',
      termEN: 'Atom',
      termRU: 'Атом',
      partOfSpeech: 'noun',
      definitionEN: 'The smallest chemically indivisible building block of an element that retains its chemical identity.',
      definitionRU: 'Мельчайшая химически неделимая частица вещества, сохраняющая свойства элемента.',
      contextEN: 'According to Dalton’s model, chemical reactions simply rearrange existing atoms without destroying them.',
      contextRU: 'По модели Дальтона в химических реакциях атомы не исчезают, а лишь перестраиваются в новые молекулы.',
    },
    {
      id: 'c3-g2',
      termEN: 'Element',
      termRU: 'Химический элемент',
      partOfSpeech: 'noun',
      definitionEN: 'A pure substance made up of only one kind of atom, listed with its symbol on the Periodic Table.',
      definitionRU: 'Простое чистое вещество, состоящее из атомов только одного вида.',
      contextEN: 'Nitrogen gas (N₂) is an element because every molecule contains only nitrogen atoms.',
      contextRU: 'Газообразный азот (N₂) — это элемент, так как в его молекуле только атомы азота.',
    },
    {
      id: 'c3-g3',
      termEN: 'Compound',
      termRU: 'Химическое соединение',
      partOfSpeech: 'noun',
      definitionEN: 'A pure substance formed when atoms of two or more different elements chemically bond together in fixed ratios.',
      definitionRU: 'Сложное вещество, в котором атомы двух или более разных элементов соединены химическими связями в строгой пропорции.',
      contextEN: 'Water (H₂O) is a compound with completely different properties from hydrogen and oxygen gases.',
      contextRU: 'Вода (H₂O) — соединение со свойствами, совершенно отличными от водорода и кислорода.',
    },
    {
      id: 'c3-g4',
      termEN: 'Chemical Formula',
      termRU: 'Химическая формула',
      partOfSpeech: 'noun',
      definitionEN: 'A shorthand notation showing the element symbols and exact atom ratios inside a substance (e.g. CO₂, H₂SO₄).',
      definitionRU: 'Условная запись состава вещества с помощью символов элементов и индексов (например, CO₂, H₂SO₄).',
      contextEN: 'The chemical formula CaCO₃ reveals one calcium, one carbon, and three oxygen atoms bonded together.',
      contextRU: 'Химическая формула CaCO₃ показывает 1 атом кальция, 1 атом углерода и 3 атома кислорода.',
    },
    {
      id: 'c3-g5',
      termEN: 'Word Equation',
      termRU: 'Словесное уравнение реакции',
      partOfSpeech: 'noun',
      definitionEN: 'A chemical summary placing starting reactants on the left, an arrow →, and newly formed products on the right.',
      definitionRU: 'Запись реакции, где слева пишутся исходные реагенты, затем стрелка →, а справа — продукты реакции.',
      contextEN: 'Sodium + Chlorine → Sodium chloride is the word equation for making table salt.',
      contextRU: 'Натрий + Хлор → Хлорид натрия — словесное уравнение образования поваренной соли.',
    },
    {
      id: 'c3-g6',
      termEN: 'Group (Periodic Table)',
      termRU: 'Группа (вертикальный столбец)',
      partOfSpeech: 'noun',
      definitionEN: 'A vertical column in the Periodic Table whose elements share similar chemical reactions and properties.',
      definitionRU: 'Вертикальный столбец таблицы Менделеева, объединяющий элементы со схожими химическими свойствами.',
      contextEN: 'Sodium and potassium both sit in Group 1 because both react violently with cold water.',
      contextRU: 'Натрий и калий находятся в 1-й группе, потому что оба бурно реагируют с холодной водой.',
    },
    {
      id: 'c3-g7',
      termEN: 'Period (Periodic Table)',
      termRU: 'Период (горизонтальный ряд)',
      partOfSpeech: 'noun',
      definitionEN: 'A horizontal row across the Periodic Table where properties gradually shift from metallic to non-metallic.',
      definitionRU: 'Горизонтальный ряд Периодической таблицы, где свойства элементов меняются от металлических к неметаллическим.',
      contextEN: 'Moving along Period 3 from sodium across to argon shifts from reactive metals to an unreactive gas.',
      contextRU: 'При движении слева направо по 3-му периоду от натрия к аргону металлы сменяются неметаллами и инертным газом.',
    },
    {
      id: 'c3-g8',
      termEN: 'Malleable',
      termRU: 'Ковкий (пластичный)',
      partOfSpeech: 'adjective',
      definitionEN: 'Able to be hammered or rolled into thin flat sheets without cracking or shattering (a key metal property).',
      definitionRU: 'Способный расплющиваться под ударом в тонкие листы без растрескивания (свойство металлов).',
      contextEN: 'Aluminium is malleable enough to roll into thin kitchen foil, unlike brittle sulfur crystals.',
      contextRU: 'Алюминий очень ковкий и легко прокатывается в тонкую фольгу, в отличие от хрупкой серы.',
    },
    {
      id: 'c3-g9',
      termEN: 'Brittle',
      termRU: 'Хрупкий',
      partOfSpeech: 'adjective',
      definitionEN: 'Breaking or shattering easily into sharp pieces when tapped with a hammer (typical of solid non-metals).',
      definitionRU: 'Легко раскалывающийся на осколки при ударе (типично для твёрдых неметаллов).',
      contextEN: 'When hit lightly, solid iodine crystals are brittle and crumble rather than bending.',
      contextRU: 'При слабом ударе кристаллы твёрдого йода хрупко крошатся, а не гнутся.',
    },
    {
      id: 'c3-g10',
      termEN: 'Noble Gases (Group 0)',
      termRU: 'Инертные / Благородные газы (Группа 0)',
      partOfSpeech: 'noun (plural)',
      definitionEN: 'Colourless non-metal gases on the far right of the Periodic Table (He, Ne, Ar) that are virtually unreactive.',
      definitionRU: 'Бесцветные газы крайней правой группы (He, Ne, Ar), практически не вступающие в химические реакции.',
      contextEN: 'Helium from Group 0 is used in party balloons because it is lighter than air and completely non-flammable.',
      contextRU: 'Гелий из 0-й группы используют в воздушных шарах, так как он легче воздуха и совершенно негорюч.',
    },
  ],
  exam: {
    level1: [
      {
        id: 'c3-l1-1',
        tier: 1,
        marks: 1,
        command: 'State',
        qEN: 'Look at the formulas Co and CO. Which one represents a single element and which is a compound?',
        qRU: 'Сравните записи Co и CO. Какая из них обозначает элемент, а какая — соединение?',
        options: [
          {en: 'Co = Cobalt (element); CO = Carbon monoxide (compound)', ru: 'Co = кобальт (элемент); CO = угарный газ (соединение)'},
          {en: 'Both are pure cobalt elements', ru: 'Оба — чистый кобальт'},
          {en: 'Co = compound; CO = element', ru: 'Наоборот'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Co is one element (one capital letter); CO is a compound of carbon + oxygen.',
        markSchemeRU: '1 балл: Co — 1 элемент (кобальт); CO — соединение (углерод + кислород).',
      },
      {
        id: 'c3-l1-2',
        tier: 1,
        marks: 2,
        command: 'Identify',
        qEN: 'State the chemical name of the compound formed when: (a) Calcium reacts with Chlorine; (b) Copper reacts with Carbon and Oxygen.',
        qRU: 'Назовите по-английски соединения, образующиеся из: (а) Кальция + Хлора; (б) Меди + Углерода + Кислорода.',
        options: [
          {en: '(a) Calcium chloride; (b) Copper carbonate', ru: '(а) Calcium chloride; (б) Copper carbonate'},
          {en: '(a) Calcium chlorate; (b) Copper carbide', ru: '(а) Calcium chlorate; (б) Copper carbide'},
          {en: '(a) Chloro-calcium; (b) Oxy-copper', ru: '(а) Chloro-calcium; (б) Oxy-copper'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Calcium chloride (-ide for 2 elements); 1 mark: Copper carbonate (-ate for 3 elements incl. oxygen).',
        markSchemeRU: '1 балл: Calcium chloride (2 элемента → -ide); 1 балл: Copper carbonate (3 элемента с кислородом → -ate).',
      },
      {
        id: 'c3-l1-3',
        tier: 1,
        marks: 2,
        command: 'State',
        qEN: 'Count the number of distinct elements and total atoms in Sulfuric acid, H₂SO₄.',
        qRU: 'Подсчитайте число разных элементов и общее число атомов в серной кислоте H₂SO₄.',
        options: [
          {en: '3 elements (H, S, O); 7 atoms total (2 + 1 + 4)', ru: '3 элемента (H, S, O); 7 атомов всего'},
          {en: '4 elements; 6 atoms total', ru: '4 элемента; 6 атомов'},
          {en: '3 elements; 4 atoms total', ru: '3 элемента; 4 атома'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: 3 elements; 1 mark: 7 atoms total.',
        markSchemeRU: '1 балл: 3 элемента; 1 балл: 7 атомов.',
      },
    ],
    level2: [
      {
        id: 'c3-l2-1',
        tier: 2,
        marks: 3,
        command: 'Calculate',
        qEN: 'Count the exact number of each type of atom and the total atom count in Calcium nitrate, Ca(NO₃)₂.',
        qRU: 'Подсчитайте количество атомов каждого элемента и общее число атомов в нитрате кальция Ca(NO₃)₂.',
        options: [
          {en: '1 Ca, 2 N, 6 O → Total = 9 atoms (3 elements)', ru: '1 Ca, 2 N, 6 O → Всего = 9 атомов (3 элемента)'},
          {en: '1 Ca, 1 N, 6 O → Total = 8 atoms', ru: '1 Ca, 1 N, 6 O → 8 атомов'},
          {en: '2 Ca, 2 N, 6 O → Total = 10 atoms', ru: '2 Ca, 2 N, 6 O → 10 атомов'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: 1 Ca & 2 N; 1 mark: 3 × 2 = 6 O; 1 mark: Total = 9 atoms.',
        markSchemeRU: '1 балл: 1 Ca и 2 N; 1 балл: 6 O; 1 балл: всего 9 атомов.',
      },
      {
        id: 'c3-l2-2',
        tier: 2,
        marks: 3,
        command: 'Explain',
        qEN: 'Element X is a shiny solid at 20 °C, conducts heat and electricity rapidly, bends into sheets without snapping, and reacts vigorously with water just like sodium. State where Element X sits in the Periodic Table (metal/non-metal & likely Group).',
        qRU: 'Элемент X блестит, проводит ток и тепло, куётся в листы и бурно реагирует с водой, как натрий. Укажите, металл это или неметалл и в какой он группе.',
        options: [
          {en: 'Metal (left side of staircase), likely in Group 1 (Alkali Metals) because elements in the same vertical group share similar reactions', ru: 'Металл (левая часть таблицы), вероятно в 1-й группе (щелочные металлы), так как элементы одной группы схожи в реакциях'},
          {en: 'Non-metal in Group 0 (Noble Gases)', ru: 'Неметалл в 0-й группе'},
          {en: 'Non-metal in Group 7', ru: 'Неметалл в 7-й группе'},
        ],
        correct: 0,
        markSchemeEN: '1 mark: Metal; 1 mark: Malleable + conductive proves metal; 1 mark: Likely Group 1 (same group = similar chemical behaviour with water).',
        markSchemeRU: '1 балл: металл; 1 балл: блеск/ковкость/проводимость доказывают металл; 1 балл: 1-я группа (одинаковая реакция с водой).',
      },
    ],
    level3: {
      id: 'c3-l3-1',
      marks: 6,
      command: 'Compare & Explain (6 Marks)',
      promptEN:
        'A student tests two unknown solids: Bottle A contains a grey–yellow powder of iron mixed with sulfur; Bottle B contains black iron sulfide (FeS). Compare the key differences between mixtures and compounds using Bottles A and B, and use Dalton’s atomic theory to explain why heating A produces B with the exact same total mass in a sealed container.',
      promptRU:
        'В банке A — серо-жёлтая смесь порошков железа и серы; в банке B — чёрный сульфид железа (FeS). Сравните свойства смеси и соединения на этих примерах и с помощью атомной теории Дальтона объясните, почему масса в закрытом сосуде после реакции остаётся прежней.',
      guidanceEN:
        'Cover at least 3 differences (bonding, fixed ratio/properties, physical separation) AND link Dalton’s atoms rearranging (no atoms created/destroyed) to conservation of mass.',
      guidanceRU:
        'Укажите 3 отличия (химические связи, фиксированный состав/новые свойства, способы разделения) И объясните сохранение массы через перегруппировку атомов Дальтона.',
      rubricPoints: [
        {
          id: 'r1',
          pointEN: 'Bonding & ratio: Mixture A has unbonded Fe and S atoms mixed in any ratio; Compound B (FeS) has Fe and S chemically bonded in a fixed 1:1 ratio.',
          pointRU: 'Связи и состав: в смеси A атомы не связаны и в любой пропорции; в FeS они химически связаны строго 1:1.',
        },
        {
          id: 'r2',
          pointEN: 'Properties: Elements in A keep original properties (iron is magnetic, sulfur yellow); Compound B has totally new properties (black, non-magnetic).',
          pointRU: 'Свойства: в A железо остаётся магнитным, а сера жёлтой; у соединения B совершенно новые свойства (чёрное, не магнитится).',
        },
        {
          id: 'r3',
          pointEN: 'Separation: Mixture A separates easily by physical means (magnet); Compound B can only be broken apart by a chemical reaction.',
          pointRU: 'Разделение: смесь A легко разделяется магнитом; соединение B разрушается только химической реакцией.',
        },
        {
          id: 'r4',
          pointEN: 'Dalton’s atomic model: Heating gives energy to break/form bonds, rearranging existing Fe and S atoms into FeS pairs.',
          pointRU: 'Модель Дальтона: при нагреве существующие атомы Fe и S просто перегруппировываются в пары FeS.',
        },
        {
          id: 'r5',
          pointEN: 'Conservation of mass: No atoms are created or destroyed (each atom keeps identical mass), and sealed container stops gases escaping.',
          pointRU: 'Сохранение массы: атомы не создаются и не исчезают, а закрытый сосуд не даёт газам улететь.',
        },
        {
          id: 'r6',
          pointEN: 'Includes accurate word equation: Iron + Sulfur → Iron sulfide.',
          pointRU: 'Записано верное словесное уравнение: Железо + Сера → Сульфид железа.',
        },
      ],
      modelAnswerEN:
        'Bottle A (iron + sulfur) is a mixture, whereas Bottle B (iron sulfide, FeS) is a chemically bonded compound. First, in Mixture A there are no chemical bonds between iron and sulfur atoms, so they can be mixed in any proportion, whereas in Compound B atoms are chemically bonded in a strict 1:1 ratio. Second, components in A keep their individual properties (iron remains magnetic and grey, sulfur stays yellow), whereas B has completely new properties (a uniform black non-magnetic solid). Third, A can be separated physically using a magnet, whereas B requires another chemical reaction to split the elements. When A is heated inside a sealed flask, the chemical reaction Iron + Sulfur → Iron sulfide takes place. According to Dalton’s atomic theory, atoms are neither created nor destroyed—existing iron and sulfur atoms simply rearrange and bond together. Because the exact same number and type of atoms remain sealed inside the flask before and after heating, total mass stays strictly conserved.',
      modelAnswerRU:
        'В банке A находится смесь, а в банке B — химическое соединение сульфид железа (FeS). Во-первых, в смеси A нет химических связей и компоненты можно смешать в любых долях, тогда как в соединении B атомы соединены химическими связями в строгом соотношении 1:1. Во-вторых, в смеси A железо остаётся серым и магнитным, а сера — жёлтой, тогда как у B появляются совершенно новые свойства (однородное чёрное немагнитное вещество). В-третьих, смесь A легко разделить магнитом, а соединение B не разделяется физическими методами. При нагревании в закрытом сосуде идёт реакция: Железо + Сера → Сульфид железа. Согласно атомной теории Дальтона, атомы в реакции не исчезают и не возникают заново, а лишь перегруппировываются; поэтому суммарная масса в герметичном сосуде до и после реакции строго равна.',
    },
  },
};
