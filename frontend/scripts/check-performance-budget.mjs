import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'

const DIST_DIR = path.resolve('dist')
const ASSETS_DIR = path.join(DIST_DIR, 'assets')
const IMAGES_DIR = path.join(DIST_DIR, 'images')

const BUDGETS = {
  entryJsGzipKb: 130,
  maxChunkRawKb: 500,
  totalCssGzipKb: 35,
  maxImageRawKb: 500,
}

function gzipKb(buf) {
  return zlib.gzipSync(buf).length / 1024
}

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return []
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walkFiles(full))
    else out.push(full)
  }
  return out
}

const html = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8')
const scriptMatch = html.match(/src="\/assets\/([^"]+\.js)"/)
if (!scriptMatch) {
  console.error('Could not find entry JS bundle in dist/index.html')
  process.exit(1)
}

const entryFile = path.join(ASSETS_DIR, scriptMatch[1])
const entryBuf = fs.readFileSync(entryFile)
const entryGzipKb = gzipKb(entryBuf)

const assetFiles = fs.readdirSync(ASSETS_DIR)
let maxJsRawKb = 0
let totalCssGzipKb = 0

for (const file of assetFiles) {
  const buf = fs.readFileSync(path.join(ASSETS_DIR, file))
  if (file.endsWith('.js')) {
    maxJsRawKb = Math.max(maxJsRawKb, buf.length / 1024)
  } else if (file.endsWith('.css')) {
    totalCssGzipKb += gzipKb(buf)
  }
}

let maxImageRawKb = 0
let maxImageName = ''
for (const imgPath of walkFiles(IMAGES_DIR)) {
  const kb = fs.statSync(imgPath).size / 1024
  if (kb > maxImageRawKb) {
    maxImageRawKb = kb
    maxImageName = path.relative(IMAGES_DIR, imgPath)
  }
}

const checks = [
  {
    label: `Initial Entry JS (${scriptMatch[1]}) gzipped`,
    actual: `${entryGzipKb.toFixed(2)} KB`,
    budget: `<= ${BUDGETS.entryJsGzipKb} KB`,
    pass: entryGzipKb <= BUDGETS.entryJsGzipKb,
  },
  {
    label: 'Largest JS Chunk (raw)',
    actual: `${maxJsRawKb.toFixed(2)} KB`,
    budget: `<= ${BUDGETS.maxChunkRawKb} KB`,
    pass: maxJsRawKb <= BUDGETS.maxChunkRawKb,
  },
  {
    label: 'Total CSS gzipped',
    actual: `${totalCssGzipKb.toFixed(2)} KB`,
    budget: `<= ${BUDGETS.totalCssGzipKb} KB`,
    pass: totalCssGzipKb <= BUDGETS.totalCssGzipKb,
  },
  {
    label: `Largest Image Asset (${maxImageName || 'none'})`,
    actual: `${maxImageRawKb.toFixed(2)} KB`,
    budget: `<= ${BUDGETS.maxImageRawKb} KB`,
    pass: maxImageRawKb <= BUDGETS.maxImageRawKb,
  },
]

console.log('\nPerformance Budget Report:')
for (const c of checks) {
  console.log(`- [${c.pass ? 'PASS' : 'FAIL'}] ${c.label}: ${c.actual} (budget ${c.budget})`)
}

if (checks.some((c) => !c.pass)) {
  process.exit(1)
}
