import { renderToString } from 'react-dom/server'
import { App } from './App'
import type { Discipline } from './content/profile'

export { disciplines } from './content/profile'
export const render = (view: Discipline) => renderToString(<App initial={view} />)
