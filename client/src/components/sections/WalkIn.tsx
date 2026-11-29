import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import { profile } from '@/content/profile'
import { useIsoLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect'
import { Picture } from '@/components/Picture'
import { DIST, GSAP_EASE, gsap, MOTION_OK } from '@/lib/motion'
import { walkFrameUrl, WALK_FRAMES, pickFrame } from '@/lib/walk'

/** The giant word behind the walk: the surname, so it doesn't repeat the hero's first name. */
const BACKDROP = profile.name.split(' ').at(-1)!.toUpperCase()

/**
 * "Welcome to my world": a dark, red-rim-lit silhouette walks toward the camera, then the lights come
 * up on Shridhar's real photo. The walk comes from an AI-generated clip (assets-raw/video/walk.mp4)
 * whose face drifts from his, so its frames are baked as silhouettes (no face shown) and the reveal
 * is always a real photo. 96-frame WebP sequence with alpha. Scroll drives the
 * walk on a canvas (the same frame on every browser, no video seeking), the surname rises behind
 * him, and the next section slides up over the stage while it sinks back (sticky + negative margin,
 * so the overlap also works without JS). Reduced motion and no-JS get the real photo.
 * The stage is always dark (data-theme="dark"), like a cinema.
 */
export function WalkIn() {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add(MOTION_OK, () => {
      const el = root.current
      const cv = canvas.current
      const ctx = cv?.getContext('2d')
      if (!el || !cv || !ctx) return

      const frames: (HTMLImageElement | undefined)[] = []
      let want = 0
      let drawn = -1
      const draw = () => {
        const i = pickFrame(frames, want)
        if (i < 0 || i === drawn) return
        ctx.clearRect(0, 0, cv.width, cv.height)
        ctx.drawImage(frames[i]!, 0, 0, cv.width, cv.height)
        drawn = i
      }

      // Frames load only when the stage is a screen and a half away, six at a time, in order,
      // so the start of the walk is ready first. Until frame 0 arrives the still stays up.
      let started = false
      let alive = true
      const load = () => {
        if (started) return
        started = true
        let next = 0
        let active = 0
        const pump = () => {
          while (alive && active < 6 && next < WALK_FRAMES) {
            const i = next++
            active++
            const img = new Image()
            img.decoding = 'async'
            img.onload = () => {
              active--
              frames[i] = img
              // Show the canvas once the first frame is in, unless the reveal has already passed.
              if (i === 0 && tl.progress() < 0.4) gsap.set(cv, { autoAlpha: 1 })
              draw()
              pump()
            }
            img.onerror = () => {
              active--
              pump()
            }
            img.src = walkFrameUrl(i)
          }
        }
        pump()
      }
      const io = new IntersectionObserver(([e]) => e?.isIntersecting && load(), {
        rootMargin: '150% 0px',
      })
      io.observe(el)

      // One scrubbed timeline across the pinned stretch (section height minus one screen).
      // 0 → .46 he walks in; the surname rises behind him; the copy lands; from .55 the next
      // section slides over and the stage sinks back and dims (transform + opacity only).
      const walk = { f: 0 }
      const tl = gsap.timeline({
        defaults: { ease: GSAP_EASE.scrub },
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
      })
      tl.to(
        walk,
        {
          f: WALK_FRAMES - 1,
          duration: 0.46,
          onUpdate: () => {
            want = Math.round(walk.f)
            draw()
          },
        },
        0,
      )
        // The silhouette arrives and the lights come up: the real photo replaces it.
        .fromTo(
          '[data-walk-real]',
          { autoAlpha: 0, scale: 0.94, yPercent: 4 },
          { autoAlpha: 1, scale: 1, yPercent: 0, duration: 0.1, ease: 'power2.out' },
          0.4,
        )
        .to(cv, { autoAlpha: 0, scale: 1.04, duration: 0.08 }, 0.42)
        .fromTo(
          '[data-walk-flash]',
          { autoAlpha: 0, scale: 0.4 },
          { autoAlpha: 1, scale: 1.2, duration: 0.05, yoyo: true, repeat: 1 },
          0.39,
        )
        .to('[data-walk-cue]', { autoAlpha: 0, y: DIST.sm, duration: 0.05 }, 0)
        .from(
          '[data-walk-char]',
          { yPercent: 108, duration: 0.2, stagger: 0.02, ease: 'power2.out' },
          0.16,
        )
        .from('[data-walk-glow]', { autoAlpha: 0, scale: 0.6, duration: 0.3 }, 0.1)
        .from(
          '[data-walk-copy] > *',
          { autoAlpha: 0, y: DIST.md, duration: 0.08, stagger: 0.025 },
          0.38,
        )
        .to(
          '[data-walk-stage]',
          { scale: 0.86, yPercent: -4, autoAlpha: 0, duration: 0.45 },
          0.55,
        )

      return () => {
        alive = false
        io.disconnect()
      }
    })
    return () => mm.revert()
  }, [])

  return (
    <section
      ref={root}
      id="welcome"
      aria-labelledby="welcome-title"
      data-theme="dark"
      className="relative -mb-[100svh] h-[320svh] bg-bg text-fg motion-reduce:h-[200svh]"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div data-walk-stage className="relative isolate size-full">
          {/* Stage: red glow, perspective floor, a vignette. */}
          <div
            data-walk-glow
            className="absolute inset-x-0 bottom-[-20%] -z-10 mx-auto aspect-square w-[min(70rem,160vw)] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_45%,transparent),transparent)]"
            aria-hidden
          />
          <div className="grid-floor -z-10" aria-hidden />

          <p
            data-walk-eyebrow
            className="absolute inset-x-0 top-24 text-center font-mono text-xs tracking-[0.35em] text-muted uppercase sm:top-28 sm:text-sm"
          >
            <span className="text-accent-fg" aria-hidden>
              •••{' '}
            </span>
            <span id="welcome-title">Welcome to my world</span>
            <span className="text-accent-fg" aria-hidden>
              {' '}
              •••
            </span>
          </p>

          {/* The site opens here: a scroll cue until the walk starts (decorative). */}
          <p
            data-walk-cue
            aria-hidden
            className="absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-2 font-mono text-[0.7rem] tracking-[0.3em] text-muted uppercase"
          >
            Scroll
            <span className="h-10 w-px animate-pulse bg-gradient-to-b from-accent to-transparent" />
          </p>

          {/* The surname, huge, behind him. Decorative: the heading above names the section. */}
          <p
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[30%] flex justify-center overflow-hidden font-display text-[clamp(6rem,1rem+24vw,26rem)] leading-[0.86] whitespace-nowrap select-none sm:top-[22%]"
          >
            {[...BACKDROP].map((ch, i) => (
              <span key={i} data-walk-char className="ember-text inline-block">
                {ch}
              </span>
            ))}
          </p>

          {/* The walk. The still (last frame) is what no-JS and reduced motion see. */}
          <div className="absolute bottom-0 left-1/2 aspect-square h-[min(78svh,150vw)] -translate-x-1/2">
            {/* The reveal: Shridhar's real photo. It is what no-JS and reduced motion see. */}
            <div data-walk-real className="absolute inset-0 flex items-end justify-center">
              <Picture
                name="cutout"
                priority
                widths={[320, 480, 645]}
                sizes="(min-width: 768px) 28rem, 60vw"
                alt={`${profile.shortName} in a black suit and tie`}
                width={645}
                height={1184}
                className="h-[88%] w-auto object-contain"
              />
            </div>
            <div
              data-walk-flash
              className="pointer-events-none invisible absolute inset-x-0 bottom-[20%] mx-auto aspect-square w-3/4 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_70%,transparent),transparent)] opacity-0"
              aria-hidden
            />
            <canvas
              ref={canvas}
              width={640}
              height={640}
              className="invisible absolute inset-0 size-full opacity-0"
              aria-hidden
            />
            {/* The clip is cropped at the knees as he gets close: fade him into the floor. */}
            <div
              className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-bg to-transparent"
              aria-hidden
            />
          </div>

          <div
            data-walk-copy
            className="absolute inset-x-4 bottom-8 flex flex-col items-start gap-3 sm:inset-x-6 sm:bottom-12 lg:right-auto lg:left-[max(1.5rem,calc((100vw-76rem)/2+1.5rem))] lg:max-w-xs"
          >
            <p className="flex items-center gap-2 font-mono text-xs tracking-wider text-muted uppercase">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              MCA · {profile.location.split(',')[0]}
            </p>
            <p className="text-lead text-fg">
              From the MCA corridor to things people actually open on their phones.
            </p>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-pill bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink"
            >
              See my work
              <ArrowDown
                className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
