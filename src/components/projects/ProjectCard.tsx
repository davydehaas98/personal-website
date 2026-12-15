import React, { useId } from 'react'

import { logos, type LogoName } from '../../data/logos'
import type { Project } from '../../data/projects'
import { ArrowUpRightIcon } from '../icons/Icons'
import { Logo } from '../logos/Logo'
import { Bubble } from '../ui/Bubble'
import { ExternalLink } from '../ui/ExternalLink'
import { Tooltip } from '../ui/Tooltip'

// Above the card's link overlay, so the tooltips still show on hover.
const Stack = ({ names }: { names: LogoName[] }): React.JSX.Element => (
  <ul className="relative z-1 flex flex-wrap justify-center gap-2" aria-label="Built with">
    {names.map((name) => (
      <li key={name}>
        <Tooltip label={logos[name].title}>
          <Logo name={name} className="w-4.5" />
        </Tooltip>
      </li>
    ))}
  </ul>
)

// Only the name is a link, so screen readers don't read the whole card as its name; its ::after covers the card,
// so the whole card is still clickable.
export const ProjectCard = ({ project }: { project: Project }): React.JSX.Element => {
  const id = useId()
  return (
    <article className="group relative flex h-full flex-col items-center rounded-[20px] border-2 border-line bg-surface px-5 pt-11 pb-5 text-center transition duration-200 hover:border-brand has-[a:focus-visible]:border-brand has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-brand">
      <Bubble className="absolute -top-8 left-1/2 size-16 -translate-x-1/2">
        <Logo name={project.logos[0]} className="w-7.5" />
      </Bubble>
      <ArrowUpRightIcon className="absolute top-3.5 right-3.5 w-4 text-muted transition lifted:-translate-y-0.5 lifted:translate-x-0.5 lifted:text-brand" />
      <h3 className="mb-1.5 text-lg">
        <ExternalLink
          className="after:absolute after:inset-0 after:rounded-[18px] focus-visible:outline-none"
          href={`https://github.com/${project.repository}`}
          aria-describedby={`${id}-description`}
        >
          {project.name}
        </ExternalLink>
      </h3>
      <p id={`${id}-description`} className="mb-3.5 flex-1 text-muted">
        {project.description}
      </p>
      <Stack names={project.logos} />
    </article>
  )
}
