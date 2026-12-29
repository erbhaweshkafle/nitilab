// Static routes plus one page per election type (generated from src/content/elections.json).
import base from '../routes.json'
import { ELECTIONS } from './content'

export const ROUTES = [
  ...base,
  ...ELECTIONS.map((e) => ({
    path: `/campaigns/${e.slug}/`,
    title: `${e.name}: campaign strategy, data and media | NiTi_LAB`,
    description: `${e.short} ${e.next}. How NiTi_LAB plans and runs ${e.chip} campaigns.`
  }))
]
