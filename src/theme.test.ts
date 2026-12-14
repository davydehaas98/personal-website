import { toggleTheme } from './theme'

const blocked = (): never => {
  throw new DOMException('blocked', 'SecurityError')
}

const toggled = (): string | undefined => {
  toggleTheme()
  return document.documentElement.dataset.theme
}

describe('theme', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    delete document.documentElement.dataset.theme
  })

  it('switches back and forth when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)

    expect({ first: toggled(), second: toggled() }).toEqual({ first: 'light', second: 'dark' })
  })
})
