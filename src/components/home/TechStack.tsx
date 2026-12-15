import React from 'react'

import { stack } from '../../data/stack'
import { Logo } from '../logos/Logo'
import { Bubble } from '../ui/Bubble'
import { Tooltip } from '../ui/Tooltip'

export const TechStack = (): React.JSX.Element => (
  <div className="mt-6">
    <p id="stack-title" className="eyebrow">
      Tech stack
    </p>
    <ul className="mt-3 flex flex-wrap justify-center gap-3" aria-labelledby="stack-title">
      {stack.map(({ logo, name }) => (
        <li key={logo}>
          <Tooltip label={name}>
            <Bubble className="relative size-11">
              <Logo name={logo} className="w-5.5" />
            </Bubble>
          </Tooltip>
        </li>
      ))}
    </ul>
  </div>
)
