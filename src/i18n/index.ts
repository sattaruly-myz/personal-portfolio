import type { EducationId, LearningId, ProjectId } from '../content'

export const languages = ['kk', 'ru', 'en'] as const
export type Language = (typeof languages)[number]

type NavKey = 'home' | 'about' | 'education' | 'skills' | 'projects' | 'learning' | 'achievements' | 'interests' | 'goals' | 'contact'
type EducationCopy = { institution: string; grade: string; description: string }
type ProjectCopy = { title: string; description: string }
type LearningCopy = { title: string; description: string }
type Translation = {
  identity: { name: string }
  nav: Record<NavKey, string>
  hero: { role: string; title: string; intro: string; projects: string; about: string; scroll: string; focus: string }
  images: { heroAlt: string; secondaryAlt: string }
  about: { label: string; title: string; paragraphs: string[]; focusTitle: string; focus: string }
  education: { label: string; title: string; intro: string; items: Record<EducationId, EducationCopy> }
  skills: { label: string; title: string; intro: string; groups: { title: string; items: string[] }[]; note: string; builtWith: string; builtWithNote: string }
  projects: { label: string; title: string; intro: string; items: Record<ProjectId, ProjectCopy>; personal: string; inProgress: string; coursework: string; creative: string; open: string; unavailable: string }
  learning: { label: string; title: string; intro: string; approachTitle: string; approach: string[]; items: Record<LearningId, LearningCopy>; link: string }
  achievements: { label: string; title: string; intro: string; items: { title: string; description: string }[] }
  interests: { label: string; title: string; intro: string; items: string[] }
  goals: { label: string; title: string; intro: string; items: string[] }
  contact: { label: string; title: string; intro: string; email: string; telegram: string; github: string; privacy: string }
  footer: { line: string; rights: string; top: string }
  ui: { menu: string; close: string; navigation: string; mobileNavigation: string; language: string; skip: string; home: string; github: string; technologies: string }
  metadata: { title: string; description: string; locale: string }
}

