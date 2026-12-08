import { quickEdit, type ProjectId } from '../content/quick-edit'

export interface Photo {
  src: string
  width: number
  height: number
  alt: string
  caption?: string
}

// Every photo in src/media/<id>/ is picked up here, rotated the right way up,
// resized, converted to WebP and stripped of metadata such as GPS location.
const files = import.meta.glob<{ src: string; width: number; height: number }>(
  '../media/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}',
  { eager: true, import: 'default', query: { w: '1600', withoutEnlargement: 'true', format: 'webp', as: 'metadata' } },
)

const byName = new Intl.Collator('en', { numeric: true })

const entries = Object.entries(files)
  .map(([path, image]) => {
    const [folder, file] = path.split('/').slice(-2)
    return { folder, file, image }
  })
  .sort((a, b) => byName.compare(a.file, b.file))

export function photosFor(id: ProjectId, name: string): Photo[] {
  const captions = quickEdit[id].captions ?? {}
  return entries
    .filter((e) => e.folder === id)
    .map(({ file, image }) => ({
      src: image.src,
      width: image.width,
      height: image.height,
      caption: captions[file],
      alt: captions[file] ?? `${name}: ${readable(file)}`,
    }))
}

export function jamImage(file: string | undefined, name: string): Photo | undefined {
  const entry = entries.find((e) => e.folder === 'jams' && e.file === file)
  return entry && { src: entry.image.src, width: entry.image.width, height: entry.image.height, alt: `${name} screenshot` }
}

/** The photo of you in the About section: the first file in src/media/me/ */
export const portrait = entries.find((e) => e.folder === 'me')?.image

/** '2-wiring_motors.jpg' becomes 'wiring motors' */
function readable(file: string) {
  return file.replace(/\.\w+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ') || 'photo'
}
