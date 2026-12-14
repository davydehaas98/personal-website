import { render } from '@testing-library/react'
import axe from 'axe-core'

import { App } from './App'

describe('accessibility', () => {
  it('has no axe violations', async () => {
    // What index.html adds around the app.
    document.documentElement.lang = 'en'
    document.title = 'Davy de Haas'
    render(<App />)

    // jsdom has no layout or CSS, so contrast can't be measured here; Lighthouse checks it on the live site.
    const results = await axe.run(document, { rules: { 'color-contrast': { enabled: false } } })

    expect(
      results.violations.map((violation) => ({
        rule: violation.id,
        elements: violation.nodes.map((node) => node.html),
      })),
    ).toEqual([])
  })
})
