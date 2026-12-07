import { Block, Boxes, Figure, List, Stack } from '../components/blocks'

export const ArtifaxDetails = () => (
  <>
    <Block title="What I built">
      <List
        items={[
          'Co-designed the ERD and data models, and implemented the EF Core relationships.',
          'Led the refactor to a single Item table after our second client meeting, so crafted items can be reused as materials.',
          'Built the DTOs and CRUD controllers for items, blueprints and branch stock.',
          'Wrote the crafting logic for expediting orders and turning completed orders into stock.',
          'Built Google Authenticator 2FA together with Onthatile, on Mario’s frontend flow.',
          'Wrote part of the backend xUnit test suite.',
          'Dockerised and deployed the API, and connected the frontend to it.',
        ]}
      />
    </Block>

    <Block title="The team" intro="Mario Ojo and Andre van Heerden built the frontend. Onthatile Lesufi, Dhiali Chetty and I built the backend. Each feature had its own branch and was merged by pull request into Backend or Frontend, then PreProduction, then main.">
      <Boxes
        items={[
          { title: 'Migrations that fought back', text: 'A stale column kept returning through old EF Core migrations, so I rebuilt them.' },
          { title: 'Many branches, one contract', text: 'Keeping DTOs in sync across the team’s branches took constant care.' },
        ]}
      />
    </Block>

    <Block title="Improvements in my fork" intro="After the team release I kept working on it. The biggest fix was low-stock alerts, which used to show every branch’s shortages at every warehouse.">
      <div className="figures">
        <Figure span={6} src="/assets/ax-lowstock-before.webp" width={1200} height={572} alt="Every branch’s low-stock alerts shown at every warehouse" caption="Before: every alert, everywhere" />
        <Figure span={6} src="/assets/ax-lowstock-after.webp" width={1200} height={574} alt="Each branch sees only its own low-stock alerts" caption="After: each branch sees its own, with an all-branches view" />
      </div>
      <Boxes
        items={[
          { title: 'Expediting', text: 'It used to halve the order’s total time. Now it halves the time remaining.' },
          { title: 'Crafting queue', text: 'Orders used to start in the order they were added. Now you can move them up or down.' },
          { title: 'Editing inventory', text: 'It always edited the first branch’s row. Now it edits the branch you clicked.' },
          { title: 'Crafting limit', text: 'Hitting the limit gave no warning. Now it shows an error.' },
        ]}
      />
    </Block>

    <Block title="Testing" intro="The new tests also found real bugs, such as the scheduler starting the same queued order more than once. Coverage counts only application code, not migrations or generated files.">
      <Boxes
        items={[
          { big: '77 → 169', title: 'Backend tests passing (xUnit)', text: '100% coverage of application code.' },
          { big: '35 → 336', title: 'Frontend tests passing (Jest)', text: '98.05% branch coverage. All 336 pass; before, 4 of 39 failed.' },
        ]}
      />
    </Block>

    <Stack
      rows={[
        ['ASP.NET Core (C#)', 'REST API for inventory, orders, blueprints and users'],
        ['Entity Framework Core', 'Models, relationships and database migrations'],
        ['PostgreSQL on Aiven', 'Cloud-hosted data shared across branches'],
        ['React, Tailwind, DaisyUI', 'The interface and its component library'],
        ['Chart.js', 'Admin analytics: crafted volumes against base costs'],
        ['Electron', 'Packages the app as a Windows .exe'],
        ['Docker, Render', 'Containerised API, hosted in the cloud'],
        ['xUnit, Moq, Jest', 'Backend and frontend automated tests'],
        ['BackgroundService, bcrypt', 'Counts down active orders each minute; hashes passwords'],
      ]}
    />
  </>
)
