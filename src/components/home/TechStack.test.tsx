import { render, screen, within } from '@testing-library/react'

import { stack } from '../../data/stack'
import { texts } from '../../testing'
import { TechStack } from './TechStack'

describe('TechStack', () => {
  it('shows a name for every logo', () => {
    render(<TechStack />)
    const list = screen.getByRole('list', { name: 'Tech stack' })

    expect(texts(within(list).getAllByRole('listitem'))).toEqual(stack.map(({ name }) => name))
  })
})
