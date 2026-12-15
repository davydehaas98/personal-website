import { render, screen, within } from '@testing-library/react'

import { texts } from '../../testing'
import { Certifications } from './Certifications'

describe('Certifications', () => {
  it('lists the badges by issuer, a renewed badge once and the newest first', () => {
    render(<Certifications />)
    const issuers = screen.getAllByRole('heading', { level: 4 })

    expect(
      Object.fromEntries(
        issuers.map((issuer) => [issuer.textContent, texts(within(issuer.parentElement!).getAllByRole('link'))]),
      ),
    ).toEqual({
      'Amazon Web Services': ['AWS Certified Developer – Associate', 'AWS Certified Cloud Practitioner'],
      Okta: ['Okta dev{camps} CIAM Camper'],
    })
  })
})
