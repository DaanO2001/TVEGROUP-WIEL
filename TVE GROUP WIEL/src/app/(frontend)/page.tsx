import { HomepageRenderer } from '@/components/homepage/HomepageRenderer'
import { PreviewContentRefresh } from '@/components/homepage/PreviewContentRefresh'
import type { HomepageData } from '@/components/homepage/types'
import { getHomepage } from '@/lib/homepage'

export default async function HomePage() {
  const homepage = await getHomepage()

  return (
    <>
      <HomepageRenderer homepage={homepage as HomepageData} />
      <PreviewContentRefresh />
    </>
  )
}
