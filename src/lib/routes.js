// Static routes plus generated pages: election types, articles, policy topics and quizzes.
import base from '../routes.json'
import { ELECTIONS } from './content'
import { POSTS, TOPICS, QUIZZES } from './editorial'

export const ROUTES = [
  ...base,
  ...TOPICS.map((t) => ({ path: `/policy/${t.slug}/`, title: `${t.title}, explained | NiTi_LAB`, description: t.summary })),
  ...POSTS.map((p) => ({ path: `/insights/${p.slug}/`, title: `${p.title} | NiTi_LAB`, description: p.summary })),
  ...QUIZZES.map((q) => ({ path: `/quiz/${q.slug}/`, title: `Quiz: ${q.title} | NiTi_LAB`, description: q.blurb })),
  ...ELECTIONS.map((e) => ({
    path: `/campaigns/${e.slug}/`,
    title: `${e.name}: campaign strategy, data and media | NiTi_LAB`,
    description: `${e.short} ${e.next}. How NiTi_LAB plans and runs ${e.chip} campaigns.`
  }))
]
