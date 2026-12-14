import { errorOf } from '../../testing'
import badges from './badges.json'
import { badgeImage } from './Certifications'

describe('certifications', () => {
  it('has an image for every badge and stops on a missing one', () => {
    expect({
      missing: badges.filter((badge) => errorOf(() => badgeImage(badge.image))).map((badge) => badge.name),
      found: badgeImage('okta-ciam-camper').endsWith('.webp'),
      unknown: errorOf(() => badgeImage('okta-ciam-campr')),
    }).toEqual({
      missing: [],
      found: true,
      unknown: 'No image for badge "okta-ciam-campr": add src/assets/badges/okta-ciam-campr.webp',
    })
  })
})
