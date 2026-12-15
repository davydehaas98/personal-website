import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'

import profile from '../../data/profile.json'
import { useActiveSection } from '../../use-active-section'
import { CloseIcon, MenuIcon } from '../icons/Icons'
import { ThemeToggle } from './ThemeToggle'

const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
const sectionIds = sections.map(({ id }) => id)

export const NavigationBar = (): React.JSX.Element => {
  const links = useRef<HTMLDivElement>(null)
  const spied = useActiveSection(sectionIds)
  // Until the scroll ends the pill stays on the pressed link instead of passing every section on the way.
  const [pressed, setPressed] = useState<string>()
  const active = pressed ?? spied
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) {
      return undefined
    }
    const close = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  useEffect(() => {
    if (!pressed) {
      return undefined
    }
    const done = (): void => setPressed(undefined)
    window.addEventListener('scrollend', done, { once: true })
    const timeout = setTimeout(done, 1200)
    return () => {
      window.removeEventListener('scrollend', done)
      clearTimeout(timeout)
    }
  }, [pressed])

  // Set through the CSSOM, because the CSP forbids inline styles.
  useLayoutEffect(() => {
    const container = links.current
    const link = container?.querySelector<HTMLElement>(`a[href="#${active ?? sectionIds[0]}"]`)
    if (!container || !link) {
      return undefined
    }
    const place = (): void => {
      container.style.setProperty('--pill-left', `${link.offsetLeft}px`)
      container.style.setProperty('--pill-width', `${link.offsetWidth}px`)
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [active])

  return (
    <header className="scroll-progress sticky top-0 z-10 border-b-2 bg-page">
      <nav
        className="mx-auto flex min-h-15 max-w-page sm:min-h-16 items-center justify-between gap-2 px-4 narrow:gap-1.5 narrow:px-2.5 xs:px-5"
        aria-label="Main"
      >
        <a className="font-bold whitespace-nowrap narrow:text-sm sm:text-[1.25rem]" href="#home">
          {profile.name}
        </a>
        <div className="flex items-center gap-2.5">
          <div ref={links} className="sm:relative">
            <span
              className="pointer-events-none absolute inset-y-0 left-(--pill-left) w-(--pill-width) rounded-full bg-accent/20 opacity-0 transition-[left,width,opacity] duration-300 ease-out data-active:opacity-100 max-sm:hidden"
              data-active={active ? '' : undefined}
              aria-hidden="true"
            />
            <ul
              id="menu"
              className={`flex max-sm:absolute max-sm:inset-x-0 max-sm:top-full max-sm:flex-col max-sm:gap-1 max-sm:border-b-2 max-sm:border-accent max-sm:bg-page max-sm:p-3 sm:gap-1 ${open ? '' : 'max-sm:hidden'}`}
            >
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    className="relative block rounded-full px-4 py-3 text-lg text-ink/80 transition-colors hover:text-brand aria-[current=location]:text-brand max-sm:aria-[current=location]:bg-accent/20 sm:px-3 sm:py-1"
                    href={`#${id}`}
                    onClick={() => {
                      setPressed(id)
                      setOpen(false)
                    }}
                    aria-current={active === id ? 'location' : undefined}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ThemeToggle />
          <button
            className="grid size-8 cursor-pointer place-items-center rounded-full border border-line text-ink/80 transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:hidden"
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <CloseIcon className="w-4.5" /> : <MenuIcon className="w-4.5" />}
          </button>
        </div>
      </nav>
    </header>
  )
}
