import { useEffect, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Github, Menu, X } from 'lucide-react'
import { educationIds, learningEvidence, profile, projects } from './content'
import { getCopy, isLanguage, languages, type Language } from './i18n'

type NavKey = 'home' | 'about' | 'education' | 'skills' | 'projects' | 'learning' | 'achievements' | 'interests' | 'goals' | 'contact'
const navKeys: NavKey[] = ['about', 'education', 'skills', 'projects', 'learning', 'achievements', 'interests', 'goals', 'contact']
const labels: Record<Language, string> = { kk: 'KZ', ru: 'RU', en: 'EN' }

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('portfolio-language')
      return isLanguage(stored) ? stored : 'en'
    } catch {
      return 'en'
    }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const copy = getCopy(language)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = copy.metadata.title
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) description.content = copy.metadata.description
    try {
      localStorage.setItem('portfolio-language', language)
    } catch {
      // Continue using in-memory language selection when storage is unavailable.
    }
  }, [copy.metadata.description, copy.metadata.title, language])

  const links = navKeys.map((key) => (
    <a key={key} href={`#${key}`} onClick={() => setMenuOpen(false)}>{copy.nav[key]}</a>
  ))

  return <>
    <a className="skip-link" href="#main">{copy.ui.skip}</a>
    <header className="site-header">
      <a className="brand" href="#home" aria-label={copy.ui.home}>
        <span className="brand-mark" aria-hidden="true">MS</span>
        <span className="brand-name">{profile.name}</span>
      </a>
      <nav className="desktop-nav" aria-label={copy.ui.navigation}>
        {links}
      </nav>
      <div className="header-tools">
        <div className="language-switch" role="group" aria-label={copy.ui.language}>
          {languages.map((item) => <button key={item} type="button" lang={item} aria-pressed={language === item} onClick={() => setLanguage(item)}>{labels[item]}</button>)}
        </div>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? copy.ui.close : copy.ui.menu} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label={copy.ui.mobileNavigation} hidden={!menuOpen}>{links}</nav>
    </header>

    <main id="main">
      <section className="hero page-shell" id="home" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-rule" />{copy.hero.role}</p>
            <h1 id="hero-title">{copy.hero.title}</h1>
            <p className="hero-intro">{copy.hero.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">{copy.hero.projects}<ArrowDownRight size={16} aria-hidden="true" /></a>
              <a className="button button-outline" href="#about">{copy.hero.about}</a>
            </div>
          </div>
          <aside className="hero-card" aria-label={copy.hero.focus}>
            <div className="hero-card-top"><span>MS / 02</span><span className="status-dot" /></div>
            <div className="hero-card-name" aria-hidden="true">M<span>.</span>S</div>
            <div className="hero-card-bottom"><span>{copy.hero.focus}</span><span>{profile.universityShort} · {profile.direction}</span></div>
          </aside>
        </div>
        <div className="hero-footnote"><span>{copy.education.items.kbtu.institution}</span><a href="#about"><ArrowDown size={14} aria-hidden="true" />{copy.hero.scroll}</a><span>{profile.yearOfStudy} / 04</span></div>
      </section>

      <section className="about section-shell section-space" id="about" aria-labelledby="about-title">
        <SectionLabel>{copy.about.label}</SectionLabel>
        <div className="two-column about-layout">
          <h2 id="about-title">{copy.about.title}</h2>
          <div className="body-copy">
            {copy.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="focus-note"><span className="focus-symbol" aria-hidden="true">↗</span><div><strong>{copy.about.focusTitle}</strong><p>{copy.about.focus}</p></div></div>
          </div>
        </div>
      </section>

      <section className="education section-shell section-space" id="education" aria-labelledby="education-title">
        <SectionLabel>{copy.education.label}</SectionLabel>
        <div className="section-heading"><h2 id="education-title">{copy.education.title}</h2><p>{copy.education.intro}</p></div>
        <ol className="education-timeline">
          {educationIds.map((id, index) => <li className="education-entry" key={id}>
            <span className="timeline-index">0{index + 1}</span>
            <div className="education-copy"><h3>{copy.education.items[id].institution}</h3><p>{copy.education.items[id].description}</p></div>
            <span className="education-grade">{copy.education.items[id].grade}</span>
          </li>)}
        </ol>
      </section>

      <section className="skills section-shell section-space" id="skills" aria-labelledby="skills-title">
        <SectionLabel>{copy.skills.label}</SectionLabel>
        <div className="section-heading"><h2 id="skills-title">{copy.skills.title}</h2><p>{copy.skills.intro}</p></div>
        <div className="skill-grid">
          {copy.skills.groups.map((group, index) => <article className="skill-group" key={group.title}>
            <span className="skill-number">0{index + 1}</span><h3>{group.title}</h3>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>)}
        </div>
        <p className="skill-note"><span className="status-dot" />{copy.skills.note}</p>
      </section>

      <section className="projects section-shell section-space" id="projects" aria-labelledby="projects-title">
        <SectionLabel>{copy.projects.label}</SectionLabel>
        <div className="section-heading"><h2 id="projects-title">{copy.projects.title}</h2><p>{copy.projects.intro}</p></div>
        <div className="project-grid">
          {projects.map((project, index) => <article className="project-card" key={project.id}>
            <div className="project-card-head"><span>{copy.projects[project.status]} · 0{index + 1}</span><a href={project.href} target="_blank" rel="noreferrer" aria-label={`${copy.projects.open}: ${project.repository}`}><ArrowUpRight size={17} aria-hidden="true" /></a></div>
            <div className="project-card-main"><p className="repo-name">{project.repository}</p><h3>{copy.projects.items[project.id].title}</h3><p className="project-description">{copy.projects.items[project.id].description}</p></div>
            <ul className="tag-list" aria-label={copy.ui.technologies}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
            <a className="project-link" href={project.href} target="_blank" rel="noreferrer">{copy.projects.open}<ArrowRight size={15} aria-hidden="true" /></a>
          </article>)}
        </div>
      </section>

      <section className="learning section-shell section-space" id="learning" aria-labelledby="learning-title">
        <SectionLabel>{copy.learning.label}</SectionLabel>
        <div className="section-heading"><h2 id="learning-title">{copy.learning.title}</h2><p>{copy.learning.intro}</p></div>
        <div className="learning-list">
          {learningEvidence.map((item, index) => <a className="learning-row" href={item.href} target="_blank" rel="noreferrer" key={item.id}>
            <span className="timeline-index">0{index + 1}</span><span className="learning-copy"><strong>{copy.learning.items[item.id].title}</strong><small>{copy.learning.items[item.id].description}</small></span><span className="learning-link">{copy.learning.link}<ArrowUpRight size={16} aria-hidden="true" /></span>
          </a>)}
        </div>
      </section>

      <section className="achievements section-shell section-space" id="achievements" aria-labelledby="achievements-title">
        <SectionLabel>{copy.achievements.label}</SectionLabel>
        <div className="achievement-panel"><h2 id="achievements-title">{copy.achievements.title}</h2><p>{copy.achievements.statement}</p><span className="achievement-mark" aria-hidden="true">✓</span></div>
      </section>

      <section className="interests section-shell section-space" id="interests" aria-labelledby="interests-title">
        <SectionLabel>{copy.interests.label}</SectionLabel>
        <div className="section-heading"><h2 id="interests-title">{copy.interests.title}</h2><p>{copy.interests.intro}</p></div>
        <ul className="interest-list">{copy.interests.items.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}<ArrowUpRight size={15} aria-hidden="true" /></li>)}</ul>
      </section>

      <section className="goals section-shell section-space" id="goals" aria-labelledby="goals-title">
        <SectionLabel>{copy.goals.label}</SectionLabel>
        <div className="goal-layout"><div><h2 id="goals-title">{copy.goals.title}</h2><p>{copy.goals.intro}</p></div><ul>{copy.goals.items.map((item) => <li key={item}><span className="status-dot" />{item}</li>)}</ul></div>
      </section>

      <section className="contact section-shell section-space" id="contact" aria-labelledby="contact-title">
        <SectionLabel>{copy.contact.label}</SectionLabel>
        <div className="contact-panel"><div><h2 id="contact-title">{copy.contact.title}</h2><p>{copy.contact.intro}</p></div><div className="contact-action"><a className="button button-primary" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" />{copy.contact.action}<ArrowUpRight size={16} aria-hidden="true" /></a><small>{copy.contact.privacy}</small></div></div>
      </section>
    </main>

    <footer className="site-footer page-shell"><a className="brand footer-brand" href="#home" aria-label={copy.ui.home}><span className="brand-mark" aria-hidden="true">MS</span><span className="brand-name">{profile.name}</span></a><p>{copy.footer.line}<br />© {profile.year} {profile.name}. {copy.footer.rights}</p><a className="footer-top" href="#home">{copy.footer.top}<ArrowDown size={14} aria-hidden="true" /></a></footer>
  </>
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="section-label"><span className="section-label-rule" />{children}</p>
}
