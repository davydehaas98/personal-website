import React from 'react'

// A button, so keyboard users can reach the icon and see its name too.
export const Tooltip = ({ label, children }: { label: string; children: React.ReactNode }): React.JSX.Element => (
  <button
    type="button"
    className="group/tooltip relative grid cursor-default place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
  >
    {children}
    <span className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-1 -translate-x-1/2 translate-y-1 rounded-md bg-ink px-2 py-1 text-xs leading-[1.2] whitespace-nowrap text-page opacity-0 transition duration-150 group-hover/tooltip:translate-y-0 group-hover/tooltip:opacity-100 group-focus-visible/tooltip:translate-y-0 group-focus-visible/tooltip:opacity-100 after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-5 after:border-transparent after:border-t-ink">
      {label}
    </span>
  </button>
)
