// Everything editable from the admin panel (/admin/) lives in src/content/*.json.
// Pages import from here so a content edit never needs a code change.
import elections from '../content/elections.json'
import services from '../content/services.json'
import packages from '../content/packages.json'
import calendar from '../content/calendar.json'
import training from '../content/training.json'
import faqs from '../content/faqs.json'
import work from '../content/work.json'
import settings from '../content/settings.json'

export const ELECTIONS = elections.items
export const ELECTIONS_AS_OF = elections.asOf
export const SERVICES = services.items
export const PACKAGES = packages
export const CALENDAR = calendar
export const TRAINING = training.items
export const FAQS = faqs.items
export const WORK = work.items || []
export const SETTINGS = settings

export const electionBySlug = (slug) => ELECTIONS.find((e) => e.slug === slug)
export const serviceById = (id) => SERVICES.find((s) => s.id === id)
export const campaignPath = (slug) => `/campaigns/${slug}/`

/** Builds a /contact/ link that opens the proposal form already filled in. */
export function proposalLink({ election, services = [], role } = {}) {
  const q = new URLSearchParams({ topic: 'proposal' })
  if (election) q.set('election', election)
  if (role) q.set('role', role)
  if (services.length) q.set('services', services.join(','))
  return `/contact/?${q.toString()}`
}
