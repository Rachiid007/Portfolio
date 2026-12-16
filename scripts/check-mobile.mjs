import { chromium, devices } from 'playwright'

const base = process.argv[2] || 'http://127.0.0.1:4322'
const paths = ['/fr/', '/fr/contact/', '/fr/services/plomberie/', '/fr/zones/']
const iphone = devices['iPhone 13']

const browser = await chromium.launch()
const context = await browser.newContext({
  ...iphone,
  locale: 'fr-BE',
})
const page = await context.newPage()

const issues = []

for (const path of paths) {
  const url = `${base}${path}`
  await page.goto(url, { waitUntil: 'networkidle' })
  const metrics = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth
    const scrollW = document.documentElement.scrollWidth
    const menu = document.querySelector('[data-menu-toggle]')
    const menuBox = menu?.getBoundingClientRect()
    const menuStyle = menu ? getComputedStyle(menu) : null
    const nav = document.querySelector('[data-site-nav]')
    const navStyle = nav ? getComputedStyle(nav) : null
    const header = document.querySelector('.header-inner')
    const headerH = header?.getBoundingClientRect().height ?? 0
    const overflowEls = [...document.querySelectorAll('*')]
      .filter((el) => {
        const r = el.getBoundingClientRect()
        return r.width > vw + 2 && r.right > vw + 2
      })
      .slice(0, 8)
      .map((el) => `${el.tagName}.${el.className}`.slice(0, 80))

    return {
      vw,
      scrollW,
      hOverflow: scrollW > vw + 1,
      menuVisible: menuStyle?.display !== 'none' && menuStyle?.visibility !== 'hidden',
      menuInView:
        menuBox &&
        menuBox.width > 0 &&
        menuBox.height > 0 &&
        menuBox.top >= 0 &&
        menuBox.left >= 0 &&
        menuBox.right <= vw + 1,
      navPosition: navStyle?.position,
      navTransform: navStyle?.transform,
      headerH,
      overflowEls,
    }
  })

  if (metrics.hOverflow) issues.push(`${path}: horizontal scroll ${metrics.scrollW}px > ${metrics.vw}px`)
  if (!metrics.menuVisible) issues.push(`${path}: menu toggle hidden`)
  if (!metrics.menuInView) issues.push(`${path}: menu toggle not in viewport`)
  if (metrics.headerH > 120) issues.push(`${path}: header height ${Math.round(metrics.headerH)}px (too tall)`)
  if (metrics.overflowEls.length) {
    issues.push(`${path}: wide elements: ${metrics.overflowEls.join(', ')}`)
  }

  console.log(JSON.stringify({ path, ...metrics }))
  await page.screenshot({ path: `scripts/mobile-shot-${path.replace(/\//g, '_')}.png`, fullPage: true })
}

await browser.close()
console.log('\n--- ISSUES ---')
console.log(issues.length ? issues.join('\n') : 'None detected')