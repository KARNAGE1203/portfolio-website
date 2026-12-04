import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve('public', 'img')

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name)
    return entry.isDirectory() ? walk(fullPath) : [fullPath]
  })
}

let saved = 0
let optimized = 0

for (const file of walk(root)) {
  if (!/\.webp$/i.test(file)) continue

  const before = fs.statSync(file).size
  const metadata = await sharp(file).metadata()
  const maxDimension = 1920
  const resize = metadata.width > maxDimension || metadata.height > maxDimension
    ? { width: metadata.width > metadata.height ? maxDimension : undefined, height: metadata.height >= metadata.width ? maxDimension : undefined, fit: 'inside', withoutEnlargement: true }
    : undefined

  let pipeline = sharp(file)
  if (resize) pipeline = pipeline.resize(resize)
  const buffer = await pipeline.webp({ quality: 78, effort: 6, smartSubsample: true }).toBuffer()

  if (buffer.length < before) {
    fs.writeFileSync(file, buffer)
    saved += before - buffer.length
    optimized += 1
  }
}

console.log(`Optimized ${optimized} WebP images; saved ${(saved / 1024 / 1024).toFixed(2)} MB.`)
