import { mkdir, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import lighthouse from 'lighthouse'
import { launch } from 'chrome-launcher'

const edgePath = process.env.BROWSER_PATH ?? 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const url = process.env.PREVIEW_URL ?? 'http://localhost:4173/'
const screenshotDir = resolve('docs/screenshots')
await mkdir(screenshotDir, { recursive: true })

const browser = await chromium.launch({ executablePath: edgePath, headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
const errors = []
page.on('pageerror', (error) => errors.push(error.message))

try {
  await page.goto(url, { waitUntil: 'networkidle' })
  assert.equal(await page.title(), 'Forma UI — Component library')
  assert.equal(await page.locator('main h1').count(), 1)
  assert.equal(await page.locator('.component-panel').count(), 5)
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light')
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true)
  await page.screenshot({ path: join(screenshotDir, 'desktop-light.png'), fullPage: true })

  await page.getByRole('button', { name: 'Try loading' }).click()
  assert.equal(await page.getByRole('button', { name: 'Working...' }).getAttribute('aria-busy'), 'true')
  assert.equal(await page.getByRole('button', { name: 'Working...' }).isDisabled(), true)
  await page.getByRole('button', { name: 'Try loading' }).waitFor()

  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
  await page.screenshot({ path: join(screenshotDir, 'desktop-dark.png'), fullPage: true })
  await page.reload({ waitUntil: 'networkidle' })
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')

  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await page.setViewportSize({ width: 390, height: 844 })
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true)
  await page.screenshot({ path: join(screenshotDir, 'mobile-light.png'), fullPage: true })

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.getByRole('button', { name: 'Open modal' }).click()
  const dialog = page.getByRole('dialog', { name: 'Create something great' })
  assert.equal(await dialog.getAttribute('aria-modal'), 'true')
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Close dialog')
  await page.keyboard.press('Shift+Tab')
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'Sounds good')
  await page.screenshot({ path: join(screenshotDir, 'modal-open.png') })
  await page.keyboard.press('Escape')
  assert.equal(await dialog.count(), 0)
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'Open modal')

  await page.getByRole('button', { name: 'Validate form' }).click()
  assert.equal(await page.getByRole('textbox', { name: 'Email address' }).getAttribute('aria-invalid'), 'true')
  assert.equal(await page.getByRole('combobox', { name: 'Your role' }).getAttribute('aria-invalid'), 'true')
  await page.evaluate(() => scrollTo(0, 0))
  await page.screenshot({ path: join(screenshotDir, 'form-validation.png'), fullPage: true })
  await page.getByRole('textbox', { name: 'Email address' }).fill('hello@example.com')
  await page.getByRole('combobox', { name: 'Your role' }).selectOption('developer')
  await page.getByRole('button', { name: 'Validate form' }).click()
  assert.equal(await page.getByRole('status').textContent(), ' Looks good!')
  assert.deepEqual(errors, [])
  console.log('Browser checks passed: desktop, mobile, themes, loading, validation, modal focus and Escape.')
} finally {
  await browser.close()
}

const chrome = await launch({ chromePath: edgePath, chromeFlags: ['--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check'] })
try {
  const result = await lighthouse(url, { port: chrome.port, onlyCategories: ['accessibility'], output: 'html', logLevel: 'error' })
  assert.ok(result, 'Lighthouse did not return a report')
  const score = Math.round((result.lhr.categories.accessibility.score ?? 0) * 100)
  const reportPath = join(tmpdir(), 'forma-lighthouse-report.html')
  await writeFile(reportPath, result.report)
  const reportBrowser = await chromium.launch({ executablePath: edgePath, headless: true })
  try {
    const reportPage = await reportBrowser.newPage({ viewport: { width: 1365, height: 900 }, deviceScaleFactor: 1 })
    await reportPage.goto(pathToFileURL(reportPath).href, { waitUntil: 'load' })
    await reportPage.screenshot({ path: join(screenshotDir, 'lighthouse-accessibility.png') })
  } finally {
    await reportBrowser.close()
  }
  console.log(`Lighthouse Accessibility: ${score}/100`)
  const contrastIssues = result.lhr.audits['color-contrast']?.details?.items ?? []
  for (const issue of contrastIssues) console.log(`Contrast issue: ${issue.node?.selector ?? 'unknown'} — ${issue.node?.snippet ?? ''}`)
  assert.ok(score >= 95, `Accessibility score ${score} is below 95`)
} finally {
  await chrome.kill()
}
