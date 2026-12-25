/**
 * Content types for the portfolio. Every value behind these types is taken from
 * `public/Mohammad_Ninad_Mahmud_Nobo_CV.tex` — the CV is the source of truth.
 */

export interface LinkItem {
  label: string
  href: string
}

/** A workstream under a role, e.g. "Full-Stack Web Development" at Saturn. */
export interface Workstream {
  title: string
  tech: string[]
  points: string[]
  links?: LinkItem[]
}

export interface Role {
  id: string
  title: string
  organization: string
  /** Department or unit, e.g. "Department of ICE". */
  unit?: string
  period: string
  /** True while the role is ongoing — drives the "Present" indicator. */
  current: boolean
  points?: string[]
  links?: LinkItem[]
  workstreams?: Workstream[]
  /** Organisation logo under /public/logos. `wide` for wordmark-shaped logos. */
  logo?: { src: string; wide?: boolean }
}

/** The three experience tracks, in the order the CV lists them. */
export interface ExperienceGroup {
  id: 'academic' | 'professional' | 'leadership'
  label: string
  roles: Role[]
}

/** A research entry or an academic project — same shape, different section. */
export interface Work {
  id: string
  title: string
  /** Short line under the title, e.g. "Undergraduate Thesis". */
  subtitle?: string
  year: string
  tech: string[]
  points: string[]
  links: LinkItem[]
  /** Optional highlight pill, e.g. "NeurIPS 2026 Workshop". */
  badge?: string
}

export interface SkillGroup {
  name: string
  /** Key into the icon map in `components/sections/skills.tsx`. */
  icon: string
  items: string[]
}
