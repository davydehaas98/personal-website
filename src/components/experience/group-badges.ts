import type { Badge } from '../../data/badges'

// Badges grouped by issuer, newest first ("YYYY-MM" sorts as text). A badge earned again (a renewal) is shown once,
// linking to the newest one; the group with the most recent badge comes first.
export const groupBadges = (all: Badge[]): { issuer: string; items: Badge[] }[] => {
  const newestFirst = all.toSorted((a, b) => b.earned.localeCompare(a.earned))
  const unique = newestFirst.filter(
    (badge, index) => newestFirst.findIndex((other) => other.name === badge.name) === index,
  )
  const groups = new Map<string, Badge[]>()
  for (const badge of unique) {
    groups.set(badge.issuer, [...(groups.get(badge.issuer) ?? []), badge])
  }
  return [...groups.entries()].map(([issuer, items]) => ({ issuer, items }))
}
