import {
  CommandWordGuide,
  Flashcard,
  OrganelleInfo,
  PhLiquid,
  QuizQuestion,
  SubjectName,
  TermId,
  Topic,
} from '../types/science';

export interface SubjectTheme {
  labelRU: string;
  badge: string;
  accent: string;
  border: string;
  ring: string;
  btn: string;
  softBg: string;
}

export const SUBJECTS: Record<SubjectName, SubjectTheme> = {
  'Working Scientifically': {
    labelRU: 'Научный метод',
    badge: 'bg-teal-50 text-teal-800 border-teal-200',
    accent: 'from-slate-700 to-teal-600',
    border: 'border-teal-300 hover:border-teal-500',
    ring: 'ring-teal-500',
    btn: 'bg-teal-600 hover:bg-teal-700 text-white',
    softBg: 'bg-teal-50/70',
  },
  Biology: {
    labelRU: 'Биология',
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    accent: 'from-emerald-600 to-green-500',
    border: 'border-emerald-300 hover:border-emerald-500',
    ring: 'ring-emerald-500',
    btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    softBg: 'bg-emerald-50/70',
  },
  Chemistry: {
    labelRU: 'Химия',
    badge: 'bg-purple-50 text-purple-800 border-purple-200',
    accent: 'from-purple-600 to-indigo-600',
    border: 'border-purple-300 hover:border-purple-500',
    ring: 'ring-purple-500',
    btn: 'bg-purple-600 hover:bg-purple-700 text-white',
    softBg: 'bg-purple-50/70',
  },
  Physics: {
    labelRU: 'Физика',
    badge: 'bg-blue-50 text-blue-800 border-blue-200',
    accent: 'from-blue-600 to-amber-500',
    border: 'border-blue-300 hover:border-blue-500',
    ring: 'ring-blue-500',
    btn: 'bg-blue-600 hover:bg-blue-700 text-white',
    softBg: 'bg-blue-50/70',
  },
};

export const TERMS: {id: TermId; en: string; ru: string; months: string}[] = [
  {id: 'Term 1', en: 'Term 1: Autumn', ru: 'Триместр 1: Осень', months: 'Sep – Dec'},
  {id: 'Term 2', en: 'Term 2: Spring', ru: 'Триместр 2: Весна', months: 'Jan – Mar'},
  {id: 'Term 3', en: 'Term 3: Summer', ru: 'Триместр 3: Лето', months: 'Apr – Jul'},
];

export const TOPICS: Topic[] = [
  {
    id: 't1-ws',
    term: 'Term 1',
    subject: 'Working Scientifically',
    titleEN: 'Working Scientifically',
    titleRU: 'Научный метод и безопасность',
    conceptEN:
      'Lab safety & hazard symbols, Bunsen burner use, variables (independent, dependent, control), writing a hypothesis, recording data in tables and line graphs.',
    conceptRU:
      'Техника безопасности и знаки опасности, работа с горелкой Бунзена, переменные (независимая, зависимая, контрольная), формулировка гипотезы, таблицы и графики.',
    practicalsEN:
      'Safe heating of liquids; planning a fair test with controlled variables.',
    practicalsRU:
      'Безопасный нагрев жидкостей; планирование честного эксперимента (fair test) с контрольными переменными.',
    vocab: [
      {en: 'Independent variable', ru: 'Независимая переменная (что меняем)'},
      {en: 'Dependent variable', ru: 'Зависимая переменная (что измеряем)'},
      {en: 'Control variable', ru: 'Контрольная переменная (что оставляем прежним)'},
      {en: 'Hypothesis', ru: 'Гипотеза (научное предположение)'},
      {en: 'Bunsen burner', ru: 'Горелка Бунзена'},
      {en: 'Hazard symbol', ru: 'Знак опасности'},
      {en: 'Anomalous result', ru: 'Аномальный результат (выброс)'},
      {en: 'Line of best fit', ru: 'Линия тренда (наилучшего соответствия)'},
    ],
  },
  {
    id: 't1-bio',
    term: 'Term 1',
    subject: 'Biology',
    titleEN: 'Cells & Organisation',
    titleRU: 'Клетки и организация',
    conceptEN:
      'Animal and plant cells, cell organelles (nucleus, cytoplasm, cell membrane, mitochondria, cell wall, vacuole, chloroplasts), specialised cells, diffusion.',
    conceptRU:
      'Строение животной и растительной клеток, органеллы (ядро, цитоплазма, мембрана, митохондрии, клеточная стенка, вакуоль, хлоропласты), специализированные клетки, диффузия.',
    practicalsEN:
      'Setting up a light microscope, preparing onion skin and cheek cell slides, scientific biological drawings.',
    practicalsRU:
      'Настройка светового микроскопа, приготовление препаратов кожицы лука и клеток щеки, научные биологические рисунки.',
    vocab: [
      {en: 'Nucleus', ru: 'Ядро'},
      {en: 'Cytoplasm', ru: 'Цитоплазма'},
      {en: 'Cell membrane', ru: 'Клеточная мембрана'},
      {en: 'Mitochondria', ru: 'Митохондрии'},
      {en: 'Cell wall', ru: 'Клеточная стенка'},
      {en: 'Vacuole', ru: 'Вакуоль'},
      {en: 'Chloroplast', ru: 'Хлоропласт'},
      {en: 'Diffusion', ru: 'Диффузия'},
    ],
  },
  {
    id: 't1-chem',
    term: 'Term 1',
    subject: 'Chemistry',
    titleEN: 'Particle Model & States of Matter',
    titleRU: 'Модель частиц и агрегатные состояния',
    conceptEN:
      'Solids, liquids and gases; arrangement and movement of particles; changes of state (melting, freezing, boiling, condensing, subliming); gas pressure.',
    conceptRU:
      'Твердые тела, жидкости и газы; расположение и движение частиц; фазовые переходы (плавление, замерзание, кипение, конденсация, сублимация); давление газов.',
    practicalsEN:
      'Plotting heating/cooling curves of water; explaining diffusion and thermal expansion using the particle model.',
    practicalsRU:
      'Построение кривых нагрева и охлаждения воды; объяснение диффузии и теплового расширения с помощью модели частиц.',
    vocab: [
      {en: 'Particle model', ru: 'Модель частиц'},
      {en: 'Melting', ru: 'Плавление'},
      {en: 'Boiling', ru: 'Кипение'},
      {en: 'Condensation', ru: 'Конденсация'},
      {en: 'Sublimation', ru: 'Сублимация (возгонка)'},
      {en: 'Gas pressure', ru: 'Давление газа'},
      {en: 'Thermal expansion', ru: 'Тепловое расширение'},
      {en: 'Freezing', ru: 'Замерзание (кристаллизация)'},
    ],
  },
  {
    id: 't1-phys',
    term: 'Term 1',
    subject: 'Physics',
    titleEN: 'Forces & Motion',
    titleRU: 'Силы и движение',
    conceptEN:
      'Contact and non-contact forces, force diagrams, balanced and unbalanced forces, resultant force, friction, drag, speed formula (v = d / t).',
    conceptRU:
      'Контактные и бесконтактные силы, диаграммы сил, уравновешенные и неуравновешенные силы, равнодействующая сила, трение, сопротивление среды, расчет скорости (v = d / t).',
    practicalsEN:
      'Measuring forces with a Newton meter; investigating friction on different surfaces; plotting distance-time graphs.',
    practicalsRU:
      'Измерение сил динамометром; исследование трения на разных поверхностях; построение графиков зависимости пути от времени.',
    vocab: [
      {en: 'Resultant force', ru: 'Равнодействующая сила'},
      {en: 'Balanced forces', ru: 'Уравновешенные силы'},
      {en: 'Friction', ru: 'Трение'},
      {en: 'Air resistance (drag)', ru: 'Сопротивление воздуха'},
      {en: 'Newton meter', ru: 'Динамометр (измеритель в Ньютонах)'},
      {en: 'Non-contact force', ru: 'Бесконтактная сила'},
      {en: 'Speed', ru: 'Скорость'},
      {en: 'Distance-time graph', ru: 'График «путь–время»'},
    ],
  },
  {
    id: 't2-bio',
    term: 'Term 2',
    subject: 'Biology',
    titleEN: 'Body Systems & Reproduction',
    titleRU: 'Системы органов и размножение',
    conceptEN:
      'Tissues, organs and organ systems; skeletal and muscular systems (antagonistic muscles); human and plant reproduction, pollination, fertilisation, seed dispersal.',
    conceptRU:
      'Ткани, органы и системы органов; опорно-двигательная система (мышцы-антагонисты); размножение человека и растений, опыление, оплодотворение, распространение семян.',
    practicalsEN:
      'Flower dissection; measuring muscle strength; analysing growth and menstrual cycle graphs.',
    practicalsRU:
      'Препарирование цветка; измерение силы мышц; анализ графиков роста и менструального цикла.',
    vocab: [
      {en: 'Tissue', ru: 'Ткань'},
      {en: 'Organ system', ru: 'Система органов'},
      {en: 'Antagonistic muscles', ru: 'Мышцы-антагонисты'},
      {en: 'Pollination', ru: 'Опыление'},
      {en: 'Fertilisation', ru: 'Оплодотворение'},
      {en: 'Seed dispersal', ru: 'Распространение семян'},
      {en: 'Gamete', ru: 'Гамета (половая клетка)'},
      {en: 'Joint', ru: 'Сустав'},
    ],
  },
  {
    id: 't2-chem',
    term: 'Term 2',
    subject: 'Chemistry',
    titleEN: 'Mixtures & Atoms',
    titleRU: 'Смеси и атомы',
    conceptEN:
      'Pure substances vs. mixtures, dissolving, solubility; atoms, elements, compounds, chemical symbols and formulae, basic Periodic Table.',
    conceptRU:
      'Чистые вещества и смеси, растворение и растворимость; атомы, элементы, сложные вещества (соединения), химические символы и формулы, основы Периодической таблицы.',
    practicalsEN:
      'Separating mixtures using filtration, evaporation, distillation, and paper chromatography.',
    practicalsRU:
      'Разделение смесей с помощью фильтрования, выпаривания, перегонки (дистилляции) и бумажной хроматографии.',
    vocab: [
      {en: 'Element', ru: 'Химический элемент'},
      {en: 'Compound', ru: 'Сложное вещество (соединение)'},
      {en: 'Mixture', ru: 'Смесь'},
      {en: 'Solubility', ru: 'Растворимость'},
      {en: 'Filtration', ru: 'Фильтрование'},
      {en: 'Evaporation', ru: 'Выпаривание'},
      {en: 'Distillation', ru: 'Дистилляция (перегонка)'},
      {en: 'Chromatography', ru: 'Хроматография'},
    ],
  },
  {
    id: 't2-phys',
    term: 'Term 2',
    subject: 'Physics',
    titleEN: 'Energy & Electricity',
    titleRU: 'Энергия и электричество',
    conceptEN:
      'Energy stores (kinetic, gravitational potential, chemical, thermal, elastic) and transfers; conservation of energy; domestic energy costs (kWh); series and parallel circuits, current (A) and voltage (V).',
    conceptRU:
      'Виды запасов энергии (кинетическая, потенциальная, химическая, тепловая, упругая) и способы ее передачи; закон сохранения энергии; расчет стоимости электроэнергии (кВт·ч); последовательные и параллельные цепи, сила тока (А) и напряжение (В).',
    practicalsEN:
      'Building series and parallel circuits; measuring current with an ammeter and voltage with a voltmeter; comparing appliance efficiency.',
    practicalsRU:
      'Сборка последовательных и параллельных цепей; измерение тока амперметром и напряжения вольтметром; сравнение КПД приборов.',
    vocab: [
      {en: 'Kinetic energy', ru: 'Кинетическая энергия'},
      {en: 'Conservation of energy', ru: 'Закон сохранения энергии'},
      {en: 'Series circuit', ru: 'Последовательная цепь'},
      {en: 'Parallel circuit', ru: 'Параллельная цепь'},
      {en: 'Current (Amps)', ru: 'Сила тока (Амперы)'},
      {en: 'Voltage (Volts)', ru: 'Напряжение (Вольты)'},
      {en: 'Ammeter', ru: 'Амперметр'},
      {en: 'Efficiency', ru: 'КПД (эффективность)'},
    ],
  },
  {
    id: 't3-bio',
    term: 'Term 3',
    subject: 'Biology',
    titleEN: 'Ecosystems & Variation',
    titleRU: 'Экосистемы и изменчивость',
    conceptEN:
      'Food chains and food webs, interdependence, bioaccumulation, continuous and discontinuous variation, adaptation to habitats.',
    conceptRU:
      'Пищевые цепи и сети, взаимозависимость видов, биоаккумуляция токсинов, непрерывная и прерывистая изменчивость, адаптация организмов к среде обитания.',
    practicalsEN:
      'Constructing pyramids of numbers; predicting the impact of species removal on a food web.',
    practicalsRU:
      'Построение пирамид численности; прогнозирование последствий исчезновения вида в пищевой сети.',
    vocab: [
      {en: 'Food web', ru: 'Пищевая сеть'},
      {en: 'Interdependence', ru: 'Взаимозависимость видов'},
      {en: 'Bioaccumulation', ru: 'Биоаккумуляция'},
      {en: 'Continuous variation', ru: 'Непрерывная изменчивость'},
      {en: 'Discontinuous variation', ru: 'Прерывистая (дискретная) изменчивость'},
      {en: 'Adaptation', ru: 'Адаптация (приспособление)'},
      {en: 'Producer', ru: 'Продуцент (производитель)'},
      {en: 'Pyramid of numbers', ru: 'Пирамида численности'},
    ],
  },
  {
    id: 't3-chem',
    term: 'Term 3',
    subject: 'Chemistry',
    titleEN: 'Acids, Alkalis & Earth Structure',
    titleRU: 'Кислоты, щелочи и строение Земли',
    conceptEN:
      "Hazard signs, pH scale, indicators (litmus, universal indicator), neutralisation reactions; metals vs. non-metals; Earth's structure (crust, mantle, core) and the rock cycle.",
    conceptRU:
      'Шкала pH, индикаторы (лакмус, универсальный индикатор), реакции нейтрализации; металлы и неметаллы; внутреннее строение Земли (кора, мантия, ядро) и круговорот горных пород.',
    practicalsEN:
      'Testing household solutions with indicators; performing a neutralisation reaction; classifying rock samples.',
    practicalsRU:
      'Тестирование бытовых растворов индикаторами; проведение реакции нейтрализации; классификация образцов горных пород.',
    vocab: [
      {en: 'pH scale', ru: 'Шкала pH'},
      {en: 'Universal indicator', ru: 'Универсальный индикатор'},
      {en: 'Neutralisation', ru: 'Нейтрализация'},
      {en: 'Alkali', ru: 'Щёлочь (растворимое основание)'},
      {en: 'Igneous rock', ru: 'Магматическая порода'},
      {en: 'Sedimentary rock', ru: 'Осадочная порода'},
      {en: 'Metamorphic rock', ru: 'Метаморфическая порода'},
      {en: 'Mantle', ru: 'Мантия Земли'},
    ],
  },
  {
    id: 't3-phys',
    term: 'Term 3',
    subject: 'Physics',
    titleEN: 'Waves (Sound & Light) & Space',
    titleRU: 'Волны и космос',
    conceptEN:
      "Sound waves (frequency, amplitude, pitch, loudness, speed of sound); light waves (reflection, refraction, prism dispersion, colours); Solar System, gravity, day/night and seasons (Earth's tilt).",
    conceptRU:
      'Звуковые волны (частота, амплитуда, высота тона, громкость, скорость звука); световые волны (отражение, преломление, дисперсия в призме, цвета); Солнечная система, гравитация, смена дня/ночи и времен года (наклон земной оси).',
    practicalsEN:
      'Measuring angles of incidence and reflection using mirrors and prisms; modelling seasons and Moon phases.',
    practicalsRU:
      'Измерение углов падения и отражения с помощью зеркал и призм; моделирование смены времен года и фаз Луны.',
    vocab: [
      {en: 'Frequency', ru: 'Частота (Гц)'},
      {en: 'Amplitude', ru: 'Амплитуда'},
      {en: 'Refraction', ru: 'Преломление света'},
      {en: 'Reflection', ru: 'Отражение света'},
      {en: 'Dispersion', ru: 'Дисперсия (разложение на спектр)'},
      {en: 'Vacuum', ru: 'Вакуум (безвоздушное пространство)'},
      {en: 'Gravity', ru: 'Гравитация (тяготение)'},
      {en: 'Axial tilt', ru: 'Наклон земной оси (23.5°)'},
    ],
  },
];

