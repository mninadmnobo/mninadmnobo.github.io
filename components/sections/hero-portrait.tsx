import Image from 'next/image'

import { profile } from '@/lib/data'
import { cn } from '@/lib/utils'

/** The leaning oval behind the portrait. The photo's lower edge is cut to the same curve. */
const OVAL = { cx: 230, cy: 336, rx: 212, ry: 142 }
const LEAN = `rotate(-20 ${OVAL.cx} ${OVAL.cy})`

/**
 * Cut-out portrait on a blue oval, for md and up. Phones keep the round photo
 * in `hero.tsx`. The photo is an ordinary image laid over the drawing.
 */
export function HeroPortrait({ className }: { className?: string }) {
  return (
    <div className={cn('relative aspect-[460/510]', className)}>
      <svg viewBox="0 0 460 510" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="hero-oval" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="var(--btn-from)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--fab-accent-bright)" />
          </linearGradient>
          <linearGradient id="hero-arc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--fab-accent-bright)" stopOpacity="0.15" />
            <stop offset="0.6" stopColor="var(--fab-accent-bright)" />
            <stop offset="1" stopColor="var(--btn-from)" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <ellipse {...OVAL} transform={LEAN} fill="url(#hero-oval)" />
        {/* Two loose strokes around the oval */}
        <g transform={LEAN} fill="none" stroke="url(#hero-arc)" strokeLinecap="round">
          <path d="M 4 330 A 226 156 0 0 1 128 204" strokeWidth="3.5" />
          <path d="M 60 438 A 226 156 0 0 0 455 356" strokeWidth="5.5" />
        </g>
      </svg>
      <Image
        src="/Mohammad_Ninad_Mahmud_Nobo_portrait.webp"
        alt={profile.name}
        width={750}
        height={948}
        priority
        className="absolute top-[0.8%] left-[7%] h-auto w-[83.5%]"
      />
    </div>
  )
}
