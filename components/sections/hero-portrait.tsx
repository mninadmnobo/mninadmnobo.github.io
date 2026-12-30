import Image from 'next/image'

import { profile } from '@/lib/data'
import { cn } from '@/lib/utils'

/**
 * Cut-out portrait for the hero section.
 */
export function HeroPortrait({ className }: { className?: string }) {
  return (
    <div data-hero-portrait className={cn('relative aspect-[460/510]', className)}>
      <Image
        src="/Mohammad_Ninad_Mahmud_Nobo_portrait.webp"
        alt={profile.name}
        width={750}
        height={948}
        priority
        className="absolute top-[0.8%] left-[7%] h-auto w-[83.5%] [mask-image:linear-gradient(to_bottom,black_62%,transparent_96%)] [-webkit-mask-image:linear-gradient(to_bottom,black_62%,transparent_96%)]"
      />
    </div>
  )
}
