'use client'

import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { projects } from '@/lib/data'
import type { Work } from '@/lib/types/profile'
import { SectionHeader } from '@/components/ui/section-header'
import { Reveal } from '@/components/ui/reveal'
import { cn } from '@/lib/utils'
import { LinkPills } from '@/components/ui/chips'
import { GLIDE_RESUME_AFTER, useAutoGlide } from '@/components/ui/auto-glide'

/**
 * Academic projects as a continuous, endless card stream, modelled on the
 * NEVOLYN team section:
 *
 * - Glides slowly to the left on its own; every card is the same size (no
 *   pop-up of a centred card).
 * - The list plus a title card is rendered four times, and the scroll position
 *   wraps by exactly one copy's width, so the loop never shows a seam.
 * - Stops while hovered with a mouse, held with a finger, or while a link
 *   inside has keyboard focus; also idle while off screen.
 * - Can be moved by hand: trackpad / wheel, swipe, mouse drag and the arrow
 *   buttons. Gliding resumes a moment after the visitor lets go.
 * - No auto-glide for visitors who prefer reduced motion.
 */

const COPIES = [0, 1, 2, 3]
const SPEED = 65 // px per second
const CARD_STYLE = 'w-[min(84vw,350px)] shrink-0 sm:w-[380px]'

