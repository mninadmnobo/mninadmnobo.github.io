import Image from 'next/image'

import { experienceGroups } from '@/lib/data'
import type { ExperienceGroup, Role } from '@/lib/types/profile'
import { cn } from '@/lib/utils'
import { SectionHeader } from '@/components/ui/section-header'
import { Reveal } from '@/components/ui/reveal'
import { LinkPills } from '@/components/ui/chips'

type Look = {
  /** Group label pill. */
  pill: string
  card: string
  bar: string
  org: string
  dot: string
  chip: string
  foot: string
}

/** One shared, restrained look for every track (white cards, favicon blue accent). */
const LOOK: Look = {
  pill: 'from-[var(--btn-from)] to-[var(--btn-to)]',
  card: 'border-slate-200 from-white via-white to-white hover:border-slate-300 hover:shadow-[0_18px_36px_-16px_rgba(15,23,42,0.25)]',
  bar: 'from-[var(--btn-from)] to-[var(--btn-to)]',
  org: 'text-blue-700',
  dot: 'bg-blue-600',
  chip: 'border-slate-200 bg-slate-50 text-slate-700',
  foot: 'border-slate-100 bg-slate-50/80',
}

const GROUP_LOOK: Record<ExperienceGroup['id'], Look> = {
  academic: LOOK,
  professional: LOOK,
  leadership: LOOK,
}

/** Academic, professional, and leadership roles — the three CV tracks. */
export function Experience() {
  return (
    <section id="experience" className="section-spacing relative">
      <div className="container-page">
        <Reveal>
          <SectionHeader eyebrow="Experience" title="Academic, Professional & Leadership" />
        </Reveal>

        <div className="space-y-10 md:space-y-12">
          {experienceGroups.map((group) => {
            const look = GROUP_LOOK[group.id]
            return (
              <div key={group.id}>
                <Reveal>
                  <h3 className="mb-5 flex items-center gap-3">
                    <span
                      className={cn(
                        'rounded-full bg-gradient-to-r px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-white uppercase shadow-md',
                        look.pill,
                      )}
                    >
                      {group.label}
                    </span>
                    <span className={cn('h-0.5 flex-1 rounded-full bg-gradient-to-r opacity-30', look.pill)} aria-hidden="true" />
                  </h3>
                </Reveal>

                <div className={group.roles.length > 1 ? 'grid gap-5 lg:grid-cols-2' : 'grid gap-5'}>
                  {group.roles.map((role, i) => (
                    <Reveal key={role.id} delay={i * 60} className="flex">
                      <RoleCard role={role} look={look} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function RoleCard({ role, look }: { role: Role; look: Look }) {
  return (
    <article
      className={cn(
        'relative flex w-full flex-col overflow-hidden rounded-3xl border bg-gradient-to-br shadow-sm transition-all duration-300 hover:-translate-y-0.5',
        look.card,
      )}
    >
      <div className={cn('h-1 bg-gradient-to-r', look.bar)} aria-hidden="true" />

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        {/* Header: logo, role, organisation, period */}
        <header className="flex items-start gap-4 max-sm:gap-3">
          {role.logo ? (
            <span
              className={cn(
                'relative flex h-10 shrink-0 items-center justify-center sm:h-16',
                role.logo.wide ? 'w-[4.5rem] sm:w-32' : 'w-10 sm:w-16',
              )}
            >
              <span className="relative h-full w-full">
                <Image src={role.logo.src} alt="" fill sizes="128px" className="object-contain mix-blend-multiply" />
              </span>
            </span>
          ) : null}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
              <h4 className="text-[clamp(12px,3.6vw,16px)] font-bold text-[var(--ink)] sm:text-lg">{role.title}</h4>
              <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 max-sm:px-2 max-sm:text-[clamp(9px,2.6vw,11px)]">
                {role.current ? (
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                ) : null}
                {role.period}
              </span>
            </div>
            <p className={cn('mt-0.5 text-sm font-semibold max-sm:text-[clamp(10.5px,3.15vw,14px)]', look.org)}>{role.organization}</p>
            {role.unit ? <p className="mt-0.5 text-[13px] text-[var(--ink-muted)] max-sm:text-[clamp(10.5px,3vw,13px)]">{role.unit}</p> : null}
          </div>
        </header>

        {role.points ? <Bullets points={role.points} dot={look.dot} /> : null}

        {role.workstreams ? (
          <div className="grid gap-4 md:grid-cols-2">
            {role.workstreams.map((ws) => (
              <div key={ws.title} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 max-sm:p-3">
                <h5 className={cn('text-[13px] font-bold tracking-[0.06em] uppercase max-sm:text-[clamp(9.5px,3.05vw,13px)] max-sm:tracking-[0.03em]', look.org)}>{ws.title}</h5>
                <ul className="flex flex-wrap gap-1 sm:flex-nowrap md:flex-wrap lg:flex-nowrap">
                  {ws.tech.map((t) => (
                    <li key={t} className={cn('flex-auto rounded-full border px-2 py-0.5 text-center text-[10.5px] font-semibold whitespace-nowrap max-sm:px-1 max-sm:text-[clamp(8px,2.4vw,10.5px)]', look.chip)}>
                      {t}
                    </li>
                  ))}
                </ul>
                <Bullets points={ws.points} dot={look.dot} />
                {ws.links ? <LinkPills links={ws.links} phoneRow className="mt-auto pt-1" /> : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {role.links ? (
        <div className={cn('border-t px-4 py-3.5 sm:px-6', look.foot)}>
          <LinkPills links={role.links} phoneRow />
        </div>
      ) : null}
    </article>
  )
}

export function Bullets({ points, dot, className }: { points: string[]; dot?: string; className?: string }) {
  return (
    <ul className={cn('space-y-1.5', className)}>
      {points.map((point) => (
        <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
          <span className={cn('mt-2 h-1.5 w-1.5 shrink-0 rounded-full', dot ?? 'bg-[var(--fab-accent)]')} aria-hidden="true" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  )
}
