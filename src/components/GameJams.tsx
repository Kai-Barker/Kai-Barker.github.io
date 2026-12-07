import { gameJams } from '../content/quick-edit'
import { jamImage } from '../lib/media'
import { Links } from './Links'
import { Panel } from './Panel'

export const GameJams = () => (
  <Panel id="jams" className="shell plain" labelledBy="jams-title">
    <h2 id="jams-title">Game jams</h2>
    <div className="tiles jams">
      {gameJams.map((j) => {
        const image = jamImage(j.image, j.name)
        return (
          <article key={j.name}>
            {image && <img {...image} loading="lazy" />}
            <h3>{j.name}</h3>
            <div className="tile-meta">{`${j.jam}, ${j.year}`}</div>
            <p>{j.description}</p>
            <dl className="jam-facts">
              <div><dt>Theme</dt><dd>{j.theme}</dd></div>
              <div><dt>My part</dt><dd>{j.role}</dd></div>
            </dl>
            {j.note && <p className="tech">{j.note}</p>}
            <Links name={j.name} live={j.itch} liveLabel="Get it on itch.io" video={j.video} repo={j.repo} />
          </article>
        )
      })}
    </div>
  </Panel>
)
