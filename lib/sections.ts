import { basePath } from '@/lib/config'

/**
 * Home-page sections that have their own address (`/about`, `/research`, …),
 * in page order. The top of the page is plain `/`.
 */
export const SECTION_IDS = ['about', 'experience', 'research', 'projects', 'skills', 'contact'] as const

export type SectionId = (typeof SECTION_IDS)[number]

/** Space left above a section when the page jumps to it, so the fixed navbar does not cover it. */
export const SECTION_OFFSET = 80

const isSectionId = (value: string): value is SectionId => (SECTION_IDS as readonly string[]).includes(value)

/** `/about` or `/about/` → `about`; anything else → `null`. */
export function sectionFromPath(pathname: string): SectionId | null {
  const name = pathname.replace(/^\/|\/$/g, '')
  return isSectionId(name) ? name : null
}

/** `#about` → `about`, for links shared before sections had their own address. */
export function sectionFromHash(hash: string): SectionId | null {
  const name = hash.slice(1)
  return isSectionId(name) ? name : null
}

/** True for `/` and every section address: they all show the home page. */
export const isHomePath = (pathname: string) => pathname === '/' || sectionFromPath(pathname) !== null

/** Address-bar path for a section; `null` is the top of the page. */
export const sectionUrl = (id: SectionId | null) => `${basePath}/${id ?? ''}`
