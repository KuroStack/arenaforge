import { test, expect } from '@playwright/test'

test.describe('Application startup', () => {
  test('loads with no console errors, page errors or failed requests', async ({ page }) => {
    const problems: string[] = []
    page.on('console', m => { if (m.type() === 'error') problems.push(`console: ${m.text()}`) })
    page.on('pageerror', e => problems.push(`pageerror: ${e.message}`))
    page.on('requestfailed', r => problems.push(`requestfailed: ${r.url()}`))
    page.on('response', r => { if (r.status() >= 400) problems.push(`http ${r.status()}: ${r.url()}`) })

    await page.goto('/')
    await page.locator('canvas').waitFor()
    await page.waitForTimeout(500)

    expect(problems).toEqual([])
  })

  test('canvas has size and actually draws something', async ({ page }) => {
    await page.goto('/')
    const canvas = page.locator('canvas')
    await canvas.waitFor()
    await page.waitForTimeout(500)

    const box = await canvas.boundingBox()
    expect(box!.width).toBeGreaterThan(100)
    expect(box!.height).toBeGreaterThan(100)

    // Presence of <canvas> is not proof of rendering: compare the page with and
    // without the canvas visible; a drawn scene must change the pixels.
    const withCanvas = await page.screenshot()
    await canvas.evaluate(el => { (el as HTMLElement).style.visibility = 'hidden' })
    const withoutCanvas = await page.screenshot()
    expect(withCanvas.equals(withoutCanvas)).toBe(false)
  })
})
