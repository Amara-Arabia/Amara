import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { CoreServicesOverview } from '@/components/core-services-overview'
import { Footer } from '@/components/footer-wip'
import { Hero } from '@/components/hero-wip'
import { LogoCloud } from '@/components/logo-cloud'
import { Navbar } from '@/components/navbar-wip'
import type { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
  description:
    'Amara company setup, residency, banking, and relocation for founders and executives entering the United Arab Emirates.',
}

function ScrollingBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] overflow-hidden bg-[#770F25] py-3">
      <div 
        className="flex whitespace-nowrap"
        style={{
          animation: 'scroll-banner 30s linear infinite',
        }}
      >
        <div className="flex items-center gap-8 px-8">
          <span className="text-base font-medium text-white sm:text-lg">
            NEW Website Coming Soon!
          </span>
          <span className="text-base font-medium text-white sm:text-lg">
            Connect with our team for more information while we complete our Commercial Concierge platform
          </span>  
          <span className="text-base font-medium text-white sm:text-lg">
            NEW Website Coming Soon!
          </span>
          <span className="text-base font-medium text-white sm:text-lg">
            Connect with our team for more information while we complete our Commercial Concierge platform
          </span>         
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <ScrollingBanner />
      <div className="fixed top-[48px] left-0 right-0 z-50 bg-white/95 backdrop-blur-sm lg:bg-white/90 lg:shadow-sm">
        <Container>
          <Navbar />
        </Container>
      </div>
      <div className="overflow-hidden pt-[48px]">
        <Hero />
        <main>
          <Container className="mt-10">
            <LogoCloud />
          </Container>
        </main>
        <Footer />
      </div>
    </>
  )
}
