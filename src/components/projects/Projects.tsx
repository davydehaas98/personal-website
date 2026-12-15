import React from 'react'

import { projects } from '../../data/projects'
import { CodeIcon } from '../icons/Icons'
import { Section } from '../ui/Section'
import { ProjectCard } from './ProjectCard'

export const Projects = (): React.JSX.Element => (
  <Section id="projects" icon={<CodeIcon />} title="Projects" lead="Some of the things I work on, all on GitHub.">
    <ul className="mt-15 grid auto-rows-[1fr] gap-x-5 gap-y-13 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.repository}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  </Section>
)
