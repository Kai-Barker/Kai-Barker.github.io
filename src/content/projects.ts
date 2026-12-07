import type { Discipline } from './profile'
import type { ProjectId } from './quick-edit'

/*
  The words for each project. Projects appear on the page in this order.
  Online/offline, links and videos are in quick-edit.ts.
*/

export interface Project {
  id: ProjectId
  discipline: Discipline
  name: string
  /** Short type, shown on the card */
  kind: string
  tagline: string
  /** One paragraph per entry */
  summary: string[]
  facts: { label: string; text: string }[]
  award?: string
  /** Optional technical notes, shown when someone opens "How it's built" */
  notes?: { title: string; text: string }[]
}

export const projects: Project[] = [
  // ---------- Web & apps ----------
  {
    id: 'questack',
    discipline: 'web',
    name: 'Questack',
    kind: 'AI code-reading tutor',
    tagline: 'Stack up your coding skills, one quest at a time.',
    award: 'Pangolin Award nominee: Best Data-Driven Application',
    summary: [
      'Developers spend most of their day reading code, and AI makes that skill easy to skip. Questack trains it.',
      'Learners, called pilots, work through sci-fi quests: explain what some code does, hunt down a bug, or decode unfamiliar syntax. The Ship’s AI marks answers and gives hints, but never hands over the solution.',
    ],
    facts: [
      { label: 'My part', text: 'Everything: design, frontend, backend, AI and deployment' },
      { label: 'Built with', text: 'React, TypeScript, Express, MySQL, Google Gemini' },
    ],
  },
  {
    id: 'artifax',
    discipline: 'web',
    name: 'Artifax',
    kind: 'Desktop inventory system',
    tagline: 'Stock and crafting for a factory with more than one branch.',
    award: 'Pangolin Award nominee: Best Data-Driven Application',
    summary: [
      'Artifax tracks stock across branches and turns it into finished goods. Staff craft items from blueprints, three at a time per branch with an unlimited queue behind them, and get an alert when something runs low.',
      'It had to be simple enough for staff who rarely use a computer.',
    ],
    facts: [
      { label: 'My part', text: 'Data models, backend and deployment, in a team of five' },
      { label: 'Built with', text: 'ASP.NET Core, PostgreSQL, React, Electron, Docker' },
    ],
  },
  {
    id: 'gardengrown',
    discipline: 'web',
    name: 'Garden Grown',
    kind: 'Stress-relief mobile app',
    tagline: 'A digital zen garden, built for one hand.',
    summary: [
      'Breathing exercises take focus. Arranging a garden with your thumb doesn’t.',
      'You drag plants and decorations onto a grid, paint grass, sand and water, water your plants, and come back later to find them grown.',
    ],
    facts: [
      { label: 'My part', text: 'Everything: design and development' },
      { label: 'Platform', text: 'Android and iOS' },
      { label: 'Built with', text: 'React Native, Expo, TypeScript, Firebase' },
    ],
  },

  // ---------- Games ----------
  {
    id: 'lumber',
    discipline: 'games',
    name: 'Wood You Shut Up!',
    kind: 'Multiplayer “friendslop”',
    tagline: 'Chop wood. Hit the quota. Avoid the thing in the forest.',
    summary: [
      'A multiplayer “friendslop” lumbering game. You and your friends fell trees, sell the wood and try to meet the day’s quota.',
      'Every day the quota goes up, and all the while the forest stalker wants you dead.',
    ],
    facts: [
      { label: 'My part', text: 'Solo project' },
      { label: 'Built with', text: 'Unity and C#, with Mirror for multiplayer' },
      { label: 'Art', text: 'Assets from Kenney' },
    ],
  },
  {
    id: 'pet',
    discipline: 'games',
    name: 'World Devourer',
    kind: 'Mobile AI pet',
    tagline: 'Feed it, love it, and let it eat the world.',
    summary: [
      'A mobile AI pet with a mind of its own. A utility system weighs up its stats and decides what it does next.',
      'You progress through runs, where you steer the devourer around the world, eating everything you can to grow. Reach the maximum size and you earn a prestige token.',
      'It uses the phone itself, too: the accelerometer picks up shakes, the pet reacts to swipes, and vibration gives you feedback.',
    ],
    facts: [
      { label: 'My part', text: 'Solo project' },
      { label: 'Platform', text: 'Mobile' },
      { label: 'Built with', text: 'Unity and C#, with utility AI and phone sensors' },
    ],
  },

  // ---------- Hardware & IoT ----------
  {
    id: 'boat',
    discipline: 'hardware',
    name: 'RC Boat',
    kind: 'Remote control boat',
    tagline: 'A remote control boat, from the code to the wiring.',
    award: 'Pangolin Award nominee: Best Creative Computing Project',
    summary: ['Two of us built this remote control boat. I wrote the code that controls it and helped wire up its high-voltage motors.'],
    facts: [{ label: 'Team', text: 'Pair project with JD Designs, my build partner’s brand' }],
  },
  {
    id: 'rover',
    discipline: 'hardware',
    name: 'Mars Rover',
    kind: 'Competition rover',
    tagline: 'Hank the Tank, our entry for the Cars4Mars African Rover Challenge 2026.',
    award: 'Winner: Best Creativity award',
    summary: [
      'We knew rocker-bogie suspension would be the most effective way to drive a rover, so we steered clear of it. We built a tank instead.',
      'It took us to the top 6 of 18 finalists and won the Best Creativity award. I debugged the drive and remote-control code, touched up some of the Python for object detection, and helped with the chassis.',
    ],
    facts: [
      { label: 'Team', text: 'Techne-Cality' },
      { label: 'Built with', text: 'Raspberry Pi, object and colour detection, laser-cut parts' },
    ],
    notes: [
      { title: 'Tank drive', text: 'Custom laser-cut gearboxes turn double-flange drive sprockets, with rollers guiding custom tank treads.' },
      { title: 'Remote control', text: 'The rover is driven remotely, using a live video feed from a Raspberry Pi.' },
      { title: 'Computer vision', text: 'The same feed is used for object and colour detection. A teammate built the Raspberry Pi side, and I touched up some of the Python.' },
      { title: 'Unity dashboard', text: 'A custom dashboard, created by Open Window’s Game department and our mentor.' },
    ],
  },
  {
    id: 'feeder',
    discipline: 'hardware',
    name: 'IoT Bird Feeder',
    kind: 'Connected camera',
    tagline: 'See who’s visiting, and know when to refill.',
    summary: ['An ESP32-CAM hidden in the back wall streams the feeder to a Blynk dashboard, so you can watch the birds from your phone. When the seed runs low, it sends you a notification.'],
    facts: [{ label: 'Built with', text: 'ESP32-CAM, Blynk' }],
  },
  {
    id: 'ball',
    discipline: 'hardware',
    name: 'Stratagem Ball',
    kind: 'Light-up prop',
    tagline: 'A Helldivers 2 prop you can actually throw.',
    summary: [
      'A 3D-printed, light-up replica of the stratagem ball from Helldivers 2. It’s made to be thrown, and it still works after it lands.',
      'It’s rated IP22: fingers can’t reach the electronics, and dripping water won’t hurt it, even when it’s tilted.',
    ],
    facts: [{ label: 'Rating', text: 'IP22, drop-tested' }],
  },
]

export interface ClientSite {
  id: ProjectId
  name: string
  date?: string
  text: string
  tech: string
}

export const clientSites: ClientSite[] = [
  {
    id: 'islands',
    name: 'The Islands Estate',
    date: 'Dec 2025 to Jan 2026',
    text: 'I designed the UX, built the full front end, applied SEO best practices and took it live for this residential estate.',
    tech: 'HTML, CSS, JavaScript',
  },
  {
    id: 'scla',
    name: 'SCLA',
    date: 'Jan 2025 and Apr 2026',
    text: 'A responsive website for a firm of specialist and commercial loss adjusters. I handled the UX and the build.',
    tech: 'Wix',
  },
  {
    id: 'sclagp',
    name: 'SCLA Grand Prix',
    text: 'A separate web app for the same client’s karting event, which I co-developed.',
    tech: 'React, TypeScript, Supabase, Cloudflare',
  },
]
