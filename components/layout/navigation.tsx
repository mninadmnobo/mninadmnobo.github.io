'use client'

import * as React from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, Mail, ArrowLeft } from 'lucide-react'

import { basePath } from '@/lib/config'
import { profile } from '@/lib/data'
import {
  SECTION_IDS,
  SECTION_OFFSET,
  isHomePath,
  sectionFromHash,
  sectionFromPath,
  sectionUrl,
  type SectionId,
} from '@/lib/sections'
import { cn } from '@/lib/utils'
import { Link } from '@/components/ui/link'

/** `null` is the top of the page. */
const SECTIONS: { id: SectionId | null; label: string }[] = [
  { id: null, label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'research', label: 'RESEARCH' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'skills', label: 'SKILLS' },
]

/** How far below the top of the screen a section has to reach to become the current one. */
const MARKER = 236
/** ms without scrolling after which a jump counts as finished. */
const JUMP_SETTLE = 400

/** Section the reader is in now. */
function currentSection(): SectionId | null {
  if (window.scrollY < 96) return null
  // The last section can be too short to reach the marker.
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 20) return 'contact'

  let current: SectionId | null = null
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= MARKER) current = id
  }
  return current
}

/** Puts the section in the address bar without adding a history entry. */
function showInAddressBar(id: SectionId | null) {
  const url = sectionUrl(id)
  if (window.location.pathname + window.location.hash !== url) window.history.replaceState(null, '', url)
}

/** Scrolls to a section and returns where the page will end up. */
function scrollToSection(id: SectionId | null, behavior: ScrollBehavior) {
  const el = id && document.getElementById(id)
  const wanted = el ? el.getBoundingClientRect().top + window.scrollY - SECTION_OFFSET : 0
  const top = Math.max(0, Math.min(wanted, document.documentElement.scrollHeight - window.innerHeight))
  window.scrollTo({ top, behavior })
  return top
}

