'use client'

import * as React from 'react'

/** ms after the last manual interaction before gliding resumes. */
export const GLIDE_RESUME_AFTER = 1500

type Refs = {
  /** The horizontally scrolling element. */
  trackRef: React.RefObject<HTMLElement | null>
  /** The first of four identical copies inside the track. */
  copyRef: React.RefObject<HTMLElement | null>
  /** Gliding only runs while this element is on screen. */
  watchRef: React.RefObject<HTMLElement | null>
  /** Gliding waits until this time (performance.now()); set by arrow buttons. */
  pauseUntilRef: React.MutableRefObject<number>
  /** px per second */
  speed: number
}

/**
 * Endless, slow, right-to-left glide over a native scroll container holding
 * four identical copies of its content. The position wraps by exactly one
 * copy's width, so the loop has no seam.
 *
 * Stops while hovered with a mouse, held with a finger, or while something
 * inside has keyboard focus; idle while off screen. Can be moved by hand
 * (wheel, swipe, mouse drag) and resumes shortly after. No gliding for
 * visitors who prefer reduced motion.
 */
export function useAutoGlide({ trackRef, copyRef, watchRef, pauseUntilRef, speed }: Refs) {
  React.useEffect(() => {
    const track = trackRef.current
    const copy = copyRef.current
    const section = watchRef.current
    if (!track || !copy || !section) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let visible = false
    let hovering = false
    let holding = false
    let focused = false
    let pos = 0
    let lastSet = 0
    let last = performance.now()
    let frame = 0

    // Copy width including the gap that follows it.
    const copyWidth = () => {
      const next = copy.nextElementSibling as HTMLElement | null
      return next ? next.offsetLeft - copy.offsetLeft : copy.offsetWidth
    }

    // Keep the position within the second copy, [w, 2w).
    const wrap = () => {
      const w = copyWidth()
      if (w <= 0) return
      if (track.scrollLeft >= 2 * w) track.scrollLeft -= w
      else if (track.scrollLeft < w) track.scrollLeft += w
    }

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64)
      last = now

      // The visitor moved it by hand: follow their position.
      if (Math.abs(track.scrollLeft - lastSet) > 1) pos = track.scrollLeft

      const buttonScrolling = now < pauseUntilRef.current
      if (!reduced && visible && !hovering && !holding && !focused && !buttonScrolling) {
        pos += (speed * dt) / 1000
        const w = copyWidth()
        if (w > 0 && pos >= 2 * w) pos -= w
        if (w > 0 && pos < w) pos += w
        track.scrollLeft = pos
      } else if (!buttonScrolling) {
        wrap()
        pos = track.scrollLeft
      }
      lastSet = track.scrollLeft
      frame = requestAnimationFrame(tick)
    }

    const pauseBriefly = () => {
      pauseUntilRef.current = Math.max(pauseUntilRef.current, performance.now() + GLIDE_RESUME_AFTER)
    }

    // Mouse drag (touch scrolls natively).
    let dragging = false
    let dragged = false
    let dragX = 0
    let dragStart = 0

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hovering = true
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hovering = false
    }
    const onDown = (e: PointerEvent) => {
      holding = true
      if (e.pointerType === 'mouse' && e.button === 0) {
        dragging = true
        dragged = false
        dragX = e.clientX
        dragStart = track.scrollLeft
      }
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - dragX
      if (Math.abs(dx) > 4) dragged = true
      if (dragged) track.scrollLeft = dragStart - dx
    }
    const onUp = () => {
      if (!holding && !dragging) return
      holding = false
      dragging = false
      pauseBriefly()
    }
    const onTouchStart = () => {
      holding = true
    }
    // A drag should not also open the link it started on.
    const onClick = (e: MouseEvent) => {
      if (dragged) {
        e.preventDefault()
        e.stopPropagation()
        dragged = false
      }
    }
    const onFocusIn = () => {
      focused = true
    }
    const onFocusOut = (e: FocusEvent) => {
      if (!track.contains(e.relatedTarget as Node | null)) focused = false
    }

    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
          }, { threshold: 0.15 })
    if (observer) observer.observe(section)
    else visible = true

    // Start one copy in, so moving left by hand works straight away.
    track.scrollLeft = copyWidth()
    pos = lastSet = track.scrollLeft

    track.addEventListener('pointerenter', onEnter)
    track.addEventListener('pointerleave', onLeave)
    track.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    track.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onUp)
    window.addEventListener('touchcancel', onUp)
    track.addEventListener('wheel', pauseBriefly, { passive: true })
    track.addEventListener('click', onClick, true)
    track.addEventListener('focusin', onFocusIn)
    track.addEventListener('focusout', onFocusOut)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      track.removeEventListener('pointerenter', onEnter)
      track.removeEventListener('pointerleave', onLeave)
      track.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      track.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onUp)
      window.removeEventListener('touchcancel', onUp)
      track.removeEventListener('wheel', pauseBriefly)
      track.removeEventListener('click', onClick, true)
      track.removeEventListener('focusin', onFocusIn)
      track.removeEventListener('focusout', onFocusOut)
    }
  }, [trackRef, copyRef, watchRef, pauseUntilRef, speed])
}

const COPIES = [0, 1, 2, 3]

/** A ready-made gliding row: renders `children` four times (copies 2–4 inert). */
export function AutoGlideStream({
  children,
  label,
  className,
  speed = 55,
}: {
  children: React.ReactNode
  label: string
  className?: string
  speed?: number
}) {
  const trackRef = React.useRef<HTMLDivElement>(null)
  const copyRef = React.useRef<HTMLDivElement>(null)
  const pauseUntilRef = React.useRef(0)
  useAutoGlide({ trackRef, copyRef, watchRef: trackRef, pauseUntilRef, speed })

  return (
    <div
      className={className}
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
      }}
    >
      <div
        ref={trackRef}
        role="region"
        aria-label={label}
        className="no-scrollbar flex cursor-grab items-stretch gap-5 overflow-x-auto px-4 pt-2 pb-6 select-none active:cursor-grabbing"
      >
        {COPIES.map((n) => (
          <div
            key={n}
            ref={n === 0 ? copyRef : undefined}
            aria-hidden={n > 0 || undefined}
            inert={n > 0 || undefined}
            className="flex shrink-0 items-stretch gap-5"
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  )
}
