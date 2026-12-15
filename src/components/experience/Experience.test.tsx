import { render, screen, within } from '@testing-library/react'

import experience from '../../data/experience.json'
import { formatPeriod, parseYearMonth } from './dates'
import { Experience } from './Experience'

describe('Experience', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('shows the work and education with their dates', () => {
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
    const now = parseYearMonth('2026-11')

    expect({
      work: experience.work.map((job) => entry(job.role)),
      study: experience.education.map((study) => entry(study.degree)),
    }).toEqual({
      work: experience.work.map((job) => ({
        details: [`${job.organisation} · ${job.type}`, job.location],
        when: Object.values(formatPeriod(job.start, job.end, now)),
      })),
      study: experience.education.map((study) => ({
        details: [study.school, study.location],
        when: [`${study.start} – ${study.end}`],
      })),
    })
  })
})
