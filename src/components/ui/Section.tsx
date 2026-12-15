import React from 'react'

import { SectionHeader } from '../section-header/SectionHeader'

type SectionProps = {
  id: string
  icon: React.ReactNode
  title: string
  lead?: string
  narrow?: boolean
  children: React.ReactNode
}

// scroll-mt keeps the section's top below the sticky navigation bar.
export const Section = ({ id, icon, title, lead, narrow, children }: SectionProps): React.JSX.Element => (
  <section
    id={id}
    className={`mx-auto w-full ${narrow ? 'max-w-lg' : 'max-w-page'} scroll-mt-15 px-5 sm:scroll-mt-16 py-12`}
    aria-labelledby={`${id}-title`}
  >
    <SectionHeader id={`${id}-title`} icon={icon} title={title} />
    {lead && <p className={`mt-4 text-center text-muted`}>{lead}</p>}
    {children}
  </section>
)
