'use client'

import * as React from 'react'

/**
 * Endless "what I'm doing now" strip under the hero.
 *
 * - Auto-scrolls slowly to the left.
 * - Stops while hovered with a mouse.
 * - Can be scrolled by hand (trackpad, wheel, swipe, drag); auto-scroll
 *   resumes a moment after the visitor lets go.
 * - The list is rendered four times and the scroll position wraps by exactly one
 *   copy's width, so the loop has no visible seam in either direction.
 * - No auto-scroll for visitors who prefer reduced motion.
 */

const ITEMS = [
  'Lecturer, Department of ICE, Daffodil International University',
  'Co-Founder, NEVOLYN: building FABINS, AI fabric inspection automation',
  'Developing a firefighting robot with WINGS IRIIC',
  'Developing a Warehouse Management System for Fortis Group',
  'MedCAR accepted at the NeurIPS 2026 GenAI4Health Workshop',
  'AutoTestGenX: 84.0% coverage in end-to-end web test generation',
  'B.Sc. in Computer Science and Engineering, BUET',
]

const SPEED = 40 // px per second
const RESUME_AFTER = 1500 // ms after the last manual interaction

export function NowTicker() {
  const trackRef = React.useRef<HTMLDivElement>(null)
  const copyRef = React.useRef<HTMLUListElement>(null)

  React.useEffect(() => {
    const track = trackRef.current
    const copy = copyRef.current
    if (!track || !copy) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let hovering = false
    let holding = false
    let pausedUntil = 0
    let pos = track.scrollLeft
    let lastSet = pos
    let last = performance.now()
    let frame = 0

    // Keep the position within the second copy, [w, 2w). Every copy is
    // identical, so jumping by one copy's width is invisible.
    const wrap = () => {
      const w = copy.offsetWidth
      if (w <= 0) return
      if (track.scrollLeft >= 2 * w) track.scrollLeft -= w
      else if (track.scrollLeft < w) track.scrollLeft += w
    }

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64)
      last = now

      // The visitor moved it by hand: follow their position.
      if (Math.abs(track.scrollLeft - lastSet) > 1) pos = track.scrollLeft

      if (!reduced && !hovering && !holding && now > pausedUntil) {
        pos += (SPEED * dt) / 1000
        const w = copy.offsetWidth
        if (w > 0 && pos >= 2 * w) pos -= w
        if (w > 0 && pos < w) pos += w
        track.scrollLeft = pos
      } else {
        wrap()
        pos = track.scrollLeft
      }
      lastSet = track.scrollLeft
      frame = requestAnimationFrame(tick)
    }

    const pauseBriefly = () => {
      pausedUntil = performance.now() + RESUME_AFTER
    }
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hovering = true
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hovering = false
    }
    // Mouse or pen pressed on the strip.
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      holding = true
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !holding) return
      holding = false
      pauseBriefly()
    }

    // Touch: only a sideways swipe that starts on the strip stops it. Scrolling
    // the page up or down, on the strip or anywhere else, never does.
    let touchX = 0
    let touchY = 0
    let touchOnStrip = false
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0]
      touchX = t.clientX
      touchY = t.clientY
      touchOnStrip = true
    }
    const onTouchMove = (e: TouchEvent) => {
      if (!touchOnStrip || holding) return
      const t = e.touches[0]
      const dx = Math.abs(t.clientX - touchX)
      const dy = Math.abs(t.clientY - touchY)
      if (dx < 6 && dy < 6) return
      if (dx > dy) holding = true
      else touchOnStrip = false
    }
    const onTouchEnd = (e: TouchEvent) => {
      const t = e.changedTouches[0]
      const sideways = t && Math.abs(t.clientX - touchX) > Math.max(6, Math.abs(t.clientY - touchY))
      if (touchOnStrip && (holding || sideways)) pauseBriefly()
      if (touchOnStrip) holding = false
      touchOnStrip = false
    }

    // Start one copy in, so scrolling left by hand works straight away.
    track.scrollLeft = copy.offsetWidth
    pos = lastSet = track.scrollLeft

    track.addEventListener('pointerenter', onEnter)
    track.addEventListener('pointerleave', onLeave)
    track.addEventListener('pointerdown', onDown)
    track.addEventListener('touchstart', onTouchStart, { passive: true })
    track.addEventListener('touchmove', onTouchMove, { passive: true })
    track.addEventListener('touchend', onTouchEnd)
    track.addEventListener('touchcancel', onTouchEnd)
    window.addEventListener('pointerup', onUp)
    track.addEventListener('wheel', pauseBriefly, { passive: true })
    track.addEventListener('scroll', wrap, { passive: true })
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener('pointerenter', onEnter)
      track.removeEventListener('pointerleave', onLeave)
      track.removeEventListener('pointerdown', onDown)
      track.removeEventListener('touchstart', onTouchStart)
      track.removeEventListener('touchmove', onTouchMove)
      track.removeEventListener('touchend', onTouchEnd)
      track.removeEventListener('touchcancel', onTouchEnd)
      window.removeEventListener('pointerup', onUp)
      track.removeEventListener('wheel', pauseBriefly)
      track.removeEventListener('scroll', wrap)
    }
  }, [])

  return (
    <div
      className="relative mt-12 border-y border-[var(--line)] bg-[var(--panel)]/85 md:mt-16 md:bg-[var(--panel)]/70 md:backdrop-blur"
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
      }}
    >
      <div
        ref={trackRef}
        className="no-scrollbar flex overflow-x-auto py-3.5 sm:py-4"
        role="region"
        aria-label="What I am working on"
        tabIndex={0}
      >
        {[0, 1, 2, 3].map((n) => (
          <ul
            key={n}
            ref={n === 0 ? copyRef : undefined}
            aria-hidden={n > 0 || undefined}
            className="flex shrink-0 items-center"
          >
            {ITEMS.map((text) => (
              <li key={text} className="flex shrink-0 items-center">
                <span className="whitespace-nowrap px-5 text-sm font-semibold text-[var(--ink)] sm:px-7 sm:text-[15px]">
                  {text}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--fab-accent)]" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
