import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { getCopy, languages } from './i18n'

beforeEach(() => {
  cleanup()
  localStorage.clear()
  document.documentElement.lang = 'en'
  document.head.innerHTML = '<meta name="description" content="" />'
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
    expect(education.getAllByRole('listitem')).toHaveLength(3)
    expect(education.getByText('Gymnasium No. 36')).toBeInTheDocument()
    expect(education.getByText('Dostyq School')).toBeInTheDocument()
    expect(education.getByText(/Kazakh-British Technical University/)).toBeInTheDocument()
    expect(education.getByText('Grades 1–10')).toBeInTheDocument()
    expect(education.getByText('Grade 11')).toBeInTheDocument()
  })

  it('renders repository-backed work with status labels and real GitHub links', () => {
    render(<App />)
    expect(document.querySelectorAll('.project-card')).toHaveLength(4)
    expect(screen.getByRole('link', { name: /open repository: ads-prep/i })).toHaveAttribute('href', 'https://github.com/sattaruly-myz/ads-prep')
    expect(screen.getAllByText(/coursework repository/i).length).toBeGreaterThan(0)
    expect(document.querySelector('.project-card-head')).toHaveTextContent('In progress')
  })

  it('identifies the KBTU learning repositories as evidence', () => {
    render(<App />)
    const learning = document.getElementById('learning')
    expect(learning).toHaveTextContent('Principles of Programming I')
    expect(learning).toHaveTextContent('Principles of Programming II')
    expect(within(learning as HTMLElement).getAllByRole('link')).toHaveLength(2)
  })

  it('does not claim awards, employment, private contact data or proficiency levels', () => {
    render(<App />)
    expect(screen.getByText(/none are listed in this portfolio at present/i)).toBeInTheDocument()
    expect(document.body).not.toHaveTextContent(/GPA|student ID|\+\d{8,}|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|expert developer|senior developer/i)
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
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
    expect(screen.getByRole('heading', { name: /БІЛІМ/i })).toBeInTheDocument()
  })

  it('switches the complete interface to Russian and sets lang', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'RU' }))
    expect(document.documentElement).toHaveAttribute('lang', 'ru')
    expect(screen.getByRole('heading', { level: 1, name: /Мырзабек/ })).toBeInTheDocument()
    expect(screen.getAllByText(/ОБРАЗОВАНИЕ/i).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: /Открыть профиль GitHub/i })).toBeInTheDocument()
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
