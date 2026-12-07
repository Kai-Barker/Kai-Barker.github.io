import type { QuickEdit } from '../content/quick-edit'
import { toEmbed } from '../lib/video'
import { VideoLink } from './Video'

type Props = Pick<QuickEdit, 'live' | 'repo' | 'video' | 'more'> & { name: string; liveLabel?: string }

export function Links({ name, live, liveLabel = 'Visit site', video, repo, more = [] }: Props) {
  const all = [
    { label: liveLabel, url: live },
    { label: 'Demo video', url: video },
    { label: 'Repository', url: repo },
    ...more,
  ].filter((l): l is { label: string; url: string } => !!l.url)
  if (!all.length) return null

  return (
    <ul className="links">
      {all.map(({ label, url }) => (
        <li key={label}>
          {toEmbed(url) ? (
            <VideoLink url={url} title={`${name}: ${label.toLowerCase()}`}>{label}</VideoLink>
          ) : (
            <a href={url} target="_blank" rel="noreferrer">{label}<Arrow /></a>
          )}
        </li>
      ))}
    </ul>
  )
}

export const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>
