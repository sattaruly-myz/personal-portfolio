import type { EducationId, LearningId, ProjectId } from '../content'

export const languages = ['kk', 'ru', 'en'] as const
export type Language = (typeof languages)[number]

type NavKey = 'home' | 'about' | 'education' | 'skills' | 'projects' | 'learning' | 'achievements' | 'interests' | 'goals' | 'contact'
type EducationCopy = { institution: string; grade: string; description: string }
type ProjectCopy = { title: string; description: string }
type LearningCopy = { title: string; description: string }
type Translation = {
  nav: Record<NavKey, string>
  hero: { role: string; title: string; intro: string; projects: string; about: string; scroll: string; focus: string }
  about: { label: string; title: string; paragraphs: string[]; focusTitle: string; focus: string }
  education: { label: string; title: string; intro: string; items: Record<EducationId, EducationCopy> }
  skills: { label: string; title: string; intro: string; groups: { title: string; items: string[] }[]; note: string }
  projects: { label: string; title: string; intro: string; items: Record<ProjectId, ProjectCopy>; inProgress: string; coursework: string; open: string }
  learning: { label: string; title: string; intro: string; items: Record<LearningId, LearningCopy>; link: string }
  achievements: { label: string; title: string; statement: string }
  interests: { label: string; title: string; intro: string; items: string[] }
  goals: { label: string; title: string; intro: string; items: string[] }
  contact: { label: string; title: string; intro: string; action: string; privacy: string }
  footer: { line: string; rights: string; top: string }
  ui: { menu: string; close: string; navigation: string; mobileNavigation: string; language: string; skip: string; home: string; github: string; technologies: string }
  metadata: { title: string; description: string }
}