export function Navigation() {
  const pathname = usePathname()
  const isHome = isHomePath(pathname)

  const [activeSection, setActiveSection] = React.useState<SectionId | null>(() => sectionFromPath(pathname))
  const [scrolled, setScrolled] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)

  /** Where a clicked link is scrolling to; `null` when no jump is running. */
  const jumpTop = React.useRef<number | null>(null)
  const jumpTimer = React.useRef(0)

  // ── Active section and address bar ──────────────────────────────────────
  React.useEffect(() => {
    if (!isHome) return

    // Opened at /about or an old /#about link: start there.
    const start = sectionFromPath(window.location.pathname.slice(basePath.length)) ?? sectionFromHash(window.location.hash)
    if (start && currentSection() !== start) scrollToSection(start, 'instant')

    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 8)

      // A clicked link already set its section; skip the ones it passes.
      if (jumpTop.current !== null) {
        window.clearTimeout(jumpTimer.current)
        jumpTimer.current = window.setTimeout(endJump, JUMP_SETTLE)
        return
      }

      const current = currentSection()
      setActiveSection(current)
      showInAddressBar(current)
    }

    // On arrival the clicked section stays current, even on a screen so tall
    // that the page ends before the section reaches the top.
    const endJump = () => {
      const arrived = jumpTop.current !== null && Math.abs(window.scrollY - jumpTop.current) < 8
      jumpTop.current = null
      if (!arrived) update()
    }

    // The reader takes over: follow the scroll again right away.
    const onInput = () => { jumpTop.current = null }

    const onScroll = () => { if (frame) return; frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('wheel', onInput, { passive: true })
    window.addEventListener('touchmove', onInput, { passive: true })
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.clearTimeout(jumpTimer.current)
      jumpTop.current = null
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('wheel', onInput)
      window.removeEventListener('touchmove', onInput)
    }
  }, [isHome])

  // ── Lock scroll when mobile menu is open ───────────────────────────────
  React.useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const isContactActive = isHome && activeSection === 'contact'

  const handleNavClick = (id: SectionId | null, e: React.MouseEvent) => {
    // Leave "open in new tab" clicks, and links on other pages, to the browser.
    if (!isHome || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return

    e.preventDefault()
    setMenuOpen(false)
    setActiveSection(id)
    showInAddressBar(id)
    window.clearTimeout(jumpTimer.current) // left over from a jump just before this one
    const top = scrollToSection(id, 'smooth')
    jumpTop.current = Math.abs(window.scrollY - top) < 1 ? null : top
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-[max(1rem,calc(env(safe-area-inset-top)+0.25rem))] sm:px-6">
      {/* Tapping anywhere outside the open menu closes it */}
      {menuOpen && (
        <div className="fixed inset-0 -z-10 xl:hidden" aria-hidden="true" onClick={() => setMenuOpen(false)} />
      )}

      {/* ── Pill bar ── */}
      <div
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between gap-4',
          'rounded-full border px-3 py-2 sm:px-4',
          'backdrop-blur-xl transition-all duration-300',
          'hover:-translate-y-0.5',
          scrolled || menuOpen
            ? [
              'border-[var(--line)] bg-[var(--panel)]/85',
              'shadow-[0_12px_44px_-26px_rgba(8,145,178,0.6)]',
              'hover:border-[var(--fab-accent)]/50',
              'hover:shadow-[0_20px_50px_-16px_rgba(8,145,178,0.55)]',
            ].join(' ')
            : 'border-[var(--line)]/60 bg-[var(--panel)]/45',
        )}
      >
        {/* Brand */}
        <Link
          href="/"
          onClick={(e) => handleNavClick(null, e)}
          className={cn(
            'group flex shrink-0 items-center gap-2.5',
            'rounded-full py-1 pl-1 pr-3',
            'transition-all duration-200',
            'hover:-translate-y-0.5 hover:bg-[var(--panel-2)]',
            'no-underline',
          )}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-[var(--btn-ink)]"
            style={{
              backgroundImage: 'linear-gradient(135deg, var(--btn-from), var(--btn-to))',
              boxShadow: '0 4px 14px -4px var(--btn-from)',
            }}
            aria-hidden="true"
          >
            N
          </span>
          <span className="text-sm font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--fab-accent)]">
            {profile.shortName}
          </span>
        </Link>

        {/* Desktop nav links */}
        {isHome ? (
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id
              return (
                <Link
                  key={section.label}
                  href={`/${section.id ?? ''}`}
                  onClick={(e) => handleNavClick(section.id, e)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-sm font-semibold no-underline',
                    'transition-all duration-200',
                    isActive
                      ? 'text-[var(--btn-ink)] -translate-y-0.5 shadow-md'
                      : 'text-[var(--ink-muted)] hover:text-[var(--fab-accent)] hover:bg-[var(--fab-accent-quiet)] hover:-translate-y-0.5',
                  )}
                >
                  {/* Gradient pill behind active link */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full"
                      style={{
                        backgroundImage: 'linear-gradient(100deg, var(--btn-from), var(--btn-to))',
                        boxShadow: '0 8px 25px -8px var(--btn-from)',
                      }}
                    />
                  )}
                  <span className="relative z-10">{section.label}</span>
                </Link>
              )
            })}
          </nav>
        ) : null}

        {/* Right-side actions */}
        <div className="flex shrink-0 items-center gap-2">
          {/* "Let's Connect" CTA — desktop only */}
          {isHome ? (
            <>
              <Link
                href="/contact"
                onClick={(e) => handleNavClick('contact', e)}
                className={cn(
                  'relative hidden sm:inline-flex items-center gap-1.5',
                  'rounded-full px-4 py-2 text-[13px] font-semibold no-underline',
                  'transition-all duration-200 hover:-translate-y-0.5',
                  isContactActive
                    ? 'text-[var(--btn-ink)]'
                    : [
                      'border border-[var(--fab-accent)]',
                      'text-[var(--fab-accent)]',
                      'hover:bg-[var(--fab-accent-quiet)]',
                      'hover:shadow-[0_6px_16px_-6px_rgba(8,145,178,0.35)]',
                    ].join(' '),
                )}
              >
                {isContactActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full"
                    style={{
                      backgroundImage: 'linear-gradient(100deg, var(--btn-from), var(--btn-to))',
                      boxShadow: '0 8px 25px -8px var(--btn-from)',
                    }}
                  />
                )}
                <Mail className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">LET&#39;S CONNECT</span>
              </Link>

              {/* "Let's Connect" icon — phones */}
              <Link
                href="/contact"
                onClick={(e) => handleNavClick('contact', e)}
                aria-label="Let's Connect"
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full no-underline sm:hidden',
                  isContactActive
                    ? 'text-[var(--btn-ink)]'
                    : 'border border-[var(--fab-accent)] bg-[var(--panel)] text-[var(--fab-accent)]',
                )}
                style={isContactActive ? {
                  backgroundImage: 'linear-gradient(100deg, var(--btn-from), var(--btn-to))',
                  boxShadow: '0 8px 25px -8px var(--btn-from)',
                } : {}}
              >
                <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
              </Link>


              {/* Mobile hamburger */}
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full xl:hidden',
                  'border border-[var(--line)] bg-[var(--panel)] text-[var(--ink-muted)]',
                  'transition-colors hover:border-[var(--line-strong)] hover:text-[var(--fab-accent)]',
                )}
              >
                {menuOpen
                  ? <X className="h-5 w-5" aria-hidden="true" />
                  : <Menu className="h-5 w-5" aria-hidden="true" />}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/"
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold no-underline',
                  'border border-[var(--line-strong)] bg-[var(--panel)] text-[var(--ink)] shadow-xs',
                  'transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--fab-accent)] hover:text-[var(--fab-accent)]',
                )}
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--fab-accent)]" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* ── Mobile menu panel ── */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className={cn(
            'mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-6xl overflow-y-auto rounded-3xl p-3 xl:hidden',
            'border border-[var(--line)] bg-[var(--panel)]/95 backdrop-blur-xl',
            'shadow-[0_20px_50px_-30px_rgba(0,0,0,0.5)]',
            'animate-mobile-menu-in',
          )}
        >
          {SECTIONS.map((section) => {
            const isActive = activeSection === section.id
            return (
              <Link
                key={section.label}
                href={`/${section.id ?? ''}`}
                onClick={(e) => handleNavClick(section.id, e)}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'flex items-center justify-between rounded-2xl px-4 py-3',
                  'text-sm font-semibold no-underline transition-all duration-200 active:scale-[0.98] touch-manipulation',
                  isActive
                    ? 'text-[var(--btn-ink)]'
                    : 'text-[var(--ink-muted)] hover:bg-[var(--panel-2)] hover:text-[var(--ink)]',
                )}
                style={isActive ? {
                  backgroundImage: 'linear-gradient(100deg, var(--btn-from), var(--btn-to))',
                  boxShadow: '0 8px 25px -8px var(--btn-from)',
                } : {}}
              >
                {section.label}
              </Link>
            )
          })}
        </div>
      )}
    </header>
  )
}
