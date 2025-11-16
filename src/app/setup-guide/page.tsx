import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientPearl } from '@/components/gradient'
import { Navbar } from '@/components/navbar'
import { Heading, Lead, Subheading } from '@/components/text'
import { CheckIcon, ClockIcon, DocumentTextIcon } from '@heroicons/react/16/solid'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'UAE Business Setup Guide',
  description:
    'Complete guide to setting up your business in the UAE. From company formation to banking and residency requirements.',
}

function TimelineStep({
  step,
  title,
  description,
  duration,
  isCompleted = false,
  isLast = false,
}: {
  step: number
  title: string
  description: string
  duration: string
  isCompleted?: boolean
  isLast?: boolean
}) {
  return (
    <div className="relative">
      <div className="flex items-start">
        <div className="flex size-10 items-center justify-center rounded-full border-2 border-gray-300 bg-white">
          {isCompleted ? (
            <CheckIcon className="size-5 text-green-600" />
          ) : (
            <span className="text-sm font-semibold text-gray-900">{step}</span>
          )}
        </div>
        <div className="ml-4 min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-medium text-gray-900">{title}</h3>
            <div className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-1">
              <ClockIcon className="size-3 text-gray-500" />
              <span className="text-xs font-medium text-gray-500">{duration}</span>
            </div>
          </div>
          <p className="mt-2 text-sm text-gray-600">{description}</p>
        </div>
      </div>
      {!isLast && (
        <div className="absolute left-5 top-10 -ml-px h-8 w-0.5 bg-gray-300" />
      )}
    </div>
  )
}

function Header() {
  return (
    <Container className="mt-16">
      <Heading as="h1">UAE Business Setup Guide</Heading>
      <Lead className="mt-6 max-w-3xl">
        A comprehensive step-by-step guide to establishing your business presence in the United Arab Emirates. 
        From initial planning to operational setup.
      </Lead>
    </Container>
  )
}

function Overview() {
  return (
    <Container className="mt-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <div className="rounded-lg bg-blue-50 p-3 w-fit">
            <DocumentTextIcon className="size-6 text-blue-600" />
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900">Company Formation</h3>
          <p className="mt-2 text-sm text-gray-600">
            Choose the right business structure and jurisdiction for your company in the UAE.
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <div className="rounded-lg bg-green-50 p-3 w-fit">
            <CheckIcon className="size-6 text-green-600" />
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900">Visa & Residency</h3>
          <p className="mt-2 text-sm text-gray-600">
            Secure residency visas for yourself and key team members through your UAE company.
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <div className="rounded-lg bg-purple-50 p-3 w-fit">
            <ClockIcon className="size-6 text-purple-600" />
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900">Banking & Compliance</h3>
          <p className="mt-2 text-sm text-gray-600">
            Open corporate bank accounts and establish ongoing compliance procedures.
          </p>
        </div>
      </div>
    </Container>
  )
}

function Timeline() {
  const steps = [
    {
      step: 1,
      title: "Initial Consultation & Planning",
      description: "We assess your business needs and recommend the optimal UAE jurisdiction and structure.",
      duration: "1 week"
    },
    {
      step: 2,
      title: "Company Registration",
      description: "Complete company formation with relevant UAE authorities and obtain trade license.",
      duration: "2-3 weeks"
    },
    {
      step: 3,
      title: "Bank Account Opening",
      description: "Open corporate banking accounts with leading UAE banks for operational needs.",
      duration: "2-4 weeks"
    },
    {
      step: 4,
      title: "Visa Processing",
      description: "Secure investor/employment visas for key personnel and family members.",
      duration: "4-6 weeks"
    },
    {
      step: 5,
      title: "Office Setup & Services",
      description: "Establish physical office presence and necessary business services.",
      duration: "1-2 weeks"
    },
    {
      step: 6,
      title: "Operational Launch",
      description: "Complete final compliance requirements and begin business operations in UAE.",
      duration: "1 week"
    }
  ]

  return (
    <Container className="mt-24">
      <Subheading>Setup Timeline</Subheading>
      <Heading as="h2" className="mt-2">
        From planning to operations in 8-12 weeks.
      </Heading>
      <div className="mt-12 space-y-8">
        {steps.map((step, index) => (
          <TimelineStep
            key={step.step}
            {...step}
            isLast={index === steps.length - 1}
          />
        ))}
      </div>
    </Container>
  )
}

