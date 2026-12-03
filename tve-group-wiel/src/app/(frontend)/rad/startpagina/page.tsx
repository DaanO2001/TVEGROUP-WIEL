import { connection } from 'next/server'

import { HomepageRenderer } from '@/components/homepage/HomepageRenderer'
import type { HomepageData } from '@/components/homepage/types'
import { getHomepage } from '@/lib/homepage'

export default async function WheelHomepage() {
  await connection()
  const homepage = await getHomepage()

  return <HomepageRenderer backToWheel homepage={homepage as HomepageData} />
}
