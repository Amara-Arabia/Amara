import { Container } from '@/components/container'
import { CoreServicesOverview } from '@/components/core-services-overview'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { HomepageFAQ } from '@/components/homepage-faq'
import { LogoCloud } from '@/components/logo-cloud'
import { Navbar } from '@/components/navbar'
import { PricingSection } from '@/components/pricing-section'
import { ResourceHighlights } from '@/components/resource-highlights'
import { Testimonials } from '@/components/testimonials'
import { WhatHappensNext } from '@/components/what-happens-next'
import type { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
  description:
    'Amara company setup, residency, banking, and relocation for founders and executives entering the United Arab Emirates.',
}

export default function Home() {
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm lg:bg-white/90 lg:shadow-sm">
        <Container>
          <Navbar />
        </Container>
      </div>
      <div className="overflow-hidden">
        <Hero />
        <main>
          <Container className="mt-10">
            <LogoCloud />
          </Container>
                    
          <WhatHappensNext />
        
          <Testimonials />
          <Suspense fallback={<div />}>
            <PricingSection />
          </Suspense>
          <ResourceHighlights />
          <HomepageFAQ />
        </main>
        <Footer />
      </div>
    </>
  )
}
