import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientPearl } from '@/components/gradient'
import { LogoCloud } from '@/components/logo-cloud'
import { Navbar } from '@/components/navbar'
import { PricingSection } from '@/components/pricing-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Companies all over the world have closed millions of deals with Radiant. Sign up today and start selling smarter.',
}

export default function Pricing() {
  return (
    <main className="overflow-hidden">
      <GradientPearl />
      <Container>
        <Navbar />
      </Container>
      <PricingSection />
      <Container>
        <LogoCloud className="mt-24" />
      </Container>
      <Footer />
    </main>
  )
}
