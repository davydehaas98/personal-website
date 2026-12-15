import { useMemo, useSyncExternalStore } from 'react'

type Store = { subscribe: (onChange: () => void) => () => void; getSnapshot: () => string | undefined }

const atBottom = (): boolean => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

// The last section counts at the bottom of the page, because a short one never reaches the middle.
const createStore = (ids: string[]): Store => {
  let active: string | undefined
  return {
    getSnapshot: () => active,
    subscribe: (onChange) => {
      if (typeof IntersectionObserver === 'undefined') {
        return () => {}
      }
      const inBand = new Set<string>()
      const update = (): void => {
        const next = atBottom() ? ids.at(-1) : ids.find((id) => inBand.has(id))
        if (next !== active) {
          active = next
          onChange()
        }
      }
      const observer = new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting } of entries) {
            if (isIntersecting) {
              inBand.add(target.id)
            } else {
              inBand.delete(target.id)
            }
          }
          update()
        },
        { rootMargin: '-49% 0px -50% 0px' },
      )
      for (const id of ids) {
        const section = document.getElementById(id)
        if (section) {
          observer.observe(section)
        }
      }
      window.addEventListener('scroll', update, { passive: true })
      return () => {
        observer.disconnect()
        window.removeEventListener('scroll', update)
      }
    },
  }
}

export const useActiveSection = (ids: string[]): string | undefined => {
  const store = useMemo(() => createStore(ids), [ids])
  return useSyncExternalStore(store.subscribe, store.getSnapshot, () => undefined)
}
