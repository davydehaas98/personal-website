import React, { useSyncExternalStore } from 'react'

import experience from '../../data/experience.json'
import { BriefcaseIcon, GraduationCapIcon } from '../icons/Icons'
import { SectionHeader } from '../section-header/SectionHeader'
import { Section } from '../ui/Section'
import { Certifications } from './Certifications'
import { formatPeriod, parseYearMonth } from './dates'
import { Timeline, TimelineItem } from './Timeline'

// The current job's duration runs up to today, so it is not in the pre-rendered HTML: it appears in the browser.
const subscribe = (): (() => void) => () => {}
const currentMonth = (): string | undefined => new Date().toISOString().slice(0, 7)
const noMonth = (): string | undefined => undefined

export const Experience = (): React.JSX.Element => {
  const month = useSyncExternalStore(subscribe, currentMonth, noMonth)
  const now = month ? parseYearMonth(month) : undefined

  return (
    <Section narrow id="experience" icon={<BriefcaseIcon />} title="Experience">
      <Timeline>
        {experience.work.map((job) => (
          <TimelineItem
            key={`${job.role} ${job.start}`}
            heading="h3"
            title={job.role}
            organisation={job.organisation}
            link={job.link}
            extra={job.type}
            location={job.location}
            when={formatPeriod(job.start, job.end, now)}
          />
        ))}
      </Timeline>

      <SectionHeader level={3} icon={<GraduationCapIcon />} title="Education" />
      <Timeline>
        {experience.education.map((study) => (
          <TimelineItem
            key={study.degree}
            heading="h4"
            title={study.degree}
            organisation={study.school}
            link={study.link}
            location={study.location}
            when={{ range: `${study.start} – ${study.end}` }}
          />
        ))}
      </Timeline>

      <Certifications />
    </Section>
  )
}
