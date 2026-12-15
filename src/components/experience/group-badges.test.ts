import type { Badge } from '../../data/badges'
import { groupBadges } from './group-badges'

const badge = (name: string, issuer: string, earned: string): Badge => ({
  name,
  issuer,
  image: `${name}.webp`,
  link: `https://example.com/${name}/${earned}`,
  earned,
})

describe('badges', () => {
  it('groups by issuer, shows a renewed badge once and puts the newest first', () => {
    const groups = groupBadges([
      badge('cloud', 'AWS', '2022-05'),
      badge('okta', 'Okta', '2024-10'),
      badge('developer', 'AWS', '2022-08'),
      badge('developer', 'AWS', '2026-07'),
    ])

    expect(groups.map(({ issuer, items }) => [issuer, items.map(({ name, earned }) => `${name} ${earned}`)])).toEqual([
      ['AWS', ['developer 2026-07', 'cloud 2022-05']],
      ['Okta', ['okta 2024-10']],
    ])
  })
})
