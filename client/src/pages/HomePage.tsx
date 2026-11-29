import { profile } from '@/content/profile'
import { Seo } from '@/components/Seo'
import { personJsonLd } from '@/lib/seo'
import { useRef } from 'react'
import { About } from '@/components/sections/About'
import { Certifications } from '@/components/sections/Certifications'
import { Contact } from '@/components/sections/Contact'
import { Education } from '@/components/sections/Education'
import { Experience } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
import { Leadership } from '@/components/sections/Leadership'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { TechMarquee } from '@/components/sections/TechMarquee'
import { useScrollAnimations } from '@/hooks/useScrollAnimations'
import { Manifesto } from '@/components/sections/Manifesto'
import { WalkIn } from '@/components/sections/WalkIn'

export function HomePage() {
  const root = useRef<HTMLDivElement>(null)
  useScrollAnimations(root)

  return (
    <div ref={root}>
      <Seo
        description={`${profile.shortName}: ${profile.tagline}. MCA graduate from ${profile.location}.`}
        path="/"
        jsonLd={personJsonLd(profile)}
      />
      {/* The site opens on the walk; the hero and everything after it are one panel that slides
          up over the pinned stage. */}
      <WalkIn />
      <div className="relative z-10 rounded-t-[2rem] bg-bg shadow-[0_-40px_80px_-30px_rgb(0_0_0/0.7)] sm:rounded-t-[3rem]">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Experience />
        <Manifesto />
        <Projects />
        <Education />
        <Certifications />
        <Leadership />
        <Contact />
      </div>
    </div>
  )
}
