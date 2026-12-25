import Image from 'next/image'
import { ArrowUpRight, FileText, Globe } from 'lucide-react'

import type { LinkItem } from '@/lib/types/profile'
import { cn } from '@/lib/utils'
import { Link } from '@/components/ui/link'
import { GitHubIcon, YouTubeIcon } from '@/components/ui/icons'

/** Brand mark for a link, picked from where it points. */
function LinkIcon({ href }: { href: string }) {
  const cls = 'h-4 w-4 shrink-0'
  if (href.includes('github.com')) return <GitHubIcon className={cn(cls, 'text-[#181717]')} />
  if (href.includes('youtube.com') || href.includes('youtu.be')) return <YouTubeIcon className={cn(cls, 'h-4 w-[18px]')} />
  if (href.includes('fabins.nevolyn.com'))
    return <Image src="/logos/fabins-logo.png" alt="" width={16} height={16} className={cn(cls, 'object-contain')} />
  if (href.includes('nevolyn.com'))
    return <Image src="/logos/nevolyn-icon.png" alt="" width={16} height={16} className={cn(cls, 'object-contain')} />
  if (href.includes('arxiv.org')) return <FileText className={cn(cls, 'text-[#B31B1B]')} aria-hidden="true" />
  if (href.includes('openreview.net')) return <FileText className={cn(cls, 'text-[#8C1B13]')} aria-hidden="true" />
  return <Globe className={cn(cls, 'text-[var(--fab-accent)]')} aria-hidden="true" />
}

/** Small neutral pill for a technology or topic. */
export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--panel-2)]',
        'px-2.5 py-0.5 text-[11px] font-medium leading-5 text-[var(--ink-muted)]',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function ChipList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {items.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  )
}

/** Row of outlined link pills, e.g. GitHub · Paper · Demo. */
export function LinkPills({
  links,
  className,
  tabIndex,
  fill = false,
  row = false,
  phoneRow = false,
}: {
  links: LinkItem[]
  className?: string
  tabIndex?: number
  /** Lay the pills out two per row, each stretched to its column. */
  fill?: boolean
  /** Keep every pill on one row, stretched to share the width. */
  row?: boolean
  /** Phones only: one row, text sized to the screen width. */
  phoneRow?: boolean
}) {
  if (links.length === 0) return null
  const tight = row && links.length > 2
  return (
    <ul
      className={cn(
        row ? (tight ? 'grid grid-cols-2 gap-1.5 sm:flex' : 'flex gap-1.5') : fill && links.length > 1 ? 'grid grid-cols-2 gap-2' : 'flex flex-wrap gap-2',
        phoneRow && 'max-sm:gap-1',
        className,
      )}
    >
      {links.map((link) => (
        <li key={link.href} className={row ? cn('flex-auto', tight && 'odd:last:col-span-2') : undefined}>
          <Link
            href={link.href}
            tabIndex={tabIndex}
            className={cn(
              (fill || row) && 'w-full justify-center',
              'group/link inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--panel)] px-2.5',
              'text-xs font-semibold whitespace-nowrap text-[var(--ink)] no-underline shadow-sm',
              'transition-all hover:-translate-y-px hover:border-[var(--fab-accent)] hover:text-[var(--fab-accent)]',
              tight && 'gap-1 px-2 text-[10.5px]',
              phoneRow && 'max-sm:gap-1 max-sm:px-[5px] max-sm:text-[clamp(8.5px,2.3vw,12px)]',
            )}
          >
            <LinkIcon href={link.href} />
            {link.label}
            {tight ? null : (
              <ArrowUpRight className={cn('h-3 w-3 opacity-50 transition-opacity group-hover/link:opacity-100', phoneRow && 'max-sm:hidden')} aria-hidden="true" />
            )}
          </Link>
        </li>
      ))}
    </ul>
  )
}