const translations = {
  en: {
    identity: { name: 'Myrzabek Satybaldinov' },
    nav: { home: 'Home', about: 'About', education: 'Education', skills: 'Skills', projects: 'Projects', learning: 'Learning', achievements: 'Achievements', interests: 'Interests', goals: 'Goals', contact: 'Contact' },
    hero: {
      role: 'SOFTWARE ENGINEERING STUDENT · KBTU · MATHEMATICS, AI & TECHNOLOGY',
      title: 'Myrzabek\nSatybaldinov',
      intro: 'Hi, I’m Myrzabek — a second-year KBTU student in Computer Systems and Software. With a foundation in applied mathematics, I am developing my software engineering skills and exploring the intersection of programming, mathematics and AI.',
      projects: 'Explore projects', about: 'About me', scroll: 'Scroll to explore', focus: 'SOFTWARE · MATH · AI',
    },
    images: {
      heroAlt: 'Myrzabek outdoors in front of a columned stone building, with the Kazakhstan flag visible.',
      secondaryAlt: 'Myrzabek taking a mirror selfie in a black shirt.',
    },
    about: {
      label: '01 / ABOUT', title: 'From mathematical\nthinking to building.',
      paragraphs: [
        'I am a second-year student at Kazakh-British Technical University in Computer Systems and Software (CSS / VT&PO). I began at KBTU in Mathematical and Computer Modeling, building on an earlier focus in pure mathematics, and then intentionally shifted toward software development.',
        'I like understanding how things work internally and turning a clear idea into something useful. Coursework and independent practice help me connect mathematics, programming and engineering.',
        'I learn independently and keep ideas organized with Obsidian and the Second Brain approach. I also use AI as a study and debugging assistant, then check its suggestions against the underlying logic.',
      ],
      focusTitle: 'How I approach learning', focus: 'Understand the core idea, build a small working version, and improve it through testing and iteration.',
    },
    education: {
      label: '02 / EDUCATION', title: 'A path through\nmathematics and software.',
      intro: 'A chronological record of school and university study.',
      items: {
        gymnasium: { institution: 'Gymnasium No. 36', grade: 'Grades 1–10', description: 'School education through grade ten.' },
        dostyq: { institution: 'Dostyq School', grade: 'Grade 11', description: 'Final year of school.' },
        kbtuMcm: { institution: 'Kazakh-British Technical University (KBTU)', grade: '2025–2026 · First year', description: 'Mathematical and Computer Modeling (MCM / МКМ). Bachelor’s studies in progress.' },
        kbtuCss: { institution: 'Kazakh-British Technical University (KBTU)', grade: '2026–present · Second year', description: 'Computer Systems and Software (CSS / VT&PO), current academic direction.' },
      },
    },
    skills: {
      label: '03 / SKILLS & STUDY AREAS', title: 'A foundation in progress.',
      intro: 'These categories distinguish tools I have used from topics I am studying or hope to explore.',
      groups: [
        { title: 'Practised / used', items: ['C++', 'Python', 'Git', 'GitHub', 'VS Code', 'Pygame', 'Desmos', 'Obsidian'] },
        { title: 'Studying now', items: ['Software Engineering', 'Applied Mathematics', 'Linear Algebra', 'Differential Equations', 'AI Safety', 'LLM Evaluation', 'English communication'] },
        { title: 'Interested in exploring', items: ['Algorithms & Data Structures', 'SQL & databases', 'Backend development', 'Machine Learning', 'Deep Learning', 'AI engineering', 'DevOps'] },
      ],
      note: 'No percentage ratings or mastery claims.',
      builtWith: 'Built with for this portfolio',
      builtWithNote: 'Using these tools here is not a claim of expert-level proficiency.',
    },
    projects: {
      label: '04 / PROJECTS & COURSEWORK', title: 'Learning through\npractical work.',
      intro: 'A personal site, public coursework repositories, ongoing preparation and one mathematical art project.',
      items: {
        portfolio: { title: 'Personal Portfolio Website', description: 'A multilingual static portfolio for the KBTU Software Engineering TSIS #01 assignment, bringing together my background, education and selected work.' },
        adsPrep: { title: 'Algorithms & Data Structures Preparation', description: 'An ongoing C++ learning repository for algorithm and data-structure notes, implementations and exercises.' },
        pp2: { title: 'KBTU Programming Principles II — Python', description: 'Coursework practice in Python fundamentals, object-oriented programming, JSON, regular expressions and Pygame.' },
        pp1: { title: 'KBTU Programming Principles I — C++', description: 'A repository of introductory C++ laboratory practice, including arrays, functions, pointers, structures and recursion.' },
        aiSafety: { title: 'AI Safety & LLM Evaluation Coursework', description: 'Educational Python work exploring AI safety and LLM evaluation concepts. It is coursework, not an independently developed AI model.' },
        desmos: { title: 'Mathematical Portrait in Desmos', description: 'An original mathematical portrait made with equations, functions and inequalities. No public graph or image preview is linked yet.' },
      },
      personal: 'PERSONAL PROJECT', inProgress: 'IN PROGRESS', coursework: 'COURSEWORK', creative: 'CREATIVE PROJECT',
      open: 'Open repository', unavailable: 'No public project link',
    },
    learning: {
      label: '05 / LEARNING JOURNEY', title: 'Make learning\nconnected and useful.',
      intro: 'I build understanding through university coursework, independent practice and reflection.',
      approachTitle: 'My learning workflow',
      approach: [
        'Connect mathematics and programming by working through the underlying logic.',
        'Organize concepts and references privately with Obsidian and the Second Brain approach.',
        'Use AI to support study and debugging, then verify suggestions instead of accepting them blindly.',
      ],
      items: {
        pp1: { title: 'Programming Principles I · C++', description: 'Introductory C++ laboratory practice and topic notes.' },
        pp2: { title: 'Programming Principles II · Python', description: 'Python coursework and small application exercises.' },
      },
      link: 'View coursework',
    },
    achievements: {
      label: '06 / ACHIEVEMENTS', title: 'Milestones in learning.',
      intro: 'Selected non-grade milestones, described without implying awards or course completion.',
      items: [
        { title: 'KBTU state educational grant', description: 'Earned a state educational grant to KBTU following self-directed preparation in mathematics and computer science.' },
        { title: 'Narxoz University Olympiad', description: 'Advanced through multiple rounds in mathematics and Python programming during high school.' },
        { title: 'Monoid AI Safety & LLM Evaluation course', description: 'Selected through a competitive application process; selection does not imply course completion.' },
      ],
    },
    interests: {
      label: '07 / INTERESTS · BEYOND CODE', title: 'Curiosity beyond\nthe screen.',
      intro: 'I also make time for activities that keep me learning and moving.',
      items: ['Software engineering and AI safety', 'Applied and visual mathematics', 'Knowledge management with Obsidian', 'Running', 'Football · goalkeeper', 'Music and gaming'],
    },
    goals: {
      label: '08 / FUTURE DIRECTION', title: 'Build a strong\nengineering foundation.',
      intro: 'I want to grow into a capable software engineer by combining solid fundamentals with practical work.',
      items: ['Strengthen software engineering foundations', 'Improve in algorithms and databases', 'Build useful software projects', 'Develop knowledge in Machine Learning and AI engineering', 'Work toward a first technical internship'],
    },
    contact: {
      label: '09 / CONTACT', title: 'Open to a conversation.',
      intro: 'For project, study or technology conversations, you can reach me through these public channels.',
      email: 'Email Me', telegram: 'Message on Telegram', github: 'View GitHub',
      privacy: 'These contact details were provided for public professional contact. This site does not publish a phone number, home address, student ID or grades.',
    },
    footer: { line: 'Clarity before complexity. Learn by building.', rights: 'All rights reserved.', top: 'Back to top' },
    ui: { menu: 'Open navigation', close: 'Close navigation', navigation: 'Main navigation', mobileNavigation: 'Mobile navigation', language: 'Choose language', skip: 'Skip to main content', home: 'Myrzabek Satybaldinov — home', github: 'GitHub', technologies: 'Technologies' },
    metadata: { title: 'Myrzabek Satybaldinov | KBTU Software Engineering Student', description: 'Personal portfolio of Myrzabek Satybaldinov, a KBTU Computer Systems and Software student exploring software engineering, applied mathematics and AI.', locale: 'en_US' },
  },
  ru: {
    identity: { name: 'Мырзабек Сатыбалдинов' },
    nav: { home: 'Главная', about: 'Обо мне', education: 'Образование', skills: 'Навыки', projects: 'Проекты', learning: 'Обучение', achievements: 'Достижения', interests: 'Интересы', goals: 'Цели', contact: 'Контакты' },
    hero: {
      role: 'СТУДЕНТ ПРОГРАММНОЙ ИНЖЕНЕРИИ · KBTU · МАТЕМАТИКА, ИИ И ТЕХНОЛОГИИ',
      title: 'Мырзабек\nСатыбалдинов',
      intro: 'Привет, я Мырзабек — студент второго курса KBTU по направлению «Компьютерные системы и программное обеспечение». Опираясь на математическую подготовку, я развиваюсь в программной инженерии и изучаю пересечение программирования, математики и ИИ.',
      projects: 'К проектам', about: 'Обо мне', scroll: 'Листайте дальше', focus: 'ПРОГРАММИРОВАНИЕ · МАТЕМАТИКА · ИИ',
    },
    images: {
      heroAlt: 'Мырзабек на улице у каменного здания с колоннами; виден флаг Казахстана.',
      secondaryAlt: 'Мырзабек делает селфи в зеркале в чёрной футболке.',
    },
    about: {
      label: '01 / ОБО МНЕ', title: 'От математического\nмышления к практике.',
      paragraphs: [
        'Я учусь на втором курсе Казахско-Британского технического университета по направлению «Компьютерные системы и программное обеспечение» (CSS / VT&PO). В KBTU я поступил на математическое и компьютерное моделирование, продолжив заниматься математикой, а затем осознанно сместил учебный фокус в сторону разработки ПО.',
        'Мне интересно разбираться во внутренней логике систем и превращать ясную идею в полезное решение. Учебные задания и самостоятельная практика помогают связывать математику, программирование и инженерный подход.',
        'Я учусь самостоятельно и упорядочиваю идеи с помощью Obsidian и подхода Second Brain. ИИ использую как помощника в обучении и отладке, а его предложения сверяю с логикой задачи.',
      ],
      focusTitle: 'Как я учусь', focus: 'Разобраться в основе, собрать небольшое работающее решение, проверить его и постепенно улучшать.',
    },
    education: {
      label: '02 / ОБРАЗОВАНИЕ', title: 'Путь от математики\nк разработке ПО.',
      intro: 'Хронология школьного и университетского обучения.',
      items: {
        gymnasium: { institution: 'Гимназия № 36', grade: '1–10 классы', description: 'Школьное обучение по десятый класс.' },
        dostyq: { institution: 'Dostyq School', grade: '11 класс', description: 'Последний год обучения в школе.' },
        kbtuMcm: { institution: 'Казахско-Британский технический университет (KBTU)', grade: '2025–2026 · первый курс', description: 'Математическое и компьютерное моделирование (MCM / МКМ). Обучение на бакалавриате продолжается.' },
        kbtuCss: { institution: 'Казахско-Британский технический университет (KBTU)', grade: '2026 — настоящее время · второй курс', description: 'Компьютерные системы и программное обеспечение (CSS / VT&PO) — текущее направление обучения.' },
      },
    },
    skills: {
      label: '03 / НАВЫКИ И НАПРАВЛЕНИЯ', title: 'Фундамент, который\nя продолжаю развивать.',
      intro: 'Отдельно показаны инструменты, с которыми я работал, темы обучения и области интереса.',
      groups: [
        { title: 'Использовал на практике', items: ['C++', 'Python', 'Git', 'GitHub', 'VS Code', 'Pygame', 'Desmos', 'Obsidian'] },
        { title: 'Изучаю сейчас', items: ['Программная инженерия', 'Прикладная математика', 'Линейная алгебра', 'Дифференциальные уравнения', 'Безопасность ИИ', 'Оценка LLM', 'Английский язык'] },
        { title: 'Хочу изучить глубже', items: ['Алгоритмы и структуры данных', 'SQL и базы данных', 'Бэкенд-разработка', 'Машинное обучение', 'Глубокое обучение', 'Инженерия ИИ', 'DevOps'] },
      ],
      note: 'Без процентов и заявлений о мастерстве.',
      builtWith: 'Использовано для этого сайта',
      builtWithNote: 'Работа с этими инструментами в проекте не означает экспертный уровень.',
    },
    projects: {
      label: '04 / ПРОЕКТЫ И УЧЕБНЫЕ РАБОТЫ', title: 'Учусь на практике.',
      intro: 'Личный сайт, открытые репозитории учебных работ, текущая подготовка и проект по математическому искусству.',
      items: {
        portfolio: { title: 'Личный сайт-портфолио', description: 'Статический сайт на трёх языках для задания KBTU Software Engineering TSIS #01. Здесь собраны мой учебный путь, образование и избранные работы.' },
        adsPrep: { title: 'Подготовка по алгоритмам и структурам данных', description: 'Учебный репозиторий в процессе работы: заметки, реализации и упражнения по алгоритмам и структурам данных на C++.' },
        pp2: { title: 'KBTU: Основы программирования II — Python', description: 'Учебные работы по основам Python, объектно-ориентированному программированию, JSON, регулярным выражениям и Pygame.' },
        pp1: { title: 'KBTU: Основы программирования I — C++', description: 'Репозиторий лабораторных работ по начальным темам C++, включая массивы, функции, указатели, структуры и рекурсию.' },
        aiSafety: { title: 'Учебные работы по безопасности ИИ и оценке LLM', description: 'Учебные задания на Python, посвящённые безопасности ИИ и оценке LLM. Это курсовая работа, а не самостоятельно разработанная модель ИИ.' },
        desmos: { title: 'Математический портрет в Desmos', description: 'Оригинальный математический портрет, созданный с помощью уравнений, функций и неравенств. Публичная ссылка или изображение пока не добавлены.' },
      },
      personal: 'ЛИЧНЫЙ ПРОЕКТ', inProgress: 'В ПРОЦЕССЕ', coursework: 'УЧЕБНАЯ РАБОТА', creative: 'ТВОРЧЕСКИЙ ПРОЕКТ',
      open: 'Открыть репозиторий', unavailable: 'Нет публичной ссылки',
    },
    learning: {
      label: '05 / ПУТЬ ОБУЧЕНИЯ', title: 'Связываю знания\nи практику.',
      intro: 'Я развиваю понимание через университетские задания, самостоятельную практику и анализ.',
      approachTitle: 'Мой подход к обучению',
      approach: [
        'Связываю математику и программирование, разбирая логику задачи.',
        'Упорядочиваю понятия и источники в личной системе Obsidian и Second Brain.',
        'Использую ИИ для учёбы и отладки, затем проверяю его предложения.',
      ],
      items: {
        pp1: { title: 'Основы программирования I · C++', description: 'Открытые лабораторные работы и заметки по базовым темам C++.' },
        pp2: { title: 'Основы программирования II · Python', description: 'Учебные задания по Python и небольшие прикладные упражнения.' },
      },
      link: 'Смотреть учебные работы',
    },
    achievements: {
      label: '06 / ДОСТИЖЕНИЯ', title: 'Этапы учебного пути.',
      intro: 'Некоторые достижения вне оценок, сформулированные без преувеличений и заявлений о завершении курсов.',
      items: [
        { title: 'Государственный образовательный грант в KBTU', description: 'Получил государственный образовательный грант в KBTU после самостоятельной подготовки по математике и информатике.' },
        { title: 'Олимпиада Narxoz University', description: 'Прошёл несколько этапов олимпиады по математике и Python во время учёбы в школе.' },
        { title: 'Курс Monoid по безопасности ИИ и оценке LLM', description: 'Был отобран на Technical AI Safety & LLM Evaluation course по итогам конкурсного отбора; отбор не означает завершение курса.' },
      ],
    },
    interests: {
      label: '07 / ИНТЕРЕСЫ · ЗА ПРЕДЕЛАМИ КОДА', title: 'Интересы шире\nэкрана.',
      intro: 'Мне интересны и занятия, которые помогают узнавать новое и оставаться активным.',
      items: ['Программная инженерия и безопасность ИИ', 'Прикладная и визуальная математика', 'Управление знаниями в Obsidian', 'Бег', 'Футбол · вратарь', 'Музыка и игры'],
    },
    goals: {
      label: '08 / ДАЛЬНЕЙШИЙ ПУТЬ', title: 'Укреплять инженерную\nоснову.',
      intro: 'Я хочу стать сильным инженером-программистом, сочетая фундаментальные знания с практической работой.',
      items: ['Укреплять базу программной инженерии', 'Глубже изучать алгоритмы и базы данных', 'Создавать полезные программные проекты', 'Развиваться в машинном обучении и инженерии ИИ', 'Подготовиться к первой технической стажировке'],
    },
    contact: {
      label: '09 / КОНТАКТЫ', title: 'Буду рад общению.',
      intro: 'По вопросам проектов, учёбы и технологий можно связаться со мной через эти открытые каналы.',
      email: 'Написать по почте', telegram: 'Написать в Telegram', github: 'Открыть GitHub',
      privacy: 'Эти контакты предоставлены для публичной профессиональной связи. Телефон, домашний адрес, студенческий ID и оценки на сайте не публикуются.',
    },
    footer: { line: 'Сначала ясность, затем сложность. Учусь через практику.', rights: 'Все права защищены.', top: 'Наверх' },
    ui: { menu: 'Открыть навигацию', close: 'Закрыть навигацию', navigation: 'Основная навигация', mobileNavigation: 'Мобильная навигация', language: 'Выбрать язык', skip: 'Перейти к содержанию', home: 'Мырзабек Сатыбалдинов — главная', github: 'GitHub', technologies: 'Технологии' },
    metadata: { title: 'Мырзабек Сатыбалдинов | Студент KBTU', description: 'Портфолио Мырзабека Сатыбалдинова, студента направления Computer Systems and Software в KBTU, изучающего программную инженерию, прикладную математику и ИИ.', locale: 'ru_RU' },
  },
  kk: {
    identity: { name: 'Мырзабек Сатыбалдинов' },
    nav: { home: 'Басты бет', about: 'Мен туралы', education: 'Білім', skills: 'Дағдылар', projects: 'Жобалар', learning: 'Оқу', achievements: 'Жетістіктер', interests: 'Қызығушылықтар', goals: 'Мақсаттар', contact: 'Байланыс' },
    hero: {
      role: 'БАҒДАРЛАМАЛЫҚ ИНЖЕНЕРИЯ СТУДЕНТІ · KBTU · МАТЕМАТИКА, ЖИ ЖӘНЕ ТЕХНОЛОГИЯ',
      title: 'Мырзабек\nСатыбалдинов',
      intro: 'Сәлем, мен — Мырзабек. KBTU-дың Computer Systems and Software бағыты бойынша екінші курс студентімін. Қолданбалы математика негізіне сүйеніп, бағдарламалық инженериядағы дағдыларымды дамытып, бағдарламалау, математика және ЖИ тоғысын зерттеп жүрмін.',
      projects: 'Жобаларды көру', about: 'Мен туралы', scroll: 'Төмен қарай өтіңіз', focus: 'БАҒДАРЛАМАЛАУ · МАТЕМАТИКА · ЖИ',
    },
    images: {
      heroAlt: 'Мырзабек бағаналы тас ғимараттың алдында тұр; артқы жақта Қазақстан туы көрінеді.',
      secondaryAlt: 'Мырзабек қара жейдемен айнаға қарап селфи жасап тұр.',
    },
    about: {
      label: '01 / МЕН ТУРАЛЫ', title: 'Математикалық\nойлаудан тәжірибеге.',
      paragraphs: [
        'Қазақ-Британ техникалық университетінде Computer Systems and Software (CSS / VT&PO) бағыты бойынша екінші курста оқимын. KBTU-да математикалық және компьютерлік модельдеу бағытына түсіп, математикаға сүйендім; кейін оқу бағытымды бағдарламалық қамтама әзірлеуге саналы түрде бұрдым.',
        'Жүйелердің ішкі логикасын түсініп, нақты идеяны пайдалы шешімге айналдыру қызықтырады. Университет тапсырмалары мен өз бетімше тәжірибе математика, бағдарламалау және инженерияны байланыстыруға көмектеседі.',
        'Өз бетімше оқып, ойларымды Obsidian мен Second Brain тәсілі арқылы жүйелеймін. ЖИ-ді оқу мен қателерді жөндеуге көмекші ретінде қолданып, ұсыныстарын есептің логикасымен тексеремін.',
      ],
      focusTitle: 'Оқу тәсілім', focus: 'Негізгі ойды түсіну, жұмыс істейтін шағын нұсқасын құру, тексеру және біртіндеп жақсарту.',
    },
    education: {
      label: '02 / БІЛІМ', title: 'Математикадан\nбағдарламалық инженерияға.',
      intro: 'Мектеп пен университеттегі оқу жолым хронологиялық ретпен берілген.',
      items: {
        gymnasium: { institution: '№ 36 гимназия', grade: '1–10 сыныптар', description: 'Мектептің оныншы сыныбына дейін оқыдым.' },
        dostyq: { institution: 'Dostyq School', grade: '11 сынып', description: 'Мектептің соңғы сыныбы.' },
        kbtuMcm: { institution: 'Қазақ-Британ техникалық университеті (KBTU)', grade: '2025–2026 · бірінші курс', description: 'Математикалық және компьютерлік модельдеу (MCM / МКМ). Бакалавриатта оқу жалғасып жатыр.' },
        kbtuCss: { institution: 'Қазақ-Британ техникалық университеті (KBTU)', grade: '2026 жылдан бері · екінші курс', description: 'Computer Systems and Software (CSS / VT&PO) — қазіргі оқу бағытым.' },
      },
    },
    skills: {
      label: '03 / ДАҒДЫЛАР МЕН ОҚУ БАҒЫТТАРЫ', title: 'Негізді біртіндеп\nнығайтып келемін.',
      intro: 'Тәжірибеде қолданған құралдарды, қазір оқып жүрген және болашақта зерттегім келетін тақырыптарды бөлек көрсетемін.',
      groups: [
        { title: 'Қолданып көргенім', items: ['C++', 'Python', 'Git', 'GitHub', 'VS Code', 'Pygame', 'Desmos', 'Obsidian'] },
        { title: 'Қазір оқып жүргенім', items: ['Бағдарламалық инженерия', 'Қолданбалы математика', 'Сызықтық алгебра', 'Дифференциалдық теңдеулер', 'ЖИ қауіпсіздігі', 'LLM бағалау', 'Ағылшын тілі'] },
        { title: 'Тереңірек зерттегім келетіні', items: ['Алгоритмдер мен деректер құрылымы', 'SQL және дерекқорлар', 'Бэкенд әзірлеу', 'Машиналық оқыту', 'Терең оқыту', 'ЖИ инженериясы', 'DevOps'] },
      ],
      note: 'Пайыздық көрсеткіштер мен шеберлік туралы мәлімдемелер жоқ.',
      builtWith: 'Осы портфолиоға қолданылған',
      builtWithNote: 'Бұл құралдарды осы жобада қолдану сарапшы деңгейін білдірмейді.',
    },
    projects: {
      label: '04 / ЖОБАЛАР МЕН ОҚУ ЖҰМЫСТАРЫ', title: 'Тәжірибе арқылы үйрену.',
      intro: 'Жеке сайт, ашық оқу репозиторийлері, жалғасып жатқан дайындық және математикалық өнер жобасы.',
      items: {
        portfolio: { title: 'Жеке портфолио сайты', description: 'KBTU Software Engineering TSIS #01 тапсырмасына арналған үш тілді статикалық сайт. Онда оқу жолым, білімім және таңдаулы жұмыстарым жинақталған.' },
        adsPrep: { title: 'Алгоритмдер мен деректер құрылымына дайындық', description: 'C++ тіліндегі алгоритмдер мен деректер құрылымына арналған жазбалар, іске асырулар және жаттығулары бар жалғасып жатқан оқу репозиторийі.' },
        pp2: { title: 'KBTU: Бағдарламалау қағидалары II — Python', description: 'Python негіздері, объектіге бағытталған бағдарламалау, JSON, тұрақты өрнектер және Pygame бойынша оқу тәжірибесі.' },
        pp1: { title: 'KBTU: Бағдарламалау қағидалары I — C++', description: 'Массивтер, функциялар, көрсеткіштер, құрылымдар және рекурсияны қамтитын бастапқы C++ зертханалық жұмыстарының репозиторийі.' },
        aiSafety: { title: 'ЖИ қауіпсіздігі және LLM бағалауы бойынша оқу жұмыстары', description: 'ЖИ қауіпсіздігі мен LLM бағалау ұғымдарын зерттейтін Python оқу жұмыстары. Бұл — курстық жұмыс; өзім әзірлеген ЖИ моделі емес.' },
        desmos: { title: 'Desmos-тағы математикалық портрет', description: 'Теңдеулер, функциялар мен теңсіздіктер арқылы жасалған авторлық математикалық портрет. Әзірге ашық график сілтемесі не сурет алдын ала көрінісі берілмеген.' },
      },
      personal: 'ЖЕКЕ ЖОБА', inProgress: 'ЖАЛҒАСЫП ЖАТЫР', coursework: 'ОҚУ ЖҰМЫСЫ', creative: 'ШЫҒАРМАШЫЛЫҚ ЖОБА',
      open: 'Репозиторийді ашу', unavailable: 'Ашық сілтеме жоқ',
    },
    learning: {
      label: '05 / ОҚУ ЖОЛЫ', title: 'Білім мен тәжірибені\nбайланыстыру.',
      intro: 'Университет тапсырмалары, өз бетімше тәжірибе және талдау арқылы түсінігімді дамытамын.',
      approachTitle: 'Оқу тәсілім',
      approach: [
        'Математика мен бағдарламалауды есептің негізгі логикасын түсіну арқылы байланыстырамын.',
        'Ұғымдар мен дереккөздерді Obsidian және Second Brain жеке жүйесінде реттеймін.',
        'ЖИ-ді оқу мен қателерді жөндеуге қолданамын, кейін ұсыныстарын тексеремін.',
      ],
      items: {
        pp1: { title: 'Бағдарламалау қағидалары I · C++', description: 'C++ бастапқы тақырыптары бойынша зертханалық жұмыстар мен жазбалар.' },
        pp2: { title: 'Бағдарламалау қағидалары II · Python', description: 'Python бойынша оқу тапсырмалары және шағын қолданбалы жаттығулар.' },
      },
      link: 'Оқу жұмыстарын көру',
    },
    achievements: {
      label: '06 / ЖЕТІСТІКТЕР', title: 'Оқу жолындағы белестер.',
      intro: 'Бағаға қатысы жоқ бірнеше белес. Жеңіс немесе курсты аяқтау туралы артық мәлімдеме жасамаймын.',
      items: [
        { title: 'KBTU мемлекеттік білім гранты', description: 'Математика мен информатикадан өз бетімше дайындалғаннан кейін KBTU-ға мемлекеттік білім грантын иелендім.' },
        { title: 'Narxoz University олимпиадасы', description: 'Мектепте математика және Python бағдарламалау бағыттарындағы олимпиаданың бірнеше кезеңінен өттім.' },
        { title: 'Monoid ЖИ қауіпсіздігі және LLM бағалау курсы', description: 'Конкурстық іріктеу арқылы Technical AI Safety & LLM Evaluation курсына қабылдандым; бұл курсты аяқтағанымды білдірмейді.' },
      ],
    },
    interests: {
      label: '07 / ҚЫЗЫҒУШЫЛЫҚТАР · КОДТАН ТЫС', title: 'Қызығушылығым\nэкраннан кең.',
      intro: 'Жаңа нәрсе үйреніп, белсенді жүруге көмектесетін істерге де уақыт бөлемін.',
      items: ['Бағдарламалық инженерия және ЖИ қауіпсіздігі', 'Қолданбалы және визуалды математика', 'Obsidian арқылы білімді басқару', 'Жүгіру', 'Футбол · қақпашы', 'Музыка және ойындар'],
    },
    goals: {
      label: '08 / БОЛАШАҚ БАҒЫТЫ', title: 'Инженерлік негізді\nнығайту.',
      intro: 'Іргелі білім мен практиканы ұштастырып, мықты бағдарламалық инженер болғым келеді.',
      items: ['Бағдарламалық инженерия негіздерін бекіту', 'Алгоритмдер мен дерекқорларды тереңірек үйрену', 'Пайдалы бағдарламалық жобалар жасау', 'Машиналық оқыту мен ЖИ инженериясын зерттеу', 'Алғашқы техникалық тағылымдамаға дайындалу'],
    },
    contact: {
      label: '09 / БАЙЛАНЫС', title: 'Хабарласуға ашықпын.',
      intro: 'Жобалар, оқу немесе технология жайлы сөйлесу үшін мына ашық арналар арқылы жазыңыз.',
      email: 'Электрондық поштаға жазу', telegram: 'Telegram-ға жазу', github: 'GitHub профилін ашу',
      privacy: 'Бұл байланыс деректері ашық кәсіби байланыс үшін берілді. Сайтта телефон, үй мекенжайы, студенттік ID немесе бағалар жарияланбайды.',
    },
    footer: { line: 'Алдымен айқындық, содан кейін күрделілік. Тәжірибе арқылы үйренемін.', rights: 'Барлық құқық қорғалған.', top: 'Жоғарыға' },
    ui: { menu: 'Навигацияны ашу', close: 'Навигацияны жабу', navigation: 'Негізгі навигация', mobileNavigation: 'Мобильді навигация', language: 'Тілді таңдау', skip: 'Негізгі мазмұнға өту', home: 'Мырзабек Сатыбалдинов — басты бет', github: 'GitHub', technologies: 'Технологиялар' },
    metadata: { title: 'Мырзабек Сатыбалдинов | KBTU студенті', description: 'KBTU-дың Computer Systems and Software студенті Мырзабек Сатыбалдиновтың портфолиосы: бағдарламалық инженерия, қолданбалы математика және ЖИ.', locale: 'kk_KZ' },
  },
} satisfies Record<Language, Translation>

export type Copy = Translation
export function getCopy(language: Language): Copy { return translations[language] }
export function isLanguage(value: string | null): value is Language { return languages.some((language) => language === value) }
