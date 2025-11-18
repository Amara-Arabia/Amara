import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { LogoCloud } from '@/components/logo-cloud'
import { PricingSection } from '@/components/pricing-section'
import { Testimonials } from '@/components/testimonials'
import type { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
  description:
    'Amara coordinates company setup, residency, banking, and relocation for founders and executives entering the United Arab Emirates.',
}

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <main>
        <Container className="mt-10">
          <LogoCloud />
        </Container>
        <Testimonials />
        <Suspense fallback={<div />}>
          <PricingSection />
        </Suspense>
      </main>
    
      <Footer />
    </div>
  )
}
