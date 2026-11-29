import raw from '../../../shared/projects.json'

// Same JSON seeds MongoDB in Phase 4; until then the client reads it directly.
export type Project = {
  slug: string
  title: string
  summary: string
  category: string
  status: 'shipped' | 'in-progress' | 'coming-soon'
  order: number
  stack: string[]
  year?: string
  /** Basename of the screenshots in public/work: <cover>-640|1280.webp|jpg and <cover>-m (phone). */
  cover?: string
  /** Short, factual feature list from the project's README. */
  highlights?: string[]
  caseStudy: { problem: string; approach: string; outcome: string } | null
  links: { live?: string; repo?: string; guide?: string }
  /** Video 3: short muted demo (client/public/video/…mp4) that plays when the card is hovered. */
  demo?: string
}

export const projects = (raw as Project[]).toSorted((a, b) => a.order - b.order)

/** Where the cover image links: the live site, else the source. */
export const openUrl = (p: Pick<Project, 'links'>) =>
  !isTodo(p.links.live) ? p.links.live : !isTodo(p.links.repo) ? p.links.repo : undefined

export const isTodo = (v?: string) => !v || v.startsWith('TODO')

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
