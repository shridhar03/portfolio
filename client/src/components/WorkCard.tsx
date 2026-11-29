import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'
import { BrowserBar } from '@/components/BrowserBar'
import { WorkShot } from '@/components/WorkShot'
import { isTodo, openUrl, type Project } from '@/content/projects'

const MAX_CHIPS = 5

/**
 * A live project as a landing-page card: the screenshot (in browser chrome) opens the live site in a
 * new tab, the title opens the case study, whose cover shares this card's layoutId so it morphs
 * across the route change. Hover: the shot zooms, a red wash rises and an "Open live" pill slides in.
 */
export function WorkCard({ project, index }: { project: Project; index: number }) {
  const url = openUrl(project)
  const live = !isTodo(project.links.live)
  const num = String(index + 1).padStart(2, '0')
  const extra = project.stack.length - MAX_CHIPS

  return (
    <article className="group/card relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-[0_30px_80px_-40px_rgb(0_0_0/0.8)] transition-colors duration-500 focus-within:border-accent/60 hover:border-accent/60">
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        data-cursor-label={live ? 'Open live site' : 'View code'}
        className="group/shot relative block"
      >
        <BrowserBar url={live ? project.links.live : project.links.repo} />
        <motion.div
          layoutId={`project-cover-${project.slug}`}
          className="relative aspect-[16/10] overflow-hidden bg-surface-2"
        >
          {project.cover && (
            <WorkShot
              cover={project.cover}
              sizes="(min-width: 1024px) 32rem, 85vw"
              alt=""
              className="size-full object-cover object-top transition-transform duration-1000 ease-out-expo group-hover/shot:scale-[1.06] group-focus-visible/shot:scale-[1.06]"
            />
          )}
          {/* Red wash rising from the bottom (transform only) */}
          <span
            className="absolute inset-0 origin-bottom scale-y-0 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--color-accent)_55%,transparent),transparent_70%)] transition-transform duration-700 ease-out-expo group-hover/shot:scale-y-100 group-focus-visible/shot:scale-y-100"
            aria-hidden
          />
          <span className="absolute bottom-4 left-4 inline-flex translate-y-14 items-center gap-1.5 rounded-pill bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-transform duration-500 ease-out-expo group-hover/shot:translate-y-0 group-focus-visible/shot:translate-y-0">
            {live ? 'Open live site' : 'View code'}
            <span className="sr-only">: {project.title} (new tab)</span>
            <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </motion.div>
      </a>

      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
          <span className="text-accent-fg">{num}</span>
          <span>{project.category}</span>
          {project.year && <span>{project.year}</span>}
          {live && (
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 animate-pulse rounded-full bg-accent" aria-hidden />
              Live
            </span>
          )}
        </p>
        <h3 className="slant mt-3 font-display text-[clamp(1.9rem,1.4rem+1.6vw,2.75rem)] leading-[0.95] uppercase">
          <Link to={`/projects/${project.slug}`} viewTransition={false}>
            <motion.span
              layoutId={`project-title-${project.slug}`}
              className="inline-block transition-colors duration-300 group-hover/card:text-accent-fg"
            >
              {project.title}
            </motion.span>
          </Link>
        </h3>
        <p className="mt-3 text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
          {project.stack.slice(0, MAX_CHIPS).map((s) => (
            <li key={s} className="rounded-pill border border-border px-3 py-1 font-mono text-xs">
              {s}
            </li>
          ))}
          {extra > 0 && (
            <li className="rounded-pill bg-surface-2 px-3 py-1 font-mono text-xs text-muted">
              +{extra}
            </li>
          )}
        </ul>
        <Link
          to={`/projects/${project.slug}`}
          viewTransition={false}
          className="group/cs mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-medium text-accent-fg"
        >
          Case study<span className="sr-only">: {project.title}</span>
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover/cs:translate-x-1"
            aria-hidden
          />
        </Link>
      </div>
    </article>
  )
}
