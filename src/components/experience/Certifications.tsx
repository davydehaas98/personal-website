import React from 'react'
import { siCredly } from 'simple-icons'

import { badges, type Badge } from '../../data/badges'
import { ArrowUpRightIcon, AwardIcon, BrandIcon } from '../icons/Icons'
import { SectionHeader } from '../section-header/SectionHeader'
import { Bubble } from '../ui/Bubble'
import { ExternalLink } from '../ui/ExternalLink'
import { Pill } from '../ui/Pill'
import { groupBadges } from './group-badges'

const badgeGroups = groupBadges(badges)

const BadgeLink = ({ badge }: { badge: Badge }): React.JSX.Element => (
  <ExternalLink className="group flex w-32.5 flex-col items-center gap-2.5 text-center md:w-37.5" href={badge.link}>
    <Bubble className="relative size-27">
      <img className="size-18" src={badge.image} alt="" width={72} height={72} loading="lazy" />
    </Bubble>
    <strong className="text-sm leading-[1.35] group-hover:text-brand">{badge.name}</strong>
  </ExternalLink>
)

export const Certifications = (): React.JSX.Element => (
  <>
    <SectionHeader level={3} icon={<AwardIcon />} title="Certifications" />
    {badgeGroups.map(({ issuer, items }) => (
      <div key={issuer} className="mt-7 text-center">
        <h4 className="eyebrow">{issuer}</h4>
        <ul className="mt-3.5 flex flex-wrap justify-center gap-x-5 gap-y-4 md:gap-x-8">
          {items.map((badge) => (
            <li key={badge.link}>
              <BadgeLink badge={badge} />
            </li>
          ))}
        </ul>
      </div>
    ))}
    <p className="mt-8 text-center">
      <Pill href="https://www.credly.com/users/davy-de-haas">
        <BrandIcon icon={siCredly} fill={`#${siCredly.hex}`} className="w-7.5" />
        All badges on Credly
        <ArrowUpRightIcon className="w-3.5 text-muted transition lifted:-translate-y-0.5 lifted:translate-x-0.5 lifted:text-brand" />
      </Pill>
    </p>
  </>
)
