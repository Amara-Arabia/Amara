'use client'

import { Container } from '@/components/container'
import { Heading, Subheading } from '@/components/text'
import { Link } from '@/components/link'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { MinusIcon, PlusIcon } from '@heroicons/react/16/solid'

const faqs = [
  {
    question: 'How long does the entire process take?',
    answer:
      'The typical timeline is 8-12 weeks from initial consultation to operational setup. Company formation usually takes 2-3 weeks, banking can take 2-4 weeks (depending on the bank), and visa processing typically requires 4-6 weeks. We run many processes in parallel to minimize overall timeline, and we provide regular updates throughout.',
  },
  {
    question: 'What makes Amara different from other service providers?',
    answer:
      "Unlike traditional business setup companies, we provide end-to-end coordination of your entire market entry - not just company formation. We handle the complete executive experience: business setup, personal banking, residency, housing, schools for children, health insurance, and ongoing compliance. We're essentially your UAE operations team before you have one.",
  },
  {
    question: 'How do your pricing tiers work in practice?',
    answer:
      'Each tier is defined by the number of active projects, the scope of services covered, and the level of coordination support. Essentials works well for focused, low-volume needs; Resident is designed for ongoing UAE life and business admin; Executive & Business adds higher-touch support, more projects, and senior oversight. Professional fees charged by partners (lawyers, accountants, PROs, etc.) are billed separately by those providers.',
  },
  {
    question: 'Can you work with my existing lawyers, accountants, or PRO firm?',
    answer:
      "Yes. We can either introduce you to partners from our curated network or coordinate work with your existing providers. In both cases, our role is to make sure tasks are clearly defined, deadlines are tracked, and decisions and documents are captured so you're not the one following up with everyone.",
  },
  {
    question: 'What services does Amara coordinate?',
    answer:
      'Amara focuses on coordination rather than replacing specialist providers. We sit between you, trusted concierge contractors, and professional firms to keep tasks moving — for example residency steps, banking, utilities, licence renewals, document collection, and agreed business or life-admin projects in the UAE.',
  },
  {
    question: 'Can I upgrade, downgrade, or cancel my plan?',
    answer:
      'Yes. Plans are typically billed monthly, and you can request an upgrade or downgrade if your project load or complexity changes. We ask for reasonable notice so we can wrap up or hand over active tasks cleanly. For one-off projects, we may also agree a fixed-fee scope instead of a recurring plan.',
  },
]

function FAQDisclosure({ question, answer }: { question: string; answer: string }) {
  return (
    <Disclosure>
      <DisclosureButton className="group flex w-full items-start justify-between rounded-lg bg-white p-6 text-left shadow-sm ring-1 ring-gray-200 transition-all data-open:ring-2 data-open:ring-[#A51C30]">
        <span className="pr-8 font-medium text-gray-900">{question}</span>
        <span className="ml-6 flex h-7 shrink-0 items-center">
          <PlusIcon className="size-5 text-gray-500 group-data-open:hidden" />
          <MinusIcon className="size-5 text-[#A51C30] group-data-open:block hidden" />
        </span>
      </DisclosureButton>
      <DisclosurePanel className="mt-2 rounded-lg bg-white px-6 pb-6 shadow-sm ring-1 ring-gray-200">
        <div className="text-sm leading-6 text-gray-700">{answer}</div>
      </DisclosurePanel>
    </Disclosure>
  )
}

export function HomepageFAQ() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Subheading>Frequently asked questions</Subheading>
          <Heading as="h2" className="mt-4">
            Your questions answered
          </Heading>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Common questions about working with Amara and entering the UAE
            market.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <FAQDisclosure key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/faq"
            className="text-sm font-medium text-[#876542] data-hover:text-[#A51C30]"
          >
            View all FAQs <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </section>
  )
}