export const FLASHCARDS: Flashcard[] = [
  // t1-ws
  {id: 'fc-1', topicId: 't1-ws', en: 'Independent Variable', ru: 'Независимая переменная', defEN: 'The factor that you deliberately change in an experiment.', defRU: 'Параметр, который экспериментатор намеренно меняет в опыте.'},
  {id: 'fc-2', topicId: 't1-ws', en: 'Dependent Variable', ru: 'Зависимая переменная', defEN: 'The factor that you measure as a result of changing the independent variable.', defRU: 'Величина, которую измеряют в ходе эксперимента (результат).'},
  {id: 'fc-3', topicId: 't1-ws', en: 'Control Variable', ru: 'Контрольная переменная', defEN: 'Factors kept the exact same to make the investigation a fair test.', defRU: 'Условия, которые остаются неизменными, чтобы эксперимент был честным.'},
  {id: 'fc-4', topicId: 't1-ws', en: 'Hypothesis', ru: 'Гипотеза', defEN: 'A testable scientific prediction about what will happen and why.', defRU: 'Научно обоснованное предположение о результате опыта, которое можно проверить.'},
  {id: 'fc-5', topicId: 't1-ws', en: 'Roaring Blue Flame', ru: 'Синее (нагревательное) пламя', defEN: 'Bunsen burner flame with the air hole open — very hot and clean for heating.', defRU: 'Пламя горелки Бунзена при открытом воздушном отверстии — очень горячее, без копоти.'},
  {id: 'fc-6', topicId: 't1-ws', en: 'Anomalous Result', ru: 'Аномальный результат', defEN: 'A data point that does not fit the overall pattern or trend.', defRU: 'Значение, которое сильно выбивается из общей закономерности на графике.'},

  // t1-bio
  {id: 'fc-7', topicId: 't1-bio', en: 'Nucleus', ru: 'Ядро', defEN: 'Contains DNA and controls all activities of the cell.', defRU: 'Содержит ДНК и управляет всеми процессами внутри клетки.'},
  {id: 'fc-8', topicId: 't1-bio', en: 'Mitochondria', ru: 'Митохондрии', defEN: 'Tiny structures where aerobic respiration releases energy for the cell.', defRU: 'Органеллы, в которых при дыхании вырабатывается энергия для клетки.'},
  {id: 'fc-9', topicId: 't1-bio', en: 'Cell Membrane', ru: 'Клеточная мембрана', defEN: 'Controls which substances enter and leave the cell.', defRU: 'Регулирует, какие вещества попадают в клетку и выходят из неё.'},
  {id: 'fc-10', topicId: 't1-bio', en: 'Chloroplast', ru: 'Хлоропласт', defEN: 'Plant cell organelle containing chlorophyll for photosynthesis.', defRU: 'Органелла растительной клетки с хлорофиллом для фотосинтеза.'},
  {id: 'fc-11', topicId: 't1-bio', en: 'Diffusion', ru: 'Диффузия', defEN: 'Net movement of particles from high concentration to low concentration.', defRU: 'Перемещение частиц из области высокой концентрации в область низкой концентрации.'},
  {id: 'fc-12', topicId: 't1-bio', en: 'Root Hair Cell', ru: 'Клетка корневого волоска', defEN: 'Specialised plant cell with a long hair-like shape for absorbing water.', defRU: 'Специализированная клетка растения с длинным выростом для всасывания воды.'},

  // t1-chem
  {id: 'fc-13', topicId: 't1-chem', en: 'Solid Particle Arrangement', ru: 'Частицы в твёрдом теле', defEN: 'Packed tightly in a fixed regular pattern; particles only vibrate.', defRU: 'Плотно упакованы в правильную решётку и лишь колеблются на месте.'},
  {id: 'fc-14', topicId: 't1-chem', en: 'Liquid Particle Movement', ru: 'Движение частиц в жидкости', defEN: 'Close together but arranged randomly; particles slide past one another.', defRU: 'Находятся близко друг к другу, но неупорядоченно — могут скользить и течь.'},
  {id: 'fc-15', topicId: 't1-chem', en: 'Gas Pressure', ru: 'Давление газа', defEN: 'Caused by fast-moving gas particles colliding with the walls of a container.', defRU: 'Возникает из-за ударов быстро движущихся частиц газа о стенки сосуда.'},
  {id: 'fc-16', topicId: 't1-chem', en: 'Condensation', ru: 'Конденсация', defEN: 'Change of state from a gas to a liquid when cooled.', defRU: 'Переход вещества из газообразного состояния в жидкое при охлаждении.'},
  {id: 'fc-17', topicId: 't1-chem', en: 'Sublimation', ru: 'Сублимация (возгонка)', defEN: 'Change of state directly from a solid to a gas without becoming liquid.', defRU: 'Переход твёрдого вещества сразу в газ, минуя жидкое состояние.'},
  {id: 'fc-18', topicId: 't1-chem', en: 'Thermal Expansion', ru: 'Тепловое расширение', defEN: 'Materials expand when heated because particles vibrate faster and take up more space.', defRU: 'Увеличение объёма при нагревании из-за более сильных колебаний частиц.'},

  // t1-phys
  {id: 'fc-19', topicId: 't1-phys', en: 'Resultant Force', ru: 'Равнодействующая сила', defEN: 'The single overall force acting on an object after combining all forces.', defRU: 'Суммарная сила, заменяющая действие всех отдельных сил на тело.'},
  {id: 'fc-20', topicId: 't1-phys', en: 'Balanced Forces', ru: 'Уравновешенные силы', defEN: 'Equal and opposite forces (resultant = 0 N); speed and direction stay constant.', defRU: 'Равные и противоположные силы (равнодействующая = 0 Н); скорость тела не меняется.'},
  {id: 'fc-21', topicId: 't1-phys', en: 'Friction', ru: 'Сила трения', defEN: 'A contact force that opposes motion between two surfaces rubbing together.', defRU: 'Контактная сила, препятствующая движению одной поверхности по другой.'},
  {id: 'fc-22', topicId: 't1-phys', en: 'Non-contact Force', ru: 'Бесконтактная сила', defEN: 'A force acting at a distance without touching, e.g. gravity or magnetism.', defRU: 'Сила, действующая на расстоянии без касания (гравитация, магнетизм).'},
  {id: 'fc-23', topicId: 't1-phys', en: 'Newton (N)', ru: 'Ньютон (Н)', defEN: 'The standard scientific unit used to measure force.', defRU: 'Международная единица измерения силы.'},
  {id: 'fc-24', topicId: 't1-phys', en: 'Speed Formula (v = d / t)', ru: 'Формула скорости (v = d / t)', defEN: 'Speed equals distance divided by time (usually measured in m/s).', defRU: 'Скорость равна пути, делённому на время (обычно измеряется в м/с).'},

  // t2-bio
  {id: 'fc-25', topicId: 't2-bio', en: 'Organ System', ru: 'Система органов', defEN: 'A group of organs working together to carry out a major function, e.g. digestive system.', defRU: 'Группа органов, работающих вместе для выполнения важной задачи (например, пищеварение).'},
  {id: 'fc-26', topicId: 't2-bio', en: 'Antagonistic Muscles', ru: 'Мышцы-антагонисты', defEN: 'Pairs of muscles (like biceps and triceps) where one contracts while the other relaxes.', defRU: 'Пары мышц (бицепс и трицепс): когда одна сокращается, вторая расслабляется.'},
  {id: 'fc-27', topicId: 't2-bio', en: 'Pollination', ru: 'Опыление', defEN: 'The transfer of pollen grains from the anther to the stigma of a flower.', defRU: 'Перенос пыльцы с тычинки на рыльце пестика цветка.'},
  {id: 'fc-28', topicId: 't2-bio', en: 'Fertilisation', ru: 'Оплодотворение', defEN: 'When the nucleus of a male gamete fuses with the nucleus of a female gamete.', defRU: 'Слияние ядра мужской половой клетки с ядром женской яйцеклетки.'},
  {id: 'fc-29', topicId: 't2-bio', en: 'Seed Dispersal', ru: 'Распространение семян', defEN: 'Spreading seeds away from the parent plant (by wind, animals, water, or explosion) to reduce competition.', defRU: 'Перенос семян от материнского растения (ветром, животными, водой), чтобы снизить конкуренцию.'},
  {id: 'fc-30', topicId: 't2-bio', en: 'Menstrual Cycle', ru: 'Менструальный цикл', defEN: 'A ~28-day cycle preparing the female uterus lining for a possible pregnancy.', defRU: 'Примерно 28-дневный цикл подготовки слизистой матки к возможной беременности.'},

  // t2-chem
  {id: 'fc-31', topicId: 't2-chem', en: 'Element', ru: 'Химический элемент', defEN: 'A pure substance made of only one type of atom (listed on the Periodic Table).', defRU: 'Чистое вещество, состоящее только из атомов одного вида.'},
  {id: 'fc-32', topicId: 't2-chem', en: 'Compound', ru: 'Сложное вещество (соединение)', defEN: 'Two or more different elements chemically bonded together, e.g. H2O or CO2.', defRU: 'Два или более разных элемента, химически соединённых между собой (например, H2O).'},
  {id: 'fc-33', topicId: 't2-chem', en: 'Mixture', ru: 'Смесь', defEN: 'Two or more substances mixed together but NOT chemically bonded; easy to separate.', defRU: 'Два или более вещества, смешанные физически без химической связи.'},
  {id: 'fc-34', topicId: 't2-chem', en: 'Filtration', ru: 'Фильтрование', defEN: 'Separates an insoluble solid from a liquid using filter paper.', defRU: 'Отделение нерастворимого твёрдого вещества от жидкости с помощью фильтра.'},
  {id: 'fc-35', topicId: 't2-chem', en: 'Chromatography', ru: 'Хроматография', defEN: 'Separates soluble dyes or inks based on how fast they travel up filter paper.', defRU: 'Разделение растворимых красителей по скорости их подъёма по бумаге с растворителем.'},
  {id: 'fc-36', topicId: 't2-chem', en: 'Distillation', ru: 'Дистилляция (перегонка)', defEN: 'Separates a liquid from a solution using evaporation followed by condensation.', defRU: 'Выделение чистой жидкости из раствора путём испарения и последующей конденсации.'},

  // t2-phys
  {id: 'fc-37', topicId: 't2-phys', en: 'Conservation of Energy', ru: 'Закон сохранения энергии', defEN: 'Energy cannot be created or destroyed — it can only be transferred between stores.', defRU: 'Энергия не создаётся и не исчезает, а лишь переходит из одного вида в другой.'},
  {id: 'fc-38', topicId: 't2-phys', en: 'Kinetic Energy Store', ru: 'Запас кинетической энергии', defEN: 'Energy stored in any moving object; increases with mass and speed.', defRU: 'Энергия любого движущегося тела; зависит от массы и скорости.'},
  {id: 'fc-39', topicId: 't2-phys', en: 'Electric Current (Amps, A)', ru: 'Сила тока (Амперы, А)', defEN: 'The rate of flow of electric charge around a circuit, measured with an ammeter in series.', defRU: 'Скорость протекания электрического заряда в цепи; измеряется амперметром последовательно.'},
  {id: 'fc-40', topicId: 't2-phys', en: 'Voltage / Potential Difference (V)', ru: 'Напряжение (Вольты, В)', defEN: 'The energy pushed per unit of charge by the battery, measured with a voltmeter in parallel.', defRU: 'Энергия на единицу заряда от батареи; измеряется вольтметром параллельно.'},
  {id: 'fc-41', topicId: 't2-phys', en: 'Series Circuit', ru: 'Последовательная цепь', defEN: 'A single loop circuit where current is the same everywhere; if one bulb breaks, all go out.', defRU: 'Цепь из одного контура: ток везде одинаковый, при поломке одной лампы гаснут все.'},
  {id: 'fc-42', topicId: 't2-phys', en: 'Parallel Circuit', ru: 'Параллельная цепь', defEN: 'A circuit with branches; current splits between branches and bulbs stay bright.', defRU: 'Цепь с разветвлениями: ток делится по ветвям, лампы светят с полным напряжением.'},

  // t3-bio
  {id: 'fc-43', topicId: 't3-bio', en: 'Food Web', ru: 'Пищевая сеть', defEN: 'A network of interconnected food chains showing feeding relationships in an ecosystem.', defRU: 'Сложное переплетение пищевых цепей, показывающее связи питания в экосистеме.'},
  {id: 'fc-44', topicId: 't3-bio', en: 'Interdependence', ru: 'Взаимозависимость видов', defEN: 'How organisms in an ecosystem depend on each other for food, shelter, or pollination.', defRU: 'Зависимость организмов друг от друга (пища, укрытие, опыление).'},
  {id: 'fc-45', topicId: 't3-bio', en: 'Bioaccumulation', ru: 'Биоаккумуляция', defEN: 'The build-up of toxic chemicals (like pesticides) in organisms higher up a food chain.', defRU: 'Накопление токсинов (пестицидов) в организмах на верхних уровнях пищевой цепи.'},
  {id: 'fc-46', topicId: 't3-bio', en: 'Continuous Variation', ru: 'Непрерывная изменчивость', defEN: 'Features that can take any value within a range (e.g. human height, leaf length).', defRU: 'Признаки с любым значением в диапазоне (рост, длина листа); строится гистограмма.'},
  {id: 'fc-47', topicId: 't3-bio', en: 'Discontinuous Variation', ru: 'Прерывистая изменчивость', defEN: 'Features that fall into distinct categories (e.g. blood group A, B, AB, O).', defRU: 'Признаки с чёткими категориями без промежуточных значений (группа крови).'},
  {id: 'fc-48', topicId: 't3-bio', en: 'Adaptation', ru: 'Адаптация', defEN: 'An inherited feature that helps an organism survive and reproduce in its habitat.', defRU: 'Наследуемый признак, помогающий организму выжить и размножиться в своей среде.'},

  // t3-chem
  {id: 'fc-49', topicId: 't3-chem', en: 'pH Scale (1–14)', ru: 'Шкала pH (1–14)', defEN: 'Measures acidity or alkalinity: pH < 7 is acidic, pH 7 is neutral, pH > 7 is alkaline.', defRU: 'Измеряет кислотность и щелочность: pH < 7 — кислота, 7 — нейтраль, pH > 7 — щёлочь.'},
  {id: 'fc-50', topicId: 't3-chem', en: 'Neutralisation', ru: 'Реакция нейтрализации', defEN: 'Reaction between an acid and an alkali forming a salt and water (pH moves towards 7).', defRU: 'Реакция кислоты со щёлочью с образованием соли и воды (pH стремится к 7).'},
  {id: 'fc-51', topicId: 't3-chem', en: 'Universal Indicator', ru: 'Универсальный индикатор', defEN: 'A dye showing exact pH: red (strong acid), green (neutral), purple (strong alkali).', defRU: 'Индикатор, показывающий точный pH: красный (кислота), зелёный (нейтральный), фиолетовый (щёлочь).'},
  {id: 'fc-52', topicId: 't3-chem', en: 'Alkali', ru: 'Щёлочь', defEN: 'A soluble base with pH above 7 that turns universal indicator blue or purple.', defRU: 'Растворимое в воде основание с pH > 7; окрашивает индикатор в синий/фиолетовый цвет.'},
  {id: 'fc-53', topicId: 't3-chem', en: 'Igneous Rock', ru: 'Магматическая порода', defEN: 'Rock formed from cooled molten magma or lava (e.g. granite, basalt).', defRU: 'Горная порода, образовавшаяся при застывании расплавленной магмы или лавы (гранит, базальт).'},
  {id: 'fc-54', topicId: 't3-chem', en: 'Sedimentary Rock', ru: 'Осадочная порода', defEN: 'Rock formed in layers from compressed sediment and fossils (e.g. limestone, sandstone).', defRU: 'Слоистая порода из сжатых осадков и окаменелостей (известняк, песчаник).'},

  // t3-phys
  {id: 'fc-55', topicId: 't3-phys', en: 'Frequency & Pitch', ru: 'Частота и высота тона', defEN: 'Higher frequency (more waves per second, Hz) creates a higher-pitched sound.', defRU: 'Чем выше частота (волн в секунду, Гц), тем выше тон звука.'},
  {id: 'fc-56', topicId: 't3-phys', en: 'Amplitude & Loudness', ru: 'Амплитуда и громкость', defEN: 'Larger wave amplitude (taller wave peaks) produces a louder sound.', defRU: 'Чем больше амплитуда (высота гребня волны), тем громче звук.'},
  {id: 'fc-57', topicId: 't3-phys', en: 'Law of Reflection', ru: 'Закон отражения света', defEN: 'Angle of incidence equals angle of reflection (both measured from the normal line).', defRU: 'Угол падения равен углу отражения (углы измеряются от перпендикуляра — нормали).'},
  {id: 'fc-58', topicId: 't3-phys', en: 'Refraction', ru: 'Преломление света', defEN: 'Bending of light when it changes speed entering a medium of different density (e.g. air to glass).', defRU: 'Изменение направления света при смене скорости на границе двух сред (воздух–стекло).'},
  {id: 'fc-59', topicId: 't3-phys', en: 'Dispersion (Prism)', ru: 'Дисперсия в призме', defEN: 'Splitting white light into the seven spectrum colours because different colours refract differently.', defRU: 'Разложение белого света на 7 цветов радуги из-за разного преломления волн.'},
  {id: 'fc-60', topicId: 't3-phys', en: "Earth's Axial Tilt (23.5°)", ru: 'Наклон земной оси (23.5°)', defEN: 'Causes the seasons as one hemisphere tilts towards the Sun in summer and away in winter.', defRU: 'Вызывает смену времён года, так как полушария поочерёдно наклоняются к Солнцу.'},
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // t1-ws
  {
    id: 'q-1', topicId: 't1-ws', command: 'Describe',
    qEN: 'A student adjusts a Bunsen burner to heat a beaker of water quickly without leaving soot on the glass. Which flame should they use and how do they set it?',
    qRU: 'Ученик настраивает горелку Бунзена, чтобы быстро нагреть стакан с водой без копоти. Какое пламя нужно выбрать и как его получить?',
    options: [
      {en: 'Roaring blue flame — open the air hole fully', ru: 'Синее пламя — полностью открыть воздушное отверстие'},
      {en: 'Yellow safety flame — close the air hole completely', ru: 'Жёлтое пламя — полностью закрыть воздушное отверстие'},
      {en: 'Yellow safety flame — turn the gas tap halfway', ru: 'Жёлтое пламя — закрыть газовый кран наполовину'},
      {en: 'Orange flame — remove the chimney', ru: 'Оранжевое пламя — снять трубку горелки'},
    ],
    correct: 0,
    expEN: 'Opening the air hole lets oxygen mix with gas, creating complete combustion and a hot, roaring blue flame with no soot.',
    expRU: 'При открытом отверстии газ смешивается с кислородом, сгорает полностью и даёт горячее синее пламя без копоти.',
  },
  {
    id: 'q-2', topicId: 't1-ws', command: 'Explain',
    qEN: 'In an experiment testing how water temperature affects how fast sugar dissolves, why must the volume of water and mass of sugar stay the same?',
    qRU: 'В опыте по влиянию температуры воды на скорость растворения сахара почему объём воды и масса сахара должны быть одинаковыми?',
    options: [
      {en: 'They are control variables needed to ensure a fair test', ru: 'Это контрольные переменные, обеспечивающие честность эксперимента (fair test)'},
      {en: 'They are the dependent variables being measured', ru: 'Это зависимые переменные, которые мы измеряем'},
      {en: 'They are anomalous results to ignore', ru: 'Это аномальные результаты, которые нужно игнорировать'},
      {en: 'They make the Bunsen burner hotter', ru: 'Они делают горелку горячее'},
    ],
    correct: 0,
    expEN: 'Only the independent variable (temperature) should change. Keeping volume and mass constant ensures a fair test.',
    expRU: 'Меняться должна только независимая переменная (температура). Постоянство остальных условий делает тест честным.',
  },
  {
    id: 'q-3', topicId: 't1-ws', command: 'Compare',
    qEN: 'How do the independent variable and dependent variable differ in an investigation?',
    qRU: 'Чем отличается независимая переменная от зависимой в научном исследовании?',
    options: [
      {en: 'You change the independent variable, whereas you measure the dependent variable', ru: 'Независимую переменную мы меняем сами, а зависимую — измеряем'},
      {en: 'You keep the independent variable constant, whereas the dependent variable stays zero', ru: 'Независимую переменную не меняют, а зависимая всегда равна нулю'},
      {en: 'Both are kept identical throughout every trial', ru: 'Обе остаются неизменными во всех повторах'},
      {en: 'Independent is always plotted on the y-axis, dependent on the x-axis', ru: 'Независимая всегда на оси Y, зависимая на оси X'},
    ],
    correct: 0,
    expEN: 'Independent = what I change (x-axis); Dependent = what I measure (y-axis).',
    expRU: 'Независимую переменную меняет исследователь (ось X), а зависимую — измеряет как результат (ось Y).',
  },
  {
    id: 'q-4', topicId: 't1-ws', command: 'Describe',
    qEN: 'While plotting a line graph, one point sits far away from the smooth trend of all other points. What should you do when drawing a line of best fit?',
    qRU: 'На графике одна точка сильно выбивается из общей линии остальных точек. Что делать при проведении линии тренда?',
    options: [
      {en: 'Circle it as an anomalous result and ignore it when drawing the line of best fit', ru: 'Обвести её как аномальный результат и не включать в линию тренда'},
      {en: 'Bend the line sharply to pass right through it', ru: 'Резко изогнуть линию, чтобы пройти через неё'},
      {en: 'Delete all other points on the graph', ru: 'Удалить все остальные точки с графика'},
      {en: 'Change the number in your table without re-testing', ru: 'Подправить число в таблице без повторного опыта'},
    ],
    correct: 0,
    expEN: 'An anomalous result is likely due to an error; you circle it and draw a smooth line of best fit through the remaining pattern.',
    expRU: 'Аномальный результат вызван ошибкой: его обводят и не учитывают при проведении плавной линии тренда.',
  },

  // t1-bio
  {
    id: 'q-5', topicId: 't1-bio', command: 'Compare',
    qEN: 'Which three organelles are found in plant cells, whereas animal cells do NOT have them?',
    qRU: 'Какие три органеллы есть в растительной клетке, но отсутствуют в животной клетке?',
    options: [
      {en: 'Cell wall, chloroplasts, and permanent vacuole', ru: 'Клеточная стенка, хлоропласты и крупная вакуоль'},
      {en: 'Nucleus, cytoplasm, and mitochondria', ru: 'Ядро, цитоплазма и митохондрии'},
      {en: 'Cell membrane, nucleus, and chloroplasts', ru: 'Клеточная мембрана, ядро и хлоропласты'},
      {en: 'Mitochondria, cell wall, and cytoplasm', ru: 'Митохондрии, клеточная стенка и цитоплазма'},
    ],
    correct: 0,
    expEN: 'Both cells have a nucleus, cytoplasm, cell membrane, and mitochondria; only plant cells have a cell wall, chloroplasts, and a permanent vacuole.',
    expRU: 'В обеих клетках есть ядро, цитоплазма, мембрана и митохондрии; только в растительной есть клеточная стенка, хлоропласты и постоянная вакуоль.',
  },
  {
    id: 'q-6', topicId: 't1-bio', command: 'Explain',
    qEN: 'Why do muscle cells contain far more mitochondria than skin cells?',
    qRU: 'Почему в мышечных клетках гораздо больше митохондрий, чем в клетках кожи?',
    options: [
      {en: 'Muscle cells need more energy released by respiration for contraction', ru: 'Мышцам нужно больше энергии из дыхания для сокращения'},
      {en: 'Mitochondria carry out photosynthesis inside muscles', ru: 'Митохондрии проводят фотосинтез внутри мышц'},
      {en: 'Skin cells have a cell wall instead of mitochondria', ru: 'У клеток кожи вместо митохондрий есть клеточная стенка'},
      {en: 'Mitochondria store green chlorophyll pigment', ru: 'Митохондрии хранят зелёный пигмент хлорофилл'},
    ],
    correct: 0,
    expEN: 'Mitochondria are the site of aerobic respiration, which releases energy. Active muscle cells require lots of energy to contract.',
    expRU: 'В митохондриях происходит дыхание с выделением энергии, которая необходима мышцам для работы.',
  },
  {
    id: 'q-7', topicId: 't1-bio', command: 'Explain',
    qEN: 'How does oxygen move from the air inside the lungs into red blood cells?',
    qRU: 'Каким образом кислород переходит из воздуха в лёгких внутрь эритроцитов?',
    options: [
      {en: 'By diffusion from high oxygen concentration in the lungs to low concentration in blood', ru: 'Путём диффузии из высокой концентрации в лёгких в низкую в крови'},
      {en: 'By active swimming using cell walls', ru: 'Путём активного плавания с помощью клеточных стенок'},
      {en: 'By evaporation from the cytoplasm', ru: 'Путём испарения из цитоплазмы'},
      {en: 'By photosynthesis inside the lungs', ru: 'За счёт фотосинтеза в лёгких'},
    ],
    correct: 0,
    expEN: 'Particles naturally spread down a concentration gradient (high to low) via diffusion across the thin cell membrane.',
    expRU: 'Молекулы кислорода самопроизвольно движутся из области высокой концентрации в область низкой путём диффузии.',
  },
  {
    id: 'q-8', topicId: 't1-bio', command: 'Describe',
    qEN: 'When preparing an onion cell slide for a light microscope, why do we add a drop of iodine solution?',
    qRU: 'Зачем при приготовлении препарата кожицы лука для микроскопа добавляют каплю раствора йода?',
    options: [
      {en: 'To stain the cells so transparent parts like the nucleus become clearly visible', ru: 'Чтобы окрасить клетки и сделать прозрачные части (например, ядро) хорошо видимыми'},
      {en: 'To dissolve the cell wall completely', ru: 'Чтобы полностью растворить клеточную стенку'},
      {en: 'To make the onion cells grow faster', ru: 'Чтобы клетки лука быстрее росли'},
      {en: 'To glue the microscope objective lens to the slide', ru: 'Чтобы приклеить объектив к предметному стеклу'},
    ],
    correct: 0,
    expEN: 'Onion cells are transparent; iodine acts as a stain that darkens the nucleus and cell structures under the microscope.',
    expRU: 'Клетки лука прозрачны, а йод окрашивает ядро и оболочки, делая их контрастными под микроскопом.',
  },

  // t1-chem
  {
    id: 'q-9', topicId: 't1-chem', command: 'Compare',
    qEN: 'How does particle arrangement and movement in a solid compare to a gas?',
    qRU: 'Чем расположение и движение частиц в твёрдом теле отличается от газа?',
    options: [
      {en: 'Solids have tightly packed vibrating particles, whereas gases have far-apart fast-moving particles', ru: 'В твёрдом теле частицы плотно упакованы и колеблются, а в газе далеко друг от друга и быстро летают'},
      {en: 'Solids have particles flying freely, whereas gases have particles locked in rows', ru: 'В твёрдом теле частицы свободно летают, а в газе стоят в рядах'},
      {en: 'Gas particles cannot collide with container walls', ru: 'Частицы газа не сталкиваются со стенками сосуда'},
      {en: 'Both solids and gases are easy to compress into a tiny space', ru: 'И твёрдые тела, и газы легко сжимаются'},
    ],
    correct: 0,
    expEN: 'Solid particles are held in fixed positions and vibrate; gas particles have negligible forces between them and move rapidly in all directions.',
    expRU: 'В твёрдом теле частицы плотно закреплены и колеблются, а в газе между ними большие расстояния и они движутся с высокой скоростью.',
  },
  {
    id: 'q-10', topicId: 't1-chem', command: 'Explain',
    qEN: 'Why does the pressure inside a sealed bicycle tyre increase on a hot sunny day?',
    qRU: 'Почему давление внутри закрытой велосипедной шины увеличивается в жаркий солнечный день?',
    options: [
      {en: 'Gas particles gain kinetic energy, move faster, and collide harder and more often with the tyre walls', ru: 'Частицы газа получают энергию, движутся быстрее и чаще и сильнее ударяются о стенки шины'},
      {en: 'The number of air particles doubles inside the sealed tyre', ru: 'Количество молекул воздуха в закрытой шине удваивается'},
      {en: 'The air freezes into a solid inside the tyre', ru: 'Воздух внутри шины замерзает'},
      {en: 'The particles shrink and stop moving', ru: 'Частицы сжимаются и перестают двигаться'},
    ],
    correct: 0,
    expEN: 'Heating increases particle speed, leading to more frequent and more forceful collisions against the container walls.',
    expRU: 'При нагревании скорость частиц растёт, поэтому они чаще и сильнее бьются о стенки шины, повышая давление.',
  },
  {
    id: 'q-11', topicId: 't1-chem', command: 'Describe',
    qEN: 'On a heating curve for pure water, what happens to the temperature while ice is melting at 0 °C?',
    qRU: 'На графике нагревания чистой воды что происходит с температурой во время таяния льда при 0 °C?',
    options: [
      {en: 'The temperature stays flat at 0 °C while energy breaks the bonds between particles', ru: 'Температура остаётся постоянной (0 °C), пока энергия тратится на разрушение связей между частицами'},
      {en: 'The temperature drops to -10 °C instantly', ru: 'Температура мгновенно падает до -10 °C'},
      {en: 'The temperature rises straight to 100 °C without stopping', ru: 'Температура сразу скачет до 100 °C'},
      {en: 'The water boils immediately at 0 °C', ru: 'Вода сразу закипает при 0 °C'},
    ],
    correct: 0,
    expEN: 'During a change of state (melting or boiling), supplied thermal energy is used to overcome forces between particles rather than raising temperature.',
    expRU: 'Во время фазового перехода тепловая энергия идёт на ослабление связей между частицами, поэтому график становится плоским.',
  },
  {
    id: 'q-12', topicId: 't1-chem', command: 'Describe',
    qEN: 'What name is given to the change of state when dry ice (solid CO2) turns directly into carbon dioxide gas?',
    qRU: 'Как называется переход вещества, при котором сухой лёд (твёрдый CO2) превращается сразу в газ?',
    options: [
      {en: 'Sublimation', ru: 'Сублимация (возгонка)'},
      {en: 'Condensation', ru: 'Конденсация'},
      {en: 'Freezing', ru: 'Замерзание'},
      {en: 'Evaporation', ru: 'Испарение жидкости'},
    ],
    correct: 0,
    expEN: 'Sublimation is the direct transition from solid to gas without passing through the liquid phase.',
    expRU: 'Сублимация — прямой переход из твёрдого состояния в газообразное, минуя жидкую фазу.',
  },

  // t1-phys
  {
    id: 'q-13', topicId: 't1-phys', command: 'State / Calculate',
    qEN: 'A cyclist travels 150 metres in 15 seconds. Calculate their average speed using v = d / t.',
    qRU: 'Велосипедист проехал 150 метров за 15 секунд. Вычислите среднюю скорость по формуле v = d / t.',
    options: [
      {en: '10 m/s', ru: '10 м/с'},
      {en: '2250 m/s', ru: '2250 м/с'},
      {en: '0.1 m/s', ru: '0.1 м/с'},
      {en: '135 m/s', ru: '135 м/с'},
    ],
    correct: 0,
    expEN: 'Speed = distance ÷ time = 150 m ÷ 15 s = 10 m/s.',
    expRU: 'Скорость = путь ÷ время = 150 м ÷ 15 с = 10 м/с.',
  },
  {
    id: 'q-14', topicId: 't1-phys', command: 'Explain',
    qEN: 'A car travels down a straight motorway with 4000 N forward thrust and 4000 N total drag/friction. What happens to its motion and why?',
    qRU: 'Автомобиль едет по прямой трассе с силой тяги 4000 Н и общим сопротивлением 4000 Н. Что происходит с его движением и почему?',
    options: [
      {en: 'It moves at a constant speed because the forces are balanced (resultant force = 0 N)', ru: 'Он движется с постоянной скоростью, так как силы уравновешены (равнодействующая = 0 Н)'},
      {en: 'It immediately stops dead because resultant force is 0 N', ru: 'Он мгновенно останавливается, так как равнодействующая равна 0 Н'},
      {en: 'It accelerates rapidly forwards', ru: 'Он быстро ускоряется вперёд'},
      {en: 'It moves backwards at 4000 m/s', ru: 'Он движется назад'},
    ],
    correct: 0,
    expEN: 'When forces on a moving object are balanced (resultant = 0 N), the object continues moving at the exact same constant speed and direction.',
    expRU: 'Если силы на движущееся тело уравновешены, его скорость и направление остаются постоянными.',
  },
  {
    id: 'q-15', topicId: 't1-phys', command: 'Compare',
    qEN: 'Which pair correctly compares one contact force and one non-contact force?',
    qRU: 'Какая пара верно сравнивает контактную и бесконтактную силу?',
    options: [
      {en: 'Friction (contact) vs. Gravity (non-contact)', ru: 'Трение (контактная) и Гравитация (бесконтактная)'},
      {en: 'Gravity (contact) vs. Magnetism (non-contact)', ru: 'Гравитация (контактная) и Магнетизм (бесконтактная)'},
      {en: 'Air resistance (non-contact) vs. Tension (non-contact)', ru: 'Сопротивление воздуха и Натяжение — обе бесконтактные'},
      {en: 'Magnetism (contact) vs. Upthrust (non-contact)', ru: 'Магнетизм (контактная) и Выталкивание (бесконтактная)'},
    ],
    correct: 0,
    expEN: 'Friction requires surfaces to touch (contact), whereas gravity acts across empty space without touching (non-contact).',
    expRU: 'Трение возникает только при касании поверхностей (контактная), а гравитация действует на расстоянии (бесконтактная).',
  },
  {
    id: 'q-16', topicId: 't1-phys', command: 'Describe',
    qEN: 'On a distance-time graph, what does a horizontal flat line mean?',
    qRU: 'Что означает горизонтальный плоский участок на графике «путь–время»?',
    options: [
      {en: 'The object is stationary (not moving)', ru: 'Тело покоится (стоит на месте)'},
      {en: 'The object is moving at maximum speed', ru: 'Тело движется с максимальной скоростью'},
      {en: 'The object is accelerating uphill', ru: 'Тело ускоряется в гору'},
      {en: 'The object is returning to the start', ru: 'Тело возвращается назад'},
    ],
    correct: 0,
    expEN: 'Time is passing along the x-axis while distance on the y-axis stays constant — meaning speed is 0 m/s (stationary).',
    expRU: 'Время идёт, а расстояние не меняется — значит, объект стоит на месте.',
  },

  // t2-bio
  {
    id: 'q-17', topicId: 't2-bio', command: 'Explain',
    qEN: 'Why do muscles in the arm (biceps and triceps) work in antagonistic pairs?',
    qRU: 'Почему мышцы руки (бицепс и трицепс) работают как пара антагонистов?',
    options: [
      {en: 'Because muscles can only pull (contract) and cannot push, so one pulls to bend and the other pulls to straighten', ru: 'Потому что мышцы могут только тянуть (сокращаться), но не толкать: одна сгибает руку, другая разгибает'},
      {en: 'Because both muscles must contract together to break the bone', ru: 'Потому что обе мышцы должны сокращаться одновременно'},
      {en: 'Because muscles push bones apart like springs', ru: 'Потому что мышцы расталкивают кости как пружины'},
      {en: 'Because triceps are made of bone tissue', ru: 'Потому что трицепс состоит из костной ткани'},
    ],
    correct: 0,
    expEN: 'Muscles can only pull when they contract; when the biceps contracts to bend the elbow, the triceps must relax (and vice versa).',
    expRU: 'Мышца способна только укорачиваться и тянуть. Когда бицепс сокращается, трицепс расслабляется, и наоборот.',
  },
  {
    id: 'q-18', topicId: 't2-bio', command: 'Describe',
    qEN: 'Which sequence shows the correct order of biological organisation from smallest to largest?',
    qRU: 'Какая последовательность верно показывает уровни организации живого от меньшего к большему?',
    options: [
      {en: 'Cell → Tissue → Organ → Organ system → Organism', ru: 'Клетка → Ткань → Орган → Система органов → Организм'},
      {en: 'Tissue → Cell → Organ system → Organ → Organism', ru: 'Ткань → Клетка → Система → Орган → Организм'},
      {en: 'Organ → Tissue → Cell → Organism → Organ system', ru: 'Орган → Ткань → Клетка → Организм → Система'},
      {en: 'Cell → Organ → Tissue → Organism → Organ system', ru: 'Клетка → Орган → Ткань → Организм → Система'},
    ],
    correct: 0,
    expEN: 'Similar cells form tissues; tissues form organs; organs work together in organ systems to build an organism.',
    expRU: 'Сходные клетки образуют ткани, ткани — органы, органы — системы органов, а все вместе — целый организм.',
  },
  {
    id: 'q-19', topicId: 't2-bio', command: 'Compare',
    qEN: 'How do insect-pollinated flowers differ from wind-pollinated flowers?',
    qRU: 'Чем цветы, опыляемые насекомыми, отличаются от ветроопыляемых цветов?',
    options: [
      {en: 'Insect-pollinated flowers have bright petals, scent, and sticky pollen, whereas wind-pollinated flowers have small dull petals and light pollen', ru: 'У насекомоопыляемых — яркие лепестки, нектар и липкая пыльца, а у ветроопыляемых — мелкие невзрачные цветки и лёгкая пыльца'},
      {en: 'Wind-pollinated flowers have bright blue petals and sweet nectar', ru: 'У ветроопыляемых яркие лепестки и сладкий нектар'},
      {en: 'Insect-pollinated flowers have no anthers or stigmas', ru: 'У насекомоопыляемых нет тычинок и пестиков'},
      {en: 'Both produce identical heavy sticky pollen', ru: 'Оба типа имеют одинаковую тяжёлую липкую пыльцу'},
    ],
    correct: 0,
    expEN: 'Insect-pollinated flowers attract insects using colour, scent, and nectar; wind-pollinated flowers dangle anthers outside to release huge clouds of light pollen.',
    expRU: 'Яркие лепестки и аромат привлекают насекомых, а для ветра нужна мелкая лёгкая пыльца и открытые тычинки.',
  },
  {
    id: 'q-20', topicId: 't2-bio', command: 'Explain',
    qEN: 'Why is seed dispersal essential for the survival of young plants?',
    qRU: 'Почему распространение семян так важно для выживания молодых растений?',
    options: [
      {en: 'It reduces competition with the parent plant for light, water, and mineral ions', ru: 'Оно снижает конкуренцию с материнским растением за свет, воду и минералы'},
      {en: 'It stops photosynthesis from happening in leaves', ru: 'Оно останавливает фотосинтез в листьях'},
      {en: 'It turns seeds directly into insects', ru: 'Оно превращает семена в насекомых'},
      {en: 'It removes oxygen from the soil', ru: 'Оно удаляет кислород из почвы'},
    ],
    correct: 0,
    expEN: 'If seeds grew right beneath the parent plant, they would be shaded and compete for water and nutrients.',
    expRU: 'Если семена упадут прямо под материнским растением, им не хватит солнечного света, воды и питательных веществ.',
  },

  // t2-chem
  {
    id: 'q-21', topicId: 't2-chem', command: 'Compare',
    qEN: 'What is the key difference between a mixture and a compound (like water, H2O)?',
    qRU: 'В чём главное отличие смеси от химического соединения (например, воды H2O)?',
    options: [
      {en: 'Elements in a compound are chemically bonded in fixed ratios, whereas substances in a mixture are not bonded', ru: 'В соединении элементы химически связаны в строгом соотношении, а в смеси просто перемешаны без связи'},
      {en: 'A mixture cannot be separated by physical methods', ru: 'Смесь невозможно разделить физическими методами'},
      {en: 'A compound is always made of only one type of atom', ru: 'Соединение всегда состоит из атомов одного вида'},
      {en: 'Mixtures always have a chemical formula on the Periodic Table', ru: 'Смеси всегда имеют формулу в Периодической таблице'},
    ],
    correct: 0,
    expEN: 'Compounds involve chemical bonds and have new properties; mixtures can be separated physically (filtration, distillation, etc.).',
    expRU: 'В соединении атомы связаны химически и меняют свойства; смесь же легко разделить физически.',
  },
  {
    id: 'q-22', topicId: 't2-chem', command: 'Explain',
    qEN: 'Why can filtration separate sand from salty water, but it cannot separate dissolved salt from water?',
    qRU: 'Почему фильтрование отделяет песок от солёной воды, но не отделяет растворённую соль?',
    options: [
      {en: 'Sand particles are too large to pass through tiny holes in filter paper, whereas dissolved salt particles are tiny and pass right through', ru: 'Крупинки песка не проходят через поры фильтра, а растворённые частицы соли слишком малы и проходят вместе с водой'},
      {en: 'Salt melts the filter paper immediately', ru: 'Соль мгновенно расплавляет фильтровальную бумагу'},
      {en: 'Sand evaporates faster than salt', ru: 'Песок испаряется быстрее соли'},
      {en: 'Water freezes inside the funnel', ru: 'Вода замерзает в воронке'},
    ],
    correct: 0,
    expEN: 'Filtration only traps insoluble solids; dissolved solute particles pass freely through the filter paper pores with the solvent.',
    expRU: 'Фильтр задерживает только нерастворимые частицы, а растворённая соль свободно проходит сквозь поры бумаги.',
  },
  {
    id: 'q-23', topicId: 't2-chem', command: 'Describe',
    qEN: 'In paper chromatography of black ink, three coloured spots appear at different heights. Which dye was most soluble in the solvent?',
    qRU: 'При бумажной хроматографии чёрных чернил появились три цветных пятна на разной высоте. Какой краситель лучше всего растворялся?',
    options: [
      {en: 'The dye that travelled highest up the paper', ru: 'Краситель, который поднялся выше всех по бумаге'},
      {en: 'The dye that stayed on the pencil baseline', ru: 'Краситель, который остался на стартовой карандашной линии'},
      {en: 'The dye that turned the water solid', ru: 'Краситель, превративший воду в лёд'},
      {en: 'None of the dyes dissolved', ru: 'Ни один краситель не растворился'},
    ],
    correct: 0,
    expEN: 'The more soluble a substance is in the mobile solvent, the further and faster it travels up the chromatography paper.',
    expRU: 'Чем лучше краситель растворяется в растворителе, тем выше он поднимается по бумаге.',
  },
  {
    id: 'q-24', topicId: 't2-chem', command: 'Explain',
    qEN: 'How do you separate pure liquid water from ink water without losing the water as steam?',
    qRU: 'Как получить чистую жидкую воду из чернильной воды, не потеряв её в виде пара?',
    options: [
      {en: 'Simple distillation — evaporate the water and cool the steam in a condenser', ru: 'Простая дистилляция — испарить воду и охладить пар в холодильнике (конденсаторе)'},
      {en: 'Evaporation in an open dish only', ru: 'Только выпаривание в открытой чашке'},
      {en: 'Filtration through a coarse sieve', ru: 'Просеивание через крупное сито'},
      {en: 'Using a magnet', ru: 'С помощью магнита'},
    ],
    correct: 0,
    expEN: 'Distillation captures the water vapour and condenses it back into pure liquid water inside a Liebig condenser.',
    expRU: 'При дистилляции пар не улетает в воздух, а охлаждается в конденсаторе, превращаясь в чистую воду.',
  },

  // t2-phys
  {
    id: 'q-25', topicId: 't2-phys', command: 'Explain',
    qEN: 'A lamp receives 100 J of electrical energy and transfers 20 J to light and 80 J to the thermal store. Does this obey the law of conservation of energy?',
    qRU: 'Лампа получает 100 Дж электрической энергии: 20 Дж уходит в свет и 80 Дж в тепло. Соблюдается ли закон сохранения энергии?',
    options: [
      {en: 'Yes, because total input energy (100 J) equals total output energy (20 J + 80 J = 100 J)', ru: 'Да, так как входная энергия (100 Дж) равна сумме полезной и тепловой (20 + 80 = 100 Дж)'},
      {en: 'No, because 80 J was wasted', ru: 'Нет, так как 80 Дж потеряны впустую'},
      {en: 'No, because light energy was created from nothing', ru: 'Нет, свет появился из ничего'},
      {en: 'Yes, because electrical energy disappears completely', ru: 'Да, потому что энергия просто исчезает'},
    ],
    correct: 0,
    expEN: 'Energy is never destroyed; wasted thermal energy still exists in the surroundings, so total energy remains 100 J.',
    expRU: 'Энергия не исчезает: тепловая энергия рассеивается в воздух, и общая сумма остаётся 100 Дж.',
  },
  {
    id: 'q-26', topicId: 't2-phys', command: 'Compare',
    qEN: 'How does adding a second bulb to a SERIES circuit compare with adding a second bulb in PARALLEL (using the same battery)?',
    qRU: 'Что происходит при добавлении второй лампы в ПОСЛЕДОВАТЕЛЬНУЮ цепь по сравнению с ПАРАЛЛЕЛЬНОЙ цепью?',
    options: [
      {en: 'In series, both bulbs become dimmer; in parallel, both bulbs shine at full brightness', ru: 'В последовательной лампы светят тусклее, а в параллельной обе светят с полной яркостью'},
      {en: 'In series, both bulbs get twice as bright', ru: 'В последовательной обе лампы светят вдвое ярче'},
      {en: 'In parallel, if one bulb breaks the other also turns off', ru: 'В параллельной при поломке одной лампы гаснет и вторая'},
      {en: 'There is no difference in brightness', ru: 'Разницы в яркости нет'},
    ],
    correct: 0,
    expEN: 'In a series circuit, the battery voltage is shared between bulbs. In a parallel circuit, each branch gets the full battery voltage.',
    expRU: 'При последовательном соединении напряжение делится между лампами, а в параллельном каждая ветвь получает полное напряжение.',
  },
  {
    id: 'q-27', topicId: 't2-phys', command: 'Describe',
    qEN: 'How must an ammeter and a voltmeter be connected in a circuit to measure a bulb?',
    qRU: 'Как нужно подключить амперметр и вольтметр для измерения тока и напряжения на лампе?',
    options: [
      {en: 'Ammeter in series (in the loop) and voltmeter in parallel (across the bulb)', ru: 'Амперметр — последовательно в цепь, вольтметр — параллельно к лампе'},
      {en: 'Ammeter in parallel and voltmeter in series', ru: 'Амперметр — параллельно, вольтметр — последовательно'},
      {en: 'Both connected in series before the switch', ru: 'Оба подключаются последовательно'},
      {en: 'Both connected without any battery', ru: 'Оба подключаются без батареи'},
    ],
    correct: 0,
    expEN: 'Current flows through the ammeter (series), while voltage measures the energy difference across a component (parallel).',
    expRU: 'Через амперметр проходит весь ток цепи (последовательно), а вольтметр измеряет разность потенциалов на концах лампы (параллельно).',
  },
  {
    id: 'q-28', topicId: 't2-phys', command: 'State / Calculate',
    qEN: 'A 2 kW electric heater is used for 3 hours. If 1 kWh costs 25p, what is the total cost of electricity?',
    qRU: 'Обогреватель мощностью 2 кВт работал 3 часа. Если 1 кВт·ч стоит 25 пенсов, какова общая стоимость электроэнергии?',
    options: [
      {en: '150p (£1.50)', ru: '150 пенсов (£1.50)'},
      {en: '50p (£0.50)', ru: '50 пенсов (£0.50)'},
      {en: '75p (£0.75)', ru: '75 пенсов (£0.75)'},
      {en: '6p (£0.06)', ru: '6 пенсов (£0.06)'},
    ],
    correct: 0,
    expEN: 'Energy (kWh) = Power × Time = 2 kW × 3 h = 6 kWh. Total cost = 6 × 25p = 150p (£1.50).',
    expRU: 'Энергия = 2 кВт × 3 ч = 6 кВт·ч. Стоимость = 6 × 25p = 150 пенсов (£1.50).',
  },

  // t3-bio
  {
    id: 'q-29', topicId: 't3-bio', command: 'Explain',
    qEN: 'In a river food chain (Algae → Small Fish → Pike → Osprey), why does the Osprey end up with a toxic dose of pesticide while algae show almost none?',
    qRU: 'В речной пищевой цепи (Водоросли → Малёк → Щука → Скопа) почему у скопы опасная доза пестицида, хотя в водорослях его почти нет?',
    options: [
      {en: 'Bioaccumulation: each predator eats many contaminated prey, concentrating persistent toxins up the food chain', ru: 'Биоаккумуляция: каждый хищник съедает много заражённой добычи, и токсин накапливается на вершине цепи'},
      {en: 'Ospreys breathe pesticides out of thin air', ru: 'Скопы дышат пестицидами из воздуха'},
      {en: 'Algae destroy pesticides instantly', ru: 'Водоросли мгновенно уничтожают пестициды'},
      {en: 'Toxins evaporate inside fish', ru: 'Токсины испаряются внутри рыб'},
    ],
    correct: 0,
    expEN: 'Persistent pesticides cannot be broken down or excreted; each level eats many organisms from the level below, multiplying the toxin concentration.',
    expRU: 'Стойкие токсины не выводятся из организма; хищник съедает сотни жертв, поэтому концентрация яда растёт на каждом уровне.',
  },
  {
    id: 'q-30', topicId: 't3-bio', command: 'Compare',
    qEN: 'How does continuous variation (e.g. human height) differ from discontinuous variation (e.g. blood group)?',
    qRU: 'Чем непрерывная изменчивость (рост) отличается от прерывистой (группа крови)?',
    options: [
      {en: 'Continuous has any value across a range (line/bell curve), whereas discontinuous has distinct categories (bar chart)', ru: 'Непрерывная принимает любые значения в диапазоне, а прерывистая имеет чёткие отдельные категории'},
      {en: 'Continuous is caused only by blood type', ru: 'Непрерывная зависит только от группы крови'},
      {en: 'Discontinuous can take any decimal value like 142.7', ru: 'Прерывистая может принимать любые дробные числа'},
      {en: 'Continuous variation does not exist in plants', ru: 'Непрерывной изменчивости не бывает у растений'},
    ],
    correct: 0,
    expEN: 'Continuous traits (height, mass) show a smooth range; discontinuous traits (blood type, rolling tongue) fall into fixed groups.',
    expRU: 'Непрерывная изменчивость плавно меняется (рост, вес), а прерывистая делится на строгие группы (группа крови).',
  },
  {
    id: 'q-31', topicId: 't3-bio', command: 'Describe',
    qEN: 'In a food web: Grass → Rabbit → Fox, and Grass → Mouse → Owl / Fox. If a disease wipes out all Rabbits, what happens to the Mouse population initially?',
    qRU: 'В пищевой сети: Трава → Кролик → Лиса и Трава → Мышь → Сова/Лиса. Если болезнь уничтожит всех кроликов, что сначала случится с числом мышей?',
    options: [
      {en: 'Mouse population may fall because foxes eat more mice instead of rabbits', ru: 'Число мышей может снизиться, так как лисы станут охотиться на них чаще'},
      {en: 'Mice will start eating foxes', ru: 'Мыши начнут есть лис'},
      {en: 'Grass will immediately die out', ru: 'Трава немедленно погибнет'},
      {en: 'Owls will turn into producers', ru: 'Совы станут продуцентами'},
    ],
    correct: 0,
    expEN: 'Because species are interdependent, losing rabbits forces foxes to prey more heavily on mice.',
    expRU: 'Из-за взаимозависимости видов лисы без кроликов переключатся на мышей, уменьшая их популяцию.',
  },
  {
    id: 'q-32', topicId: 't3-bio', command: 'Explain',
    qEN: 'Why does a desert cactus have thin spines instead of wide flat leaves?',
    qRU: 'Почему у пустынного кактуса тонкие колючки вместо широких плоских листьев?',
    options: [
      {en: 'To reduce surface area and minimise water loss by evaporation, and deter animals from eating it', ru: 'Чтобы уменьшить площадь поверхности для экономии воды от испарения и защититься от животных'},
      {en: 'To absorb more snow in winter', ru: 'Чтобы собирать больше снега зимой'},
      {en: 'To help it float on desert rivers', ru: 'Чтобы плавать по рекам пустыни'},
      {en: 'To attract polar bears for pollination', ru: 'Чтобы привлекать белых медведей'},
    ],
    correct: 0,
    expEN: 'Thin spines drastically reduce transpiration (water loss) in hot dry habitats and protect water stored in the stem.',
    expRU: 'Колючки резко снижают испарение влаги в жарком сухом климате и защищают запасы воды в стебле.',
  },

  // t3-chem
  {
    id: 'q-33', topicId: 't3-chem', command: 'Explain',
    qEN: 'A farmer spreads powdered lime (an alkali) onto soil that is too acidic (pH 4). What reaction happens and what are the products?',
    qRU: 'Фермер добавляет гашёную известь (щёлочь) в слишком кислую почву (pH 4). Какая реакция происходит и что образуется?',
    options: [
      {en: 'Neutralisation, producing a salt and water as pH rises towards 7', ru: 'Нейтрализация, образуются соль и вода, а pH поднимается к 7'},
      {en: 'Combustion, producing ash and smoke', ru: 'Горение с образованием пепла и дыма'},
      {en: 'Distillation, producing pure acid', ru: 'Дистилляция с получением кислоты'},
      {en: 'Sublimation, turning soil into gas', ru: 'Сублимация с превращением почвы в газ'},
    ],
    correct: 0,
    expEN: 'Acid + Alkali → Salt + Water. Neutralising excess acid brings the soil pH closer to neutral (7) so crops grow well.',
    expRU: 'Кислота + Щёлочь → Соль + Вода. Реакция нейтрализации доводит pH почвы до оптимального нейтрального уровня.',
  },
  {
    id: 'q-34', topicId: 't3-chem', command: 'Describe',
    qEN: 'Which Universal Indicator colours represent a strong acid, a neutral solution, and a strong alkali?',
    qRU: 'Какие цвета универсального индикатора соответствуют сильной кислоте, нейтральной среде и сильной щёлочи?',
    options: [
      {en: 'Red (strong acid), Green (neutral), Purple (strong alkali)', ru: 'Красный (сильная кислота), Зелёный (нейтральная), Фиолетовый (сильная щёлочь)'},
      {en: 'Blue (strong acid), Red (neutral), Yellow (strong alkali)', ru: 'Синий (кислота), Красный (нейтраль), Жёлтый (щёлочь)'},
      {en: 'Purple (strong acid), Orange (neutral), Green (strong alkali)', ru: 'Фиолетовый (кислота), Оранжевый (нейтраль), Зелёный (щёлочь)'},
      {en: 'Green (strong acid), Purple (neutral), Red (strong alkali)', ru: 'Зелёный (кислота), Фиолетовый (нейтраль), Красный (щёлочь)'},
    ],
    correct: 0,
    expEN: 'On the Universal Indicator pH scale: pH 1 is red, pH 7 is green, and pH 13–14 is dark purple.',
    expRU: 'По шкале универсального индикатора: pH 1 — красный, pH 7 — зелёный, pH 14 — фиолетовый.',
  },
  {
    id: 'q-35', topicId: 't3-chem', command: 'Compare',
    qEN: 'How do the physical properties of typical metals compare with non-metals?',
    qRU: 'Чем физические свойства типичных металлов отличаются от неметаллов?',
    options: [
      {en: 'Metals are good conductors of heat/electricity and malleable, whereas non-metals are poor conductors and brittle when solid', ru: 'Металлы хорошо проводят тепло и ток и ковкие, а неметаллы — плохие проводники и хрупкие в твёрдом виде'},
      {en: 'Metals are always gases at room temperature', ru: 'Металлы всегда газы при комнатной температуре'},
      {en: 'Non-metals are shiny and sonorous when struck', ru: 'Неметаллы блестящие и звенят при ударе'},
      {en: 'Metals cannot conduct electricity at all', ru: 'Металлы вообще не проводят электричество'},
    ],
    correct: 0,
    expEN: 'Metals are shiny, malleable, ductile, and good conductors; non-metals are dull, brittle (if solid), and thermal/electrical insulators.',
    expRU: 'Металлы блестят, куются и проводят ток/тепло; твёрдые неметаллы хрупкие, тусклые и являются изоляторами.',
  },
  {
    id: 'q-36', topicId: 't3-chem', command: 'Describe',
    qEN: "Which statement correctly describes Earth's internal layers from outside to inside, and how sedimentary rock forms?",
    qRU: 'Какое утверждение верно описывает слои Земли снаружи внутрь и образование осадочных пород?',
    options: [
      {en: 'Crust → Mantle → Outer/Inner Core; sedimentary rock forms from weathered layers compacted and cemented over millions of years', ru: 'Кора → Мантия → Ядро; осадочная порода образуется при уплотнении и цементации слоёв осадков'},
      {en: 'Core → Mantle → Crust; sedimentary rock forms from cooled lava', ru: 'Ядро → Мантия → Кора; осадочная порода образуется из застывшей лавы'},
      {en: 'Mantle → Crust → Core; all rocks are made of plastic', ru: 'Мантия → Кора → Ядро; все породы из пластика'},
      {en: 'Crust → Core → Mantle; rocks never change in the rock cycle', ru: 'Кора → Ядро → Мантия; породы не меняются'},
    ],
    correct: 0,
    expEN: 'Earth goes Crust → Mantle → Core. Weathering, erosion, deposition, compaction, and cementation form sedimentary rocks.',
    expRU: 'Снаружи внутрь: Кора → Мантия → Ядро. Осадочные породы формируются из слоёв осадков под давлением.',
  },

  // t3-phys
  {
    id: 'q-37', topicId: 't3-phys', command: 'Compare',
    qEN: 'Why can light from the Sun travel through the vacuum of space to reach Earth, whereas sound cannot?',
    qRU: 'Почему свет от Солнца проходит через космический вакуум до Земли, а звук — нет?',
    options: [
      {en: 'Sound needs particles to vibrate and pass energy along, whereas light is a transverse wave that travels through a vacuum', ru: 'Звуку нужны колеблющиеся частицы среды, а свет — электромагнитная волна, способная идти через вакуум'},
      {en: 'Sound travels faster than light so it misses Earth', ru: 'Звук быстрее света и пролетает мимо Земли'},
      {en: 'Space is too bright for sound waves', ru: 'В космосе слишком светло для звука'},
      {en: 'Sound is made of gravity waves', ru: 'Звук состоит из гравитационных волн'},
    ],
    correct: 0,
    expEN: 'Sound is a mechanical vibration of particles (no particles in a vacuum = no sound). Light travels at 300,000,000 m/s through space.',
    expRU: 'Звук — это колебания частиц среды (в вакууме нет частиц). Свет распространяется даже в пустоте.',
  },
  {
    id: 'q-38', topicId: 't3-phys', command: 'Explain',
    qEN: 'Why is it summer in the UK (Northern Hemisphere) in June while it is winter in Australia (Southern Hemisphere)?',
    qRU: 'Почему в июне в Великобритании (Северное полушарие) лето, а в Австралии (Южное полушарие) зима?',
    options: [
      {en: "Earth's axis is tilted at 23.5°, so in June the Northern Hemisphere tilts towards the Sun and gets more concentrated sunlight and longer days", ru: 'Ось Земли наклонена на 23.5°: в июне Северное полушарие наклонено к Солнцу, получая более прямые лучи и длинный день'},
      {en: 'Earth gets 10 times closer to the Sun in June', ru: 'В июне Земля в 10 раз ближе к Солнцу'},
      {en: 'The Moon blocks sunlight from reaching Australia in June', ru: 'Луна полностью закрывает Австралию в июне'},
      {en: 'Earth stops spinning on its axis during summer', ru: 'Летом Земля перестаёт вращаться'},
    ],
    correct: 0,
    expEN: "Seasons are caused by Earth's 23.5° axial tilt—NOT distance from the Sun. Tilting towards the Sun concentrates solar energy over a smaller area.",
    expRU: 'Времена года вызваны наклоном земной оси (23.5°), из-за которого одно полушарие получает более концентрированный солнечный свет.',
  },
  {
    id: 'q-39', topicId: 't3-phys', command: 'Describe',
    qEN: 'A ray of light hits a flat mirror at an angle of incidence of 35° to the normal. What is the angle of reflection?',
    qRU: 'Луч света падает на плоское зеркало под углом падения 35° к нормали. Чему равен угол отражения?',
    options: [
      {en: '35°', ru: '35°'},
      {en: '55°', ru: '55°'},
      {en: '70°', ru: '70°'},
      {en: '90°', ru: '90°'},
    ],
    correct: 0,
    expEN: 'By the Law of Reflection, the angle of incidence always equals the angle of reflection (35° = 35°).',
    expRU: 'По закону отражения угол отражения всегда равен углу падения (35°).',
  },
  {
    id: 'q-40', topicId: 't3-phys', command: 'Explain',
    qEN: 'Why does a swimming pool look shallower than it really is, and why does a glass prism split white light into a rainbow?',
    qRU: 'Почему бассейн кажется мельче, чем на самом деле, а призма раскладывает белый свет в радугу?',
    options: [
      {en: 'Refraction: light changes speed and bends between water/glass and air; each colour bends by a slightly different amount', ru: 'Преломление (рефракция): свет меняет скорость на границе сред; каждый цвет спектра преломляется под немного разным углом'},
      {en: 'Absorption: water deletes the bottom of the pool', ru: 'Поглощение: вода стирает дно бассейна'},
      {en: 'Dispersion only happens with sound waves', ru: 'Дисперсия бывает только со звуком'},
      {en: 'Light speeds up inside glass prisms', ru: 'В стекле свет ускоряется'},
    ],
    correct: 0,
    expEN: 'Light slows down in denser glass/water and bends (refraction). Violet slows more than red, causing dispersion into a spectrum.',
    expRU: 'При переходе в более плотную среду свет замедляется и преломляется; фиолетовый свет преломляется сильнее красного (дисперсия).',
  },
];

