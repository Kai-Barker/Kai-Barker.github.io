import type { ProjectId } from './quick-edit'

export type Discipline = 'web' | 'games' | 'hardware'

export const contact = {
  email: 'kaieddiebarker@gmail.com',
  github: 'https://github.com/Kai-Barker',
  linkedin: 'https://www.linkedin.com/in/kai-barker-55945034a',
}

export const studying =
  'I’m in the final year of a BA in Creative Technologies at The Open Window, and I’m looking for an internship.'

export interface DisciplineInfo {
  id: Discipline
  path: string
  /** Big switch */
  name: string
  /** Switch in the top bar */
  short: string
  /** Line under the name in the big switch */
  hint: string
  lead: string
  skills: { group: string; items: string }[]
  /** Used for the browser tab, Google and link previews */
  title: string
  description: string
}

/** Shown in all three views */
const softSkills = {
  group: 'Soft skills',
  items: 'Cooperation, leadership, communication, patience, persistence, always improving, willing to experiment, efficiency over shortcuts',
}

export const disciplines: DisciplineInfo[] = [
  {
    id: 'web',
    path: '/',
    name: 'Web & apps',
    short: 'Web',
    hint: 'Web, mobile, desktop and client sites',
    lead: 'I build web, mobile and desktop apps, and I like owning the whole thing: the data model, the API, the interface and the deployment.',
    skills: [
      { group: 'Languages', items: 'JavaScript, TypeScript, C#, Java, SQL, HTML5, CSS3' },
      { group: 'Frameworks', items: 'React, React Native, Expo, Node.js, Express, ASP.NET Core, EF Core, Electron, Vite' },
      { group: 'UI and UX', items: 'Figma, Tailwind CSS, Bootstrap, Material UI, MUI X, DaisyUI, NativeWind, Reanimated, Emotion, React Toastify, Chart.js' },
      { group: 'Databases and backend', items: 'MySQL, PostgreSQL, MongoDB, Firebase, Firestore, Supabase, Aiven' },
      { group: 'AI', items: 'Google Gemini' },
      { group: 'Testing and APIs', items: 'Vitest, Testing Library, Jest, xUnit, Moq, Swagger, Insomnia' },
      { group: 'Deployment', items: 'Docker, Vercel, Render, Cloudflare, AWS' },
      { group: 'Tools and libraries', items: 'Git, npm, Visual Studio Code, React Router, Axios, Zod, JWT, Google Analytics, date-fns, Day.js' },
      { group: 'Practices', items: 'REST API design, modular architecture, JWT authentication, UI/UX design' },
      softSkills,
    ],
    title: 'Kai Barker | Full-stack developer',
    description: 'Full-stack web, mobile and desktop apps by Kai Barker: Questack, Artifax, GardenGrown and freelance client sites.',
  },
  {
    id: 'games',
    path: '/games/',
    name: 'Games',
    short: 'Games',
    hint: 'Multiplayer, mobile and game jams',
    lead: 'I make games in Unity and C#. My favourite so far is Wood You Shut Up!, a multiplayer game about chopping wood while something hunts you.',
    skills: [
      { group: 'Engine', items: 'Unity' },
      { group: 'Language', items: 'C#' },
      { group: 'Multiplayer', items: 'Mirror' },
      { group: '3D', items: 'Blender' },
      { group: 'Tools', items: 'Git, Visual Studio Code, Figma' },
      softSkills,
    ],
    title: 'Kai Barker | Game developer',
    description: 'Unity games by Kai Barker: Wood You Shut Up!, World Devourer and three game jam games.',
  },
  {
    id: 'hardware',
    path: '/hardware/',
    name: 'Hardware & IoT',
    short: 'Hardware',
    hint: 'Boats, rovers, cameras and props',
    lead: 'I build things with motors, cameras and microcontrollers, and write the code that runs them.',
    skills: [
      { group: 'Boards', items: 'Arduino, ESP32, ESP32-CAM' },
      { group: 'Language', items: 'C' },
      { group: 'IoT', items: 'Blynk' },
      { group: '3D', items: 'Blender' },
      { group: 'Tools', items: 'Git, Visual Studio Code, Figma' },
      softSkills,
    ],
    title: 'Kai Barker | Hardware and IoT developer',
    description: 'Hardware and IoT projects by Kai Barker: an RC boat, a Mars rover challenge entry, an IoT bird feeder and a light-up Helldivers 2 prop.',
  },
]

export const recognition: { title: string; detail: string; project: ProjectId }[] = [
  { title: 'Best Creativity award', detail: 'Cars4Mars African Rover Challenge 2026, top 6 of 18 finalists', project: 'rover' },
  { title: 'Pangolin Award nominee', detail: 'Best Data-Driven Application, for Questack', project: 'questack' },
  { title: 'Pangolin Award nominee', detail: 'Best Data-Driven Application, for Artifax', project: 'artifax' },
  { title: 'Pangolin Award nominee', detail: 'Best Creative Computing Project, for the RC boat', project: 'boat' },
]

export const education = [
  {
    title: 'BA in Creative Technologies (Interactive Development)',
    where: 'The Open Window, final year',
    detail: 'Major: Interactive Development (full-stack web). Focus areas: Game Development (Unity, C#) and Creative Computing (IoT and electronics). The degree is awarded once I complete a 40-hour internship.',
  },
  {
    title: 'National Senior Certificate',
    where: 'Steyn City School, 2023',
    detail: 'Seven distinctions, including Mathematics, Further Studies Mathematics, IT and Physical Sciences.',
  },
]
