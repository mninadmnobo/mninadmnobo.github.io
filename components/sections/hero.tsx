import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

import { profile } from '@/lib/data'
import { cn } from '@/lib/utils'
import { Link } from '@/components/ui/link'
import { GitHubIcon, GoogleScholarLogo, LinkedInIcon, PdfIcon } from '@/components/ui/icons'
import { NowTicker } from '@/components/sections/now-ticker'

/** The two current roles highlighted at the top of the page. */
const HIGHLIGHT_ROLES = [
  {
    role: 'Lecturer',
    org: 'Daffodil International University',
    short: 'Daffodil International University',
    tiny: 'DIU',
    logo: '/logos/DIU-logo.webp',
  },
  {
    role: 'Co-Founder',
    org: 'NEVOLYN',
    short: 'NEVOLYN',
    tiny: 'NEVOLYN',
    href: 'https://nevolyn.com/',
    logo: '/logos/nevolyn-icon.png',
  },
] as const

const QUICK_LINKS = [
  { label: 'GitHub', href: profile.primary.github, Icon: GitHubIcon, iconClass: 'text-[#181717]' },
  { label: 'LinkedIn', href: profile.primary.linkedin, Icon: LinkedInIcon, iconClass: '' },
  { label: 'Google Scholar', href: profile.primary.scholar, Icon: GoogleScholarLogo, iconClass: '' },
  { label: 'View CV', href: profile.primary.cv, Icon: PdfIcon, iconClass: '' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-6 md:pt-36 md:pb-8" aria-labelledby="hero-name">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-page relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          {/* ── Portrait (first on phones, right on wider screens) ── */}
          <div className="order-first mx-auto lg:order-last lg:translate-y-8 lg:-translate-x-6 xl:-translate-x-12">
            <div className="relative h-52 w-52 overflow-hidden rounded-full border-4 border-[var(--panel)] bg-[var(--panel-2)] shadow-[var(--shadow-card)] ring-1 ring-[var(--line-strong)] sm:h-64 sm:w-64 xl:h-80 xl:w-80">
              <Image
                src="/Mohammad_Ninad_Mahmud_Nobo.jpg"
                alt={profile.name}
                fill
                sizes="(min-width: 1280px) 320px, (min-width: 640px) 256px, 208px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* ── Text ── */}
          <div className="min-w-0 text-center lg:text-left">
            <p className="flex items-baseline justify-center gap-2 lg:justify-start">
              <span className="text-lg font-bold tracking-wide text-[var(--fab-accent)] sm:text-xl">Assalamu Alaikum</span>
              <span className="text-sm font-semibold text-[var(--ink-muted)]">I&apos;m</span>
            </p>

            <h1
              id="hero-name"
              className="mt-2 whitespace-nowrap text-[clamp(1.05rem,5.2vw,2.25rem)] font-extrabold leading-tight tracking-tight text-[var(--ink)] lg:text-[2.1rem] xl:text-[2.6rem]"
            >
              {profile.name}
            </h1>

            <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-[var(--fab-accent)] lg:mx-0" aria-hidden="true" />

            {/* Current roles, then degree: one aligned block of equal width */}
            <div className="mx-auto mt-6 hidden w-full max-w-xl flex-col gap-3 lg:mx-0 lg:flex lg:w-fit lg:max-w-full">
              <ul className="flex flex-wrap gap-3">
                {HIGHLIGHT_ROLES.map((item) => {
                  const body = (
                    <>
                      <Image
                        src={item.logo}
                        alt=""
                        width={36}
                        height={36}
                        className="h-8 w-8 shrink-0 rounded-full object-contain sm:h-9 sm:w-9"
                      />
                      <span className="flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-bold text-[var(--ink)] sm:text-sm">
                        {item.role} @ {item.short}
                        {'href' in item ? (
                          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--fab-accent)]" aria-hidden="true" />
                        ) : null}
                      </span>
                    </>
                  )
                  const cardClass = cn(
                    'flex h-full w-full items-center gap-2.5 rounded-full border border-[var(--line-strong)] bg-[var(--panel)] py-1.5 pr-5 pl-1.5 shadow-sm',
                    'transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--fab-accent)] hover:shadow-md',
                  )
                  return (
                    <li key={item.role} title={item.org} className="flex-auto">
                      {'href' in item ? (
                        <Link href={item.href} className={cn(cardClass, 'no-underline')}>
                          {body}
                        </Link>
                      ) : (
                        <div className={cardClass}>{body}</div>
                      )}
                    </li>
                  )
                })}
              </ul>

              <div className="flex w-full items-center gap-3.5 rounded-2xl border border-[var(--line-strong)] bg-[var(--panel)] p-3.5 text-left shadow-sm sm:p-4">
                <Image
                  src="/logos/BUET-logo.webp"
                  alt="BUET"
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-snug text-[var(--ink)] sm:text-[15px]">
                    Bachelor of Science (B.Sc.) in Computer Science and Engineering
                  </p>
                  <p className="mt-1 text-[15px] font-semibold leading-snug text-[var(--ink-muted)] sm:text-[17px]">
                    Bangladesh University of Engineering and Technology (BUET)
                  </p>
                </div>
              </div>
            </div>

            <CompactHero />

            {/* Role pills */}
            <ul className="mt-5 hidden flex-wrap justify-center gap-2 lg:flex lg:justify-start">
              {profile.titles.map((title) => (
                <li
                  key={title}
                  className="rounded-full border border-[var(--line-strong)] bg-[var(--panel)] px-3 py-1 text-xs font-bold tracking-wide text-[var(--ink)] sm:text-sm"
                >
                  {title}
                </li>
              ))}
            </ul>

            {/* Quick links: real logos, no background */}
            <ul className="mt-7 hidden flex-wrap items-center justify-center gap-x-7 gap-y-3 lg:flex lg:justify-start">
              {QUICK_LINKS.map(({ label, href, Icon, iconClass }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2.5 text-[15px] font-semibold text-[var(--ink)] no-underline transition-colors hover:text-[var(--fab-accent)] sm:text-base"
                  >
                    <Icon className={`h-7 w-7 shrink-0 transition-transform group-hover:scale-110 ${iconClass}`} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <NowTicker />
    </section>
  )
}

const PILL = 'flex items-center rounded-full border border-[var(--line-strong)] bg-[var(--panel)] shadow-sm'

/**
 * Phones and tablets (below lg). Every row stays on one line: sizes follow the
 * screen width, and long names shorten on narrow screens.
 */
function CompactHero() {
  return (
    <div className="mx-auto mt-6 flex w-full max-w-3xl flex-col items-center lg:hidden">
      {/* Roles: one line */}
      <ul className="flex w-full justify-center gap-[2vw] sm:gap-3">
        {HIGHLIGHT_ROLES.map((item) => {
          const body = (
            <>
              <Image
                src={item.logo}
                alt=""
                width={36}
                height={36}
                className="h-[6.4vw] w-[6.4vw] shrink-0 rounded-full object-contain sm:h-9 sm:w-9"
              />
              <span className="whitespace-nowrap text-[clamp(10px,3.1vw,14px)] font-bold text-[var(--ink)]">
                {item.role} @ <span className="md:hidden">{item.tiny}</span>
                <span className="hidden md:inline">{item.short}</span>
              </span>
              {'href' in item ? (
                <ArrowUpRight className="-ml-1 hidden h-3.5 w-3.5 shrink-0 text-[var(--fab-accent)] sm:block" aria-hidden="true" />
              ) : null}
            </>
          )
          const cardClass = cn(PILL, 'h-full w-full justify-center gap-[1.4vw] py-1 pr-[3vw] pl-1 sm:gap-2.5 sm:py-1.5 sm:pr-5 sm:pl-1.5')
          return (
            <li key={item.role} title={item.org} className="min-w-0">
              {'href' in item ? (
                <Link href={item.href} className={cn(cardClass, 'no-underline')}>
                  {body}
                </Link>
              ) : (
                <div className={cardClass}>{body}</div>
              )}
            </li>
          )
        })}
      </ul>

      {/* Degree: one line */}
      <div className={cn(PILL, 'mt-[2.5vw] gap-[1.6vw] py-1 pr-[3.5vw] pl-1.5 sm:mt-3 sm:gap-2.5 sm:py-1.5 sm:pr-5')}>
        <Image
          src="/logos/BUET-logo.webp"
          alt="BUET"
          width={36}
          height={36}
          className="h-[6.4vw] w-[6.4vw] shrink-0 object-contain sm:h-9 sm:w-9"
        />
        <p className="whitespace-nowrap text-[clamp(10px,3.1vw,14px)] font-bold text-[var(--ink)]">
          <span className="md:hidden">B.Sc. in CSE, BUET</span>
          <span className="hidden md:inline">Bachelor of Science (B.Sc.) in Computer Science and Engineering, BUET</span>
        </p>
      </div>

      {/* Titles: one line */}
      <ul className="mt-[5vw] flex w-full justify-center gap-[1.4vw] sm:mt-5 sm:gap-2">
        {profile.titles.map((title) => (
          <li
            key={title}
            className="whitespace-nowrap rounded-full border border-[var(--line-strong)] bg-[var(--panel)] px-[2vw] py-0.5 text-[clamp(8.5px,2.75vw,14px)] font-bold text-[var(--ink)] sm:px-3 sm:py-1 sm:tracking-wide"
          >
            {title}
          </li>
        ))}
      </ul>

      {/* Quick links: one line */}
      <ul className="mt-[6vw] flex w-full items-center justify-between px-[1vw] sm:mt-7 sm:px-0 sm:justify-center sm:gap-x-7">
        {QUICK_LINKS.map(({ label, href, Icon, iconClass }) => (
          <li key={label}>
            <Link
              href={href}
              className="group inline-flex items-center gap-[1.2vw] whitespace-nowrap text-[clamp(9.5px,2.95vw,16px)] font-semibold text-[var(--ink)] no-underline transition-colors hover:text-[var(--fab-accent)] sm:gap-2.5"
            >
              <Icon className={`h-[5vw] w-[5vw] shrink-0 transition-transform group-hover:scale-110 sm:h-7 sm:w-7 ${iconClass}`} />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