function Requirements() {
  const requirements = [
    {
      category: "Documentation",
      items: [
        "Passport copies (all shareholders/directors)",
        "Educational certificates",
        "Professional references",
        "No objection certificate (if applicable)",
        "Bank statements (last 6 months)"
      ]
    },
    {
      category: "Business Plan",
      items: [
        "Executive summary",
        "Market analysis",
        "Financial projections",
        "Operational plan",
        "Management structure"
      ]
    },
    {
      category: "Financial Requirements",
      items: [
        "Minimum capital requirements (varies by jurisdiction)",
        "Initial deposit for bank account opening",
        "Government fees and licensing costs",
        "Professional service fees",
        "Office lease security deposit"
      ]
    }
  ]

  return (
    <Container className="mt-24">
      <Subheading>Requirements</Subheading>
      <Heading as="h2" className="mt-2">
        What you&apos;ll need to get started.
      </Heading>
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {requirements.map((req) => (
          <div key={req.category} className="rounded-2xl bg-gray-50 p-6">
            <h3 className="text-lg font-medium text-gray-900">{req.category}</h3>
            <ul className="mt-4 space-y-2">
              {req.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckIcon className="mt-1 size-4 flex-shrink-0 text-green-600" />
                  <span className="text-sm text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Container>
  )
}

function JurisdictionComparison() {
  const jurisdictions = [
    {
      name: "Dubai International Financial Centre (DIFC)",
      bestFor: "Financial services, fintech, consulting",
      minCapital: "No minimum",
      benefits: [
        "100% foreign ownership",
        "English common law",
        "No corporate tax (until 2024)",
        "Access to DIFC courts"
      ]
    },
    {
      name: "Abu Dhabi Global Market (ADGM)",
      bestFor: "Asset management, banking, insurance",
      minCapital: "No minimum",
      benefits: [
        "100% foreign ownership",
        "English common law",
        "Competitive tax regime",
        "Strategic location"
      ]
    },
    {
      name: "Dubai South Free Zone",
      bestFor: "Logistics, aviation, e-commerce",
      minCapital: "AED 150,000",
      benefits: [
        "100% foreign ownership",
        "Tax exemptions",
        "Close to Al Maktoum Airport",
        "Flexible office solutions"
      ]
    }
  ]

  return (
    <Container className="mt-24">
      <Subheading>Jurisdiction Options</Subheading>
      <Heading as="h2" className="mt-2">
        Choose the right setup for your business.
      </Heading>
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {jurisdictions.map((jurisdiction) => (
          <div key={jurisdiction.name} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h3 className="text-lg font-medium text-gray-900">{jurisdiction.name}</h3>
            <div className="mt-2 text-sm text-gray-600">
              <span className="font-medium">Best for:</span> {jurisdiction.bestFor}
            </div>
            <div className="mt-2 text-sm text-gray-600">
              <span className="font-medium">Min. Capital:</span> {jurisdiction.minCapital}
            </div>
            <ul className="mt-4 space-y-2">
              {jurisdiction.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2">
                  <CheckIcon className="mt-1 size-4 flex-shrink-0 text-green-600" />
                  <span className="text-sm text-gray-600">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Container>
  )
}

export default function SetupGuide() {
  return (
    <main className="overflow-hidden">
      <GradientPearl />
      <Container>
        <Navbar />
      </Container>
      <Header />
      <Overview />
      <Timeline />
      <Requirements />
      <JurisdictionComparison />
      <Footer />
    </main>
  )
}


