'use client'

import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { GradientCrimson } from '@/components/gradient'
import { Link } from '@/components/link'
import { Heading, Lead, Subheading } from '@/components/text'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import {
  CheckIcon,
  ChevronUpDownIcon,
  MinusIcon,
} from '@heroicons/react/16/solid'
import { useSearchParams } from 'next/navigation'

const tiers = [
  {
    name: 'Essentials Concierge' as const,
    slug: 'essentials',
    description:
      'Light-touch coordination for focused, low-volume concierge needs.',
    priceMonthly: 295,
    href: '#',
    highlights: [
      { description: 'Up to 2 active client projects at a time' },
      { description: 'Core life-admin & relocation tasks only' },
      { description: 'Access to vetted service providers via Amara' },
      { description: 'Monthly check-in call', disabled: true },
      { description: 'Structured reporting & renewal calendar', disabled: true },
    ],
    features: [
      { section: 'Scope', name: 'Active client households / entities', value: 1 },
      { section: 'Scope', name: 'Concierge projects per month', value: 2 },
      {
        section: 'Scope',
        name: 'Service categories covered',
        value: 'Core (residency, basic admin)',
      },
      {
        section: 'Scope',
        name: 'Document checklists & trackers',
        value: 'Standard',
      },
      {
        section: 'Scope',
        name: 'Proactive renewal monitoring',
        value: false,
      },
      {
        section: 'Coordination & insights',
        name: 'Monthly coordination review',
        value: false,
      },
      {
        section: 'Coordination & insights',
        name: 'Consolidated status reporting',
        value: false,
      },
      {
        section: 'Coordination & insights',
        name: 'WhatsApp / email status summaries',
        value: true,
      },
      {
        section: 'Coordination & insights',
        name: 'Access to curated partner network',
        value: true,
      },
      { section: 'Support', name: 'Email support', value: true },
      {
        section: 'Support',
        name: 'Business-hours WhatsApp support',
        value: false,
      },
      {
        section: 'Support',
        name: 'Dedicated concierge lead',
        value: false,
      },
    ],
  },
  {
    name: 'Resident Concierge' as const,
    slug: 'resident',
    description:
      'Ongoing coordination for residents and small businesses in the UAE.',
    priceMonthly: 695,
    href: '#',
    highlights: [
      { description: 'Up to 5 active client projects at a time' },
      { description: 'Residency, banking, utilities, and business admin' },
      { description: 'Direct coordination with service providers' },
      { description: 'Monthly coordination review call' },
      { description: 'Shared renewal and obligations calendar' },
    ],
    features: [
      { section: 'Scope', name: 'Active client households / entities', value: 2 },
      { section: 'Scope', name: 'Concierge projects per month', value: 5 },
      {
        section: 'Scope',
        name: 'Service categories covered',
        value: 'Life + business admin',
      },
      {
        section: 'Scope',
        name: 'Document checklists & trackers',
        value: 'Enhanced',
      },
      {
        section: 'Scope',
        name: 'Proactive renewal monitoring',
        value: true,
      },
      {
        section: 'Coordination & insights',
        name: 'Monthly coordination review',
        value: true,
      },
      {
        section: 'Coordination & insights',
        name: 'Consolidated status reporting',
        value: true,
      },
      {
        section: 'Coordination & insights',
        name: 'WhatsApp / email status summaries',
        value: true,
      },
      {
        section: 'Coordination & insights',
        name: 'Access to curated partner network',
        value: true,
      },
      { section: 'Support', name: 'Email support', value: true },
      {
        section: 'Support',
        name: 'Business-hours WhatsApp support',
        value: true,
      },
      {
        section: 'Support',
        name: 'Dedicated concierge lead',
        value: false,
      },
    ],
  },
  {
    name: 'Executive & Business Concierge' as const,
    slug: 'executive-business',
    description:
      'High-touch coordination for executives, families, and active UAE operations.',
    priceMonthly: 1495,
    href: '#',
    highlights: [
      { description: 'Unlimited active client projects under one account' },
      { description: 'Life, relocation, and business operations covered' },
      { description: 'Senior coordination across all providers' },
      { description: 'Monthly or fortnightly review calls' },
      { description: 'Full renewal, compliance, and obligations calendar' },
    ],
    features: [
      { section: 'Scope', name: 'Active client households / entities', value: 'Unlimited' },
      { section: 'Scope', name: 'Concierge projects per month', value: 'Unlimited' },
      {
        section: 'Scope',
        name: 'Service categories covered',
        value: 'Life + business + projects',
      },
      {
        section: 'Scope',
        name: 'Document checklists & trackers',
        value: 'Customised',
      },
      {
        section: 'Scope',
        name: 'Proactive renewal monitoring',
        value: true,
      },
      {
        section: 'Coordination & insights',
        name: 'Monthly coordination review',
        value: 'Monthly / fortnightly',
      },
      {
        section: 'Coordination & insights',
        name: 'Consolidated status reporting',
        value: true,
      },
      {
        section: 'Coordination & insights',
        name: 'WhatsApp / email status summaries',
        value: true,
      },
      {
        section: 'Coordination & insights',
        name: 'Access to curated partner network',
        value: true,
      },
      { section: 'Support', name: 'Email support', value: true },
      {
        section: 'Support',
        name: 'Business-hours WhatsApp support',
        value: true,
      },
      {
        section: 'Support',
        name: 'Dedicated concierge lead',
        value: true,
      },
    ],
  },
]

