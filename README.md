# Kai Barker | Developer Portfolio

## 👉 [View my portfolio: kai-barker.github.io](https://kai-barker.github.io)

[![Kai Barker portfolio preview](public/assets/preview-web.png)](https://kai-barker.github.io)

I build web apps, games and hardware. The site has a view for each:

| View | Projects |
| --- | --- |
| [Web & apps](https://kai-barker.github.io/) | Questack, Artifax, Garden Grown and freelance client sites |
| [Games](https://kai-barker.github.io/games/) | Wood You Shut Up!, World Devourer and three game jam games |
| [Hardware & IoT](https://kai-barker.github.io/hardware/) | RC boat, Mars rover, IoT bird feeder and a throwable Helldivers 2 prop |

## Contact

- Email: [kaieddiebarker@gmail.com](mailto:kaieddiebarker@gmail.com)
- LinkedIn: [Kai Barker](https://www.linkedin.com/in/kai-barker-55945034a)
- GitHub: [Kai-Barker](https://github.com/Kai-Barker)

## Editing the site

Built with React, TypeScript and Vite.

```
npm install
npm run dev
```

| To change | Edit |
| --- | --- |
| Online/offline, links, demo videos, captions, game jams, CV | `src/content/quick-edit.ts` |
| Project photos | Drop `.jpg`, `.png` or `.webp` files into `src/media/<project>/` |
| Photo of you | Replace the file in `src/media/me/` |
| Project names and descriptions | `src/content/projects.ts` |
| Intro, skills, awards, education | `src/content/profile.ts` |
| Technical write-ups | `src/case-studies/` |
| Colours and fonts | `src/styles/` |

Photos are resized, turned the right way up and stripped of location data when you run `npm run dev` or `npm run build`. Always run one of them before committing new photos, because this repository is public. The first file by name is the cover, so number them: `1-cover.jpg`, `2-wiring.jpg`. iPhone `.heic` photos need converting to `.jpg` first.

Pushing to `main` deploys the site through GitHub Actions. In the repository settings, Pages > Source must be set to **GitHub Actions**.
