import { expect, test } from '@playwright/test'

test('the page does not scroll sideways, on a small phone, a phone and a desktop', async ({ page }) => {
  const overflow: Record<number, boolean> = {}
  for (const width of [320, 375, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    overflow[width] = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
  }

  expect(overflow).toEqual({ 320: false, 375: false, 1280: false })
})

test('the projects are in one, two or three columns as the window gets wider', async ({ page }) => {
  const columns: Record<number, number> = {}
  for (const width of [375, 800, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    columns[width] = await page.evaluate(
      () => getComputedStyle(document.querySelector('#projects ul')!).gridTemplateColumns.split(' ').length,
    )
  }

  expect(columns).toEqual({ 375: 1, 800: 2, 1280: 3 })
})
