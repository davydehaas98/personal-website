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
    document.documentElement.style.backgroundColor = ''
    document.head.innerHTML = ''
  })

  it('sets the toolbar colour of a phone to the page colour', () => {
    document.head.innerHTML = '<meta name="theme-color" content="#000000">'
    document.documentElement.style.backgroundColor = 'rgb(255, 255, 255)'
    toggleTheme()

    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe('rgb(255, 255, 255)')
  })

  it('switches back and forth when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)

    expect({ first: toggled(), second: toggled() }).toEqual({ first: 'light', second: 'dark' })
  })
})
