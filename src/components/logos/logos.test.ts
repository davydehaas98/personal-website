import { invisibleOn, surface } from './contrast'

import css from '../../index.css?raw'

describe('logos', () => {
  it('falls back to the text colour only where a brand colour would vanish', () => {
    expect({
      white: invisibleOn('ffffff'),
      black: invisibleOn('000000'),
      blue: invisibleOn('326ce5'),
    }).toEqual({ white: 'light', black: 'dark', blue: undefined })
  })

  it('uses the card colours of index.css', () => {
    const [light, dark] = /--color-surface: light-dark\(#(\w+), #(\w+)\)/.exec(css)?.slice(1) ?? []

    expect(surface).toEqual({ light, dark })
  })
})
