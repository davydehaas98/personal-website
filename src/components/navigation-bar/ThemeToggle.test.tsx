import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { ThemeToggle } from './ThemeToggle'

const themeState = (): { theme?: string; stored: string | null } => ({
  theme: document.documentElement.dataset.theme,
  stored: window.localStorage.getItem('theme'),
})

describe('ThemeToggle', () => {
  afterEach(() => {
    window.localStorage.clear()
    delete document.documentElement.dataset.theme
  })

  it('starts dark, switches between light and dark mode and remembers the choice', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)
    const start = themeState()
    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    const light = themeState()
    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))

    expect({ start, light, dark: themeState() }).toEqual({
      start: { theme: undefined, stored: null },
      light: { theme: 'light', stored: 'light' },
      dark: { theme: 'dark', stored: 'dark' },
    })
  })
})
