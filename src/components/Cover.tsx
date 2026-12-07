import type { Project } from '../content/projects'
import type { ProjectId } from '../content/quick-edit'
import { photosFor, type Photo } from '../lib/media'

/** Covers for the projects whose images live in public/assets */
const builtIn: Partial<Record<ProjectId, { hero: Photo; card: Photo }>> = {
  questack: {
    hero: { src: '/assets/qs-hero.webp', width: 1600, height: 1200, alt: 'Questack’s galaxy map, sector map, quest list and quest-cleared screens' },
    card: { src: '/assets/qs-banner.webp', width: 1280, height: 480, alt: '' },
  },
  artifax: {
    hero: { src: '/assets/ax-hero.webp', width: 1800, height: 1013, alt: 'Artifax’s user management screen on a laptop, beside the Artifax logo' },
    card: { src: '/assets/ax-hero.webp', width: 1800, height: 1013, alt: '' },
  },
  gardengrown: {
    hero: { src: '/assets/gg-hero.webp', width: 1800, height: 1200, alt: 'A Garden Grown garden on a phone, resting on stone tiles' },
    card: { src: '/assets/gg-banner.webp', width: 1280, height: 480, alt: '' },
  },
}

/** Your first photo if there is one, otherwise the built-in image. */
export function Cover({ project, card = false }: { project: Project; card?: boolean }) {
  const photo = photosFor(project.id, project.name)[0] ?? builtIn[project.id]?.[card ? 'card' : 'hero']
  if (!photo) return null
  const portrait = !card && photo.height > photo.width
  return (
    <img
      className={portrait ? 'cover portrait' : 'cover'}
      src={photo.src}
      width={photo.width}
      height={photo.height}
      alt={card ? '' : photo.alt}
      loading={card ? 'eager' : 'lazy'}
    />
  )
}