export const COMMAND_WORDS: CommandWordGuide[] = [
  {
    word: 'Describe',
    ru: 'Опиши',
    color: 'bg-sky-100 text-sky-800 border-sky-300',
    ruleEN: 'Say WHAT happens (patterns, observations, data trends). Do NOT include "because".',
    ruleRU: 'Скажи, ЧТО происходит (наблюдения, тренды на графике). БЕЗ объяснения причин («потому что»).',
    exampleEN: '"As temperature increases, the rate of dissolving increases."',
    exampleRU: '«При росте температуры скорость растворения увеличивается».',
  },
  {
    word: 'Explain',
    ru: 'Объясни',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    ruleEN: 'Say WHY or HOW something happens using scientific keywords and "because".',
    ruleRU: 'Скажи, ПОЧЕМУ или КАК это происходит, используя научные термины и слово «потому что».',
    exampleEN: '"Rate increases because particles have more kinetic energy and collide more often."',
    exampleRU: '«Скорость растёт, потому что частицы имеют больше энергии и чаще сталкиваются».',
  },
  {
    word: 'Compare',
    ru: 'Сравни',
    color: 'bg-purple-100 text-purple-800 border-purple-300',
    ruleEN: 'State BOTH similarities AND differences using words like "both", "whereas", "however".',
    ruleRU: 'Назови И сходства, И различия, используя слова «оба», «в то время как», «однако».',
    exampleEN: '"Both cells have a nucleus, whereas plant cells also have a cell wall and chloroplasts."',
    exampleRU: '«Обе клетки имеют ядро, в то время как у растительной также есть стенка и хлоропласты».',
  },
];