const translations = {
  en: {
    nav: { home: 'Home', about: 'About', education: 'Education', skills: 'Skills', projects: 'Projects', learning: 'Learning', achievements: 'Achievements', interests: 'Interests', goals: 'Goals', contact: 'Contact' },
    hero: { role: 'SOFTWARE ENGINEERING STUDENT · KBTU · PYTHON, C++, AI & TECHNOLOGY', title: 'Myrzabek\nSatybaldinov', intro: 'A second-year KBTU student in VT&PO, moving from pure mathematics toward software engineering and practical technology.', projects: 'Explore projects', about: 'About me', scroll: 'Scroll to explore', focus: 'CURRENT FOCUS' },
    about: { label: '01 / ABOUT', title: 'From mathematical\nthinking to building.', paragraphs: ['I am a second-year student at Kazakh-British Technical University in VT&PO, a software-related computing and information systems direction. I studied pure mathematics before changing my academic focus toward software development.', 'I like the step from a precise idea to a working system. University coursework and independent repositories are where I practise programming, engineering and applied AI.', 'I use structured knowledge-management methods and explore Obsidian and the Second Brain approach to keep learning connected and useful.'], focusTitle: 'A learner’s approach', focus: 'Build the fundamentals, make small things work, then improve them with evidence.' },
    education: { label: '02 / EDUCATION', title: 'A path through\nmathematics and code.', intro: 'A chronological education record. Dates and qualifications are omitted because they have not been confirmed.', items: {
      gymnasium: { institution: 'Gymnasium No. 36', grade: 'Grades 1–10', description: 'School education through grade ten.' },
      dostyq: { institution: 'Dostyq School', grade: 'Grade 11', description: 'Completed the final year of school.' },
      kbtu: { institution: 'Kazakh-British Technical University (KBTU)', grade: 'Second year · VT&PO', description: 'Software-related computing and information systems direction. Earlier academic focus: pure mathematics.' },
    } },
    skills: { label: '03 / SKILLS & STUDY AREAS', title: 'Tools and topics\nin active development.', intro: 'These are areas I study and explore, not a proficiency scale or a claim of mastery.', groups: [
      { title: 'Programming languages', items: ['Python', 'C++', 'TypeScript', 'JavaScript'] },
      { title: 'Frontend', items: ['React', 'Frontend development'] },
      { title: 'Backend & engineering', items: ['Backend development', 'Software engineering', 'Software architecture', 'DevOps'] },
      { title: 'AI & machine learning', items: ['Artificial intelligence', 'Machine learning', 'Deep learning', 'LLM evaluation'] },
      { title: 'Tools & knowledge systems', items: ['Automation', 'Developer tools', 'Obsidian', 'Second Brain'] },
    ], note: 'Current focus · Coursework, practice and independent learning' },
    projects: { label: '04 / PROJECTS & REPOSITORIES', title: 'Work in progress\nand coursework.', intro: 'Descriptions are based on public repository files. Coursework repositories are shown as learning evidence, not presented as finished products.', items: {
      adsPrep: { title: 'Algorithms & Data Structures Preparation', description: 'An in-progress KBTU preparation repository. Its README describes weekly C++ implementations, notes and exercises on core data structures and algorithms.' },
      pp2: { title: 'KBTU Principles of Programming II — Python', description: 'A coursework repository. The README lists Python, object-oriented programming, PostgreSQL and Pygame topics, with Phonebook, Paint, Racer and Snake assignments.' },
      aiSafety: { title: 'AI Safety & LLM Evaluation Coursework', description: 'Weekly Python coursework exploring position bias, evaluation design, confidence intervals, tool use and error analysis.' },
      pp1: { title: 'KBTU Principles of Programming I — C++', description: 'A lab and assignment repository. Its README lists introductory topics including loops, arrays, functions, STL, pointers, structures and recursion.' },
    }, inProgress: 'In progress', coursework: 'Coursework repository', open: 'Open repository' },
    learning: { label: '05 / LEARNING PORTFOLIO', title: 'Learning, made visible.', intro: 'Selected coursework repositories provide evidence of subjects and practice without publishing grades or private academic records.', items: {
      pp1: { title: 'Principles of Programming I · C++', description: 'Public lab repository with introductory C++ exercises and topic notes.' },
      pp2: { title: 'Principles of Programming II · Python', description: 'Public coursework repository covering Python foundations, databases and small application exercises.' },
    }, link: 'View coursework' },
    achievements: { label: '06 / ACHIEVEMENTS', title: 'Verified and non-grade.', statement: 'I share only verifiable, non-grade achievements. None are listed in this portfolio at present.' },
    interests: { label: '07 / INTERESTS', title: 'Curiosity across\nthe stack.', intro: 'Topics I want to understand more deeply and apply through practical work.', items: ['Artificial intelligence and machine learning', 'Backend engineering', 'Software architecture', 'Developer productivity and automation', 'Knowledge management with Obsidian and Second Brain'] },
    goals: { label: '08 / FUTURE DIRECTION', title: 'Build a strong\nengineering foundation.', intro: 'I want to develop into a capable software engineer by combining solid fundamentals with hands-on work.', items: ['Grow in backend development', 'Build a grounded AI/ML foundation', 'Practise modern software engineering and DevOps', 'Create practical, meaningful products'] },
    contact: { label: '09 / CONTACT', title: 'Connect through GitHub.', intro: 'For project or learning conversations, my public GitHub profile is the professional contact point.', action: 'Visit GitHub profile', privacy: 'Privacy: this site does not publish personal email, phone, address, grades or student documents.' },
    footer: { line: 'Learning by building, one step at a time.', rights: 'All rights reserved.', top: 'Back to top' },
    ui: { menu: 'Open navigation', close: 'Close navigation', navigation: 'Main navigation', mobileNavigation: 'Mobile navigation', language: 'Choose language', skip: 'Skip to main content', home: 'Myrzabek Satybaldinov — home', github: 'GitHub', technologies: 'Technologies' },
    metadata: { title: 'Myrzabek Satybaldinov — Software Engineering Student', description: 'Myrzabek Satybaldinov, second-year KBTU VT&PO student exploring software engineering, Python, C++, AI and practical technology.' },
  },
  ru: {
    nav: { home: 'Главная', about: 'Обо мне', education: 'Образование', skills: 'Навыки', projects: 'Проекты', learning: 'Обучение', achievements: 'Достижения', interests: 'Интересы', goals: 'Цели', contact: 'Контакты' },
    hero: { role: 'СТУДЕНТ ПРОГРАММНОЙ ИНЖЕНЕРИИ · KBTU · PYTHON, C++, ИИ И ТЕХНОЛОГИИ', title: 'Мырзабек\nСатыбалдинов', intro: 'Студент второго курса KBTU по направлению VT&PO. Перешёл от чистой математики к разработке программного обеспечения и практическим технологиям.', projects: 'К проектам', about: 'Обо мне', scroll: 'Листайте дальше', focus: 'СЕЙЧАС ИЗУЧАЮ' },
    about: { label: '01 / ОБО МНЕ', title: 'От математического\nмышления к практике.', paragraphs: ['Я учусь на втором курсе Казахско-Британского технического университета по направлению VT&PO, связанному с вычислительными системами и информационными технологиями. Раньше я изучал чистую математику, а затем сменил академический фокус на разработку ПО.', 'Мне интересен переход от точной идеи к работающей системе. На учебных заданиях и в самостоятельных репозиториях я практикую программирование, инженерный подход и прикладной ИИ.', 'Я использую системные подходы к управлению знаниями и изучаю Obsidian и концепцию Second Brain, чтобы связывать обучение и применять его на практике.'], focusTitle: 'Подход к обучению', focus: 'Укреплять базу, создавать небольшие работающие решения и улучшать их на основе проверки.' },
    education: { label: '02 / ОБРАЗОВАНИЕ', title: 'Путь от математики\nк программированию.', intro: 'Хронология образования. Даты и квалификации не указаны, потому что они не подтверждены.', items: {
      gymnasium: { institution: 'Гимназия № 36', grade: '1–10 классы', description: 'Обучение в школе по десятый класс.' },
      dostyq: { institution: 'Dostyq School', grade: '11 класс', description: 'Последний год школьного обучения.' },
      kbtu: { institution: 'Казахско-Британский технический университет (KBTU)', grade: 'Второй курс · VT&PO', description: 'Направление связано с вычислительными системами и информационными технологиями. Ранее академический фокус был на чистой математике.' },
    } },
    skills: { label: '03 / НАВЫКИ И ИЗУЧАЕМЫЕ ТЕМЫ', title: 'Инструменты и темы\nв развитии.', intro: 'Это области, которые я изучаю и исследую, а не шкала уровня или заявление о мастерстве.', groups: [
      { title: 'Языки программирования', items: ['Python', 'C++', 'TypeScript', 'JavaScript'] },
      { title: 'Фронтенд', items: ['React', 'Разработка интерфейсов'] },
      { title: 'Бэкенд и инженерия', items: ['Разработка серверной части', 'Программная инженерия', 'Архитектура ПО', 'DevOps'] },
      { title: 'ИИ и машинное обучение', items: ['Искусственный интеллект', 'Машинное обучение', 'Глубокое обучение', 'Оценка LLM'] },
      { title: 'Инструменты и системы знаний', items: ['Автоматизация', 'Инструменты разработчика', 'Obsidian', 'Second Brain'] },
    ], note: 'Текущий фокус · Курсовые задания, практика и самостоятельное обучение' },
    projects: { label: '04 / ПРОЕКТЫ И РЕПОЗИТОРИИ', title: 'Текущая работа\nи учебные задания.', intro: 'Описания основаны на публичных файлах репозиториев. Учебные репозитории показаны как свидетельство обучения, а не как завершённые продукты.', items: {
      adsPrep: { title: 'Подготовка по алгоритмам и структурам данных', description: 'Репозиторий подготовки KBTU в процессе работы. README описывает еженедельные заметки, реализации на C++ и упражнения по основным структурам данных и алгоритмам.' },
      pp2: { title: 'KBTU: Принципы программирования II — Python', description: 'Учебный репозиторий. В README перечислены Python, ООП, PostgreSQL и Pygame, а также задания Phonebook, Paint, Racer и Snake.' },
      aiSafety: { title: 'Учебные материалы по безопасности ИИ и оценке LLM', description: 'Еженедельные задания на Python по позиционным смещениям, дизайну оценки, доверительным интервалам, использованию инструментов и анализу ошибок.' },
      pp1: { title: 'KBTU: Принципы программирования I — C++', description: 'Репозиторий лабораторных и заданий. README перечисляет базовые темы C++: циклы, массивы, функции, STL, указатели, структуры и рекурсию.' },
    }, inProgress: 'В процессе', coursework: 'Учебный репозиторий', open: 'Открыть репозиторий' },
    learning: { label: '05 / ПОРТФОЛИО ОБУЧЕНИЯ', title: 'Показываю, чему учусь.', intro: 'Выбранные учебные репозитории показывают предметы и практику без публикации оценок и личных учебных документов.', items: {
      pp1: { title: 'Принципы программирования I · C++', description: 'Открытый репозиторий лабораторных работ с базовыми упражнениями и заметками по C++.' },
      pp2: { title: 'Принципы программирования II · Python', description: 'Открытый репозиторий заданий по основам Python, базам данных и небольшим прикладным упражнениям.' },
    }, link: 'Смотреть учебные работы' },
    achievements: { label: '06 / ДОСТИЖЕНИЯ', title: 'Только подтверждённые, без оценок.', statement: 'Я публикую только проверяемые достижения, не связанные с оценками. Сейчас в портфолио они не перечислены.' },
    interests: { label: '07 / ИНТЕРЕСЫ', title: 'Любознательность\nна разных уровнях.', intro: 'Темы, в которых я хочу глубже разобраться и применить знания на практике.', items: ['Искусственный интеллект и машинное обучение', 'Бэкенд-разработка', 'Архитектура программного обеспечения', 'Продуктивность разработчика и автоматизация', 'Управление знаниями: Obsidian и Second Brain'] },
    goals: { label: '08 / ДАЛЬНЕЙШИЙ ПУТЬ', title: 'Укреплять инженерную\nоснову.', intro: 'Я хочу стать сильным инженером-программистом, сочетая фундаментальные знания с практической работой.', items: ['Развиваться в бэкенд-разработке', 'Укреплять базу в ИИ и машинном обучении', 'Практиковать современные инженерные подходы и DevOps', 'Создавать полезные и осмысленные продукты'] },
    contact: { label: '09 / КОНТАКТЫ', title: 'Связаться через GitHub.', intro: 'Для общения о проектах и обучении можно написать мне через публичный профиль GitHub.', action: 'Открыть профиль GitHub', privacy: 'Приватность: сайт не публикует личную почту, телефон, адрес, оценки или студенческие документы.' },
    footer: { line: 'Учусь, создавая шаг за шагом.', rights: 'Все права защищены.', top: 'Наверх' },
    ui: { menu: 'Открыть навигацию', close: 'Закрыть навигацию', navigation: 'Основная навигация', mobileNavigation: 'Мобильная навигация', language: 'Выбрать язык', skip: 'Перейти к содержанию', home: 'Мырзабек Сатыбалдинов — главная', github: 'GitHub', technologies: 'Технологии' },
    metadata: { title: 'Мырзабек Сатыбалдинов — студент программной инженерии', description: 'Мырзабек Сатыбалдинов, студент второго курса KBTU, изучает программную инженерию, Python, C++, ИИ и практические технологии.' },
  },
  kk: {
    nav: { home: 'Басты бет', about: 'Мен туралы', education: 'Білім', skills: 'Дағдылар', projects: 'Жобалар', learning: 'Оқу', achievements: 'Жетістіктер', interests: 'Қызығушылықтар', goals: 'Мақсаттар', contact: 'Байланыс' },
    hero: { role: 'БАҒДАРЛАМАЛЫҚ ИНЖЕНЕРИЯ СТУДЕНТІ · KBTU · PYTHON, C++, ЖИ ЖӘНЕ ТЕХНОЛОГИЯ', title: 'Мырзабек\nСатыбалдинов', intro: 'KBTU-дың VT&PO бағыты бойынша екінші курс студентімін. Таза математикадан бағдарламалық инженерия мен практикалық технологияларға бет бұрдым.', projects: 'Жобаларды көру', about: 'Мен туралы', scroll: 'Төмен қарай өтіңіз', focus: 'ҚАЗІРГІ БАҒЫТЫМ' },
    about: { label: '01 / МЕН ТУРАЛЫ', title: 'Математикалық\nойлаудан тәжірибеге.', paragraphs: ['Қазақ-Британ техникалық университетінде VT&PO бағыты бойынша екінші курста оқимын. Бұл бағыт есептеу жүйелері мен ақпараттық технологияларға қатысты. Бұған дейін таза математиканы оқып, кейін оқу бағытымды бағдарламалық қамтама әзірлеуге ауыстырдым.', 'Нақты идеяның жұмыс істейтін жүйеге айналғаны маған қызық. Университет тапсырмалары мен жеке репозиторийлерде бағдарламалау, инженерия және қолданбалы ЖИ бағыттарын тәжірибеден өткіземін.', 'Білімімді жүйелі басқару тәсілдерін қолданамын, оқу мен тәжірибені байланыстыру үшін Obsidian және Second Brain ұғымдарын зерттеймін.'], focusTitle: 'Үйрену тәсілім', focus: 'Негізді нығайтып, шағын шешімдерді іске қосып, тексеру арқылы жетілдіру.' },
    education: { label: '02 / БІЛІМ', title: 'Математикадан\nбағдарламалауға дейін.', intro: 'Білім алу жолым хронологиялық ретпен берілген. Расталмағандықтан, жылдар мен біліктіліктер көрсетілмейді.', items: {
      gymnasium: { institution: '№36 гимназия', grade: '1–10 сыныптар', description: 'Мектептегі білім, оныншы сыныпқа дейін.' },
      dostyq: { institution: 'Dostyq School', grade: '11 сынып', description: 'Мектептің соңғы сыныбында оқыдым.' },
      kbtu: { institution: 'Қазақ-Британ техникалық университеті (KBTU)', grade: 'Екінші курс · VT&PO', description: 'Есептеу жүйелері мен ақпараттық технологияларға қатысты бағыт. Бұған дейінгі академиялық бағытым таза математика болды.' },
    } },
    skills: { label: '03 / ДАҒДЫЛАР МЕН ОҚУ БАҒЫТТАРЫ', title: 'Қазір дамытып\nжүрген тақырыптар.', intro: 'Бұлар — үйреніп, зерттеп жүрген салаларым; шеберлік деңгейінің көрсеткіші емес.', groups: [
      { title: 'Бағдарламалау тілдері', items: ['Python', 'C++', 'TypeScript', 'JavaScript'] },
      { title: 'Фронтенд', items: ['React', 'Фронтенд әзірлеу'] },
      { title: 'Бэкенд және инженерия', items: ['Бэкенд әзірлеу', 'Бағдарламалық инженерия', 'Бағдарламалық архитектура', 'DevOps'] },
      { title: 'ЖИ және машиналық оқыту', items: ['Жасанды интеллект', 'Машиналық оқыту', 'Терең оқыту', 'LLM бағалау'] },
      { title: 'Құралдар және білім жүйелері', items: ['Автоматтандыру', 'Әзірлеуші құралдары', 'Obsidian', 'Second Brain'] },
    ], note: 'Қазіргі назарым · Курстық жұмыс, тәжірибе және өз бетімше оқу' },
    projects: { label: '04 / ЖОБАЛАР МЕН РЕПОЗИТОРИЙЛЕР', title: 'Жалғасып жатқан жұмыс\nжәне оқу тапсырмалары.', intro: 'Сипаттамалар ашық репозиторий файлдарына сүйенеді. Курстық репозиторийлер дайын өнім ретінде емес, оқу барысының дәлелі ретінде көрсетіледі.', items: {
      adsPrep: { title: 'Алгоритмдер мен деректер құрылымына дайындық', description: 'KBTU курсына дайындыққа арналған, әлі жалғасып жатқан репозиторий. README-де апта сайынғы жазбалар, C++ тіліндегі іске асырулар және негізгі алгоритмдер мен деректер құрылымына арналған жаттығулар берілген.' },
      pp2: { title: 'KBTU: Бағдарламалау қағидалары II — Python', description: 'Курстық жұмыстар репозиторийі. README-де Python, объектіге бағытталған бағдарламалау, PostgreSQL, Pygame және Phonebook, Paint, Racer, Snake тапсырмалары берілген.' },
      aiSafety: { title: 'ЖИ қауіпсіздігі және LLM бағалау бойынша оқу жұмыстары', description: 'Python тіліндегі апталық тапсырмалар: позициялық ығысу, бағалау дизайны, сенімділік аралықтары, құралдарды қолдану және қателерді талдау.' },
      pp1: { title: 'KBTU: Бағдарламалау қағидалары I — C++', description: 'Зертханалық және практикалық жұмыстар репозиторийі. README-де циклдер, массивтер, функциялар, STL, көрсеткіштер, құрылымдар және рекурсия сияқты бастапқы тақырыптар аталған.' },
    }, inProgress: 'Жалғасуда', coursework: 'Курстық жұмыстар репозиторийі', open: 'Репозиторийді ашу' },
    learning: { label: '05 / ОҚУ ПОРТФОЛИОСЫ', title: 'Үйренгенімді көрсетемін.', intro: 'Таңдалған оқу репозиторийлері бағалар мен жеке оқу құжаттарын жарияламай, пәндер мен тәжірибені көрсетеді.', items: {
      pp1: { title: 'Бағдарламалау қағидалары I · C++', description: 'C++ тілінің бастапқы жаттығулары мен тақырып жазбалары бар ашық зертханалық жұмыстар репозиторийі.' },
      pp2: { title: 'Бағдарламалау қағидалары II · Python', description: 'Python негіздері, дерекқорлар және шағын қолданбалы тапсырмалары бар ашық курстық репозиторий.' },
    }, link: 'Оқу жұмыстарын көру' },
    achievements: { label: '06 / ЖЕТІСТІКТЕР', title: 'Расталған, бағасыз деректер.', statement: 'Мұнда тек бағаларға қатысы жоқ, тексеруге болатын жетістіктерді жариялаймын. Әзірше бұл портфолиода ондай дерек жоқ.' },
    interests: { label: '07 / ҚЫЗЫҒУШЫЛЫҚТАР', title: 'Стектің әр деңгейіне\nқызығамын.', intro: 'Тереңірек түсініп, практикалық жұмыста қолданғым келетін тақырыптар.', items: ['Жасанды интеллект және машиналық оқыту', 'Бэкенд инженериясы', 'Бағдарламалық архитектура', 'Әзірлеуші өнімділігі мен автоматтандыру', 'Obsidian және Second Brain арқылы білімді басқару'] },
    goals: { label: '08 / БОЛАШАҚ БАҒЫТЫ', title: 'Инженерлік негізді\nнығайту.', intro: 'Мықты бағдарламалық инженер болу үшін іргелі білім мен практикалық жұмысты ұштастырғым келеді.', items: ['Бэкенд әзірлеуді дамыту', 'ЖИ және машиналық оқыту негізін нығайту', 'Заманауи инженерлік тәсілдер мен DevOps тәжірибесі', 'Пайдалы әрі мәнді өнімдер жасау'] },
    contact: { label: '09 / БАЙЛАНЫС', title: 'GitHub арқылы хабарласу.', intro: 'Жоба немесе оқу туралы сөйлесу үшін ашық GitHub профиліме жазыңыз.', action: 'GitHub профилін ашу', privacy: 'Құпиялық: сайтта жеке электрондық пошта, телефон, мекенжай, бағалар немесе студенттік құжаттар жарияланбайды.' },
    footer: { line: 'Біртіндеп жасап, үйреніп келемін.', rights: 'Барлық құқықтар қорғалған.', top: 'Жоғарыға' },
    ui: { menu: 'Навигацияны ашу', close: 'Навигацияны жабу', navigation: 'Негізгі навигация', mobileNavigation: 'Мобильді навигация', language: 'Тілді таңдау', skip: 'Негізгі мазмұнға өту', home: 'Мырзабек Сатыбалдинов — басты бет', github: 'GitHub', technologies: 'Технологиялар' },
    metadata: { title: 'Мырзабек Сатыбалдинов — бағдарламалық инженерия студенті', description: 'KBTU-дың VT&PO бағыты бойынша екінші курс студенті Мырзабек Сатыбалдинов бағдарламалық инженерия, Python, C++, ЖИ және технологияларды зерттейді.' },
  },
} satisfies Record<Language, Translation>

export type Copy = Translation
export function getCopy(language: Language): Copy { return translations[language] }
export function isLanguage(value: string | null): value is Language { return languages.some((language) => language === value) }
