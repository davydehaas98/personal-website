import html from '../index.html?raw'
import manifest from '../public/manifest.json'
import themeScript from '../public/theme.js?raw'
import profile from './components/home/profile.json'

import css from './index.css?raw'

const meta = (attribute: 'name' | 'property', value: string): string | undefined =>
  new RegExp(`<meta\\s+${attribute}="${value}"\\s+content="([^"]*)"`).exec(html)?.[1]

describe('metadata', () => {
  it('names the person the same way as the page', () => {
    const { name, role, employer } = profile

    expect({
      title: /<title>([^<]*)<\/title>/.exec(html)?.[1],
      siteName: meta('property', 'og:site_name'),
      imageAlt: meta('property', 'og:image:alt'),
      manifest: [manifest.name, manifest.short_name],
      describedWithEmployer: meta('name', 'description')?.includes(employer),
    }).toEqual({
      title: name,
      siteName: name,
      imageAlt: `${name}, ${role} at ${employer}`,
      manifest: [name, name],
      describedWithEmployer: true,
    })
  })

  it('uses the page colour of index.css in the files that can not read it', () => {
    const [light, dark] = /--color-page: light-dark\((#\w+), (#\w+)\)/.exec(css)?.slice(1) ?? []

    expect({
      meta: meta('name', 'theme-color'),
      manifest: [manifest.theme_color, manifest.background_color],
      lightInScript: themeScript.includes(`'${light}'`),
    }).toEqual({ meta: dark, manifest: [dark, dark], lightInScript: true })
  })
})