export const ORGANELLES: OrganelleInfo[] = [
  {
    id: 'nucleus',
    nameEN: 'Nucleus',
    nameRU: 'Ядро',
    inAnimal: true,
    inPlant: true,
    color: 'bg-purple-100 text-purple-800 border-purple-300',
    fnEN: 'Contains DNA (genetic information) and controls the activities of the cell.',
    fnRU: 'Содержит ДНК (генетическую информацию) и управляет всеми процессами в клетке.',
  },
  {
    id: 'cytoplasm',
    nameEN: 'Cytoplasm',
    nameRU: 'Цитоплазма',
    inAnimal: true,
    inPlant: true,
    color: 'bg-amber-100 text-amber-800 border-amber-300',
    fnEN: 'A jelly-like substance where most chemical reactions in the cell take place.',
    fnRU: 'Желеобразная внутренняя среда, где происходят основные химические реакции клетки.',
  },
  {
    id: 'membrane',
    nameEN: 'Cell Membrane',
    nameRU: 'Клеточная мембрана',
    inAnimal: true,
    inPlant: true,
    color: 'bg-sky-100 text-sky-800 border-sky-300',
    fnEN: 'A thin flexible barrier that controls what substances enter and leave the cell.',
    fnRU: 'Тонкая гибкая оболочка, регулирующая вход и выход веществ из клетки.',
  },
  {
    id: 'mitochondria',
    nameEN: 'Mitochondria',
    nameRU: 'Митохондрии',
    inAnimal: true,
    inPlant: true,
    color: 'bg-rose-100 text-rose-800 border-rose-300',
    fnEN: 'The site of aerobic respiration, releasing energy from glucose for the cell.',
    fnRU: '«Энергетические станции» клетки: здесь при дыхании выделяется энергия из глюкозы.',
  },
  {
    id: 'cellwall',
    nameEN: 'Cell Wall',
    nameRU: 'Клеточная стенка',
    inAnimal: false,
    inPlant: true,
    color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    fnEN: 'Made of tough cellulose; supports and strengthens the plant cell.',
    fnRU: 'Прочная оболочка из целлюлозы; придаёт растительной клетке жёсткую форму и защиту.',
  },
  {
    id: 'vacuole',
    nameEN: 'Permanent Vacuole',
    nameRU: 'Постоянная вакуоль',
    inAnimal: false,
    inPlant: true,
    color: 'bg-cyan-100 text-cyan-800 border-cyan-300',
    fnEN: 'Filled with cell sap to keep the plant cell firm (turgid).',
    fnRU: 'Крупный пузырёк с клеточным соком, поддерживающий упругость растительной клетки.',
  },
  {
    id: 'chloroplast',
    nameEN: 'Chloroplasts',
    nameRU: 'Хлоропласты',
    inAnimal: false,
    inPlant: true,
    color: 'bg-green-100 text-green-800 border-green-300',
    fnEN: 'Contain green chlorophyll to absorb light energy for photosynthesis.',
    fnRU: 'Содержат зелёный хлорофилл, поглощающий свет для фотосинтеза.',
  },
];

