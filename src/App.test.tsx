import { render, screen, within } from '@testing-library/react'

import { App } from './App'

describe('App', () => {
  it('renders the sections on one page, linked from the navigation', () => {
    render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Main' })

    expect({
      name: screen.getByRole('heading', { level: 1 }).textContent,
      sections: screen.getAllByRole('region').map((region) => region.id),
      navigation: within(nav)
        .getAllByRole('link')
        .map((link) => [link.textContent, link.getAttribute('href')]),
    }).toEqual({
      name: 'Davy de Haas',
      sections: ['experience', 'projects', 'contact'],
      navigation: [
        ['Davy de Haas', '#home'],
        ['Experience', '#experience'],
        ['Projects', '#projects'],
        ['Contact', '#contact'],
      ],
    })
  })
})
