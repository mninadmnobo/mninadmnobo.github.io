'use client'

import * as React from 'react'
import { usePathname } from 'next/navigation'

import { basePath } from '@/lib/config'
import { isHomePath } from '@/lib/sections'
import { cn } from '@/lib/utils'

/** Real photos, washed to a pale blue. The sections of a page take them in turn. */
const PHOTOS = ['backdrop-ece-building.webp', 'backdrop-buet-gate.webp']

/**
 * The backdrop behind every page: a BUET photo at the top and soft hills along
 * the bottom. It stays still while the content scrolls over it; the photo
 * fades to the next one when a new section reaches the middle of the screen.
 */
export function SiteBackdrop() {
  // Start again from the first photo on every page. Section addresses are all the home page.
  const pathname = usePathname()
  return <Backdrop key={isHomePath(pathname) ? '/' : pathname} />
}

function Backdrop() {
  const [current, setCurrent] = React.useState(0)

  React.useEffect(() => {
    const sections = [...document.querySelectorAll('main > section')]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(sections.indexOf(entry.target) % PHOTOS.length)
        }
      },
      // A line across the middle of the screen
      { rootMargin: '-50% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // `lvh` keeps the box from jumping when a phone hides its address bar.
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden print:hidden">
      <div className="absolute top-14 right-0 aspect-[900/640] w-[max(34rem,120%)] max-w-[62rem] opacity-60 lg:top-10 lg:w-[68%] lg:opacity-80">
        {PHOTOS.map((photo, i) => (
          <div
            key={photo}
            className={cn(
              'absolute inset-0 bg-contain bg-no-repeat transition-opacity duration-700 motion-reduce:transition-none',
              i === current ? 'opacity-100' : 'opacity-0',
            )}
            style={{ backgroundImage: `url(${basePath}/${photo})` }}
          />
        ))}
      </div>
      <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[34vh] w-full fill-[var(--fab-accent-bright)]">
        <path opacity="0.05" d="M0 210 C240 120 470 250 760 190 C1040 132 1210 20 1440 0 V300 H0 Z" />
        <path opacity="0.07" d="M560 300 C820 180 1130 200 1440 96 V300 Z" />
      </svg>
    </div>
  )
}
