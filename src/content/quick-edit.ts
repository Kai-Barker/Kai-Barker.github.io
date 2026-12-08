/*
  QUICK EDIT
  ==========
  Everything you are likely to change often lives here:
  online/offline, links, demo videos, image captions, your CV and game jams.

  Links:  leave one out (or set it to '') and its button disappears.
  Video:  paste a YouTube or Google Drive share link. It plays on the page.
          (For Drive, set sharing to "Anyone with the link".)
  Photos: no code needed. Drop .jpg, .png or .webp files into src/media/<id>/.
          The first file by name becomes the cover, so name them
          1-something.jpg, 2-something.jpg and so on.

  The longer write-ups are in projects.ts and src/case-studies/.
*/

export type ProjectId =
  | 'questack' | 'artifax' | 'gardengrown'
  | 'islands' | 'scla' | 'sclagp'
  | 'lumber' | 'pet'
  | 'boat' | 'rover' | 'feeder' | 'ball'

export interface QuickEdit {
  /** Leave out to show no online/offline label */
  status?: 'online' | 'offline'
  live?: string
  repo?: string
  video?: string
  /** Any extra buttons */
  more?: { label: string; url: string }[]
  /** Optional caption per photo: { '2-wiring.jpg': 'Wiring the motors' } */
  captions?: Record<string, string>
}

export const quickEdit: Record<ProjectId, QuickEdit> = {
  // ---------- Web & apps ----------
  questack: {
    status: 'online',
    live: 'https://www.questack.co.za/',
    repo: 'https://github.com/Kai-Barker/Questack',
    video: 'https://drive.google.com/file/d/1OdjRnslTgs7OEy3Qux-xEAXKT7_NzgN3/view',
    more: [
      { label: 'Promo video', url: 'https://drive.google.com/file/d/1RItT4KGlUn25YfxCflld9NcU3nuiAM_b/view' },
    ],
  },
  artifax: {
    status: 'offline',
    repo: 'https://github.com/Kai-Barker/Artifax',
    video: 'https://drive.google.com/file/d/1FefbRi4SI4dYznS1RDYL81fvnEAN3niA/view',
    more: [
      { label: 'Team repository', url: 'https://github.com/I-Know-What-You-Committed-Last-Summer/Artifax' },
      { label: 'Download for Windows', url: 'https://github.com/I-Know-What-You-Committed-Last-Summer/Artifax/releases' },
    ],
  },
  gardengrown: {
    status: 'offline',
    repo: 'https://github.com/Kai-Barker/GardenGrown',
    video: 'https://drive.google.com/file/d/1DnCj6vLKyV8PCBdFhdSD1BeA-vG72gCi/view',
  },

  // ---------- Client sites ----------
  islands: { status: 'online', live: 'https://theislandshoa.co.za' },
  scla: { status: 'online', live: 'https://www.scla.co.za' },
  sclagp: { status: 'online', live: 'https://scla-gp.pages.dev/' },

  // ---------- Games ----------
  lumber: {
    repo: '',
    video: 'https://drive.google.com/file/d/1NUn4xSaeVxx1Pb4mlF27-97zX66EwhqM/view',
    captions: {
      '1-day.png': 'Day 1, with a quota of 400 to hit',
      '2-night.png': 'Night falls, and something is standing in the trees',
      '3-menu.png': 'Host a game or join a friend’s',
    },
  },
  pet: {
    repo: '',
    video: 'https://drive.google.com/file/d/1yjscQ5kKPP5Fxk7qVhkdaKVh_e0VwMFP/view',
    captions: {
      '1-cosmic.png': 'Cosmic size, when planets are on the menu',
      '2-home.png': 'Keep it fed, rested and loved',
      '3-angry.png': 'It lets you know when it’s unhappy',
      '4-small.png': 'Every run starts small',
      '5-medium.png': 'Then come the houses, boats and planes',
      '6-skin.png': 'A pixel-art skin, drawn by my girlfriend',
    },
  },

  // ---------- Hardware & IoT ----------
  boat: {
    repo: '',
    video: 'https://drive.google.com/file/d/1vJIpVrWAl6nZxOf5fTuh8fHDioxfTSSW/view',
    captions: {
      '1-boat.jpg': 'The finished boat on its stand',
      '2-controller.jpg': 'The two-stick controller',
      '3-propeller.jpg': 'The propeller and steering gear',
      '4-top.jpg': 'The hull from above',
      '5-side.jpg': 'Ready for the water',
    },
  },
  rover: {
    repo: '',
    video: 'https://drive.google.com/file/d/1XELVxQxU3JjqBj9ptYeNbg-hRqZ-i6Vi/view',
    captions: { '1-hank.jpg': 'Hank the Tank, a pink rover on tank treads, out on red soil' },
  },
  feeder: {
    repo: '',
    video: 'https://drive.google.com/file/d/1UsmQZHjlNUTuPa1UnMnqb0Giyxg7OpX3/view',
    captions: { '1-feeder.jpg': 'The dark wooden bird feeder, with silver scrollwork and a small camera in its back wall' },
  },
  ball: {
    repo: '',
    video: 'https://drive.google.com/file/d/1klNCaejnhM18MwIwLuXQkO2j4F7hq1tl/view',
    captions: {
      '1-ball.jpg': 'The stratagem ball in hand, black with yellow panels',
      '2-side.jpg': 'Textured grips around the sides',
      '3-angle.jpg': 'Sized to be picked up and thrown',
    },
  },
}

/*
  Your CV, without your phone number. To update it, replace public/KaiBarker_CV.pdf.
  Set this to '' to hide the "Download CV" button.
*/
export const cvUrl = '/KaiBarker_CV.pdf'

export interface GameJam {
  /** Name of your game */
  name: string
  /** Name of the jam */
  jam: string
  year: string
  theme: string
  role: string
  description: string
  /** Optional line about the build, such as how long it took */
  note?: string
  itch?: string
  repo?: string
  video?: string
  /** File name of a picture in src/media/jams/ */
  image?: string
}

export const gameJams: GameJam[] = [
  {
    name: 'Escargot',
    jam: 'A Mystery Game Jam',
    year: '2026',
    theme: 'Horror',
    role: 'Programmer, in a team of four',
    description: 'You’re locked in a car shop and its warehouse with an immortal snail that never stops hunting you and never stops growing. Find the key in every room to unlock the way out.',
    note: 'Built in one day, polished in another.',
    itch: 'https://axelplays.itch.io/escargot',
    image: 'escargot.png',
  },
  {
    name: 'Close Behind',
    jam: 'GMTK Game Jam',
    year: '2026',
    theme: 'Count Down',
    role: 'Programmer and UX designer, in a team of four',
    description: 'Stalk a victim through the city by queuing up your moves in advance. Hide in alleys, stay out of sight and don’t strike next to the police.',
    note: 'Built in two days. We ran out of time to submit it to the jam.',
    itch: 'https://nothim828288282.itch.io/to-be-decided-game-3',
    image: 'close-behind.png',
  },
  {
    name: 'For The Gnomes!',
    jam: 'SA Physics Game Jam, hosted by Free Lives',
    year: '2026',
    theme: 'Surfing',
    role: 'Programmer and sound, in a team of four',
    description: 'Multiplayer darts, with gnomes. Pop holes in your gnome’s balloon blimp to steer it, then launch the gnome at the dartboard to score.',
    itch: 'https://lost-azure.itch.io/for-the-gnome',
    image: 'gnomes.png',
  },
]
