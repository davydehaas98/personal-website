import { render, screen, within } from '@testing-library/react'

import profile from '../../data/profile.json'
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
      about,
      stackTitle,
    }).toEqual({
      name: profile.name,
      role: `${profile.role} at ${profile.employer}`,
      location: profile.location,
      about: profile.about,
      stackTitle: 'Tech stack',
    })
  })
})
