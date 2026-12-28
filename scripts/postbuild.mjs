import { writeFile, copyFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Post-processing for the static export.
 *
 * Writes `.nojekyll`: GitHub Pages runs Jekyll over the published tree by
 * default, and Jekyll skips directories beginning with an underscore. Without
 * this marker the entire `_next/` directory is dropped and the site loads
 * unstyled.
 */

const OUT_DIR = new URL('../out/', import.meta.url).pathname
const outDir = process.platform === 'win32' ? OUT_DIR.replace(/^\//, '') : OUT_DIR

async function ensureNoJekyll() {
  const source = join(outDir, '..', 'public', '.nojekyll')
  const target = join(outDir, '.nojekyll')

  if (existsSync(source)) {
    await copyFile(source, target)
  } else {
    await writeFile(target, '')
  }
}

async function main() {
  if (!existsSync(outDir)) {
    console.log('postbuild: no out/ directory, nothing to do')
    return
  }

  await ensureNoJekyll()
}

main().catch((error) => {
  console.error('postbuild failed:', error)
  process.exitCode = 1
})
