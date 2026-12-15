import { expect, test } from '@playwright/test'

const current = (page: import('@playwright/test').Page): Promise<string[]> =>
  page.locator('nav a[aria-current]').allTextContents()

test('on a phone the menu opens, and choosing a section closes it and goes there', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: /menu$/ })
  await menu.click()
  const opened = await menu.getAttribute('aria-expanded')
  await page.getByRole('link', { name: 'Projects' }).click()

  await expect
    .poll(async () => ({ opened, closed: await menu.getAttribute('aria-expanded'), hash: new URL(page.url()).hash }))
    .toEqual({ opened: 'true', closed: 'false', hash: '#projects' })
})

test('pressing a section in the bar highlights it', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await page.getByRole('link', { name: 'Projects' }).click()

  await expect.poll(() => current(page)).toEqual(['Projects'])
})

test('the last section is highlighted at the bottom of the page', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }))

  await expect.poll(() => current(page)).toEqual(['Contact'])
})
