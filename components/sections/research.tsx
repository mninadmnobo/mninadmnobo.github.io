import { research } from '@/lib/data'
import { SectionHeader } from '@/components/ui/section-header'
import { Reveal } from '@/components/ui/reveal'
import { LinkPills } from '@/components/ui/chips'
import { AutoGlideStream } from '@/components/ui/auto-glide'
import type { Work } from '@/lib/types/profile'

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
      <p className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">Research Experience</p>
      <div className="mt-2 flex items-center justify-center gap-2.5">
        <span className="h-px w-6 bg-[var(--fab-accent)]/70" />
        <span className="text-[10px] font-semibold tracking-[0.2em] text-[var(--ink-muted)] uppercase">Publications &amp; Thesis</span>
        <span className="h-px w-6 bg-[var(--fab-accent)]/70" />
      </div>
    </div>
  )
}

function ResearchCard({ item }: { item: Work }) {
  return (
    <article
      className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_36px_-16px_rgba(15,23,42,0.25)]"
    >
      <div className="h-1 bg-[var(--fab-accent)]" aria-hidden="true" />

      <div className="relative flex flex-1 flex-col gap-4 p-5 sm:p-6">
        {/* Header: tags, year, title */}
        <div>
          <div className="flex items-start justify-between gap-3">
            <p className="flex flex-wrap gap-1.5">
              {[item.subtitle, item.badge].filter(Boolean).map((tag) => (
                <span key={tag} className="rounded-full border border-[var(--fab-accent)]/20 bg-[var(--fab-accent-quiet)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--fab-accent)]">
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
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fab-accent)]" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-auto border-t border-slate-100 bg-slate-50/80 px-5 py-3.5 sm:px-6">
        <LinkPills links={item.links} fill />
      </div>
    </article>
  )
}
