import { Container } from '@/components/container'
import { Heading, Subheading } from '@/components/text'
import { Link } from '@/components/link'
import {
  BuildingOfficeIcon,
  DocumentCheckIcon,
  CreditCardIcon,
  ClipboardDocumentCheckIcon,
  HomeIcon,
} from '@heroicons/react/24/outline'

const services = [
  {
    name: 'Company Setup & Formation',
    description:
      'Complete company formation and registration services, including license applications and approvals for your UAE business entity.',
    icon: BuildingOfficeIcon,
    href: '/company#services',
  },
  {
    name: 'Visas & Immigration',
    description:
      'Residency visa processing and immigration support for you and your team members relocating to the UAE.',
    icon: DocumentCheckIcon,
    href: '/company#services',
  },
  {
    name: 'Banking & Financial Services',
    description:
      'Banking relationship establishment and corporate account setup with trusted financial institutions in the UAE.',
    icon: CreditCardIcon,
    href: '/company#services',
  },
  {
    name: 'Ongoing Compliance & Renewals',
    description:
      'Proactive monitoring and management of license renewals, compliance requirements, and regulatory obligations.',
    icon: ClipboardDocumentCheckIcon,
    href: '/company#services',
  },
  {
    name: 'Relocation Support',
    description:
      'Comprehensive relocation assistance including housing arrangements, health insurance coordination, and school enrollment support.',
    icon: HomeIcon,
    href: '/company#services',
  },
]

export function CoreServicesOverview() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Subheading>What we handle</Subheading>
          <Heading as="h2" className="mt-4">
            Complete UAE market entry coordination
          </Heading>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            From company formation to ongoing compliance, we coordinate every
            aspect of establishing your business presence in the UAE.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.name}
              className="group relative flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-900/5 transition-shadow hover:shadow-md"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#770F25]/5">
                <service.icon
                  className="h-6 w-6 text-[#A51C30]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-lg font-semibold leading-7 text-[#A51C30]">
                {service.name}
              </h3>
              <p className="mt-4 text-sm leading-6 text-gray-600">
                {service.description}
              </p>
              <div className="mt-6">
                <Link
                  href={service.href}
                  className="text-sm font-medium text-[#876542] data-hover:text-[#A51C30]"
                >
                  Learn more <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
