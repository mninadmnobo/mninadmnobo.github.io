import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

import { profile } from '@/lib/data'
import { cn } from '@/lib/utils'
import { Link } from '@/components/ui/link'
import { GitHubIcon, GoogleScholarLogo, LinkedInIcon, PdfIcon } from '@/components/ui/icons'
import { HeroPortrait } from '@/components/sections/hero-portrait'
import { NowTicker } from '@/components/sections/now-ticker'

type Affiliation = {
  title: string
  org: string
  logo: string
  /** Picks the card tint in globals.css. */
  brand: 'diu' | 'nevolyn' | 'buet'
  /** Sizes for a title too long for the default ones. */
  titleClass?: string
  /** Only boxes with a link get the arrow. */
  href?: string
}

/** Current roles, then the degree. */
const AFFILIATIONS: Affiliation[] = [
  {
    title: 'Lecturer',
    org: 'Daffodil International University',
    logo: '/logos/DIU-logo.webp',
    brand: 'diu',
  },
  { title: 'Co-Founder', org: 'NEVOLYN', logo: '/logos/nevolyn-icon.png', brand: 'nevolyn', href: 'https://nevolyn.com/' },
  {
    title: 'Bachelor of Science in Computer Science and Engineering (B.Sc.\u00a0in\u00a0CSE)',
    org: 'Bangladesh University of Engineering and Technology (BUET)',
    logo: '/logos/BUET-logo.webp',
    brand: 'buet',
    // Sized so the full degree stays on one line at every width.
    titleClass:
      'text-[min(2.38vw,12px)] tracking-[-0.02em] sm:text-[13.5px] sm:tracking-normal md:text-[15px] lg:text-[13.5px] lg:tracking-[-0.01em]',
  },
]

const QUICK_LINKS = [
  { label: 'GitHub', href: profile.primary.github, Icon: GitHubIcon, iconClass: 'text-[#181717]' },
  { label: 'LinkedIn', href: profile.primary.linkedin, Icon: LinkedInIcon, iconClass: '' },
  { label: 'Google Scholar', href: profile.primary.scholar, Icon: GoogleScholarLogo, iconClass: '' },
  { label: 'View CV', href: profile.primary.cv, Icon: PdfIcon, iconClass: '' },
]

