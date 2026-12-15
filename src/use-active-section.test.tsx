import { act, renderHook } from '@testing-library/react'

import { useActiveSection } from './use-active-section'

type Callback = (entries: { target: Element; isIntersecting: boolean }[]) => void

let report: Callback = () => {}

class FakeObserver {
  constructor(callback: Callback) {
    report = callback
  }
  observe(): void {}
  disconnect(): void {}
}

const ids = ['first', 'second', 'third']

const cross = (id: string, isIntersecting: boolean): void =>
  act(() => report([{ target: document.getElementById(id)!, isIntersecting }]))

const scrollTo = (position: number): void => {
  Object.defineProperty(window, 'scrollY', { value: position, configurable: true })
  act(() => {
    window.dispatchEvent(new Event('scroll'))
  })
}

describe('useActiveSection', () => {
  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', FakeObserver)
    document.body.innerHTML = ids.map((id) => `<section id="${id}"></section>`).join('')
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 3000, configurable: true })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true })
  })

  it('is the section in the middle of the screen, and the last one at the bottom of the page', () => {
    const { result } = renderHook(() => useActiveSection(ids))
    const start = result.current
    cross('second', true)
    const middle = result.current
    cross('second', false)
    const between = result.current
    scrollTo(3000)

    expect({ start, middle, between, bottom: result.current }).toEqual({
      start: undefined,
      middle: 'second',
      between: undefined,
      bottom: 'third',
    })
  })

  it('stops watching when it is gone', () => {
    const { unmount } = renderHook(() => useActiveSection(ids))
    const removeEventListener = vi.spyOn(window, 'removeEventListener')
    unmount()

    expect(removeEventListener).toHaveBeenCalledWith('scroll', expect.any(Function))
  })

  it('has no active section without IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    const { result } = renderHook(() => useActiveSection(ids))

    expect(result.current).toBeUndefined()
  })
})
