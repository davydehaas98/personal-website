const luminance = (hex: string): number => {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const value = parseInt(hex.slice(i, i + 2), 16) / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: string, b: string): number => {
  const [light, dark] = [luminance(a), luminance(b)].toSorted((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

// The card colours: --color-surface in index.css (logos.test.ts checks they match).
export const surface = { light: 'ffffff', dark: '141416' }

// A brand colour that would all but vanish on the cards of one theme (white on white, black on dark) falls back
// to the text colour in that theme only.
export const invisibleOn = (hex: string): 'light' | 'dark' | undefined => {
  if (contrast(hex, surface.light) < 1.3) {
    return 'light'
  }
  if (contrast(hex, surface.dark) < 1.5) {
    return 'dark'
  }
  return undefined
}
