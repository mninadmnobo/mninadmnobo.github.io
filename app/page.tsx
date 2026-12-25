import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'
import { BackToTop } from '@/components/layout/back-to-top'

import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Experience } from '@/components/sections/experience'
import { Research } from '@/components/sections/research'
import { Projects } from '@/components/sections/projects'
import { Skills } from '@/components/sections/skills'
import { Contact } from '@/components/sections/contact'

/**
 * Home page. Section order follows the CV: summary & education, experience
 * (academic, professional, leadership), research, projects, skills.
 */
export default function HomePage() {
  return (
    <>
      {/* Fixed ambient background: faint grid plus one soft colour wash. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 grid-bg opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 left-1/2 -z-10 h-[260px] w-[320px] -translate-x-1/2 rounded-full opacity-70 blur-[60px] sm:h-[420px] sm:w-[820px] sm:blur-[140px]"
        style={{ background: 'var(--glow-a)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-[-8rem] bottom-[-8rem] -z-10 h-[240px] w-[260px] rounded-full opacity-70 blur-[60px] sm:h-[420px] sm:w-[520px] sm:blur-[140px]"
        style={{ background: 'var(--glow-b)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 left-[-8rem] -z-10 hidden h-[360px] w-[360px] rounded-full opacity-60 blur-[140px] md:block"
        style={{ background: 'var(--glow-c)' }}
      />

      <Navigation />

      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Research />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}
