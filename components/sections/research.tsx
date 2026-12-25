import { research } from '@/lib/data'
import { cn } from '@/lib/utils'
import { SectionHeader } from '@/components/ui/section-header'
import { Reveal } from '@/components/ui/reveal'
import { LinkPills } from '@/components/ui/chips'
import { AutoGlideStream } from '@/components/ui/auto-glide'
import type { Work } from '@/lib/types/profile'

/** Restrained palette, matching the project cards: white card, one cool accent. */
type Look = { grad: string; card: string; dot: string; tag: string; foot: string }
const BASE = {
  card: 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-[0_18px_36px_-16px_rgba(15,23,42,0.25)]',
  foot: 'border-slate-100 bg-slate-50/80',
}
const RESEARCH_LOOK: Record<string, Look> = {
  medcar: { ...BASE, grad: 'from-blue-600 to-indigo-500', dot: 'bg-blue-600', tag: 'border-blue-200 bg-blue-50 text-blue-700' },
  autotestgenx: { ...BASE, grad: 'from-indigo-600 to-violet-500', dot: 'bg-indigo-600', tag: 'border-indigo-200 bg-indigo-50 text-indigo-700' },
  'bengali-loop': { ...BASE, grad: 'from-teal-600 to-cyan-500', dot: 'bg-teal-600', tag: 'border-teal-200 bg-teal-50 text-teal-700' },
}

/**
 * Research experience: MedCAR, AutoTestGenX, Bengali-Loop.
 * Tablets and laptops keep the card grid exactly as before; phones get an
 * endless right-to-left glide, like the projects row.
 */
export function Research() {
  return (
    <section id="research" className="section-spacing relative overflow-x-clip">
      <div className="container-page">
        <Reveal>
          <SectionHeader eyebrow="Research" title="Research Experience" />
        </Reveal>

        <div className="hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
          {research.map((item, i) => (
            <Reveal key={item.id} delay={i * 60} className="flex">
              <ResearchCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>

      <AutoGlideStream label="Research experience" className="md:hidden">
        <ResearchTitleCard />
        {research.map((item, i) => (
          <div key={item.id} data-start={i === 0 || undefined} className="flex w-[min(84vw,360px)] shrink-0">
            <ResearchCard item={item} />
          </div>
        ))}
      </AutoGlideStream>
    </section>
  )
}

/** Phones: marks where the research loop starts again, like the projects title card. */
function ResearchTitleCard() {
  return (
    <div
      aria-hidden="true"
      className="flex w-[min(84vw,360px)] shrink-0 flex-col items-center justify-center rounded-3xl border border-[var(--line-strong)] bg-[var(--panel)] p-8 text-center shadow-sm"
    >
      <p className="bg-gradient-to-r from-[var(--btn-from)] to-[var(--btn-to)] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">Research Experience</p>
      <div className="mt-2 flex items-center justify-center gap-2.5">
        <span className="h-px w-6 bg-[var(--fab-accent)]/70" />
        <span className="text-[10px] font-semibold tracking-[0.2em] text-[var(--ink-muted)] uppercase">Publications &amp; Thesis</span>
        <span className="h-px w-6 bg-[var(--fab-accent)]/70" />
      </div>
    </div>
  )
}

function ResearchCard({ item }: { item: Work }) {
  const look = RESEARCH_LOOK[item.id] ?? RESEARCH_LOOK.autotestgenx
  return (
    <article
      className={cn(
        'group relative flex w-full flex-col overflow-hidden rounded-3xl border shadow-sm transition-all duration-300 hover:-translate-y-1',
        look.card,
      )}
    >
      <div className={cn('h-1 bg-gradient-to-r', look.grad)} aria-hidden="true" />

      <div className="relative flex flex-1 flex-col gap-4 p-5 sm:p-6">
        {/* Header: tags, year, title */}
        <div>
          <div className="flex items-start justify-between gap-3">
            <p className="flex flex-wrap gap-1.5">
              {[item.subtitle, item.badge].filter(Boolean).map((tag) => (
                <span key={tag} className={cn('rounded-full border px-2.5 py-0.5 text-[11px] font-bold', look.tag)}>
                  {tag}
                </span>
              ))}
            </p>
            <span className="shrink-0 rounded-full border border-[var(--line)] bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
              {item.year}
            </span>
          </div>
          <h3 className="mt-3 text-base font-bold leading-snug text-[var(--ink)] sm:text-[17px]">{item.title}</h3>
        </div>

        <ul className="space-y-2">
          {item.points.map((point) => (
            <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-[var(--ink-muted)] sm:text-justify">
              <span className={cn('mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full', look.dot)} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={cn('relative mt-auto border-t px-5 py-3.5 sm:px-6', look.foot)}>
        <LinkPills links={item.links} fill />
      </div>
    </article>
  )
}
