type P = { status: string; stack: string[]; links: { live?: string } }

const isLive = (p: P) =>
  p.status !== 'coming-soon' && !!p.links.live && !p.links.live.startsWith('TODO')

/**
 * The technologies used across projects that are live on the web, most used first (ties keep
 * first-seen order). Feeds "Used in my live projects" in Skills, so the list follows projects.json.
 */
export function liveStack(projects: P[]): { name: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const p of projects.filter(isLive))
    for (const s of new Set(p.stack)) counts.set(s, (counts.get(s) ?? 0) + 1)
  return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count)
}
