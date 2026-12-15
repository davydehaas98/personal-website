import React from 'react'

import profile from '../../data/profile.json'

export const Footer = (): React.JSX.Element => {
  return (
    <footer className="mx-auto max-w-page border-t border-line px-5 pt-6 pb-10 text-center text-sm text-muted">
      <p>© {profile.name}</p>
    </footer>
  )
}
