import { render, screen, within } from '@testing-library/react'

import { logos } from '../../data/logos'
import { projects } from '../../data/projects'
import { texts } from '../../testing'
import { Projects } from './Projects'

describe('Projects', () => {
  it('shows every project with its link and logos', () => {
    render(<Projects />)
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
      logos: projects.map((project) => project.logos.map((name) => logos[name].title)),
    })
  })
})