export function Projects() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const trackRef = React.useRef<HTMLDivElement>(null)
  const copyRef = React.useRef<HTMLDivElement>(null)
  /** Set by the arrow buttons; read by the glide loop. */
  const pauseUntilRef = React.useRef(0)

  useAutoGlide({ trackRef, copyRef, watchRef: sectionRef, pauseUntilRef, speed: SPEED })

  const step = (dir: 1 | -1) => {
    const track = trackRef.current
    const card = track?.querySelector<HTMLElement>('[data-card]')
    if (!track || !card) return
    const gap = parseFloat(getComputedStyle(card.parentElement!).columnGap) || 0
    pauseUntilRef.current = performance.now() + 700 + GLIDE_RESUME_AFTER
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section ref={sectionRef} id="projects" className="section-spacing relative overflow-x-clip">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader eyebrow="Projects" title="Academic Projects" />
            <div className="mb-8 flex gap-2.5 md:mb-10">
              <ArrowButton label="Previous project" onClick={() => step(-1)}>
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </ArrowButton>
              <ArrowButton label="Next project" onClick={() => step(1)}>
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </ArrowButton>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        className="relative"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
        }}
      >
        <div
          ref={trackRef}
          role="region"
          aria-label="Academic projects"
          className="no-scrollbar flex cursor-grab items-stretch gap-5 overflow-x-auto px-4 pt-3 pb-8 select-none active:cursor-grabbing sm:gap-6"
        >
          {COPIES.map((n) => (
            <div
              key={n}
              ref={n === 0 ? copyRef : undefined}
              aria-hidden={n > 0 || undefined}
              className="flex shrink-0 items-stretch gap-5 sm:gap-6"
            >
              <TitleCard />
              {projects.map((project, i) => (
                <div key={project.id} data-card data-start={i === 0 || undefined} className={CARD_STYLE}>
                  <ProjectCard project={project} tabbable={n === 0} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ArrowButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--panel)] text-[var(--ink)] shadow-sm transition-all hover:border-[var(--fab-accent)] hover:text-[var(--fab-accent)] active:scale-95"
    >
      {children}
    </button>
  )
}

/** Marks where the loop starts again. */
function TitleCard() {
  return (
    <div
      aria-hidden="true"
      className={`${CARD_STYLE} flex flex-col items-center justify-center gap-4 rounded-3xl border border-[var(--line-strong)] bg-[var(--panel)] p-8 text-center shadow-sm`}
    >
      <div>
        <p className="bg-gradient-to-r from-[var(--btn-from)] to-[var(--btn-to)] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">Academic Projects</p>
        <div className="mt-2 flex items-center justify-center gap-2.5">
          <span className="h-px w-6 bg-[var(--fab-accent)]/70" />
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[var(--ink-muted)] uppercase">B.Sc. in CSE, BUET</span>
          <span className="h-px w-6 bg-[var(--fab-accent)]/70" />
        </div>
      </div>
    </div>
  )
}

/** The most important technologies per project: what fits on one line of a card. */
const KEY_TECH: Record<string, string[]> = {
  mindtrace: ['Kotlin', 'Spring Boot', 'Spring AI', 'PostgreSQL'],
  'gemma-vetcare': ['Kotlin', 'Android Studio', 'Spring AI', 'MongoDB'],
  'tcp-window-scaling': ['Python', 'TCP/IP', 'Network Security', 'Wireshark'],
  'graphics-pipeline': ['C++17', 'OpenGL/GLUT', 'Rasterization', 'Ray Tracing'],
  'smart-gardening': ['Arduino', 'Embedded C++', 'Bluetooth', 'DHT11'],
  'compiler-construction': ['C++17', 'Flex', 'Bison/Yacc', '8086 Assembly'],
}

/**
 * Restrained palette: white cards, one cool accent each (blue, indigo, teal,
 * cycled) on the top bar, area label and bullets only.
 */
type Look = { card: string; bar: string; chip: string; dot: string; eyebrow: string; foot: string }
const BASE = {
  card: 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-[0_18px_36px_-16px_rgba(15,23,42,0.25)]',
  chip: 'border-slate-200 bg-slate-50 text-slate-700',
  foot: 'border-slate-100 bg-slate-50/80',
}
const ACCENTS: Look[] = [
  { ...BASE, bar: 'from-blue-600 to-indigo-500', dot: 'bg-blue-600', eyebrow: 'text-blue-700' },
  { ...BASE, bar: 'from-indigo-600 to-violet-500', dot: 'bg-indigo-600', eyebrow: 'text-indigo-700' },
  { ...BASE, bar: 'from-teal-600 to-cyan-500', dot: 'bg-teal-600', eyebrow: 'text-teal-700' },
]

function ProjectCard({ project, tabbable }: { project: Work; tabbable: boolean }) {
  const look = ACCENTS[Math.max(0, projects.indexOf(project)) % ACCENTS.length]
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-3xl border shadow-sm transition-all duration-300 hover:-translate-y-1',
        look.card,
      )}
    >
      <div className={cn('h-1 bg-gradient-to-r', look.bar)} aria-hidden="true" />

      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Header: area, year, title */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className={cn('min-w-0 text-[10px] font-bold tracking-[0.03em] whitespace-nowrap uppercase max-[359px]:whitespace-normal sm:text-[11px] sm:tracking-[0.07em]', look.eyebrow)}>{project.subtitle}</p>
            <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10.5px] font-semibold text-slate-700">
              {project.year}
            </span>
          </div>
          <h3 className="mt-1.5 text-lg font-bold leading-snug text-[var(--ink)]">{project.title}</h3>
        </div>

        <ul className="space-y-1.5">
          {project.points.map((point) => (
            <li key={point} className="flex gap-2 text-[13px] leading-relaxed text-[var(--ink-muted)] sm:text-justify">
              <span className={cn('mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full', look.dot)} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-auto flex flex-wrap gap-1 sm:flex-nowrap">
          {(KEY_TECH[project.id] ?? project.tech.slice(0, 3)).map((t) => (
            <li key={t} className={cn('flex-auto rounded-full border px-1.5 py-0.5 text-center text-[10px] font-semibold whitespace-nowrap sm:px-2 sm:text-[10.5px]', look.chip)}>
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className={cn('border-t px-4 py-3', look.foot)}>
        <LinkPills links={project.links} tabIndex={tabbable ? undefined : -1} row />
      </div>
    </article>
  )
}
