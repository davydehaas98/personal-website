import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { App } from './App'
import { formatPeriod, parseYearMonth } from './components/experience/dates'
import experience from './components/experience/experience.json'
import stack from './components/home/stack.json'
import { logoName, logos } from './components/logos/logos'
import projects from './components/projects/projects.json'

const texts = (elements: HTMLElement[]): (string | null)[] => elements.map((element) => element.textContent)

const themeState = (): { theme?: string; stored: string | null } => ({
  theme: document.documentElement.dataset.theme,
  stored: window.localStorage.getItem('theme'),
})

describe('App', () => {
  afterEach(() => {
    window.localStorage.clear()
    delete document.documentElement.dataset.theme
    vi.useRealTimers()
  })

  it('starts dark, switches between light and dark mode and remembers the choice', async () => {
    const user = userEvent.setup()
    render(<App />)
    const start = themeState()
    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    const light = themeState()
    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))

    expect({ start, light, dark: themeState() }).toEqual({
      start: { theme: undefined, stored: null },
      light: { theme: 'light', stored: 'light' },
      dark: { theme: 'dark', stored: 'dark' },
    })
  })

  it('renders the intro and the sections on one page, linked from the navigation', () => {
    render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const [role, location, about, stackTitle] = texts(
      within(document.getElementById('home')!).getAllByRole('paragraph'),
    )

    expect({
      name: screen.getByRole('heading', { level: 1 }).textContent,
      intro: { role, location, hasAbout: (about?.length ?? 0) > 100, stackTitle },
      sections: screen.getAllByRole('region').map((region) => region.id),
      navigation: within(nav)
        .getAllByRole('link')
        .map((link) => [link.textContent, link.getAttribute('href')]),
    }).toEqual({
      name: 'Davy de Haas',
      intro: {
        role: 'Software Engineer at iO',
        location: 'Eindhoven, North Brabant, The Netherlands',
        hasAbout: true,
        stackTitle: 'Tech stack',
      },
      sections: ['experience', 'projects', 'contact'],
      navigation: [
        ['Davy de Haas', '#home'],
        ['Experience', '#experience'],
        ['Projects', '#projects'],
        ['Contact', '#contact'],
      ],
    })
  })

  it('shows every project with its link and logos', () => {
    render(<App />)
    const section = screen.getByRole('region', { name: 'Projects' })

    expect({
      links: projects.map((project) =>
        within(section)
          .getByRole('link', { name: project.name, description: project.description })
          .getAttribute('href'),
      ),
      logos: screen
        .getAllByRole('list', { name: 'Built with' })
        .map((list) => texts(within(list).getAllByRole('listitem'))),
    }).toEqual({
      links: projects.map((project) => `https://github.com/${project.repository}`),
      logos: projects.map((project) => project.logos.map((name) => logos[logoName(name)].title)),
    })
  })

  it('shows the tech stack with a name for every logo', () => {
    render(<App />)
    const list = screen.getByRole('list', { name: 'Tech stack' })

    expect(texts(within(list).getAllByRole('listitem'))).toEqual(stack.map(({ name }) => name))
  })

  it('shows the work and education with dates, and the Credly badges by issuer', () => {
    // The current job's duration runs up to today.
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-15'))
    render(<App />)
    const section = screen.getByRole('region', { name: 'Experience' })
    const entry = (title: string): { details: (string | null)[]; when: (string | null)[] } => {
      const [details, when] = [...within(section).getByRole('heading', { name: title }).closest('li')!.children]
      return {
        details: [...details.querySelectorAll('p')].map((p) => p.textContent),
        when: [...when.children].map((span) => span.textContent),
      }
    }
    const issuers = within(section)
      .getAllByRole('heading', { level: 4 })
      .filter((heading) => !heading.closest('li'))
    const now = parseYearMonth('2026-11')

    expect({
      work: experience.work.map((job) => entry(job.role)),
      study: experience.education.map((study) => entry(study.degree)),
      badges: Object.fromEntries(
        issuers.map((issuer) => [issuer.textContent, texts(within(issuer.parentElement!).getAllByRole('link'))]),
      ),
    }).toEqual({
      work: experience.work.map((job) => ({
        details: [`${job.organisation} · ${job.type}`, job.location],
        when: Object.values(formatPeriod(job.start, job.end, now)),
      })),
      study: experience.education.map((study) => ({
        details: [study.school, study.location],
        when: [`${study.start} – ${study.end}`],
      })),
      // A renewed badge only once, newest first, and no dates.
      badges: {
        'Amazon Web Services': ['AWS Certified Developer – Associate', 'AWS Certified Cloud Practitioner'],
        Okta: ['Okta dev{camps} CIAM Camper'],
      },
    })
  })

  it('links to GitHub and LinkedIn', () => {
    render(<App />)
    const section = screen.getByRole('region', { name: 'Contact' })

    expect(
      within(section)
        .getAllByRole('link')
        .map((link) => [link.textContent, link.getAttribute('href')]),
    ).toEqual([
      ['GitHub', 'https://github.com/davydehaas98'],
      ['LinkedIn', 'https://www.linkedin.com/in/davydehaas98'],
    ])
  })
})
