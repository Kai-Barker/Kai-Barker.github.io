import type { ReactNode } from 'react'
import type { Photo } from '../lib/media'
import { Arrow } from './Links'

/* Building blocks for the "How it's built" sections. */

export const Block = ({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) => (
  <div className="block">
    <h3>{title}</h3>
    {intro && <p className="soft">{intro}</p>}
    {children}
  </div>
)

export const Boxes = ({ items, cols = 2 }: { items: { title?: string; text: string; big?: string }[]; cols?: 2 | 3 }) => (
  <div className={`grid${cols}`}>
    {items.map((b) => (
      <div className="box" key={b.text}>
        {b.big && <span className="big">{b.big}</span>}
        {b.title && <h4>{b.title}</h4>}
        <p>{b.text}</p>
      </div>
    ))}
  </div>
)

export const List = ({ items }: { items: string[] }) => (
  <ul className="bullets">{items.map((i) => <li key={i}>{i}</li>)}</ul>
)

export const Stack = ({ rows }: { rows: [tech: string, use: string][] }) => (
  <Block title="Tech stack">
    <dl className="stack">
      {rows.map(([tech, use]) => <div key={tech}><dt>{tech}</dt><dd>{use}</dd></div>)}
    </dl>
  </Block>
)

export const Docs = ({ links }: { links: { label: string; url: string }[] }) => (
  <ul className="docs">
    {links.map((l) => <li key={l.label}><a href={l.url}>{l.label}<Arrow /></a></li>)}
  </ul>
)

/** A picture that takes up `span` of 12 columns */
export const Figure = ({ span, caption, ...img }: Omit<Photo, 'caption'> & { span: number; caption: string }) => (
  <figure style={{ gridColumn: `span ${span}` }}>
    <img {...img} loading="lazy" />
    <figcaption>{caption}</figcaption>
  </figure>
)

export function Gallery({ items }: { items: Photo[] }) {
  const tall = items.every((i) => i.height > i.width)
  return (
    <div className={tall ? 'gallery tall' : 'gallery'}>
      {items.map(({ caption, ...img }) => (
        <figure key={img.src}>
          <img {...img} loading="lazy" />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}
