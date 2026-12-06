# Content inventory

Content owner: Myrzabek Satybaldinov. This inventory distinguishes owner-supplied facts from public GitHub evidence and marks anything private or still awaiting confirmation. Interface copy lives in `src/i18n/index.ts`; factual IDs and outbound links live in `src/content.ts`.

## Published content by section

| Section/content | English (`en`) | Kazakh (`kk`) | Russian (`ru`) | Source / owner | Classification |
|---|---|---|---|---|---|
| Name and student identity | Myrzabek Satybaldinov; second-year KBTU student in Computer Systems and Software (CSS / VT&PO) | Мырзабек Сатыбалдинов; KBTU-дың Computer Systems and Software бағыты бойынша екінші курс студенті | Мырзабек Сатыбалдинов; студент второго курса KBTU по направлению Computer Systems and Software | Final owner-provided brief, 2026-12-06 | Public, owner-approved |
| About and academic transition | Pure mathematics and KBTU MCM background; intentional transition to CSS / VT&PO | Математикаға сүйенген MCM бағыты; CSS / VT&PO бағытына саналы ауысу | Математическая база и обучение на MCM в KBTU; осознанный переход к CSS / VT&PO | Final owner-provided brief | Public, owner-approved |
| Education timeline | Gymnasium No. 36, grades 1–10; Dostyq School, grade 11; KBTU MCM, first year (2025–2026); KBTU CSS / VT&PO, second year (2026–present) | № 36 гимназия, 1–10 сынып; Dostyq School, 11 сынып; KBTU MCM, бірінші курс (2025–2026); KBTU CSS / VT&PO, екінші курс (2026 жылдан бері) | Гимназия № 36, 1–10 классы; Dostyq School, 11 класс; KBTU MCM, первый курс (2025–2026); KBTU CSS / VT&PO, второй курс (с 2026 года) | Final owner-provided brief; school names retained | Public, owner-approved; dates supplied by owner |
| Skills and interests | Practised: C++, Python, Git, GitHub, VS Code, Pygame, Desmos, Obsidian; current study and future interests are separate; React/TypeScript/Vite appear only as portfolio implementation | Қолданған құралдар, қазір оқып жүрген және зерттегісі келетін бағыттар бөлек; React/TypeScript/Vite тек осы сайтқа қолданылған | Использованные инструменты, текущая учёба и будущие интересы разведены; React/TypeScript/Vite указаны только как технологии этого сайта | Final owner-provided brief plus actual portfolio source | Public learning interests; no proficiency claims |
| Future direction | Backend, AI/ML, engineering foundations, practical products | Бэкенд, ЖИ/машиналық оқыту, инженерлік негіз, практикалық өнімдер | Бэкенд, ИИ/машинное обучение, инженерная база, практические продукты | User confirmation | Public goals |
| `personal-portfolio` | Multilingual static portfolio for the KBTU TSIS #01 assignment | Үш тілдегі KBTU TSIS #01 портфолио сайты | Трёхъязычное портфолио для задания KBTU TSIS #01 | Current repository source and final owner-provided brief | Public project; current local revision is not yet deployed |
| `ads-prep` | Ongoing KBTU algorithms/data-structures preparation; C++ notes and exercises | Localized description; repository slug unchanged | Localized description; repository slug unchanged | Public repository README and visible file structure, checked 2026-12-05 | Public repository evidence; in progress |
| `PP2-PYTHON` | KBTU Principles of Programming II coursework; Python/OOP/database and small exercise topics | Лабораторные и небольшие упражнения по Python, базам данных | Учебные задания по Python, базам данных и небольшим упражнениям | Public repository README, checked 2026-12-05 | Public coursework evidence; not a product claim |
| `AI-Safety-Course` | Weekly AI safety and LLM evaluation exercises; Python | Апталық оқу жұмыстары бойынша ЖИ қауіпсіздігі мен бағалау тақырыптары | Еженедельные учебные задания по безопасности ИИ и оценке LLM | Public repository file tree and weekly READMEs, checked 2026-12-05 | Public coursework evidence |
| `labs-pp1` | KBTU introductory C++ labs and topics | Бастапқы C++ тақырыптарына арналған зертханалық жұмыстар | Лабораторные работы по начальным темам C++ | Public repository README and visible lab folders, checked 2026-12-05 | Public coursework evidence |
| Desmos mathematical portrait | Owner-described portrait built with equations, functions and inequalities; no public preview URL supplied | Теңдеулер, функциялар мен теңсіздіктер арқылы жасалған портрет; график сілтемесі берілмеген | Портрет из уравнений, функций и неравенств; публичной ссылки на график нет | Final owner-provided brief | Owner-described project; no link or fabricated preview |
| Achievements | KBTU state educational grant; advanced through Narxoz University Olympiad rounds; selected for Monoid Technical AI Safety & LLM Evaluation course | KBTU мемлекеттік білім гранты; Narxoz олимпиадасының бірнеше кезеңінен өтті; Monoid курсына конкурспен қабылданды | Государственный грант KBTU; прошёл несколько этапов олимпиады Narxoz; отобран на курс Monoid | Final owner-provided brief, 2026-12-06 | Public, cautiously worded; no win or course-completion claim |
| Contact | Public email, Telegram handle and GitHub profile | Ашық электрондық пошта, Telegram және GitHub профилі | Публичные электронная почта, Telegram и профиль GitHub | Explicit final owner-provided contact details | Public professional contacts, owner-approved |

