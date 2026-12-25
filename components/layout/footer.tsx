'use client'

import Image from 'next/image'
import { ArrowUp, MapPin } from 'lucide-react'

import { profile } from '@/lib/data'
import { Link } from '@/components/ui/link'
import { GitHubIcon, GmailIcon, GoogleScholarLogo, LinkedInIcon } from '@/components/ui/icons'

const ICON = 'h-full w-full'

/** Brand marks, each linking to its destination. No backgrounds. */
const FOOTER_LINKS = [
  { label: 'GitHub', href: profile.primary.github, icon: <GitHubIcon className={`${ICON} text-[#181717]`} /> },
  { label: 'LinkedIn', href: profile.primary.linkedin, icon: <LinkedInIcon className={`${ICON} text-[#0A66C2]`} /> },
  { label: 'Google Scholar', href: profile.primary.scholar, icon: <GoogleScholarLogo className={ICON} /> },
  {
    label: 'NEVOLYN',
    href: 'https://nevolyn.com/',
    icon: <Image src="/logos/nevolyn-icon.png" alt="" width={20} height={20} className={`${ICON} object-contain`} />,
  },
  {
    label: 'FABINS Automation',
    href: 'https://fabins.nevolyn.com/',
    icon: <Image src="/logos/fabins-logo.png" alt="" width={20} height={20} className={`${ICON} object-contain`} />,
  },
  { label: 'Email', href: `mailto:${profile.email}`, icon: <GmailIcon className={ICON} /> },
]

export function Footer() {
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative border-t border-[var(--line)] bg-[var(--panel)]">

      <div className="container-page relative space-y-5 py-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          {/* Name and titles */}
          <div className="max-w-md space-y-1.5">
            <p className="text-base font-bold tracking-tight text-[var(--ink)]">
              {profile.name}
            </p>
            <p className="text-xs leading-relaxed font-medium text-[var(--ink-muted)]">{profile.titles.join(' · ')}</p>
          </div>

          {/* Links and back to top */}
          <div className="flex items-center gap-5">
            <ul className="flex items-center gap-5">
              {FOOTER_LINKS.map(({ label, href, icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    aria-label={label}
                    title={label}
                    className="flex items-center justify-center no-underline transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110"
                  >
                    <span className="flex h-[22px] w-[22px] items-center justify-center">{icon}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={scrollToTop}
              title="Scroll to top"
              aria-label="Scroll to top"
              className="flex items-center justify-center text-[var(--ink-muted)] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--fab-accent)]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-1.5 border-t border-[var(--line)]/60 pt-4 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p className="font-medium">
            © {profile.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1 font-medium">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {profile.location}
          </p>
        </div>
      </div>
    </footer>
  )
}
