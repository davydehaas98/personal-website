import securityTxt from '../public/.well-known/security.txt?raw'

describe('security.txt', () => {
  // It's invalid once expired (RFC 9116), so this fails a month ahead as a reminder to move the date.
  it('expires more than a month from now', () => {
    const expires = /^Expires: (.+)$/m.exec(securityTxt)?.[1] ?? ''
    const daysLeft = Math.floor((Date.parse(expires) - Date.now()) / 86_400_000)

    expect({ expires, enoughTimeLeft: daysLeft > 30 }).toEqual({ expires, enoughTimeLeft: true })
  })
})
