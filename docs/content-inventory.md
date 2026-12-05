# Content inventory

Content owner: Myrzabek Satybaldinov. This inventory distinguishes owner-supplied facts from public GitHub evidence and marks anything private or still awaiting confirmation. Interface copy lives in `src/i18n/index.ts`; factual IDs and outbound links live in `src/content.ts`.

## Published content by section

| Section/content | English (`en`) | Kazakh (`kk`) | Russian (`ru`) | Source / owner | Classification |
|---|---|---|---|---|---|
| Name and student identity | Myrzabek Satybaldinov; second-year KBTU student; VT&PO | Мырзабек Сатыбалдинов; KBTU екінші курс студенті; VT&PO | Мырзабек Сатыбалдинов; студент второго курса KBTU; VT&PO | User confirmation | Public, owner-approved |
| About and academic transition | Prior pure-mathematics study; current software-related direction | Таза математикадан бағдарламалық бағытқа ауысу | Переход от чистой математики к программной инженерии | User confirmation | Public, owner-approved |
| Education timeline | Gymnasium No. 36, grades 1–10; Dostyq School, grade 11; KBTU, year two, VT&PO | №36 гимназия, 1–10 сынып; Dostyq School, 11 сынып; KBTU, екінші курс, VT&PO | Гимназия № 36, 1–10 классы; Dostyq School, 11 класс; KBTU, второй курс, VT&PO | User confirmation; official school labels retained | Public, owner-approved; dates omitted |
| Skills and interests | Python, C++, TypeScript/JavaScript, React, backend, AI/ML, deep learning, DevOps, automation, Obsidian/Second Brain | Бағдарламалау тілдері, фронтенд, бэкенд, ЖИ/машиналық оқыту, құралдар және білім жүйелері | Языки программирования, фронтенд, бэкенд, ИИ/машинное обучение, инструменты и системы знаний | User confirmation | Public learning interests; no proficiency claims |
| Future direction | Backend, AI/ML, engineering foundations, practical products | Бэкенд, ЖИ/машиналық оқыту, инженерлік негіз, практикалық өнімдер | Бэкенд, ИИ/машинное обучение, инженерная база, практические продукты | User confirmation | Public goals |
| `ads-prep` | Ongoing KBTU algorithms/data-structures preparation; C++ notes and exercises | Localized description; repository slug unchanged | Localized description; repository slug unchanged | Public repository README and visible file structure, checked 2026-12-05 | Public repository evidence; in progress |
| `PP2-PYTHON` | KBTU Principles of Programming II coursework; Python/OOP/database and small exercise topics | Лабораторные и небольшие упражнения по Python, базам данных | Учебные задания по Python, базам данных и небольшим упражнениям | Public repository README, checked 2026-12-05 | Public coursework evidence; not a product claim |
| `AI-Safety-Course` | Weekly AI safety and LLM evaluation exercises; Python | Апталық оқу жұмыстары бойынша ЖИ қауіпсіздігі мен бағалау тақырыптары | Еженедельные учебные задания по безопасности ИИ и оценке LLM | Public repository file tree and weekly READMEs, checked 2026-12-05 | Public coursework evidence |
| `labs-pp1` | KBTU introductory C++ labs and topics | Бастапқы C++ тақырыптарына арналған зертханалық жұмыстар | Лабораторные работы по начальным темам C++ | Public repository README and visible lab folders, checked 2026-12-05 | Public coursework evidence |
| Achievements | No non-grade achievements listed; owner may provide verified facts later | Әзірге расталған бағасыз жетістіктер тізімделмеген | Пока проверяемые достижения без оценок не перечислены | No facts supplied; the user gave permission but no details | Public section states none are listed; no award claim |
| Contact | Public GitHub profile only | Ашық GitHub профилі | Публичный профиль GitHub | `https://github.com/sattaruly-myz` | Public professional link |

All project summaries are paraphrases, not copied full README text. Exact repository names and links remain as published on GitHub: [`ads-prep`](https://github.com/sattaruly-myz/ads-prep), [`PP2-PYTHON`](https://github.com/sattaruly-myz/PP2-PYTHON), [`AI-Safety-Course`](https://github.com/sattaruly-myz/AI-Safety-Course), [`labs-pp1`](https://github.com/sattaruly-myz/labs-pp1).

## Three-language section coverage

| Section/interface content | Dictionary key | `en` | `kk` | `ru` | Automated coverage |
|---|---|---|---|---|---|
| Home, identity and primary calls to action | `hero.*`, `nav.home` | Present | Present | Present | T09, T10, T13–T15 |
| About and academic transition | `about.*` | Present | Present | Present | T13, T14 |
| Education timeline and entry descriptions | `education.*` | Present | Present | Present | T03, T09, T10, T13 |
| Skill categories, topics and honest-status note | `skills.*` | Present | Present | Present | T13 |
| Project labels, statuses, descriptions and actions | `projects.*` | Present | Present | Present | T04, T13 |
| Learning portfolio and repository links | `learning.*` | Present | Present | Present | T05, T13 |
| Achievements disclosure | `achievements.*` | Present | Present | Present | T06, T13 |
| Interests and future goals | `interests.*`, `goals.*` | Present | Present | Present | T13 |
| Contact text and privacy statement | `contact.*` | Present | Present | Present | T06, T10, T13 |
| Header, mobile nav, language controls, skip link and technology labels | `ui.*` | Present | Present | Present | T08–T10, T13, T16, T17 |
| Footer and document metadata | `footer.*`, `metadata.*` | Present | Present | Present | T13, T15 |

The shared TypeScript shape prevents translation objects from diverging structurally. T13 compares the runtime key shapes and checks for empty strings; this does not replace human review of natural wording.

## Non-text assets and sources

| Asset | Source / license | Use |
|---|---|---|
| Lucide SVG icons through `lucide-react` | [`lucide-react` package metadata](https://github.com/lucide-icons/lucide/blob/main/LICENSE), ISC; package version 0.468.0 is locked in the project | Small decorative/functional icons, marked `aria-hidden` when adjacent text names the control |
| Portraits, photographs, certificates, logos | None used | No third-party or personal image rights are implicated |
| Fonts | System font stacks only | No remote font requests or third-party font downloads |

## Classification of personal information

| Class | Items |
|---|---|
| Public, approved | Name as supplied, KBTU year/direction, confirmed school chronology, stated interests/goals, public GitHub profile/repositories |
| Private, never publish without a separate explicit decision | Personal email, phone, home address, student ID, private documents, grades/GPA, login credentials |
| Omitted because not supplied or not verified | Education dates, degree award/graduation date, certificates, achievements, extracurricular activities, completed-subject list, employment, internship, client work, testimonials, project completion claims |

## Owner confirmation still needed

The user said “yes you can” when asked about publishing non-grade achievements, activities and completed subjects, but supplied no underlying facts. Permission alone is not a factual source. The public page therefore lists no achievements; the editable TODO list is in `src/content.ts`. Ask the owner for exact names and whether each may be public before adding them. The same rule applies to any future content.
