import { ArrowUpRight } from 'lucide-react'
import { TechBackdrop } from '@/components/motif/TechBackdrop'
import { Spotlight } from '@/components/motion/Spotlight'
import { ProjectCard } from '@/components/ProjectCard'
import { WorkCard } from '@/components/WorkCard'
import { useProjects } from '@/hooks/useProjects'

const GITHUB = 'https://github.com/shridhar03'

/**
 * Work: projects with a screenshot are landing-page cards on a curved wall. On desktop with motion
 * the block pins and scroll moves the wall sideways, each card turning toward the centre
 * ([data-hscroll] + [data-curve]); elsewhere it is a native snap carousel. The rest (source-only
 * and coming-soon projects) follow as rows.
 */
export function Projects() {
  const projects = useProjects()
  const shown = projects.filter((p) => p.cover && p.status !== 'coming-soon')
  const rest = projects.filter((p) => !shown.includes(p))

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative isolate scroll-mt-20 overflow-x-clip py-section"
    >
      <Spotlight className="-z-10" size={720} />
      <TechBackdrop
        kind="code"
        className="right-0 left-auto w-full [mask-image:linear-gradient(to_right,transparent,black_45%)] bg-contain bg-top-right opacity-20 lg:w-[60%] dark:opacity-[0.22]"
      />
      <div data-hscroll data-curve className="lg:flex lg:min-h-svh lg:flex-col lg:justify-center">
        <div className="mx-auto w-full max-w-content px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow" data-reveal>
                04 · Work
              </p>
              <h2 id="projects-title" className="slant mt-3 text-h2" data-tilt>
                Live on the <span className="text-accent-fg">web.</span>
              </h2>
            </div>
            <p className="text-lead text-muted lg:col-span-4" data-reveal>
              Real projects from my GitHub. Click a screenshot to open the live site, or a title for
              the story behind it.
            </p>
          </div>
        </div>

        <div
          className="mt-10 snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4 pt-4 pb-8 sm:mt-12 sm:scroll-px-6 sm:px-6 lg:px-[max(1.5rem,calc((100vw-76rem)/2+1.5rem))]"
          tabIndex={0}
          role="region"
          aria-label="Live projects, scroll horizontally"
          data-hscroll-track
        >
          <ul className="flex w-max gap-5 sm:gap-8" data-reveal-stagger>
            {shown.map((p, i) => (
              <li key={p.slug} data-curve-item className="w-[min(85vw,30rem)] shrink-0 snap-start">
                <WorkCard project={p} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-content px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="font-heading text-h3 font-semibold" data-reveal>
            More on GitHub
          </h3>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-sm text-accent-fg hover:underline"
            data-reveal
          >
            github.com/shridhar03 <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
        <ul className="mt-6 border-b border-border" data-reveal-stagger>
          {rest.map((p, i) => (
            <li key={p.slug}>
              <ProjectCard project={p} index={shown.length + i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
