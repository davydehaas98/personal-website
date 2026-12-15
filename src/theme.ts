import { useSyncExternalStore } from 'react'

// public/theme.js applies the saved choice before the first paint; keep the two in sync.
export type Theme = 'light' | 'dark'

const storageKey = 'theme'
const listeners = new Set<() => void>()

// Read from the page rather than storage, so the toggle also works when storage is blocked.
const getTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

const subscribe = (onChange: () => void): (() => void) => {
  listeners.add(onChange)
  return () => {
    listeners.delete(onChange)
  }
}

export const toggleTheme = (): void => {
  const next: Theme = getTheme() === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  // Toolbar colour on phones: the page colour, --color-page in index.css (empty without CSS, as in tests).
  const page = getComputedStyle(document.documentElement).backgroundColor
  if (page) {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', page)
  }
  try {
    window.localStorage.setItem(storageKey, next)
  } catch {
    // Not stored: the choice still applies until the page is closed.
  }
  listeners.forEach((listener) => listener())
}

// The pre-rendered HTML is built with 'dark'; React then switches to a saved light choice right after hydrating,
// which only changes the toggle button (the colours themselves come from CSS and are right from the start).
export const useTheme = (): Theme => useSyncExternalStore(subscribe, getTheme, () => 'dark')
