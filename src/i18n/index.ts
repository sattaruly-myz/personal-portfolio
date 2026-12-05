export const languages = ['kk', 'ru', 'en'] as const
export type Language = (typeof languages)[number]

const translations = {
  en: {
    nav: { about: 'About', learning: 'Learning', projects: 'Projects', contact: 'Contact' },
    hero: { eyebrow: 'SOFTWARE ENGINEERING STUDENT · ALMATY, KZ', title: 'Curious by nature.\nBuilding with purpose.', intro: 'I’m Sattar, a KBTU student exploring the ideas and tools behind thoughtful software.', ctaProjects: 'Explore projects', ctaAbout: 'A little about me', scroll: 'Scroll to explore', available: 'Currently learning' },
    about: { number: '01 / ABOUT', title: 'A mind for systems,\nan eye for possibility.', p1: 'I’m a student at Kazakh-British Technical University, drawn to the way programming turns clear thinking into useful things.', p2: 'My interests span software development, mathematics and artificial intelligence. I’m building a foundation one experiment, question and small project at a time.', card: 'A work in progress', cardText: 'Learning is the work. This portfolio grows as I do.' },
    learning: { number: '02 / LEARNING', title: 'Following the questions.', intro: 'A snapshot of the subjects I’m spending time with. No rankings, just an honest map of what I’m exploring.', items: ['Programming & problem solving', 'Mathematical thinking', 'Artificial intelligence', 'Software engineering practices'], note: 'The best next step starts with a good question.' },
    projects: { number: '03 / SELECTED WORK', title: 'Small steps,\nreal practice.', intro: 'A selection of public repositories from my GitHub. Visit each repository for its source, README and current status.', link: 'View source', all: 'More on GitHub', empty: 'No projects to show yet.' },
    projectNote: 'Public repository · Details in README',
    interests: { number: '04 / OUTSIDE THE EDITOR', title: 'More than code.', text: 'I’m also interested in how ideas connect across disciplines. This space will fill in as I find the right words for the things I enjoy beyond coursework.' },
    goals: { number: '05 / WHAT’S NEXT', title: 'Keep learning.\nMake useful things.', text: 'My goal is to grow into a thoughtful software engineer by strengthening fundamentals, trying new ideas and sharing what I learn along the way.' },
    contact: { number: '06 / SAY HELLO', title: 'Open to good\nconversations.', text: 'Want to talk about code, learning or a project? Find me on GitHub.', button: 'Visit my GitHub', label: 'GitHub profile', note: 'No contact form: messages go directly to the public profile.' },
    footer: { line: 'Made with curiosity in Almaty.', top: 'Back to top', rights: 'All rights reserved.' },
    menu: 'Open navigation', close: 'Close navigation', navigation: 'Main navigation', mobileNavigation: 'Mobile navigation', home: 'Sattar Uly — home', metaDescription: 'The personal portfolio of a KBTU student exploring software engineering, mathematics and AI.', language: 'Choose language', skip: 'Skip to content', location: 'Almaty, Kazakhstan', university: 'Kazakh-British Technical University', github: 'GitHub', repository: 'Repository', cardIndex: 'PROJECT',
  },
  ru: {
    nav: { about: 'Обо мне', learning: 'Обучение', projects: 'Проекты', contact: 'Контакты' },
    hero: { eyebrow: 'СТУДЕНТ ПРОГРАММНОЙ ИНЖЕНЕРИИ · АЛМАТЫ, КЗ', title: 'Любознательность — в основе.\nСоздаю с целью.', intro: 'Я Саттар, студент KBTU. Изучаю идеи и инструменты, которые помогают создавать продуманное программное обеспечение.', ctaProjects: 'Посмотреть проекты', ctaAbout: 'Немного обо мне', scroll: 'Листайте дальше', available: 'Сейчас изучаю' },
    about: { number: '01 / ОБО МНЕ', title: 'Системное мышление,\nвзгляд в будущее.', p1: 'Я учусь в Казахско-Британском техническом университете. Меня привлекает то, как программирование превращает ясные идеи в полезные вещи.', p2: 'Мне интересны разработка программного обеспечения, математика и искусственный интеллект. Я постепенно укрепляю базу через эксперименты, вопросы и небольшие проекты.', card: 'В процессе', cardText: 'Учёба — это работа. Портфолио будет расти вместе со мной.' },
    learning: { number: '02 / ОБУЧЕНИЕ', title: 'Следую за вопросами.', intro: 'Краткий обзор тем, которым я уделяю время. Без рейтингов — только честная карта моих интересов.', items: ['Программирование и решение задач', 'Математическое мышление', 'Искусственный интеллект', 'Практики разработки ПО'], note: 'Хороший следующий шаг начинается с хорошего вопроса.' },
    projects: { number: '03 / ИЗБРАННЫЕ РАБОТЫ', title: 'Небольшие шаги,\nреальная практика.', intro: 'Несколько открытых репозиториев с моего GitHub. В каждом репозитории доступны исходный код, README и актуальный статус.', link: 'Открыть код', all: 'Больше на GitHub', empty: 'Пока нет проектов.' },
    projectNote: 'Открытый репозиторий · Подробности в README',
    interests: { number: '04 / ВНЕ РЕДАКТОРА', title: 'Не только код.', text: 'Мне также интересно, как идеи пересекаются между разными дисциплинами. Позже я добавлю сюда занятия вне учёбы, когда найду для них подходящие слова.' },
    goals: { number: '05 / ДАЛЬШЕ', title: 'Продолжать учиться.\nСоздавать полезное.', text: 'Я хочу стать вдумчивым инженером-программистом: укреплять базу, пробовать новые идеи и делиться тем, чему научился.' },
    contact: { number: '06 / НА СВЯЗИ', title: 'Открыт к хорошему\nразговору.', text: 'Хотите обсудить код, обучение или проект? Найдите меня на GitHub.', button: 'Открыть GitHub', label: 'Профиль GitHub', note: 'Формы обратной связи нет: сообщения направляются в публичный профиль.' },
    footer: { line: 'С любознательностью, из Алматы.', top: 'Наверх', rights: 'Все права защищены.' },
    menu: 'Открыть навигацию', close: 'Закрыть навигацию', navigation: 'Основная навигация', mobileNavigation: 'Мобильная навигация', home: 'Саттар Улы — главная', metaDescription: 'Портфолио студента KBTU, изучающего программную инженерию, математику и искусственный интеллект.', language: 'Выбрать язык', skip: 'Перейти к содержанию', location: 'Алматы, Казахстан', university: 'Казахско-Британский технический университет', github: 'GitHub', repository: 'Репозиторий', cardIndex: 'ПРОЕКТ',
  },
  kk: {
    nav: { about: 'Мен туралы', learning: 'Оқу', projects: 'Жобалар', contact: 'Байланыс' },
    hero: { eyebrow: 'БАҒДАРЛАМАЛЫҚ ИНЖЕНЕРИЯ СТУДЕНТІ · АЛМАТЫ, ҚЗ', title: 'Ізденімпаздық — негізім.\nМақсатпен жасаймын.', intro: 'Мен Саттармын, KBTU студентімін. Ойластырылған бағдарламалық қамтама жасауға көмектесетін идеялар мен құралдарды зерттеймін.', ctaProjects: 'Жобаларды көру', ctaAbout: 'Мен туралы қысқаша', scroll: 'Төмен қарай өтіңіз', available: 'Қазір үйреніп жүрмін' },
    about: { number: '01 / МЕН ТУРАЛЫ', title: 'Жүйелі ойлау,\nжаңа мүмкіндіктер.', p1: 'Мен Қазақ-Британ техникалық университетінде оқимын. Бағдарламалау арқылы нақты ойдың пайдалы дүние жасағаны маған қызық.', p2: 'Бағдарламалық қамтама әзірлеу, математика және жасанды интеллект салаларына қызығамын. Тәжірибе, сұрақ және шағын жобалар арқылы білімімді біртіндеп жетілдіремін.', card: 'Даму үстінде', cardText: 'Оқу — күнделікті жұмысым. Бұл портфолио да менімен бірге өседі.' },
    learning: { number: '02 / ОҚУ', title: 'Сұрақтардың соңынан.', intro: 'Уақытымды бөліп жүрген тақырыптар. Рейтинг емес, зерттеп жүрген салаларымның шынайы көрінісі.', items: ['Бағдарламалау және есеп шығару', 'Математикалық ойлау', 'Жасанды интеллект', 'Бағдарламалық қамтама әзірлеу тәсілдері'], note: 'Келесі жақсы қадам жақсы сұрақтан басталады.' },
    projects: { number: '03 / ТАҢДАЛҒАН ЖҰМЫСТАР', title: 'Шағын қадамдар,\nнақты тәжірибе.', intro: 'GitHub-тағы ашық репозиторийлерімнің таңдауы. Бастапқы кодты, README мен қазіргі күйін әр репозиторийден көре аласыз.', link: 'Бастапқы код', all: 'GitHub-тағы басқалары', empty: 'Әзірге көрсететін жоба жоқ.' },
    projectNote: 'Ашық репозиторий · Толық ақпарат README ішінде',
    interests: { number: '04 / КОДТАН ТЫС', title: 'Кодпен шектелмеймін.', text: 'Әртүрлі салалардағы идеялардың байланысы да маған қызық. Оқудан тыс ұнататын істерімді осы жерге кейін толықтырамын.' },
    goals: { number: '05 / АЛДАҒЫ МАҚСАТ', title: 'Үйренуді жалғастыру.\nПайдалы дүние жасау.', text: 'Негізгі білімді жетілдіріп, жаңа идеяларды сынап, үйренгенімді бөлісу арқылы саналы бағдарламалық инженер болуға ұмтыламын.' },
    contact: { number: '06 / БАЙЛАНЫС', title: 'Жақсы әңгімеге\nәрқашан дайынмын.', text: 'Код, оқу немесе жоба туралы сөйлескіңіз келе ме? Мені GitHub-тан табыңыз.', button: 'GitHub-қа өту', label: 'GitHub профилі', note: 'Байланыс формасы жоқ: хабарламалар ашық профильге жіберіледі.' },
    footer: { line: 'Алматыдан ізденімпаздықпен жасалды.', top: 'Жоғарыға', rights: 'Барлық құқықтар қорғалған.' },
    menu: 'Навигацияны ашу', close: 'Навигацияны жабу', navigation: 'Негізгі навигация', mobileNavigation: 'Мобильді навигация', home: 'Саттар Ұлы — басты бет', metaDescription: 'Бағдарламалық инженерияны, математиканы және жасанды интеллектіні зерттейтін KBTU студентінің портфолиосы.', language: 'Тілді таңдау', skip: 'Мазмұнға өту', location: 'Алматы, Қазақстан', university: 'Қазақ-Британ техникалық университеті', github: 'GitHub', repository: 'Репозиторий', cardIndex: 'ЖОБА',
  },
} as const

export type Copy = (typeof translations)[Language]
export function getCopy(language: Language): Copy { return translations[language] }
export function isLanguage(value: string | null): value is Language { return languages.some((language) => language === value) }
