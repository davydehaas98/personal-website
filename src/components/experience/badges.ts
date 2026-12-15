// The badge images are copies (the CSP only allows images from the site itself), in src/assets/badges/ so they get
// hashed names that can be cached for a year.
import awsCloudPractitioner from '../../assets/badges/aws-cloud-practitioner.webp'
import awsDeveloperAssociate from '../../assets/badges/aws-developer-associate.webp'
import oktaCiamCamper from '../../assets/badges/okta-ciam-camper.webp'

export type Badge = {
  name: string
  issuer: string
  image: string
  link: string
  earned: string // "YYYY-MM"
}

export const badges: Badge[] = [
  {
    name: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services',
    image: awsDeveloperAssociate,
    link: 'https://www.credly.com/badges/f961a76c-95a2-46da-a23a-690b160b099f',
    earned: '2026-07',
  },
  {
    name: 'Okta dev{camps} CIAM Camper',
    issuer: 'Okta',
    image: oktaCiamCamper,
    link: 'https://www.credly.com/badges/769af9df-a436-421f-9da1-a406d8aef4c8',
    earned: '2024-10',
  },
  {
    name: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services',
    image: awsDeveloperAssociate,
    link: 'https://www.credly.com/badges/503b8b2f-2084-4c4a-adae-7fa828b2be9f',
    earned: '2022-08',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    image: awsCloudPractitioner,
    link: 'https://www.credly.com/badges/22d29734-87a6-4e42-aed2-70c66ac34eb3',
    earned: '2022-05',
  },
]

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
