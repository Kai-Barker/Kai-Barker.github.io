import '@fontsource/alfa-slab-one/latin-400.css'
import '@fontsource/luckiest-guy/latin-400.css'
import '@fontsource/saira-condensed/latin-800.css'
import './styles/base.css'
import './styles/worlds.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { disciplineFromPath } from './lib/nav'

const root = document.getElementById('root')!
const app = <App initial={disciplineFromPath(location.pathname)} />

if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
