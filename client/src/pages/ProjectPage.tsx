import { Seo } from '@/components/Seo'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef } from 'react'
import { Link, useParams } from 'react-router'
import { BrowserBar } from '@/components/BrowserBar'
import { Button } from '@/components/ui/button'
import { WorkShot } from '@/components/WorkShot'
import { isTodo, openUrl, projects as bundled } from '@/content/projects'
import { useProject } from '@/hooks/useProjects'
import { useScrollAnimations } from '@/hooks/useScrollAnimations'
import { NotFoundPage } from './NotFoundPage'
import { FlipTitle } from '@/components/motion/FlipTitle'
import { DUR, EASE } from '@/lib/motion-tokens'

/** The next project with a case study, wrapping round, for the "Next project" link. */
function nextOf(slug: string) {
  const list = bundled.filter((p) => p.status !== 'coming-soon' && p.caseStudy)
  const i = list.findIndex((p) => p.slug === slug)
  return list[(i + 1) % list.length]
}

/**
 * A project's landing page. The cover morphs in from the Work card (shared layoutId), zooms out
 * from 1.15 and a red curtain wipes off it; the screenshot links to the live site. Below: what it
 * does, the story, desktop + phone shots, and a big "Next project" link.
 */
export function ProjectPage() {
  const { slug = '' } = useParams()
  const project = useProject(slug)
  const root = useRef<HTMLElement>(null)
  useScrollAnimations(root, [slug])
  if (!project || project.status === 'coming-soon' || !project.caseStudy) return <NotFoundPage />

  const { caseStudy: cs, links } = project
  const url = openUrl(project)
  const live = !isTodo(links.live)
  const next = nextOf(project.slug)
  const blocks = [
    ['Problem', cs.problem],
    ['Approach', cs.approach],
    ['Outcome', cs.outcome],
  ] as const

  return (
    <article ref={root} className="relative isolate overflow-hidden">
      <Seo title={project.title} description={project.summary} path={`/projects/${project.slug}`} />
      <div className="blob -top-40 right-0 -z-10 size-[30rem]" aria-hidden />
      <div className="mx-auto max-w-content px-4 pt-32 pb-section sm:px-6">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg"
        >
          <ArrowLeft className="size-4" aria-hidden /> All work
        </Link>
        <p className="eyebrow mt-10">
          {project.category}
          {project.year && ` · ${project.year}`}
        </p>
        <h1 className="slant mt-4 text-h1 uppercase">
          <motion.span layoutId={`project-title-${project.slug}`} className="inline-block">
            <FlipTitle text={project.title} />
          </motion.span>
        </h1>
        <p className="mt-6 max-w-2xl text-lead text-muted">{project.summary}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {live && (
            <Button asChild>
              <a href={links.live} target="_blank" rel="noreferrer">
                Open live site <ArrowUpRight aria-hidden />
              </a>
            </Button>
          )}
          {!isTodo(links.repo) && (
            <Button asChild variant="outline">
              <a href={links.repo} target="_blank" rel="noreferrer">
                Source on GitHub <ArrowUpRight aria-hidden />
              </a>
            </Button>
          )}
          {links.guide && (
            <Button asChild variant="outline">
              <a href={links.guide} target="_blank" rel="noreferrer">
                How-to guide <ArrowUpRight aria-hidden />
              </a>
            </Button>
          )}
        </div>

        {/* Cover: morphs from the card, zooms out, red curtain wipes off. Opens the project. */}
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          tabIndex={url ? undefined : -1}
          data-cursor-label={url ? (live ? 'Open live site' : 'View code') : undefined}
          className="group mt-12 block overflow-hidden rounded-card border border-border bg-surface shadow-[0_40px_120px_-50px_rgb(0_0_0/0.9)]"
        >
          {project.cover && <BrowserBar url={live ? links.live : links.repo} />}
          <motion.div
            layoutId={`project-cover-${project.slug}`}
            className={
              project.cover
                ? 'relative aspect-[16/10] overflow-hidden bg-surface-2'
                : 'relative h-40 overflow-hidden bg-[radial-gradient(120%_120%_at_0%_0%,var(--color-surface-2),var(--color-bg))] sm:h-56'
            }
          >
            <motion.div
              className="size-full"
              initial={{ scale: 1.15, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: DUR.cinematic, ease: EASE.out, delay: 0.15 }}
            >
              {project.cover ? (
                <WorkShot
                  cover={project.cover}
                  sizes="(min-width: 1216px) 73rem, 100vw"
                  alt={`${project.title}: open the ${live ? 'live site' : 'source code'} (new tab)`}
                  priority
                  className="size-full object-cover object-top transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]"
                />
              ) : (
                <span
                  className="slant grid size-full place-items-center font-display text-[9rem] leading-none text-accent/30"
                  aria-hidden
                >
                  {project.title.charAt(0)}
                </span>
              )}
            </motion.div>
            <motion.span
              className="absolute inset-0 origin-right bg-accent"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: DUR.cinematic, ease: EASE.inOut, delay: 0.25 }}
              aria-hidden
            />
          </motion.div>
        </a>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {project.highlights?.length ? (
              <section>
                <h2 className="text-h3 font-semibold">What it does</h2>
                <ol className="mt-5 space-y-3" data-reveal-stagger>
                  {project.highlights.map((h, i) => (
                    <li
                      key={h}
                      className="flex gap-4 rounded-card border border-border bg-surface p-4"
                    >
                      <span className="font-mono text-sm text-accent-fg">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
            {blocks.map(([h, body]) => (
              <section key={h} data-reveal>
                <h2 className="text-h3 font-semibold">{h}</h2>
                <p
                  className={
                    isTodo(body)
                      ? 'mt-3 font-mono text-sm text-muted italic'
                      : 'mt-3 text-lead text-muted'
                  }
                >
                  {body}
                </p>
              </section>
            ))}
            {project.cover && (
              <section>
                <h2 className="text-h3 font-semibold">On a phone</h2>
                <div className="mt-6 flex items-end gap-6">
                  <div
                    className="w-48 shrink-0 overflow-hidden rounded-[2rem] border-4 border-surface-2 bg-surface shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)] sm:w-56"
                    data-reveal
                  >
                    <WorkShot
                      cover={project.cover}
                      kind="phone"
                      alt={`${project.title} on a phone`}
                      className="h-auto w-full"
                    />
                  </div>
                  {live && (
                    <a
                      href={links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="max-w-xs font-mono text-sm break-all text-accent-fg hover:underline"
                      data-reveal
                    >
                      {links.live!.replace(/^https?:\/\//, '')}
                    </a>
                  )}
                </div>
              </section>
            )}
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-card border border-border bg-surface p-6 lg:sticky lg:top-28">
              <h2 className="eyebrow">Stack</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="rounded-pill bg-surface-2 px-3 py-1 font-mono text-xs">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {next && next.slug !== project.slug && (
          <Link
            to={`/projects/${next.slug}`}
            viewTransition={false}
            className="group relative isolate mt-24 block overflow-hidden rounded-card border border-border px-6 py-12 sm:px-10 sm:py-16"
          >
            <span
              className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-y-100 group-focus-visible:scale-y-100"
              aria-hidden
            />
            <span className="eyebrow transition-colors group-hover:text-accent-ink">
              Next project
            </span>
            <span className="slant mt-3 flex items-center justify-between gap-6 font-display text-[clamp(2.5rem,1.5rem+5vw,6rem)] leading-[0.95] uppercase transition-colors group-hover:text-accent-ink">
              {next.title}
              <ArrowRight
                className="size-10 shrink-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-2 sm:size-14"
                aria-hidden
              />
            </span>
          </Link>
        )}
      </div>
    </article>
  )
}
