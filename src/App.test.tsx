import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { educationIds, profile, projects } from './content'
import { getCopy, languages } from './i18n'

beforeEach(() => {
  cleanup()
  localStorage.clear()
  document.documentElement.lang = 'en'
  document.head.innerHTML = '<meta name="description" content="" /><meta property="og:title" content="" /><meta property="og:description" content="" /><meta property="og:locale" content="" /><meta property="og:image:alt" content="" /><meta name="twitter:title" content="" /><meta name="twitter:description" content="" /><meta name="twitter:image:alt" content="" />'
  document.title = ''
  window.history.replaceState({}, '', '/')
})

afterEach(() => vi.restoreAllMocks())

describe('portfolio content and navigation', () => {
  it('renders the confirmed identity and student introduction', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /Myrzabek/i })).toBeInTheDocument()
    expect(screen.getByText(/second-year KBTU student/i)).toBeInTheDocument()
  })

  it('provides navigation to each major section', () => {
    render(<App />)
    const navigation = screen.getByRole('navigation', { name: 'Main navigation' })
    for (const section of ['about', 'education', 'skills', 'projects', 'learning', 'achievements', 'interests', 'goals', 'contact'] as const) {
      expect(within(navigation).getByRole('link', { name: getCopy('en').nav[section] })).toBeInTheDocument()
      expect(document.getElementById(section)).toBeInTheDocument()
    }
  })

  it('shows the confirmed education history chronologically', () => {
    render(<App />)
    const education = within(document.querySelector('.education-timeline') as HTMLElement)
    expect(education.getAllByRole('listitem')).toHaveLength(educationIds.length)
    expect(education.getByText('Gymnasium No. 36')).toBeInTheDocument()
    expect(education.getByText('Dostyq School')).toBeInTheDocument()
    expect(education.getAllByText(/Kazakh-British Technical University/)).toHaveLength(2)
    expect(education.getByText('Grades 1–10')).toBeInTheDocument()
    expect(education.getByText('Grade 11')).toBeInTheDocument()
    expect(education.getByText(/2025–2026 · First year/)).toBeInTheDocument()
    expect(education.getByText(/2026–present · Second year/)).toBeInTheDocument()
  })

  it('renders repository-backed work with status labels and real GitHub links', () => {
    render(<App />)
    expect(document.querySelectorAll('.project-card')).toHaveLength(projects.length)
    expect(screen.getByRole('link', { name: /open repository: ads-prep/i })).toHaveAttribute('href', 'https://github.com/sattaruly-myz/ads-prep')
    expect(screen.getByText('Mathematical Portrait in Desmos')).toBeInTheDocument()
    expect(screen.getByText('No public project link')).toBeInTheDocument()
    expect(document.querySelectorAll('.project-card')[1]).toHaveTextContent(/IN PROGRESS/)
  })

  it('identifies the KBTU learning repositories as evidence', () => {
    render(<App />)
    const learning = document.getElementById('learning')
    expect(learning).toHaveTextContent('Programming Principles I')
    expect(learning).toHaveTextContent('Programming Principles II')
    expect(within(learning as HTMLElement).getAllByRole('link')).toHaveLength(2)
  })

  it('shows only supplied public contact routes and excludes sensitive or inflated claims', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: /Email Me/ })).toHaveAttribute('href', 'mailto:' + profile.email)
    expect(screen.getByRole('link', { name: /Message on Telegram/ })).toHaveAttribute('href', profile.telegramUrl)
    expect(screen.getByRole('link', { name: /View GitHub/ })).toHaveAttribute('href', profile.github)
    expect(screen.getByText(/KBTU state educational grant/i)).toBeInTheDocument()
    expect(document.body).not.toHaveTextContent(/GPA:|student ID:\s*\w+|\+\d{8,}|expert developer|senior developer/i)
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('loads both owner-provided portraits with descriptive alt text and dimensions', () => {
    render(<App />)
    const heroImage = screen.getByRole('img', { name: /Myrzabek outdoors/i })
    const secondaryImage = screen.getByRole('img', { name: /mirror selfie/i })
    expect(heroImage).toHaveAttribute('src', expect.stringContaining(profile.heroPhoto))
    expect(heroImage).toHaveAttribute('width', '2560')
    expect(heroImage).toHaveAttribute('height', '1920')
    expect(secondaryImage).toHaveAttribute('src', expect.stringContaining(profile.secondaryPhoto))
    expect(secondaryImage).toHaveAttribute('loading', 'lazy')
  })

  it('keeps portfolio implementation tools separate from demonstrated skills', () => {
    render(<App />)
    const practised = screen.getByRole('heading', { name: 'Practised / used' }).parentElement
    expect(practised).not.toHaveTextContent(/React|TypeScript|JavaScript/)
    expect(screen.getByText('React · TypeScript · Vite')).toBeInTheDocument()
    expect(screen.getByText(/not a claim of expert-level proficiency/i)).toBeInTheDocument()
  })

  it('provides an accessible skip link to the main landmark', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
  })

  it('reaches the skip link and activates it with the keyboard', async () => {
    const user = userEvent.setup()
    render(<App />)
    const skipLink = screen.getByRole('link', { name: 'Skip to main content' })
    await user.tab()
    expect(document.activeElement).toBe(skipLink)
    await user.keyboard('{Enter}')
    expect(window.location.hash).toBe('#main')
  })

  it('renders descriptive, translated controls and one main heading', () => {
    render(<App />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('group', { name: 'Choose language' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
  })
})

describe('language support', () => {
  it('switches the complete interface to Kazakh and sets lang', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'KZ' }))
    expect(document.documentElement).toHaveAttribute('lang', 'kk')
    expect(screen.getByRole('heading', { level: 1, name: /Мырзабек/ })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Негізгі навигация' })).toBeInTheDocument()
    expect(document.getElementById('education')).toHaveTextContent('Математикадан')
  })

  it('switches the complete interface to Russian and sets lang', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'RU' }))
    expect(document.documentElement).toHaveAttribute('lang', 'ru')
    expect(screen.getByRole('heading', { level: 1, name: /Мырзабек/ })).toBeInTheDocument()
    expect(screen.getAllByText(/ОБРАЗОВАНИЕ/i).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: /Открыть GitHub/i })).toBeInTheDocument()
  })

  it('persists the selected language and restores it on the next render', () => {
    const { unmount } = render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'RU' }))
    expect(localStorage.getItem('portfolio-language')).toBe('ru')
    unmount()
    render(<App />)
    expect(document.documentElement).toHaveAttribute('lang', 'ru')
    expect(screen.getByRole('button', { name: 'RU' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('keeps the current hash while switching languages', () => {
    window.history.replaceState({}, '', '/#projects')
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'KZ' }))
    expect(window.location.hash).toBe('#projects')
  })

  it('provides a consistent translation shape with no blank strings', () => {
    const shape = (value: unknown): unknown => {
      if (Array.isArray(value)) return value.map(shape)
      if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]))
      return typeof value === 'string' ? '<string>' : value
    }
    const englishShape = shape(getCopy('en'))
    for (const language of languages) {
      const copy = getCopy(language)
      expect(shape(copy)).toEqual(englishShape)
      const values: unknown[] = []
      const collect = (value: unknown) => {
        if (Array.isArray(value)) value.forEach(collect)
        else if (value && typeof value === 'object') Object.values(value).forEach(collect)
        else values.push(value)
      }
      collect(copy)
      expect(values.filter((value) => typeof value === 'string').every((value) => value.trim().length > 0)).toBe(true)
    }
  })

  it('contains Kazakh and Cyrillic text in the translated content', () => {
    expect(getCopy('kk').about.paragraphs.join(' ')).toMatch(/[әғқңөұүһі]/i)
    expect(getCopy('ru').about.paragraphs.join(' ')).toMatch(/[а-яё]/i)
  })

  it('updates the title and description metadata for the selected language', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'RU' }))
    expect(document.title).toMatch(/студент/i)
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringMatching(/KBTU/i))
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute('content', document.title)
    expect(document.querySelector('meta[property="og:locale"]')).toHaveAttribute('content', 'ru_RU')
  })
})

