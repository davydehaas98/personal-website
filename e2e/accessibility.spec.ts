import { expect, test } from '@playwright/test'
import axe, { type AxeResults } from 'axe-core'

test('has no accessibility violations, with real colours, in both themes and with the menu open', async ({ page }) => {
  const violations: Record<string, string[]> = {}
  const scan = async (name: string): Promise<void> => {
    await page.addScriptTag({ content: axe.source })
    const results = await page.evaluate<AxeResults>('axe.run()')
    violations[name] = results.violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.html).join(' ')}`)
  }

  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await scan('dark')
  await page.getByRole('button', { name: 'Switch to light mode' }).click()
  await scan('light')
  await page.setViewportSize({ width: 375, height: 800 })
  await page.getByRole('button', { name: 'Open menu' }).click()
  await scan('menu')

  expect(violations).toEqual({ dark: [], light: [], menu: [] })
})