/** From lg the name takes two lines, two words each. The last word is in the accent colour. */
const [FIRST, SECOND, THIRD, LAST] = profile.name.split(' ')

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-6 sm:pt-28 md:pt-32 md:pb-8" aria-labelledby="hero-name">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-page relative max-sm:px-[4vw]!">
        <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-8 xl:gap-12">
          {/* Portrait: round on phones; the cut-out above the text from md and on the right from lg */}
          <HeroPortrait className="mx-auto hidden w-[19.5rem] md:block lg:order-last lg:mx-0 xl:w-[28rem]" />
          <div className="relative mx-auto h-52 w-52 overflow-hidden rounded-full border-4 border-[var(--panel)] bg-[var(--panel-2)] shadow-[var(--shadow-card)] ring-1 ring-[var(--line-strong)] sm:h-64 sm:w-64 md:hidden">
            <Image
              src="/Mohammad_Ninad_Mahmud_Nobo.jpg"
              alt={profile.name}
              fill
              sizes="(min-width: 640px) 256px, 208px"
              className="object-cover"
              priority
            />
          </div>

          <div className="min-w-0 text-center lg:text-left">
            <p className="flex items-baseline justify-center gap-2 lg:justify-start">
              <span className="text-base font-bold text-[var(--fab-accent)] sm:text-xl">Assalamu Alaikum!</span>
              <span className="text-sm font-semibold text-[var(--ink-muted)] sm:text-base">I&apos;m</span>
              <span className="hidden h-0.5 w-24 self-center rounded-full bg-gradient-to-r from-[var(--fab-accent)]/40 to-transparent lg:block" aria-hidden="true" />
            </p>

            <h1
              id="hero-name"
              className="mt-1.5 lg:mt-3 whitespace-nowrap text-[5.4vw] sm:text-[min(5.5vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[var(--ink)] lg:text-[3.5rem] lg:leading-[1.1] xl:text-[4rem]"
            >
              {FIRST} {SECOND} <br className="hidden lg:inline" />
              {THIRD} <span className="text-[var(--fab-accent)]">{LAST}</span>
            </h1>

            {/* From lg the titles come first, right under the name */}
            <div className="flex flex-col lg:mt-4 lg:flex-col-reverse lg:gap-4">
              {/* Bio: accent bar on the left, two lines from sm up */}
              <p className="mx-auto mt-3 w-fit max-w-[84vw] rounded-l-xs border-l-[3px] border-[var(--fab-accent)] pl-3 text-left text-[clamp(12px,3.5vw,15px)] leading-relaxed font-medium text-balance text-[var(--ink-muted)] sm:mt-4 sm:pl-4 sm:text-base lg:mx-0 lg:mt-0 xl:text-lg xl:leading-relaxed">
                {profile.bio[0]} <br className="hidden sm:inline" />
                {profile.bio[1]}
              </p>

              {/* Titles: one line at every width */}
              <ul className="mt-3 flex justify-center whitespace-nowrap text-[min(2.8vw,17px)] sm:text-[min(3.1vw,17px)] font-semibold text-[var(--ink-muted)] sm:mt-4 lg:mt-0 lg:justify-start lg:text-base xl:text-[17px]">
                {profile.titles.map((title, i) => (
                  <li key={title} className="flex items-center">
                    {i > 0 ? (
                      <span className="mx-[1.5vw] h-1 w-1 rounded-full bg-[var(--fab-accent)] sm:mx-3" aria-hidden="true" />
                    ) : null}
                    {title}
                  </li>
                ))}
              </ul>
            </div>

            {/* Three boxes: two roles over the degree at every width, as wide as the name and the links on desktop.
                Below sm everything inside scales with the screen so the two roles fit side by side. */}
            <ul className="mx-auto mt-7 grid max-w-[29rem] auto-rows-fr grid-cols-[auto_1fr] gap-2 text-left sm:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] sm:max-w-[40.5rem] sm:gap-2.5 lg:mx-0 lg:mt-8 lg:max-w-[34.2rem] lg:grid-cols-[1fr_13rem] lg:gap-3">
              {AFFILIATIONS.map((item) => (
                <li key={item.title} className="last:col-span-2">
                  <AffiliationBox item={item} />
                </li>
              ))}
            </ul>

            {/* Quick links: logo above label on phones, side by side from sm */}
            <ul className="mx-auto mt-6 grid max-w-[29rem] grid-cols-4 sm:flex sm:max-w-none sm:justify-center sm:gap-x-8 lg:mx-0 lg:mt-8 lg:max-w-[34.2rem] lg:justify-between lg:gap-x-0">
              {QUICK_LINKS.map(({ label, href, Icon, iconClass }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group flex flex-col items-center gap-1.5 whitespace-nowrap py-1 text-[11px] font-semibold text-[var(--ink)] no-underline transition-colors hover:text-[var(--fab-accent)] sm:flex-row sm:gap-2.5 sm:text-base"
                  >
                    <Icon className={cn('h-7 w-7 shrink-0 transition-transform group-hover:scale-110', iconClass)} />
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

/** Points right; turns 45° up on hover, focus or tap. */
const ARROW =
  'shrink-0 text-[var(--fab-accent)] transition-transform duration-300 group-hover:-rotate-45 group-focus-visible:-rotate-45 group-active:-rotate-45'

function AffiliationBox({ item }: { item: Affiliation }) {
  // mix-blend-multiply hides the white square baked into the DIU and BUET logos.
  const boxClass =
    'brand-card relative flex h-full items-center gap-[min(1.4vw,7px)] overflow-hidden rounded-2xl border px-[min(1.8vw,9px)] py-1.5 sm:gap-3 sm:py-2.5 sm:pr-5 sm:pl-3.5 lg:gap-2.5 lg:pr-4 lg:pl-3'
  const body = (
    <>
      {/* Faint oversized logo behind the text */}
      <Image
        src={item.logo}
        alt=""
        width={112}
        height={112}
        className="pointer-events-none absolute top-1/2 right-1 h-20 w-20 -translate-y-1/2 sm:right-2 sm:h-28 sm:w-28 -rotate-12 object-contain opacity-[0.09] mix-blend-multiply"
      />
      <Image src={item.logo} alt="" width={40} height={40} className="relative h-[min(6vw,30px)] w-[min(6vw,30px)] shrink-0 object-contain mix-blend-multiply sm:h-10 sm:w-10" />
      <span className="relative min-w-0 flex-1">
        <span className={cn('block whitespace-nowrap text-[min(3.2vw,15px)] font-bold leading-snug text-[var(--ink)] sm:text-[15px]', item.titleClass)}>
          {item.title}
        </span>
        <span className="block whitespace-nowrap text-[min(2.78vw,14px)] font-medium leading-snug text-[var(--ink-muted)] sm:text-base">
          {item.org}
        </span>
      </span>
    </>
  )

  if (!item.href) return <div data-brand={item.brand} className={boxClass}>{body}</div>

  return (
    <Link
      href={item.href}
      data-brand={item.brand}
      className={cn(boxClass, 'group no-underline transition-colors hover:border-[var(--fab-accent)] focus-visible:rounded-2xl')}
    >
      {body}
      <ArrowRight className={cn(ARROW, 'relative h-[min(4.2vw,20px)] w-[min(4.2vw,20px)] sm:h-5 sm:w-5')} aria-hidden="true" />
    </Link>
  )
}
