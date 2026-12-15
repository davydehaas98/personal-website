import React from 'react'

import { ExternalLink } from './ExternalLink'

export const Pill = ({ href, children }: { href: string; children: React.ReactNode }): React.JSX.Element => (
  <ExternalLink
    className="group inline-flex items-center gap-2.5 rounded-full border-2 border-line py-3 pr-6 pl-3.5 font-semibold text-ink transition-colors duration-200 hover:border-brand focus-visible:border-brand"
    href={href}
  >
    {children}
  </ExternalLink>
)
