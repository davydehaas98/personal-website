import { render, screen, within } from '@testing-library/react'

import { texts } from '../../testing'
import { Home } from './Home'

describe('Home', () => {
  it('renders the intro', () => {
    render(<Home />)
    const [role, location, about, stackTitle] = texts(
      within(document.getElementById('home')!).getAllByRole('paragraph'),
    )

    expect({
      name: screen.getByRole('heading', { level: 1 }).textContent,
      role,
      location,
      hasAbout: (about?.length ?? 0) > 100,
      stackTitle,
    }).toEqual({
      name: 'Davy de Haas',
      role: 'Software Engineer at iO',
      location: 'Eindhoven, North Brabant, The Netherlands',
      hasAbout: true,
      stackTitle: 'Tech stack',
    })
  })
})
