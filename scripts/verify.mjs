import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'

mkdirSync('.screenshots', { recursive: true })

const baseUrl = process.env.BASE_URL || 'http://localhost:3000/'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

const results = []
const errors = []

async function openPage(options = {}) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    ...options,
  })
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`)
  })
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))
  return page
}

const page = await openPage()
await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
await page.waitForSelector('.preloader')
await page.waitForTimeout(1500)
await page.screenshot({ path: '.screenshots/01-launch-animation.png' })
results.push('captured launch animation')

await page.waitForSelector('.preloader', { state: 'detached', timeout: 12000 })
await page.waitForTimeout(800)
await page.screenshot({ path: '.screenshots/02-hero.png' })
results.push('preloader exited; hero captured')

const title = await page.locator('.hero-title').innerText()
results.push(`hero title: ${title.replace(/\n/g, ' / ')}`)

async function shot(section, name) {
  await page.locator(section).scrollIntoViewIfNeeded()
  await page.waitForTimeout(1000)
  await page.screenshot({ path: `.screenshots/${name}.png` })
  results.push(`captured ${name}`)
}

await shot('#about', '03-about')
await shot('#services', '04-services')
await shot('#work', '05-work')
await shot('#process', '06-process')
await shot('#team', '07-team')
await shot('.testimonials', '08-testimonials')
await shot('#contact', '09-contact')
await page.locator('.site-footer').scrollIntoViewIfNeeded()
await page.waitForTimeout(800)
await page.screenshot({ path: '.screenshots/10-footer.png' })
results.push('captured footer')

// Filters
await page.locator('#work').scrollIntoViewIfNeeded()
await page.waitForTimeout(500)
await page.getByRole('button', { name: 'SaaS' }).click()
await page.waitForTimeout(900)
const saasCards = await page.locator('.work-card').count()
results.push(`SaaS filter cards: ${saasCards}`)
await page.screenshot({ path: '.screenshots/11-work-filtered.png' })
await page.getByRole('button', { name: 'All' }).click()
await page.waitForTimeout(500)

// Case study modal
await page.locator('.work-hit').first().click()
await page.waitForSelector('.case-panel')
await page.waitForTimeout(700)
await page.screenshot({ path: '.screenshots/12-case-study-modal.png' })
const caseTitle = await page.locator('#case-title').innerText()
results.push(`case modal opened: ${caseTitle}`)
await page.keyboard.press('Escape')
await page.waitForSelector('.case-panel', { state: 'detached' })
results.push('case modal closed with Escape')

// Form validation + success
await page.locator('#contact').scrollIntoViewIfNeeded()
await page.waitForTimeout(600)
await page.getByRole('button', { name: 'Send enquiry' }).click()
await page.waitForTimeout(300)
const errorCount = await page.locator('.form-error').count()
results.push(`empty form error messages: ${errorCount}`)
await page.locator('#cf-name').fill('Jordan Lee')
await page.locator('#cf-email').fill('jordan@example.com')
await page.locator('#cf-message').fill('We need a new marketing site and a product dashboard for our fintech launch.')
await page.getByRole('button', { name: 'Send enquiry' }).click()
await page.waitForSelector('.form-success', { timeout: 5000 })
await page.waitForTimeout(500)
await page.screenshot({ path: '.screenshots/13-form-success.png' })
results.push('form success state reached')

// Mobile
const mobile = await openPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
await mobile.goto(baseUrl, { waitUntil: 'domcontentloaded' })
await mobile.waitForSelector('.preloader', { state: 'detached', timeout: 12000 })
await mobile.waitForTimeout(600)
await mobile.screenshot({ path: '.screenshots/14-mobile-hero.png' })
await mobile.getByRole('button', { name: 'Open menu' }).click()
await mobile.waitForTimeout(700)
await mobile.screenshot({ path: '.screenshots/15-mobile-menu.png' })
await mobile.getByRole('button', { name: 'Close menu' }).click()
await mobile.waitForTimeout(500)
await mobile.locator('#work').scrollIntoViewIfNeeded()
await mobile.waitForTimeout(1000)
await mobile.screenshot({ path: '.screenshots/16-mobile-work.png' })
await mobile.locator('#team').scrollIntoViewIfNeeded()
await mobile.waitForTimeout(1000)
await mobile.screenshot({ path: '.screenshots/17-mobile-team.png' })
await mobile.locator('#contact').scrollIntoViewIfNeeded()
await mobile.waitForTimeout(800)
await mobile.screenshot({ path: '.screenshots/18-mobile-contact.png' })
results.push('captured mobile views')

// Horizontal overflow check
const overflow = await mobile.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  innerWidth: window.innerWidth,
}))
results.push(`mobile overflow: scrollWidth=${overflow.scrollWidth}, innerWidth=${overflow.innerWidth}`)

console.log('RESULTS')
results.forEach((line) => console.log(`- ${line}`))
console.log(`CONSOLE ERRORS: ${errors.length}`)
errors.forEach((line) => console.log(`! ${line}`))

await browser.close()
