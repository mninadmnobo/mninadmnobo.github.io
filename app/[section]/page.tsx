import HomePage from '../page'
import { SECTION_IDS, SECTION_OFFSET } from '@/lib/sections'

/**
 * `/about`, `/research` and so on: the home page, opened at that section. The
 * navbar keeps the address in step from then on. The canonical URL stays `/`
 * (set in the root layout), so search engines see one page.
 */
export const dynamicParams = false

export function generateStaticParams() {
  return SECTION_IDS.map((section) => ({ section }))
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params

  return (
    <>
      <HomePage />
      {/* Runs while the page is still loading, so the hero does not flash first. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){var e=document.getElementById(${JSON.stringify(section)});if(e)window.scrollTo({top:e.getBoundingClientRect().top+window.scrollY-${SECTION_OFFSET},behavior:'instant'})})()`,
        }}
      />
    </>
  )
}
