import { beforeEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import App from './App'

beforeEach(() => { cleanup(); localStorage.clear(); document.documentElement.lang = 'en' })

describe('portfolio experience', () => {
  it('renders a clear English introduction', () => { render(<App />); expect(screen.getByRole('heading', { name: /curious by nature/i })).toBeInTheDocument() })
  it('shows each main section link', () => { render(<App />); expect(screen.getByRole('navigation', { name: 'Main navigation' }).querySelectorAll('a')).toHaveLength(4) })
  it('provides a working Kazakh language switch', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: 'KZ' })); expect(screen.getByRole('heading', { name: /ізденімпаздық/i })).toBeInTheDocument() })
  it('provides a working Russian language switch', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: 'RU' })); expect(screen.getByRole('heading', { name: /любознательность/i })).toBeInTheDocument() })
  it('provides a working English language switch', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: 'RU' })); fireEvent.click(screen.getByRole('button', { name: 'EN' })); expect(screen.getByRole('heading', { name: /curious by nature/i })).toBeInTheDocument() })
  it('persists the chosen language', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: 'RU' })); expect(localStorage.getItem('portfolio-language')).toBe('ru') })
  it('updates the document language attribute', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: 'KZ' })); expect(document.documentElement).toHaveAttribute('lang', 'kk') })
  it('renders the four known repositories with GitHub links', () => { render(<App />); expect(document.querySelectorAll('.project-card')).toHaveLength(4); expect(screen.getByRole('link', { name: /ads-prep/i })).toHaveAttribute('href', 'https://github.com/sattaruly-myz/ads-prep') })
  it('opens external repository links safely in a new tab', () => { render(<App />); expect(screen.getByRole('link', { name: /ads-prep/i })).toHaveAttribute('rel', 'noreferrer') })
  it('shows a mobile navigation toggle and opens the menu', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: 'Open navigation' })); expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument() })
  it('closes mobile navigation after a section is selected', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: 'Open navigation' })); fireEvent.click(within(screen.getByRole('navigation', { name: 'Mobile navigation' })).getByRole('link', { name: 'Projects' })); expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument() })
  it('provides a skip link to main content', () => { render(<App />); expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main') })
  it('keeps optional education and contact details private', () => { render(<App />); expect(screen.queryByText(/\[ADD YOUR/i)).not.toBeInTheDocument(); expect(screen.queryByRole('textbox')).not.toBeInTheDocument() })
  it('does not claim proficiency levels', () => { render(<App />); expect(screen.queryByText(/expert|advanced|proficient/i)).not.toBeInTheDocument() })
  it('provides translated contact action', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: 'RU' })); expect(screen.getByRole('link', { name: /открыть github/i })).toBeInTheDocument() })
  it('marks the selected language accessibly', () => { render(<App />); fireEvent.click(screen.getByRole('button', { name: 'RU' })); expect(screen.getByRole('button', { name: 'RU' })).toHaveAttribute('aria-pressed', 'true') })
})
