import Image from 'next/image'
import { Award, BookOpen, Sparkles } from 'lucide-react'

import { education, profile, schooling } from '@/lib/data'
import { cn } from '@/lib/utils'
import { SectionHeader } from '@/components/ui/section-header'
import { Reveal } from '@/components/ui/reveal'

/** Key phrases in the summary, each given its own colour. */
const HIGHLIGHTS: Record<string, string> = {
  'Artificial Intelligence': 'text-indigo-600',
  'Machine Learning': 'text-violet-600',
  'Large Language Models': 'text-sky-600',
  'software engineering': 'text-emerald-600',
  'deep learning models': 'text-indigo-600',
  'multi-agent AI pipelines': 'text-violet-600',
  'web applications': 'text-sky-600',
  'LLM-based software testing': 'text-emerald-600',
  'medical AI': 'text-rose-600',
  'applied machine learning': 'text-amber-600',
}

const HIGHLIGHT_RE = new RegExp(`(${Object.keys(HIGHLIGHTS).join('|')})`, 'g')

/** Soft tinted chips, cycled so neighbouring chips never share a colour. */
const CHIP_TONES = [
  'border-indigo-200 bg-indigo-50 text-indigo-700',
  'border-sky-200 bg-sky-50 text-sky-700',
  'border-violet-200 bg-violet-50 text-violet-700',
  'border-emerald-200 bg-emerald-50 text-emerald-700',
  'border-amber-200 bg-amber-50 text-amber-800',
  'border-rose-200 bg-rose-50 text-rose-700',
]

const SCHOOL_TONES = [
  {
    logo: '/logos/RUMC-logo.png',
    /** The file has wide white margins around the round crest. */
    logoClass: 'object-cover scale-[1.19]',
    logoWrap: 'overflow-hidden rounded-full',
    box: 'border-emerald-200/80 bg-emerald-50/60',
    text: 'text-emerald-700',
    badge: 'bg-emerald-600 text-white',
  },
  {
    logo: '/logos/UHSC-logo.webp',
    logoClass: 'object-contain',
    logoWrap: '',
    box: 'border-amber-200/80 bg-amber-50/60',
    text: 'text-amber-700',
    badge: 'bg-amber-600 text-white',
  },
]

function ColourChips({ items, offset = 0 }: { items: readonly string[]; offset?: number }) {
  return (
    <ul className="flex flex-wrap gap-1">
      {items.map((item, i) => (
        <li
          key={item}
          className={cn(
            'flex-auto rounded-full border px-1.5 py-0.5 text-center text-[11px] font-semibold whitespace-nowrap',
            CHIP_TONES[(i + offset) % CHIP_TONES.length],
          )}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

/** "HSC (2020): GPA 5.00 — General Grade Scholarship" → exam, GPA, note. */
function parseResult(result: string) {
  const [exam, rest = ''] = result.split(': ')
  const [gpa, note] = rest.split(' — ')
  return { exam, gpa, note }
}

/** Summary, then education: BUET on the left, school and college on the right. */
export function About() {
  return (
    <section id="about" className="section-spacing relative">
      <div className="container-page">
        <Reveal>
          <SectionHeader eyebrow="About" title="Summary & Education" />
        </Reveal>

        {/* Summary */}
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-5 pl-7 shadow-sm sm:p-8 sm:pl-10">
            <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-indigo-500 via-violet-500 to-sky-500" aria-hidden="true" />
            <p className="relative text-base sm:text-justify leading-relaxed text-[var(--ink)] sm:text-lg sm:leading-8">
              {profile.summary.split(HIGHLIGHT_RE).map((part, i) =>
                HIGHLIGHTS[part] ? (
                  <strong key={i} className={cn('font-semibold', HIGHLIGHTS[part])}>
                    {part}
                  </strong>
                ) : (
                  <span key={i}>{part}</span>
                ),
              )}
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          {/* BUET */}
          <Reveal className="flex">
            <div className="relative flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--panel)] p-5 shadow-sm sm:p-6">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-red-700 via-rose-500 to-amber-400" aria-hidden="true" />

              <div className="flex items-start gap-4">
                <Image src="/logos/BUET-logo.webp" alt="BUET" width={64} height={64} className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14" />
                <div className="min-w-0">
                  <h3 className="text-[15px] font-bold leading-snug text-[var(--ink)] sm:text-base xl:whitespace-nowrap">{education.institution}</h3>
                  <p className="mt-0.5 text-sm font-semibold text-red-700">{education.qualification}</p>
                  <p className="mt-2 flex flex-wrap gap-2 text-[11px] font-bold sm:text-xs">
                    <span className="rounded-full bg-gradient-to-r from-red-700 to-rose-600 px-3 py-1 text-white shadow-sm">
                      {education.period}
                    </span>
                    <span className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1 text-white shadow-sm">
                      {education.grade}
                    </span>
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--line)] bg-[var(--canvas-alt)]/40 p-3">
                <h4 className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  <BookOpen className="h-4 w-4 text-sky-500" aria-hidden="true" />
                  Relevant Coursework
                </h4>
                <ColourChips items={education.coursework} />
              </div>

              <div className="rounded-xl border border-violet-200/70 bg-violet-50/50 p-3">
                <h4 className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  <Sparkles className="h-4 w-4 text-violet-500" aria-hidden="true" />
                  Research Interests
                </h4>
                <ColourChips items={education.researchInterests} offset={2} />
              </div>
            </div>
          </Reveal>

          {/* School & college — one card, a shaded panel each */}
          <Reveal delay={60} className="flex">
            <div className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--panel)] p-4 pt-5 shadow-sm sm:p-5 sm:pt-6">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-500" aria-hidden="true" />
              <div className="flex flex-1 flex-col gap-4">
                {schooling.map((item, i) => {
                  const tone = SCHOOL_TONES[i % SCHOOL_TONES.length]
                  return (
                    <div key={item.institution} className={cn('flex flex-1 items-start gap-3 rounded-xl border p-3 sm:p-3.5', tone.box)}>
                      <span className={cn('relative h-11 w-11 shrink-0 sm:h-12 sm:w-12', tone.logoWrap)}>
                        <Image src={tone.logo} alt="" fill sizes="56px" className={tone.logoClass} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[13px] font-bold text-[var(--ink)] sm:text-sm sm:whitespace-nowrap">{item.institution}</h3>
                        <p className="mt-1 flex items-center justify-between gap-2">
                          <span className={cn('text-xs font-semibold', tone.text)}>{item.qualification}</span>
                          <span className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--panel)] px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-[var(--ink)]">
                            {item.period}
                          </span>
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {item.results.map((result) => {
                            const { exam, gpa, note } = parseResult(result)
                            return (
                              <li key={result} className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-[var(--ink)] sm:flex-nowrap">
                                <Award className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                                <span className="font-semibold whitespace-nowrap">{exam}</span>
                                {gpa ? (
                                  <span className={cn('shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold whitespace-nowrap', tone.badge)}>{gpa}</span>
                                ) : null}
                                {note ? <span className="text-[11px] font-medium whitespace-nowrap text-[var(--ink-muted)]">{note}</span> : null}
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
