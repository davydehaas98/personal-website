import { switchTheme } from './theme-transition'

const root = document.documentElement
const button = document.createElement('button')

const reducedMotion = (matches: boolean): void => {
  vi.stubGlobal('matchMedia', () => ({ matches }))
}

const viewTransitions = (finished: Promise<void>): { started: number } => {
  const calls = { started: 0 }
  Object.defineProperty(document, 'startViewTransition', {
    configurable: true,
    value: (update: () => void) => {
      calls.started += 1
      update()
      return { finished }
    },
  })
  return calls
}

describe('switchTheme', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    Reflect.deleteProperty(document, 'startViewTransition')
    delete root.dataset.theme
  })

  it('just switches without View Transitions or with reduced motion', () => {
    reducedMotion(false)
    switchTheme(button)
    const withoutTransitions = root.dataset.theme
    reducedMotion(true)
    const transitions = viewTransitions(Promise.resolve())
    switchTheme(button)

    expect({ withoutTransitions, reduced: root.dataset.theme, started: transitions.started }).toEqual({
      withoutTransitions: 'light',
      reduced: 'dark',
      started: 0,
    })
  })

  it('switches in a circle from the button and cleans up afterwards', async () => {
    reducedMotion(false)
    const finished = Promise.resolve()
    viewTransitions(finished)
    switchTheme(button)
    const during = {
      switching: root.dataset.themeSwitching,
      x: root.style.getPropertyValue('--theme-x'),
      theme: root.dataset.theme,
    }
    await finished
    await Promise.resolve()

    expect({ during, after: [root.dataset.themeSwitching, root.style.getPropertyValue('--theme-x')] }).toEqual({
      during: { switching: '', x: '0px', theme: 'light' },
      after: [undefined, ''],
    })
  })
})
