import { education, recognition, type DisciplineInfo } from '../content/profile'
import { disciplineOf, ViewLink } from '../lib/nav'
import { Aurora, Panel } from './Panel'

export const About = ({ info }: { info: DisciplineInfo }) => (
  <Panel id="about" className="shell about" labelledBy="skills-title" backdrop={<Aurora />}>
    <h2 id="skills-title">Skills</h2>
    <dl className="skills">
      {info.skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}
    </dl>
    <div className="about-grid">
      <div>
        <h3>Awards and nominations</h3>
        <ul className="plainlist">
          {recognition.map((r) => (
            <li key={r.project}>
              <ViewLink to={disciplineOf(r.project)} anchor={r.project}>{r.title}</ViewLink>
              <span>{r.detail}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Education</h3>
        <ul className="plainlist">
          {education.map((e) => (
            <li key={e.title}><b>{e.title}</b><span>{e.where}</span><span>{e.detail}</span></li>
          ))}
        </ul>
      </div>
    </div>
  </Panel>
)
