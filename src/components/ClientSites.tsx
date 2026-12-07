import { clientSites } from '../content/projects'
import { quickEdit } from '../content/quick-edit'
import { photosFor } from '../lib/media'
import { Links } from './Links'
import { Panel } from './Panel'
import { Status } from './Status'

export const ClientSites = () => (
  <Panel id="clients" className="shell plain" labelledBy="clients-title">
    <h2 id="clients-title">Client sites</h2>
    <p className="sub">Freelance work, designed and built for two clients.</p>
    <div className="tiles">
      {clientSites.map((c) => {
        const photo = photosFor(c.id, c.name)[0]
        return (
          <article key={c.id}>
            {photo && <img src={photo.src} width={photo.width} height={photo.height} alt={`${c.name} home page`} loading="lazy" />}
            <h3>{c.name}</h3>
            <div className="tile-meta"><Status status={quickEdit[c.id].status} />{c.date && <span>{c.date}</span>}</div>
            <p>{c.text}</p>
            <p className="tech">{c.tech}</p>
            <Links name={c.name} {...quickEdit[c.id]} />
          </article>
        )
      })}
    </div>
  </Panel>
)