describe('responsive and secure UI behavior', () => {
  it('opens the mobile menu with an expanded state and closes after navigation', async () => {
    const user = userEvent.setup()
    render(<App />)
    const toggle = screen.getByRole('button', { name: 'Open navigation' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    const mobileNav = screen.getByRole('navigation', { name: 'Mobile navigation' })
    await user.click(within(mobileNav).getByRole('link', { name: 'Projects' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument()
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('uses safe rel attributes on links opened in a new tab', () => {
    render(<App />)
    const externalLinks = screen.getAllByRole('link').filter((link) => link.getAttribute('target') === '_blank')
    expect(externalLinks.length).toBeGreaterThan(0)
    for (const link of externalLinks) expect(link).toHaveAttribute('rel', 'noreferrer')
  })

  it('keeps a visible focus style, mobile breakpoints and reduced-motion support', () => {
    const css = readFileSync('src/styles.css', 'utf8')
    expect(css).toContain(':focus-visible')
    expect(css).toContain('@media (max-width: 800px)')
    expect(css).toContain('@media (max-width: 560px)')
    expect(css).toContain('prefers-reduced-motion: reduce')
  })

  it('uses Vite HTML defaults that support UTF-8 and a descriptive page title', () => {
    const html = readFileSync('index.html', 'utf8')
    expect(html).toMatch(/<meta charset="UTF-8"\s*\/>/i)
    expect(html).toMatch(/<title>Myrzabek Satybaldinov/)
  })

  it('continues rendering and switching language when browser storage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Storage disabled') })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Storage disabled') })
    expect(() => render(<App />)).not.toThrow()
    fireEvent.click(screen.getByRole('button', { name: 'KZ' }))
    expect(document.documentElement).toHaveAttribute('lang', 'kk')
  })
})
