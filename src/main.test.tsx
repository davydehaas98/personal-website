import { screen } from '@testing-library/react'

import { render } from './entry-server'

const load = async (html: string): Promise<void> => {
  document.body.innerHTML = `<div id="root">${html}</div>`
  vi.resetModules()
  await import('./main')
  await screen.findByRole('heading', { level: 1 })
}

describe('main', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('draws the page into an empty root, or takes over the pre-rendered one without changing it', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {})
    await load('')
    const drawn = screen.getByRole('heading', { level: 1 }).textContent
    errors.mockClear()
    await load(render())

    expect({
      drawn,
      takenOver: screen.getByRole('heading', { level: 1 }).textContent,
      errors: errors.mock.calls,
    }).toEqual({ drawn: 'Davy de Haas', takenOver: 'Davy de Haas', errors: [] })
  })
})