Repository summaries are paraphrases, not copied full README text. Links are [`personal-portfolio`](https://github.com/sattaruly-myz/personal-portfolio), [`ads-prep`](https://github.com/sattaruly-myz/ads-prep), [`PP2-PYTHON`](https://github.com/sattaruly-myz/PP2-PYTHON), [`AI-Safety-Course`](https://github.com/sattaruly-myz/AI-Safety-Course), and [`labs-pp1`](https://github.com/sattaruly-myz/labs-pp1). No public Desmos URL was supplied.

## Three-language section coverage

| Section/interface content | Dictionary key | `en` | `kk` | `ru` | Automated coverage |
|---|---|---|---|---|---|
| Home, identity, portrait alt text and primary calls to action | `hero.*`, `images.heroAlt`, `nav.home` | Present | Present | Present | T09, T10, T13–T15, T22 |
| About and academic transition | `about.*` | Present | Present | Present | T13, T14 |
| Education timeline and entry descriptions | `education.*` | Present | Present | Present | T03, T09, T10, T13 |
| Skill categories, topics and separate Built With note | `skills.*` | Present | Present | Present | T13, T23 |
| Project labels, statuses, descriptions and actions | `projects.*` | Present | Present | Present | T04, T13 |
| Learning portfolio, workflow and repository links | `learning.*` | Present | Present | Present | T05, T13 |
| Achievements disclosure | `achievements.*` | Present | Present | Present | T06, T13 |
| Interests and future goals | `interests.*`, `goals.*` | Present | Present | Present | T13 |
| Contact labels and privacy statement | `contact.*` | Present | Present | Present | T06, T10, T13 |
| Header, mobile nav, language controls, skip link and technology labels | `ui.*` | Present | Present | Present | T08–T10, T13, T16, T17 |
| Footer, page metadata and social metadata | `footer.*`, `metadata.*` | Present | Present | Present | T13, T15 |

The shared TypeScript shape prevents translation objects from diverging structurally. T13 compares the runtime key shapes and checks for empty strings; this does not replace human review of natural wording.

## Non-text assets and sources

| Asset | Source / license | Use |
|---|---|---|
| Lucide SVG icons through `lucide-react` | [`lucide-react` package metadata](https://github.com/lucide-icons/lucide/blob/main/LICENSE), ISC; package version 0.468.0 is locked in the project | Small decorative/functional icons, marked `aria-hidden` when adjacent text names the control |
| Main photograph | Owner-provided (2560 × 1920); `public/assets/myrzabek-outdoors.jpg` | Hero portrait with translated alt text and responsive crop |
| Secondary photograph | Owner-provided (640 × 640); `public/assets/myrzabek-portrait.jpg` | Interests section with translated alt text |
| Certificates and logos | None used | No third-party marks or unprovided certificates added |
| Fonts | System font stacks only | No remote font requests or third-party font downloads |

## Classification of personal information

| Class | Items |
|---|---|
| Public, approved | Name, education history and years, three conservatively worded milestones, stated interests/goals, supplied photographs, explicitly supplied email/Telegram and public GitHub profile/repositories |
| Private, not included | Phone, home address, student ID, private documents, grades/GPA, login credentials |
| Omitted because not supplied or not verified | Degree award/graduation date, certificates, completed-subject list, employment, completed internship, testimonials, coursework completion claims, Desmos graph URL or preview |

## Owner confirmation still needed

The earlier “yes you can” reply gave permission but did not provide facts. The final owner-provided brief on 2026-12-06 supplied education years, three milestone descriptions, two photographs and public contact details; only those facts are used. The separate Markdown profile mentioned in that brief was not attached, so nothing has been inferred from it. A public Desmos URL or image preview remains unavailable and is not fabricated.
