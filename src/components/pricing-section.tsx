'use client'

import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { GradientCrimson } from '@/components/gradient'
import { Heading, Lead, Subheading } from '@/components/text'

type Tier = {
  name: 'Crimson' | 'Gold' | 'Platinum'
  slug: 'crimson' | 'gold' | 'platinum'
  hoursPerMonth: number
  priceMonthly: number
  description: string
  bestFor: string
  guidelines: string[]
  href: string
  popular?: boolean
}

const tiers: Tier[] = [
  {
    name: 'Crimson',
    slug: 'crimson',
    hoursPerMonth: 20,
    priceMonthly: 749,
    description: 'Best for one active project and light-to-medium coordination.',
    bestFor:
      'Individuals or small teams with a single active project who need reliable coordination without ongoing complexity.',
    guidelines: [
      'Recommended for 1 active project at a time.',
      'Best when tasks are predictable and low volume.',
      'Upgrade if priorities change week-to-week.',
    ],
    href: '#',
  },
  {
    name: 'Gold',
    slug: 'gold',
    hoursPerMonth: 40,
    priceMonthly: 1449,
    description: 'Best for 2 active projects with the same concierge.',
    bestFor:
      'Founders or families running two concurrent priorities (e.g. life admin + business operations) who want consistent turnaround without escalation friction.',
    guidelines: [
      'Recommended minimum for 2 concurrent projects.',
      'Good fit for founders managing both life + business admin.',
      'Upgrade if you need faster turnaround or more coordination load.',
    ],
    href: '#',
    popular: true,
  },
  {
    name: 'Platinum',
    slug: 'platinum',
    hoursPerMonth: 80,
    priceMonthly: 2749,
    description: 'Best for multi-threaded work across providers and heavy coordination.',
    bestFor:
      'Established businesses or high-net-worth individuals managing multiple concurrent workstreams with frequent coordination needs and ongoing operational support.',
    guidelines: [
      'Recommended for 3+ concurrent workstreams or high operational load.',
      'Best when multiple providers must be coordinated in parallel.',
      'Ideal for ongoing operations + frequent new requests.',
    ],
    href: '#',
  },
]

function Header() {
  return (
    <Container className="mt-16">
      <Heading as="h3">Concierge support, priced by coordination capacity.</Heading>
      <Lead className="mt-6 max-w-3xl">
        Amara works as an extension of your team — coordinating providers, tracking tasks,
        and keeping things moving as priorities evolve. Plans are priced by monthly
        concierge hours, not bundled services.
      </Lead>
    </Container>
  )
}

function ModelItem({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl bg-white/60 p-6 ring-1 ring-black/5">
      <h3 className="text-sm/6 font-semibold text-gray-950">{title}</h3>
      <p className="mt-3 text-sm/6 text-gray-950/75">{text}</p>
    </div>
  )
}

function HoursModelSection() {
  return (
    <Container className="mt-12">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <ModelItem
          title="Monthly hours"
          text="Each plan includes a fixed number of concierge hours per month, used across any approved coordination tasks."
        />
        <ModelItem
          title="Flexible usage"
          text="Hours can be spent on life admin, business coordination, follow-ups, provider management, or execution support."
        />
        <ModelItem
          title="Clear boundaries"
          text="When the workload grows, you upgrade. When it slows down, you downgrade. No hidden scope creep."
        />
      </div>
    </Container>
  )
}

function PricingCards() {
  return (
    <div className="relative py-16">
      <GradientCrimson className="absolute inset-x-2 top-28 bottom-0 rounded-4xl ring-1 ring-black/5 ring-inset" />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <PricingCard key={tier.slug} tier={tier} />
          ))}
        </div>
      </Container>
    </div>
  )
}

function PricingCard({ tier }: { tier: Tier }) {
  return (
    <div className="-m-2 grid grid-cols-1 rounded-4xl shadow-[inset_0_0_2px_1px_#ffffff4d] ring-1 ring-black/5 max-lg:mx-auto max-lg:w-full max-lg:max-w-md">
      <div className="grid grid-cols-1 rounded-4xl p-2 shadow-md shadow-black/5">
        <div className="rounded-3xl bg-white p-10 pb-9 shadow-2xl ring-1 ring-black/5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Subheading>{tier.name}</Subheading>
              <p className="mt-2 text-sm/6 text-gray-950/75">{tier.description}</p>
            </div>
            {tier.popular ? (
              <span className="inline-flex items-center rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-gray-900">
                Most chosen
              </span>
            ) : null}
          </div>

          <div className="mt-8">
            <div className="text-5xl font-medium text-gray-950">${tier.priceMonthly}</div>
            <div className="mt-2 text-sm/5 text-gray-950/75">
              <p>USD / month</p>
              <p className="mt-1">
                <span className="font-medium text-gray-950">{tier.hoursPerMonth} hours</span>{' '}
                included
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Button href={tier.href}>Choose {tier.name}</Button>
          </div>

          <div className="mt-8">
            <h3 className="text-sm/6 font-medium text-gray-950">Best for:</h3>
            <p className="mt-2 text-sm/6 text-gray-950/75">{tier.bestFor}</p>
          </div>

          <div className="mt-8">
            <h3 className="text-sm/6 font-medium text-gray-950">Guidelines</h3>
            <ul className="mt-3 space-y-3">
              {tier.guidelines.map((text) => (
                <li key={text} className="flex items-start gap-3 text-sm/6 text-gray-950/75">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-950/30" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function UpgradeDowngradeSection() {
  return (
    <Container className="mt-16">
      <div className="rounded-3xl bg-gray-50 p-8 ring-1 ring-black/5">
        <h3 className="text-sm/6 font-semibold text-gray-950">Changing needs? No problem.</h3>
        <ul className="mt-4 space-y-3 text-sm/6 text-gray-950/75">
          <li>• Upgrade or downgrade plans month-to-month.</li>
          <li>• We'll recommend a higher tier if your workload consistently exceeds your hours.</li>
          <li>• No penalties — just clear alignment between capacity and demand.</li>
        </ul>
      </div>
    </Container>
  )
}

function OnDemandCTA() {
  return (
    <Container className="pb-24">
      <div className="rounded-3xl border border-dashed border-gray-300 bg-white/50 p-10 text-center">
        <h3 className="text-lg font-medium text-gray-950">
          Just need help with one thing?
        </h3>

        <p className="mx-auto mt-4 max-w-2xl text-sm/6 text-gray-950/70">
          If you only need a single, well-defined outcome — such as a trade license
          application, visa processing, or document submission — we also offer
          fixed-scope, on-demand services.
        </p>

        <p className="mx-auto mt-2 max-w-2xl text-xs text-gray-950/50">
          These are one-off engagements without an ongoing concierge relationship.
        </p>

        <div className="mt-6">
          <Button variant="outline" href="/on-demand">
            View on-demand services
          </Button>
        </div>
      </div>
    </Container>
  )
}


export function PricingSection() {
  return (
    <section id="pricing">
      <Header />
      <HoursModelSection />
      <PricingCards />
      <UpgradeDowngradeSection />
      <OnDemandCTA />
    </section>
  )
}