function Header() {
  return (
    <Container className="mt-16">
      <Heading as="h3">Pricing that adapts to your UAE journey.</Heading>
      <Lead className="mt-6 max-w-3xl">
        Whether you&apos;re setting up life, launching operations, or simply
        tired of managing UAE admin alone, Amara offers concierge coordination
        plans that scale with your needs and complexity.
      </Lead>
    </Container>
  )
}

function PricingCards() {
  return (
    <div className="relative py-24">
      <GradientCrimson className="absolute inset-x-2 top-48 bottom-0 rounded-4xl ring-1 ring-black/5 ring-inset" />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {tiers.map((tier, tierIndex) => (
            <PricingCard key={tierIndex} tier={tier} />
          ))}
        </div>
      </Container>
    </div>
  )
}

function PricingCard({ tier }: { tier: (typeof tiers)[number] }) {
  return (
    <div className="-m-2 grid grid-cols-1 rounded-4xl shadow-[inset_0_0_2px_1px_#ffffff4d] ring-1 ring-black/5 max-lg:mx-auto max-lg:w-full max-lg:max-w-md">
      <div className="grid grid-cols-1 rounded-4xl p-2 shadow-md shadow-black/5">
        <div className="rounded-3xl bg-white p-10 pb-9 shadow-2xl ring-1 ring-black/5">
          <Subheading>{tier.name}</Subheading>
          <p className="mt-2 text-sm/6 text-gray-950/75">{tier.description}</p>
          <div className="mt-8 flex items-center gap-4">
            <div className="text-5xl font-medium text-gray-950">
              ${tier.priceMonthly}
            </div>
            <div className="text-sm/5 text-gray-950/75">
              <p>USD</p>
              <p>per month</p>
            </div>
          </div>
          <div className="mt-8">
            <Button href={tier.href}>Start a free trial</Button>
          </div>
          <div className="mt-8">
            <h3 className="text-sm/6 font-medium text-gray-950">
              Start with concierge support for:
            </h3>
            <ul className="mt-3 space-y-3">
              {tier.highlights.map((props, featureIndex) => (
                <FeatureItem key={featureIndex} {...props} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function PricingTable({
  selectedTier,
}: {
  selectedTier: (typeof tiers)[number]
}) {
  return (
    <Container className="py-24">
      <table className="w-full text-left">
        <caption className="sr-only">Pricing plan comparison</caption>
        <colgroup>
          <col className="w-3/5 sm:w-2/5" />
          <col
            data-selected={selectedTier === tiers[0] ? true : undefined}
            className="w-2/5 data-selected:table-column max-sm:hidden sm:w-1/5"
          />
          <col
            data-selected={selectedTier === tiers[1] ? true : undefined}
            className="w-2/5 data-selected:table-column max-sm:hidden sm:w-1/5"
          />
          <col
            data-selected={selectedTier === tiers[2] ? true : undefined}
            className="w-2/5 data-selected:table-column max-sm:hidden sm:w-1/5"
          />
        </colgroup>
        <thead>
          <tr className="max-sm:hidden">
            <td className="p-0" />
            {tiers.map((tier) => (
              <th
                key={tier.slug}
                scope="col"
                data-selected={selectedTier === tier ? true : undefined}
                className="p-0 data-selected:table-cell max-sm:hidden"
              >
                <Subheading as="div">{tier.name}</Subheading>
              </th>
            ))}
          </tr>
          <tr className="sm:hidden">
            <td className="p-0">
              <div className="relative inline-block">
                <Menu>
                  <MenuButton className="flex items-center justify-between gap-2 font-medium">
                    {selectedTier.name}
                    <ChevronUpDownIcon className="size-4 fill-gray-900" />
                  </MenuButton>
                  <MenuItems
                    anchor="bottom start"
                    className="min-w-(--button-width) rounded-lg bg-white p-1 shadow-lg ring-1 ring-gray-200 [--anchor-gap:6px] [--anchor-offset:-4px] [--anchor-padding:10px]"
                  >
                    {tiers.map((tier) => (
                      <MenuItem key={tier.slug}>
                        <Link
                          scroll={false}
                          href={`/pricing?tier=${tier.slug}`}
                          data-selected={
                            tier === selectedTier ? true : undefined
                          }
                          className="group flex items-center gap-2 rounded-md px-2 py-1 data-focus:bg-gray-200"
                        >
                          {tier.name}
                          <CheckIcon className="hidden size-4 group-data-selected:block" />
                        </Link>
                      </MenuItem>
                    ))}
                  </MenuItems>
                </Menu>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center">
                  <ChevronUpDownIcon className="size-4 fill-gray-900" />
                </div>
              </div>
            </td>
            <td colSpan={3} className="p-0 text-right">
              <Button variant="outline" href={selectedTier.href}>
                Get started
              </Button>
            </td>
          </tr>
          <tr className="max-sm:hidden">
            <th className="p-0" scope="row">
              <span className="sr-only">Get started</span>
            </th>
            {tiers.map((tier) => (
              <td
                key={tier.slug}
                data-selected={selectedTier === tier ? true : undefined}
                className="px-0 pt-4 pb-0 data-selected:table-cell max-sm:hidden"
              >
                <Button variant="outline" href={tier.href}>
                  Get started
                </Button>
              </td>
            ))}
          </tr>
        </thead>
        {[...new Set(tiers[0].features.map(({ section }) => section))].map(
          (section) => (
            <tbody key={section} className="group">
              <tr>
                <th
                  scope="colgroup"
                  colSpan={4}
                  className="px-0 pt-10 pb-0 group-first-of-type:pt-5"
                >
                  <div className="-mx-4 rounded-lg bg-gray-50 px-4 py-3 text-sm/6 font-semibold">
                    {section}
                  </div>
                </th>
              </tr>
              {tiers[0].features
                .filter((feature) => feature.section === section)
                .map(({ name }) => (
                  <tr
                    key={name}
                    className="border-b border-gray-100 last:border-none"
                  >
                    <th
                      scope="row"
                      className="px-0 py-4 text-sm/6 font-normal text-gray-600"
                    >
                      {name}
                    </th>
                    {tiers.map((tier) => {
                      let value = tier.features.find(
                        (feature) =>
                          feature.section === section && feature.name === name,
                      )?.value

                      return (
                        <td
                          key={tier.slug}
                          data-selected={
                            selectedTier === tier ? true : undefined
                          }
                          className="p-4 data-selected:table-cell max-sm:hidden"
                        >
                          {value === true ? (
                            <>
                              <CheckIcon className="size-4 fill-green-600" />
                              <span className="sr-only">
                                Included in {tier.name}
                              </span>
                            </>
                          ) : value === false || value === undefined ? (
                            <>
                              <MinusIcon className="size-4 fill-gray-400" />
                              <span className="sr-only">
                                Not included in {tier.name}
                              </span>
                            </>
                          ) : (
                            <div className="text-sm/6">{value}</div>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
            </tbody>
          ),
        )}
      </table>
    </Container>
  )
}

function FeatureItem({
  description,
  disabled = false,
}: {
  description: string
  disabled?: boolean
}) {
  return (
    <li
      data-disabled={disabled ? true : undefined}
      className="flex items-start gap-4 text-sm/6 text-gray-950/75 data-disabled:text-gray-950/25"
    >
      <span className="inline-flex h-6 items-center">
        <PlusIcon className="size-3.75 shrink-0 fill-gray-950/25" />
      </span>
      {disabled && <span className="sr-only">Not included:</span>}
      {description}
    </li>
  )
}

function PlusIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 15 15" aria-hidden="true" {...props}>
      <path clipRule="evenodd" d="M8 0H7v7H0v1h7v7h1V8h7V7H8V0z" />
    </svg>
  )
}

function Testimonial() {
  return (
    <div
      className="mx-2 my-24 rounded-4xl pt-72 pb-24 lg:pt-36"
      style={{
        backgroundImage:
          'url(/dot-texture.svg), linear-gradient(to bottom, #770F25, #20040A)',
      }}
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[384px_1fr_1fr]">
          <div className="-mt-96 lg:-mt-52">
            <div className="-m-2 rounded-4xl bg-white/15 shadow-[inset_0_0_2px_1px_#ffffff] ring-1 ring-black/5 max-lg:mx-auto max-lg:max-w-xs">
              <div className="rounded-4xl p-2 shadow-md shadow-black/5">
                <div className="overflow-hidden rounded-3xl shadow-2xl outline-1 -outline-offset-1 outline-black/10">
                  <img
                    alt=""
                    src="/amara/GeorgiaParaskevopoulou.webp"
                    className="aspect-3/4 w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex max-lg:mt-16 lg:col-span-2 lg:px-16">
            <figure className="mx-auto flex max-w-xl flex-col gap-16 max-lg:text-center">
              <blockquote>
                <p className="relative text-3xl tracking-tight text-white lg:text-4xl">
                  <span
                    aria-hidden="true"
                    className="absolute -translate-x-full"
                  >
                    &quot;
                  </span>
                  With Amara, our clients don&apos;t need to chase ten
                  different providers. We keep the whole picture in view and
                  make sure every step actually gets finished.
                  <span aria-hidden="true" className="absolute">
                    &quot;
                  </span>
                </p>
              </blockquote>
              <figcaption className="mt-auto">
                <p className="text-sm/6 font-medium text-white">
                  Georgia Paraskevopoulou
                </p>
                <p className="text-sm/6 font-medium">
                  <span className="bg-linear-to-r from-[#F3C366] from-28% to-[#D98E37] via-70% bg-clip-text text-transparent">
                    Co-Founder, Business Development, Amara
                  </span>
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </div>
  )
}

function FrequentlyAskedQuestions() {
  return (
    <Container>
      <section id="faqs" className="scroll-mt-8">
        <Subheading className="text-center">
          Frequently asked questions
        </Subheading>
        <Heading as="div" className="mt-2 text-center">
          Your questions answered.
        </Heading>
        <div className="mx-auto mt-16 mb-32 max-w-xl space-y-12">
          <dl>
            <dt className="text-sm font-semibold">
              What exactly does Amara coordinate?
            </dt>
            <dd className="mt-4 text-sm/6 text-gray-600">
              Amara focuses on coordination rather than replacing specialist
              providers. We sit between you, trusted concierge contractors, and
              professional firms to keep tasks moving — for example residency
              steps, banking, utilities, licence renewals, document collection,
              and agreed business or life-admin projects in the UAE.
            </dd>
          </dl>
          <dl>
            <dt className="text-sm font-semibold">
              How do your pricing tiers work in practice?
            </dt>
            <dd className="mt-4 text-sm/6 text-gray-600">
              Each tier is defined by the number of active projects, the scope
              of services covered, and the level of coordination support.
              Essentials works well for focused, low-volume needs; Resident is
              designed for ongoing UAE life and business admin; Executive &amp;
              Business adds higher-touch support, more projects, and senior
              oversight. Professional fees charged by partners (lawyers,
              accountants, PROs, etc.) are billed separately by those providers.
            </dd>
          </dl>
          <dl>
            <dt className="text-sm font-semibold">
              Can you work with my existing lawyers, accountants, or PRO firm?
            </dt>
            <dd className="mt-4 text-sm/6 text-gray-600">
              Yes. We can either introduce you to partners from our curated
              network or coordinate work with your existing providers. In both
              cases, our role is to make sure tasks are clearly defined,
              deadlines are tracked, and decisions and documents are captured so
              you&apos;re not the one following up with everyone.
            </dd>
          </dl>
          <dl>
            <dt className="text-sm font-semibold">
              Are you a law firm, accounting firm, or corporate services
              provider?
            </dt>
            <dd className="mt-4 text-sm/6 text-gray-600">
              No. Amara is a commercial concierge and coordination service. We
              do not provide legal, tax, or regulated advisory services. Instead
              we work alongside licensed firms and specialist providers, making
              sure their work is sequenced, followed up, and integrated into
              your wider life or business plans.
            </dd>
          </dl>
          <dl>
            <dt className="text-sm font-semibold">
              Can I upgrade, downgrade, or cancel my plan?
            </dt>
            <dd className="mt-4 text-sm/6 text-gray-600">
              Yes. Plans are typically billed monthly, and you can request an
              upgrade or downgrade if your project load or complexity changes.
              We ask for reasonable notice so we can wrap up or hand over active
              tasks cleanly. For one-off projects, we may also agree a fixed-fee
              scope instead of a recurring plan.
            </dd>
          </dl>
        </div>
      </section>
    </Container>
  )
}

export function PricingSection() {
  const searchParams = useSearchParams()
  const tierParam = searchParams.get('tier')
  const selectedTier =
    typeof tierParam === 'string'
      ? tiers.find(({ slug }) => slug === tierParam) || tiers[0]
      : tiers[0]

  return (
    <section id="pricing">
      <Header />
      <PricingCards />
      <PricingTable selectedTier={selectedTier} />
      <Testimonial />
      <FrequentlyAskedQuestions />
    </section>
  )
}
