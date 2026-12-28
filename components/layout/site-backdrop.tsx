import { basePath } from '@/lib/config'

/**
 * The drawing behind every page: a pale campus on the right and soft hills
 * along the bottom. It stays still while the content scrolls over it. Phones
 * keep the plain background. `campus-backdrop.svg` is a generic building.
 */
export function SiteBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden md:block print:hidden">
      <div
        className="absolute top-8 right-0 aspect-[900/640] w-[68%] max-w-[62rem] bg-contain bg-no-repeat"
        style={{ backgroundImage: `url(${basePath}/campus-backdrop.svg)` }}
      />
      <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[34vh] w-full fill-[var(--fab-accent-bright)]">
        <path opacity="0.05" d="M0 210 C240 120 470 250 760 190 C1040 132 1210 20 1440 0 V300 H0 Z" />
        <path opacity="0.07" d="M560 300 C820 180 1130 200 1440 96 V300 Z" />
      </svg>
    </div>
  )
}
