import { globSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { setTimeout as wait } from 'node:timers/promises'
import sharp from 'sharp'
import type { Plugin } from 'vite'

const MAX = 2000 // longest side, in pixels

/**
 * This repository is public, and phone photos can contain the place they were taken.
 * Turns a photo the right way up, shrinks it and removes its metadata, in place.
 */
async function clean(file: string) {
  const input = await readFile(file)
  const { width, height, exif, xmp, iptc } = await sharp(input).metadata()
  if (!exif && !xmp && !iptc && Math.max(width, height) <= MAX) return
  // Writes back in the same format. Sharp leaves metadata out unless asked to keep it.
  const output = await sharp(input, { failOn: 'error' })
    .rotate()
    .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
    .toBuffer()
  await writeFile(file, output)
  console.log(`cleaned ${file}`)
}

/** Cleans src/media when the site starts or builds, and whenever a photo is added while it's running. */
export const cleanPhotos = (): Plugin => ({
  name: 'clean-photos',
  async buildStart() {
    for (const file of globSync('src/media/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}')) await clean(file)
  },
  configureServer(server) {
    server.watcher.on('add', async (file) => {
      if (!/[\\/]src[\\/]media[\\/].+\.(jpe?g|png|webp)$/i.test(file)) return
      // A big photo may still be copying, so try a few times
      for (let attempt = 1; attempt <= 5; attempt++) {
        await wait(1000)
        try {
          return await clean(file)
        } catch (error) {
          if (attempt === 5) server.config.logger.error(`Could not clean ${file}: ${error}`)
        }
      }
    })
  },
})
