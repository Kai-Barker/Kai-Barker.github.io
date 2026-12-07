import type { ComponentType } from 'react'
import { ArtifaxDetails } from '../case-studies/Artifax'
import { GardenGrownDetails } from '../case-studies/GardenGrown'
import { QuestackDetails } from '../case-studies/Questack'
import type { Project } from '../content/projects'
import { quickEdit, type ProjectId } from '../content/quick-edit'
import { photosFor } from '../lib/media'
import { scrollToElement } from '../lib/scroll'
import { Boxes, Gallery } from './blocks'
import { Cover } from './Cover'
import { Links } from './Links'
import { Panel } from './Panel'
import { Status } from './Status'

const logos: Partial<Record<ProjectId, string>> = {
  questack: '/assets/qs-logo.png',
  artifax: '/assets/ax-logo.png',
  gardengrown: '/assets/gg-logo.png',
}

const caseStudies: Partial<Record<ProjectId, { covers: string; Details: ComponentType }>> = {
  questack: { covers: 'AI guard rails, architecture, testing and stack', Details: QuestackDetails },
  artifax: { covers: 'My code, data model, testing and stack', Details: ArtifaxDetails },
  gardengrown: { covers: 'Design decisions, data model, testing and stack', Details: GardenGrownDetails },
}

const screens: Partial<Record<ProjectId, Parameters<typeof Gallery>[0]['items']>> = {
  questack: [
    { src: '/assets/qs-shipsai.webp', width: 1400, height: 685, alt: 'A read-and-explain quest with the Ship’s AI chat open', caption: 'Read and explain, with the Ship’s AI on hand' },
    { src: '/assets/qs-bughunt.webp', width: 1400, height: 689, alt: 'A bug hunt quest in the code editor', caption: 'Bug hunt: find the line, then fix it' },
    { src: '/assets/qs-editor.webp', width: 1400, height: 682, alt: 'The admin quest editor', caption: 'Admins write quests and answer keys here' },
  ],
  artifax: [
    { src: '/assets/ax-queue.webp', width: 1400, height: 788, alt: 'Crafting queue with active and queued orders', caption: 'Crafting queue' },
    { src: '/assets/ax-inventory.webp', width: 1400, height: 788, alt: 'Inventory management table', caption: 'Inventory per branch' },
    { src: '/assets/ax-analytics.webp', width: 1400, height: 788, alt: 'Admin analytics chart of crafted volumes', caption: 'Admin analytics' },
  ],
  gardengrown: [
    { src: '/assets/gg-splash.webp', width: 647, height: 1400, alt: 'Garden Grown splash screen', caption: 'Splash' },
    { src: '/assets/gg-onboarding.webp', width: 647, height: 1400, alt: 'First onboarding slide', caption: 'Onboarding' },
    { src: '/assets/gg-dashboard.webp', width: 647, height: 1400, alt: 'Dashboard with garden stats and a carousel of gardens', caption: 'Dashboard' },
    { src: '/assets/gg-garden.webp', width: 647, height: 1400, alt: 'A decorated garden with plants, water and paths', caption: 'The garden' },
  ],
}

export function World({ project: p, flip }: { project: Project; flip: boolean }) {
  const study = caseStudies[p.id]
  const gallery = [...(screens[p.id] ?? []), ...photosFor(p.id, p.name).slice(1)]
  const titleId = `${p.id}-title`

  return (
    <Panel id={p.id} className={`world t-${p.id}`} labelledBy={titleId} backdrop={<div className="backdrop" aria-hidden="true" />}>
      <header className="world-head">
        <div className="world-title">
          {logos[p.id] && <img src={logos[p.id]} alt="" width="96" height="96" />}
          <h2 id={titleId}>{p.name}</h2>
        </div>
        <p className="tagline">{p.tagline}</p>
      </header>

      <div className={flip ? 'world-main flip' : 'world-main'}>
        <div className="world-cover"><Cover project={p} /></div>
        <div className="world-text">
          {(quickEdit[p.id].status || p.award) && (
            <div className="marks">
              <Status status={quickEdit[p.id].status} />
              {p.award && <span className="award">{p.award}</span>}
            </div>
          )}
          {p.summary.map((text) => <p key={text}>{text}</p>)}
          <dl className="facts">
            {p.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>)}
          </dl>
          <Links name={p.name} {...quickEdit[p.id]} />
        </div>
      </div>

      {(study || p.notes) && (
        <details className="deep">
          <summary>
            <b>How it’s built</b>
            <span>{study?.covers ?? p.notes?.map((n) => n.title).join(', ')}</span>
          </summary>
          {study && <study.Details />}
          {p.notes && <div className="block"><Boxes items={p.notes} /></div>}
          <button
            type="button"
            className="deep-close"
            onClick={(e) => {
              const details = e.currentTarget.closest('details')!
              details.open = false
              details.querySelector('summary')!.focus({ preventScroll: true })
              scrollToElement(details, { offset: window.innerHeight / 3, instant: true })
            }}
          >
            Close the technical details
          </button>
        </details>
      )}

      {gallery.length > 0 && <Gallery items={gallery} />}
    </Panel>
  )
}
