import { useEffect, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Github, Menu, X } from 'lucide-react'
import { profile } from './content'
import { getCopy, isLanguage, languages, type Language } from './i18n'

const navKeys = ['about', 'learning', 'projects', 'contact'] as const
const languageLabels: Record<Language, string> = { kk: 'KZ', ru: 'RU', en: 'EN' }

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try { const saved = localStorage.getItem('portfolio-language'); return isLanguage(saved) ? saved : 'en' } catch { return 'en' }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const copy = getCopy(language)

  useEffect(() => {
    document.documentElement.lang = language
    const titles: Record<Language, string> = { en: 'Sattar Uly — Portfolio', ru: 'Саттар Улы — Портфолио', kk: 'Саттар Ұлы — Портфолио' }
    document.title = titles[language]
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) description.content = getCopy(language).metaDescription
    try { localStorage.setItem('portfolio-language', language) } catch { /* Storage can be unavailable in private contexts. */ }
  }, [language])

  const nav = <>
    {navKeys.map((key) => <a key={key} href={`#${key}`} onClick={() => setMenuOpen(false)}>{copy.nav[key]}</a>)}
  </>

  return <>
    <a className="skip-link" href="#main">{copy.skip}</a>
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label={copy.home}>S<span>.</span>U<span className="wordmark-dot">/</span></a>
      <nav className="desktop-nav" aria-label={copy.navigation}>{nav}</nav>
      <div className="header-actions">
        <div className="language-switch" role="group" aria-label={copy.language}>
          {languages.map((item) => <button key={item} type="button" lang={item} aria-pressed={language === item} onClick={() => setLanguage(item)}>{languageLabels[item]}</button>)}
        </div>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? copy.close : copy.menu} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label={copy.mobileNavigation}>{nav}</nav>}
    </header>

    <main id="main">
      <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" />{copy.hero.eyebrow}</p>
            <h1 id="hero-title">{copy.hero.title}</h1>
            <p className="hero-intro">{copy.hero.intro}</p>
            <div className="hero-ctas"><a className="button button-primary" href="#projects">{copy.hero.ctaProjects}<ArrowDownRight size={17} /></a><a className="button button-quiet" href="#about">{copy.hero.ctaAbout}</a></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="hero-monogram">SU<span>.</span></div><span className="hero-coordinate">43° 14′ N<br />76° 57′ E</span><span className="hero-index">01 — 06</span>
          </div>
        </div>
        <div className="hero-bottom"><span>{copy.location}</span><a href="#about"><ArrowDown size={15} />{copy.hero.scroll}</a><span>{copy.hero.available} <i>●</i></span></div>
      </section>

      <section className="about section-wrap section-pad" id="about" aria-labelledby="about-title">
        <SectionLabel>{copy.about.number}</SectionLabel>
        <div className="about-grid"><div><h2 id="about-title">{copy.about.title}</h2></div><div className="about-body"><p>{copy.about.p1}</p><p>{copy.about.p2}</p><div className="about-note"><span>✳</span><div><strong>{copy.about.card}</strong><p>{copy.about.cardText}</p></div></div></div></div>
        <div className="institution-line"><span className="institution-mark">K</span><div><strong>{copy.university}</strong><small>{copy.location}</small></div><ArrowUpRight size={17} /></div>
      </section>

      <section className="learning section-wrap section-pad" id="learning" aria-labelledby="learning-title">
        <SectionLabel>{copy.learning.number}</SectionLabel><div className="section-heading"><h2 id="learning-title">{copy.learning.title}</h2><p>{copy.learning.intro}</p></div>
        <div className="learning-layout"><div className="learning-list">{copy.learning.items.map((item, index) => <div className="learning-item" key={item}><span>0{index + 1}</span><strong>{item}</strong><ArrowUpRight size={17} /></div>)}</div><aside className="learning-aside"><span className="asterisk">✳</span><p>{copy.learning.note}</p><div className="aside-rule" /></aside></div>
      </section>

      <section className="projects section-wrap section-pad" id="projects" aria-labelledby="projects-title">
        <SectionLabel>{copy.projects.number}</SectionLabel><div className="section-heading projects-heading"><h2 id="projects-title">{copy.projects.title}</h2><p>{copy.projects.intro}</p></div>
        <div className="project-grid">{profile.repos.map((repo, index) => <a className={`project-card project-card-${index + 1}`} href={`${profile.github}/${repo}`} key={repo} target="_blank" rel="noreferrer"><div className="project-meta"><span>{copy.cardIndex} / 0{index + 1}</span><ArrowUpRight size={18} /></div><div className="project-title"><h3>{repo}</h3><p>{copy.projectNote}</p></div><div className="project-bottom"><span>{copy.repository}</span><span className="project-arrow"><ArrowRight size={17} /></span></div></a>)}</div>
        <a className="text-link github-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} />{copy.projects.all}<ArrowUpRight size={15} /></a>
      </section>

      <section className="interests section-wrap section-pad" aria-labelledby="interests-title"><SectionLabel>{copy.interests.number}</SectionLabel><div className="interests-grid"><h2 id="interests-title">{copy.interests.title}</h2><p>{copy.interests.text}</p></div><div className="interest-stamps"><span>01 / CURIOSITY</span><span>02 / PRACTICE</span><span>03 / PROGRESS</span></div></section>

      <section className="goals section-wrap section-pad" aria-labelledby="goals-title"><SectionLabel>{copy.goals.number}</SectionLabel><div className="goals-panel"><div><h2 id="goals-title">{copy.goals.title}</h2><p>{copy.goals.text}</p></div><span className="goals-symbol" aria-hidden="true">↗</span></div></section>

      <section className="contact section-wrap section-pad" id="contact" aria-labelledby="contact-title"><SectionLabel>{copy.contact.number}</SectionLabel><div className="contact-layout"><div><h2 id="contact-title">{copy.contact.title}</h2><p>{copy.contact.text}</p></div><div className="contact-action"><a className="button button-light" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} />{copy.contact.button}<ArrowUpRight size={16} /></a><span>{copy.contact.label} · @{profile.username}</span><small>{copy.contact.note}</small></div></div></section>
    </main>

    <footer className="site-footer section-wrap"><a className="wordmark footer-mark" href="#home" aria-label={copy.home}>S<span>.</span>U<span className="wordmark-dot">/</span></a><p>{copy.footer.line}<br />© {profile.year} {profile.name}. {copy.footer.rights}</p><a className="footer-top" href="#home">{copy.footer.top}<ArrowDown size={14} /></a></footer>
  </>
}

function SectionLabel({ children }: { children: ReactNode }) { return <p className="section-label"><span />{children}</p> }