export const PH_LIQUIDS: PhLiquid[] = [
  {nameEN: 'Hydrochloric Acid (Lab)', nameRU: 'Соляная кислота', ph: 1, color: '#ef4444', typeEN: 'Strong Acid', typeRU: 'Сильная кислота'},
  {nameEN: 'Lemon Juice', nameRU: 'Лимонный сок', ph: 2, color: '#f97316', typeEN: 'Acid', typeRU: 'Кислота'},
  {nameEN: 'Vinegar', nameRU: 'Уксус', ph: 3, color: '#f59e0b', typeEN: 'Weak Acid', typeRU: 'Слабая кислота'},
  {nameEN: 'Rainwater', nameRU: 'Дождевая вода', ph: 6, color: '#eab308', typeEN: 'Very Weak Acid', typeRU: 'Очень слабая кислота'},
  {nameEN: 'Pure Water', nameRU: 'Чистая вода', ph: 7, color: '#22c55e', typeEN: 'Neutral', typeRU: 'Нейтральная среда'},
  {nameEN: 'Soap Solution', nameRU: 'Мыльный раствор', ph: 9, color: '#06b6d4', typeEN: 'Weak Alkali', typeRU: 'Слабая щёлочь'},
  {nameEN: 'Toothpaste', nameRU: 'Зубная паста', ph: 10, color: '#3b82f6', typeEN: 'Weak Alkali', typeRU: 'Слабая щёлочь'},
  {nameEN: 'Household Bleach', nameRU: 'Отбеливатель', ph: 12, color: '#6366f1', typeEN: 'Strong Alkali', typeRU: 'Сильная щёлочь'},
  {nameEN: 'Sodium Hydroxide (Lab)', nameRU: 'Гидроксид натрия', ph: 14, color: '#7e22ce', typeEN: 'Strong Alkali', typeRU: 'Сильная щёлочь'},
];

export const PH_COLORS: Record<number, string> = {
  1: '#ef4444',
  2: '#f97316',
  3: '#fb923c',
  4: '#f59e0b',
  5: '#eab308',
  6: '#84cc16',
  7: '#22c55e',
  8: '#14b8a6',
  9: '#06b6d4',
  10: '#0ea5e9',
  11: '#3b82f6',
  12: '#6366f1',
  13: '#8b5cf6',
  14: '#7e22ce',
};
