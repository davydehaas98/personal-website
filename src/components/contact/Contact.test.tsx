import { render, screen, within } from '@testing-library/react'

import { Contact } from './Contact'

describe('Contact', () => {
  it('links to GitHub and LinkedIn', () => {
    render(<Contact />)
    const section = screen.getByRole('region', { name: 'Contact' })

    expect(
      within(section)
        .getAllByRole('link')
        .map((link) => [link.textContent, link.getAttribute('href')]),
    ).toEqual([
      ['GitHub', 'https://github.com/davydehaas98'],
      ['LinkedIn', 'https://www.linkedin.com/in/davydehaas98'],
    ])
  })
})
