import { chromium } from 'playwright-core'

/**
 * Draws `public/social-card.jpg`, the picture shown when the site's link is
 * shared (Telegram, WhatsApp, Facebook, LinkedIn, X).
 *
 * It opens the built home page and reuses its fonts, colours, photo and hero
 * text, so the card matches the site. Run it again after changing the hero:
 *
 *   pnpm build && node scripts/qa/serve.mjs      (in one terminal)
 *   node scripts/social-card.mjs                 (in another)
 *
 * Chat apps remember old pictures by address. When the picture changes, raise
 * the `?v=` number in `SEO_CONFIG.assets.og`.
 */
const SITE = process.env.SITE ?? 'http://localhost:4321'
const OUT = 'public/social-card.jpg'

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.goto(SITE)
await page.waitForLoadState('networkidle')

await page.evaluate(async () => {
  const text = (el) => el.textContent.trim().replace(/\s+/g, ' ')
  const hero = document.querySelector('#top')
  const words = text(hero.querySelector('h1')).split(' ')
  const titles = [...hero.querySelector('ul').querySelectorAll('li')].map(text)
  const cards = [...hero.querySelectorAll('.brand-card')].map((card) => {
    const [title, org] = [...card.querySelectorAll('span.block')].map(text)
    return { brand: card.dataset.brand, title, org, logo: card.querySelectorAll('img')[1].src }
  })
  const portrait = hero.querySelector('[data-hero-portrait]').outerHTML
  // Short forms: previews are shown small
  const short = { diu: ['Lecturer', 'DIU'], buet: ['B.Sc. in CSE', 'BUET'] }

  document.body.innerHTML = `
    <style>
      body { overflow: hidden; }
      #card { position: fixed; inset: 0; overflow: hidden; background:
        radial-gradient(700px 420px at 78% 30%, rgba(37,99,235,.16), transparent 70%),
        linear-gradient(120deg, #fbfcff 0%, #f1f5fd 55%, #e2eafb 100%); }
      #card .campus { position: absolute; top: -14px; right: -40px; width: 860px; aspect-ratio: 900/640;
        background: url(/backdrop-ece-building.webp) center/contain no-repeat; opacity: .85; }
      #card svg.hills { position: absolute; inset: auto 0 0; width: 100%; height: 190px; fill: var(--fab-accent-bright); }
      #card .figure { position: absolute; right: 34px; bottom: 6px; width: 500px; }
      #card .figure > div { width: 100% !important; margin: 0 !important; }
      #card .text { position: absolute; left: 60px; top: 62px; width: 660px; }
      #card h1 { margin: 0; font-size: 80px; line-height: 1.06; font-weight: 800; letter-spacing: -.028em; color: var(--ink); white-space: nowrap; }
      #card h1 b { color: var(--fab-accent); font-weight: inherit; }
      #card .titles { margin-top: 24px; font-size: 27px; line-height: 1.45; font-weight: 600; color: var(--ink-muted); white-space: nowrap; }
      #card .titles i { display: inline-block; width: 7px; height: 7px; margin: 0 13px 5px; border-radius: 9px; background: var(--fab-accent); }
      #card .orgs { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; margin-top: 30px; }
      #card .orgs div { display: flex; align-items: center; gap: 14px; padding: 9px 24px 9px 14px; border-radius: 18px;
        border: 1.5px solid var(--line-strong); background: rgba(255,255,255,.88); font-size: 25px; font-weight: 500; color: var(--ink-muted); white-space: nowrap; }
      #card .orgs img { width: 38px; height: 38px; object-fit: contain; mix-blend-mode: multiply; }
      #card .orgs strong { color: var(--ink); font-weight: 700; }
    </style>
    <div id="card">
      <div class="campus"></div>
      <svg class="hills" viewBox="0 0 1440 300" preserveAspectRatio="none">
        <path opacity=".05" d="M0 210 C240 120 470 250 760 190 C1040 132 1210 20 1440 0 V300 H0 Z"/>
        <path opacity=".08" d="M560 300 C820 180 1130 200 1440 96 V300 Z"/>
      </svg>
      <div class="figure">${portrait}</div>
      <div class="text">
        <h1>${words.slice(0, 2).join(' ')}<br>${words.slice(2, -1).join(' ')} <b>${words.at(-1)}</b></h1>
        <div class="titles">${titles.slice(0, 2).join('<i></i>')}<br>${titles.slice(2).join('<i></i>')}</div>
        <div class="orgs">${cards
          .map(({ brand, title, org, logo }) => {
            const [t, o] = short[brand] ?? [title, org]
            return `<div><img src="${logo}"><span><strong>${t}</strong>, ${o}</span></div>`
          })
          .join('')}</div>
      </div>
    </div>`
  await document.fonts.ready
  await Promise.all([...document.images].map((img) => img.decode().catch(() => {})))
})
await page.waitForTimeout(500)
await page.screenshot({ path: OUT, type: 'jpeg', quality: 90 })
await browser.close()
console.log(`${OUT} written`)
