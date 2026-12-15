import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { NavigationBar } from './NavigationBar'

const menuState = (): { label: string | null; expanded: string | null } => {
  const button = screen.getByRole('button', { name: /menu$/ })
  return { label: button.getAttribute('aria-label'), expanded: button.getAttribute('aria-expanded') }
}

describe('NavigationBar', () => {
  it('highlights a section as soon as it is pressed', async () => {
    const user = userEvent.setup()
    render(<NavigationBar />)
    const before = screen.queryAllByRole('link', { current: 'location' })
    await user.click(screen.getByRole('link', { name: 'Contact' }))

    expect({
      before: before.length,
      after: screen.getAllByRole('link', { current: 'location' }).map((link) => link.textContent),
    }).toEqual({ before: 0, after: ['Contact'] })
  })

  it('opens the menu, and closes it with Escape or by choosing a section', async () => {
    const user = userEvent.setup()
    render(<NavigationBar />)
    const closed = menuState()
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const open = menuState()
    await user.keyboard('{Escape}')
    const escaped = menuState()
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByRole('link', { name: 'Projects' }))

    expect({ closed, open, escaped, chosen: menuState() }).toEqual({
      closed: { label: 'Open menu', expanded: 'false' },
      open: { label: 'Close menu', expanded: 'true' },
      escaped: { label: 'Open menu', expanded: 'false' },
      chosen: { label: 'Open menu', expanded: 'false' },
    })
  })
})
