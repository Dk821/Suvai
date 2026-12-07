// Replace any photo: put a new file in image-sources/ with the same name, then run `npm run images`.
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'image-sources'
const OUT = 'src/assets/images'
await fs.mkdir(OUT, { recursive: true })

for (const file of await fs.readdir(SRC)) {
  if (!/\.(jpe?g|png|webp)$/i.test(file)) continue
  const name = path.parse(file).name
  const widths = name === 'hero' ? [640, 1280, 1920] : [640, 1280]
  for (const w of widths) {
    await sharp(path.join(SRC, file))
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 72 })
      .toFile(path.join(OUT, `${name}-${w}.webp`))
  }
}

// Brand logo: trim the transparent margin around the banana leaf.
const logo = await sharp('logo.png').trim({ threshold: 20 }).toBuffer()
await sharp(logo).resize({ width: 480 }).webp({ quality: 90 }).toFile(`${OUT}/logo.webp`)
await sharp(logo).resize(192, 192, { fit: 'contain', background: '#00000000' }).png().toFile('public/favicon.png')
await sharp(`${SRC}/hero.jpg`).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toFile('public/og-image.jpg')
console.log('Images optimised.')
