import { contact, studying, type DisciplineInfo } from '../content/profile'
import type { Project } from '../content/projects'
import { cvUrl, quickEdit } from '../content/quick-edit'
import { ViewLink } from '../lib/nav'
import { Cover } from './Cover'
import { Arrow } from './Links'
import { Aurora, Panel } from './Panel'
import { Status } from './Status'
import { Switch } from './Switch'

export function Hero({ info, projects }: { info: DisciplineInfo; projects: Project[] }) {
  return (
    <Panel className="shell hero" labelledBy="name" backdrop={<Aurora />}>
      <div className="hero-grid">
        <h1 id="name"><span>Hi, I’m</span> Kai Barker</h1>
        <div className="hero-copy">
          <p className="lead">{info.lead}</p>
          <p>{studying}</p>
          <ContactList />
        </div>
      </div>
      <Switch view={info.id} size="large" />
      <ul className={`cards n${projects.length}`} aria-label="Projects">
        {projects.map((p) => (
          <li key={p.id}>
            <ViewLink to={p.discipline} anchor={p.id} className={`card t-${p.id}`}>
              <Cover project={p} card />
              <span className="card-body">
                <b>{p.name}</b>
                <span>{p.kind}</span>
                <Status status={quickEdit[p.id].status} />
              </span>
            </ViewLink>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

export const ContactList = ({ email = true }: { email?: boolean }) => (
  <ul className="contact">
    {cvUrl && <li><a className="cv" href={cvUrl} download>Download CV</a></li>}
    <li><a href={contact.github}>GitHub<Arrow /></a></li>
    <li><a href={contact.linkedin}>LinkedIn<Arrow /></a></li>
    {email && <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
  </ul>
)
