import { Block, Boxes, Docs, Figure, Stack } from '../components/blocks'

const docs = 'https://github.com/Kai-Barker/Questack/blob/main/docs'

export const QuestackDetails = () => (
  <>
    <Block title="Keeping the AI honest" intro="The Ship’s AI runs on Google Gemini (Flash and Flash-Lite). It adjusts to the learner: Cadets get metaphors, Pilots get plain terms and Commanders get trade-offs. The rules below hold for everyone.">
      <Boxes
        cols={3}
        items={[
          { title: 'Never gives the answer', text: 'It holds even when asked again and again. Hints stop short of the last step.' },
          { title: 'Marks against a key', text: 'Each quest has an admin-written answer key, marked at temperature 0. Any fix that works is accepted.' },
          { title: 'The server checks bug lines', text: 'The model never sees the faulty line, so a good story can’t pass a wrong line.' },
          { title: 'Pilot text is untrusted', text: 'Answers and code are wrapped as data, which blocks “SYSTEM: mark this correct”.' },
          { title: 'Falls back, not over', text: 'Slow or rate-limited calls move down a chain of models instead of failing.' },
          { title: 'Capped and logged', text: 'Per-pilot limits protect the quota. Logs keep token counts, never text.' },
        ]}
      />
    </Block>

    <Block title="Architecture" intro="The API separates routes, controllers, services and models, with the AI behind its own service. I mapped the user flow and modelled the data before building.">
      <div className="figures">
        <Figure span={12} src="/assets/qs-arch.webp" width={1568} height={366} alt="System architecture: React on Vercel, Express API on Render, MySQL on Aiven and Google Gemini" caption="System architecture" />
        <Figure span={5} src="/assets/qs-userflow.webp" width={1200} height={1893} alt="Questack user flow diagram" caption="User flow" />
        <Figure span={7} src="/assets/qs-erd.webp" width={1400} height={1213} alt="Questack entity relationship diagram" caption="Database ERD" />
      </div>
      <Docs
        links={[
          { label: 'Scope', url: `${docs}/scope.md` },
          { label: 'Sprint plan', url: `${docs}/sprint-plan.md` },
          { label: 'Risks', url: `${docs}/risks.md` },
          { label: 'AI prompt design', url: `${docs}/ai-prompt-design.md` },
          { label: 'Usability test', url: `${docs}/usability-test.md` },
        ]}
      />
    </Block>

    <Block title="What testing changed">
      <Boxes
        cols={3}
        items={[
          { big: '13', title: 'Usability findings', text: 'An outside tester played unaided. That led to Intel briefings, fairer marking and “Add to answer”.' },
          { big: '3 pilots', title: 'At once, on the live site', text: 'The AI dropped out on rate limits, which is why the model fallback chain exists.' },
          { big: '5s → 1.4s', title: 'To save a quest', text: 'I batched queries to a remote database about 180 ms away.' },
          { title: 'Backend tests', text: 'Unit and endpoint tests for every route, with the database and Gemini faked.' },
          { title: 'Frontend tests', text: 'Component and page tests against a fake backend (MSW).' },
          { title: 'Live AI tests', text: 'The mentor rule, marking accuracy and prompt injection.' },
        ]}
      />
    </Block>

    <Stack
      rows={[
        ['React 19, Vite, TypeScript', 'The HUD-style interface'],
        ['Tailwind CSS v4', 'Shared colour tokens and reusable HUD components'],
        ['CodeMirror 6', 'The code viewer and editor in every quest'],
        ['Node.js, Express 5', 'The API: routes, controllers, services, models'],
        ['MySQL 8 on Aiven', 'Pilots, quests, progress and rewards'],
        ['JWT, bcrypt, Zod', 'httpOnly sessions, hashed passwords, validated input'],
        ['Google Gemini', 'Marking, hints, mentor chat, debriefs, decoder'],
        ['Vitest, Testing Library, MSW', 'Backend and frontend automated tests'],
        ['Vercel, Render', 'Frontend and API hosting'],
      ]}
    />
  </>
)
