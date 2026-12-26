// Reprint the same window frames as tools/sade/capture/frames.js, and the sharing card.
// Uses the local cwebp encoder. No second set of pictures is requested by either page.
import { mkdtempSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { open } from './lib.mjs'

for (const [size, dpr] of [['1280x672', 2], ['390x740', 2], ['1200x630', 1]]) {
  const { page, base, close } = await open({ size, dpr, lazy: true })
  try {
    const share = dpr === 1
    await page.goto(base + 'en/?quality=high&t=2')
    await page.waitForFunction(() => window.__film?.ready)
    await page.addStyleTag({ content: 'nav {visibility:hidden!important}' })
    if (!share) await page.evaluate(() => window.__film.load())
    await page.evaluate(p => window.__film.setProgress(p), share ? 0 : 2.33)
    await page.waitForTimeout(2500)
    if (share) await page.screenshot({ path: 'public/art/share-en.jpg', quality: 94 })
    else {
      const folder = mkdtempSync('.english-plate-')
      const input = folder + '/windows.png'
      const save = (suffix, ...resize) => execFileSync('cwebp', ['-quiet', '-q', '86', ...resize, input, '-o', 'public/sade/windows-en' + suffix + '.webp'])
      try {
        await page.screenshot({ path: input })
        if (size === '390x740') save('-tall')
        else { save(''); save('-1x', '-resize', '1440', '0') }
      } finally { rmSync(folder, { recursive: true }) }
    }
  } finally { await close() }
}
