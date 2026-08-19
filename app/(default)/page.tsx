export const metadata = {
  generator: 'Next.js',
  title: 'Home - DrugCompass',
  referrer: 'origin-when-cross-origin',
  description: 'DDI visualization tool',
  category: 'technology',
  keywords: ['COMPASS Health','drugcompass','pharmaGPT','DDI'],
  publisher: 'COMPASS Health Research Group',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
}

import Hero from '@/components/hero'
import Stats from '@/components/statistics'
import HomeInteractionChecker from '@/components/h_interactionchecker'
import HomeOverview from '@/components/h_overview'
import HomeKGExplorer from '@/components/h_kg_explorer'

export default function Home() {
  return (
    <>
      <Hero />
      <HomeOverview/>
      <HomeInteractionChecker />
      <HomeKGExplorer/>
      <Stats />
    </>
  )
}
