import React from 'react'

import { ExternalLink } from '../ui/ExternalLink'

export const Timeline = ({ children }: { children: React.ReactNode }): React.JSX.Element => (
  <ol className="mt-6">{children}</ol>
)

type TimelineItemProps = {
  // The heading level fits the header above it: h3 under Experience (h2), h4 under Education (h3).
  heading: 'h3' | 'h4'
  title: string
  organisation: string
  link: string
  extra?: string
  location?: string
  when: { range: string; duration?: string }
}

export const TimelineItem = ({
  heading: Heading,
  title,
  organisation,
  link,
  extra,
  location,
  when,
}: TimelineItemProps): React.JSX.Element => (
  <li className="timeline-dot relative pb-7 pl-15 last:pb-0 before:absolute before:top-1.5 before:left-4.5 before:size-3 before:rounded-full">
    <div>
      <Heading className="text-[1.0625rem]">{title}</Heading>
      <p className="mt-0.5">
        <ExternalLink className="hover:text-brand" href={link}>
          {organisation}
        </ExternalLink>
        {extra && ` · ${extra}`}
      </p>
      {location && <p className="mt-0.5 text-sm text-muted">{location}</p>}
    </div>
    <p className="mt-0.5 flex flex-wrap gap-x-1.5 text-sm text-muted">
      <span className="font-semibold text-ink">{when.range}</span>
      {when.duration && <span className="before:content-['·_']">{when.duration}</span>}
    </p>
  </li>
)
