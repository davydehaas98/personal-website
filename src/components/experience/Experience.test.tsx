import { render, screen, within } from '@testing-library/react'

import experience from '../../data/experience.json'
import { texts } from '../../testing'
import { formatPeriod, parseYearMonth } from './dates'
import { Experience } from './Experience'

describe('Experience', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('shows the work and education with dates, and the Credly badges by issuer', () => {
    // The current job's duration runs up to today.
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-15'))
    render(<Experience />)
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
})
