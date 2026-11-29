import { Picture } from '@/components/Picture'
import { Section } from '@/components/Section'
import { profile } from '@/content/profile'

/** Shridhar on stage at a college tech event, revealed by an opening circle ([data-iris]). */
function Stage() {
  return (
    <figure
      data-iris
      className="relative self-start overflow-hidden rounded-card border border-border bg-surface lg:col-span-5"
    >
      <Picture
        name="speaking"
        widths={[480, 800, 1179]}
        sizes="(min-width: 1024px) 30rem, 92vw"
        width={1179}
        height={693}
        alt="Shridhar speaking into a microphone at a college tech event"
        className="aspect-[4/5] w-full object-cover object-[70%_50%]"
      />
    </figure>
  )
}

export function About() {
  return (
    <Section
      id="about"
      eyebrow="01 · About"
      title={
        <>
          From Satara <span className="text-accent-fg">to the stage.</span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <Stage />
        <div className="lg:col-span-7">
          <div className="space-y-5 text-lead text-muted" data-reveal-stagger>
            {profile.story.map((p, i) => (
              <p key={p} className={i === 0 ? 'text-fg' : undefined}>
                {p}
              </p>
            ))}
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2" data-reveal-stagger>
            {profile.personal.map(({ label, value }) => (
              <li key={label} className="panel flex items-start gap-4 p-5">
                <span className="mt-2 size-2 shrink-0 rotate-45 bg-accent" aria-hidden />
                <span>
                  <span className="block font-mono text-xs tracking-wider text-muted uppercase">
                    {label}
                  </span>
                  <span className="mt-1 block text-fg">{value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
