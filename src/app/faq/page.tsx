import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientPearl } from '@/components/gradient'
import { Navbar } from '@/components/navbar'
import { Heading, Lead, Subheading } from '@/components/text'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { MinusIcon, PlusIcon } from '@heroicons/react/16/solid'
import { clsx } from 'clsx'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Common questions about UAE market entry, business setup, and working with AMARA.',
}

type FAQItem = {
  question: string
  answer: string
}

type FAQSection = {
  title: string
  faqs: FAQItem[]
}

function FAQDisclosure({ question, answer }: FAQItem) {
  return (
    <Disclosure>
      <DisclosureButton className="group flex w-full items-start justify-between rounded-lg bg-white p-6 text-left shadow-sm ring-1 ring-gray-200 data-open:ring-2 data-open:ring-blue-600">
        <span className="font-medium text-gray-900">{question}</span>
        <span className="ml-6 flex h-7 items-center">
          <PlusIcon className="size-5 group-data-open:hidden" />
          <MinusIcon className="size-5 group-data-open:block hidden" />
        </span>
      </DisclosureButton>
      <DisclosurePanel className="mt-2 rounded-lg bg-white px-6 pb-6 shadow-sm ring-1 ring-gray-200">
        <div className="text-sm leading-6 text-gray-700">{answer}</div>
      </DisclosurePanel>
    </Disclosure>
  )
}

function FAQSectionComponent({ title, faqs }: FAQSection) {
  return (
    <div className="mt-16">
      <Subheading>{title}</Subheading>
      <div className="mt-8 space-y-4">
        {faqs.map((faq, index) => (
          <FAQDisclosure key={index} {...faq} />
        ))}
      </div>
    </div>
  )
}

function Header() {
  return (
    <Container className="mt-16">
      <Heading as="h1">Frequently Asked Questions</Heading>
      <Lead className="mt-6 max-w-3xl">
        Everything you need to know about entering the UAE market and working with AMARA.
      </Lead>
    </Container>
  )
}

export default function FAQ() {
  const faqSections: FAQSection[] = [
    {
      title: "Getting Started",
      faqs: [
        {
          question: "What services does AMARA provide?",
          answer: "AMARA is a comprehensive market entry concierge service. We coordinate company setup, residency visas, banking relationships, housing arrangements, health insurance, and executive onboarding for founders and leadership teams relocating to the United Arab Emirates. Think of us as your dedicated team handling all the logistics of establishing your business presence in the UAE."
        },
        {
          question: "Who is AMARA designed for?",
          answer: "We primarily serve founders, executives, and leadership teams looking to establish a business presence in the UAE. Our clients typically include tech entrepreneurs expanding to MENA markets, financial services professionals, consultants, and established companies opening regional offices. We focus on high-growth businesses and experienced professionals who value efficiency and discretion."
        },
        {
          question: "How long does the entire process take?",
          answer: "The typical timeline is 8-12 weeks from initial consultation to operational setup. Company formation usually takes 2-3 weeks, banking can take 2-4 weeks (depending on the bank), and visa processing typically requires 4-6 weeks. We run many processes in parallel to minimize overall timeline, and we provide regular updates throughout."
        },
        {
          question: "What makes AMARA different from other service providers?",
          answer: "Unlike traditional business setup companies, we provide end-to-end coordination of your entire market entry - not just company formation. We handle the complete executive experience: business setup, personal banking, residency, housing, schools for children, health insurance, and ongoing compliance. We're essentially your UAE operations team before you have one."
        }
      ]
    },
    {
      title: "Business Setup",
      faqs: [
        {
          question: "Which UAE jurisdiction should I choose for my company?",
          answer: "The best jurisdiction depends on your business type and requirements. DIFC and ADGM are excellent for financial services with 100% foreign ownership and English common law. Dubai South is great for logistics and e-commerce. Mainland companies allow you to operate anywhere in UAE without restrictions. We assess your specific needs and recommend the optimal structure during our consultation."
        },
        {
          question: "What are the minimum capital requirements?",
          answer: "Requirements vary by jurisdiction. DIFC and ADGM have no minimum capital requirements for most activities. Dubai South requires AED 150,000 minimum. Mainland companies typically require AED 300,000. However, these amounts don't need to be physically deposited in many cases. We'll explain the specific requirements for your chosen structure."
        },
        {
          question: "Can I be 100% owner of my UAE company?",
          answer: "Yes, in free zones like DIFC, ADGM, Dubai South, and many others, you can have 100% foreign ownership. Recent changes to UAE commercial law also allow 100% foreign ownership for mainland companies in many sectors, though some restrictions still apply to specific industries."
        },
        {
          question: "Do I need a local partner or sponsor?",
          answer: "For most modern business structures, no. Free zone companies don't require local partners. The new Foreign Direct Investment Law allows 100% foreign ownership for mainland companies in most sectors. However, some specific activities still require local partnerships. We'll advise based on your business activities."
        }
      ]
    },
    {
      title: "Visas and Residency",
      faqs: [
        {
          question: "What visa options are available for business owners?",
          answer: "As a company owner, you're typically eligible for an investor/partner visa, which provides 2-3 year renewable residency. The Golden Visa program offers 5-10 year residency for qualifying investors and professionals. We help determine the best visa category based on your investment level and professional background."
        },
        {
          question: "Can my family get residency visas too?",
          answer: "Yes, you can sponsor residency visas for your spouse and children (under 18, or up to 25 if unmarried daughters or disabled sons). Parents can also be sponsored if you meet certain salary requirements. We coordinate the entire family visa process as part of our service."
        },
        {
          question: "How long is the visa processing time?",
          answer: "Typical processing time is 4-6 weeks for residency visas, including medical tests and Emirates ID issuance. Golden Visas may take longer due to additional approvals required. We track your application throughout the process and handle any issues that arise."
        },
        {
          question: "What happens if I travel frequently and don't stay in the UAE much?",
          answer: "UAE residency requires you to enter the country at least once every 6 months to maintain your visa status. There's no minimum stay duration beyond that. This makes UAE residency quite flexible for entrepreneurs who travel extensively."
        }
      ]
    },
    {
      title: "Banking",
      faqs: [
        {
          question: "How difficult is it to open a UAE bank account?",
          answer: "UAE banks have become more selective, but it's absolutely achievable with proper preparation and relationships. We work with relationship managers at major UAE banks and prepare comprehensive documentation packages to maximize approval chances. Our success rate is very high because we know what each bank requires."
        },
        {
          question: "Which banks do you work with?",
          answer: "We have established relationships with all major UAE banks including Emirates NBD, ADCB, FAB, ENBD, Mashreq, and others. We also work with international banks with UAE presence like HSBC and Citibank. The best choice depends on your business needs, transaction volumes, and international requirements."
        },
        {
          question: "What documents do I need for business banking?",
          answer: "Typically you'll need: company formation documents, trade license, initial approval certificate, shareholder/director passports and visas, business plan, bank statements from your home country, and professional references. We prepare a complete package tailored to your chosen bank's specific requirements."
        },
        {
          question: "How long does bank account opening take?",
          answer: "With proper preparation, initial approval can happen within 1-2 weeks of application. However, full account activation including online banking and cards typically takes 2-4 weeks total. Some banks are faster than others, which we factor into our recommendations."
        }
      ]
    },
    {
      title: "Living in UAE",
      faqs: [
        {
          question: "Help with finding housing and schools?",
          answer: "Absolutely. We coordinate housing searches based on your preferences and family needs, whether you prefer Dubai Marina, Downtown Dubai, DIFC area, or Abu Dhabi locations. For families, we also assist with school applications and provide guidance on the UAE's excellent international school system."
        },
        {
          question: "What about health insurance?",
          answer: "Health insurance is mandatory in UAE. We coordinate comprehensive coverage for you and your family, working with leading providers to ensure you have access to excellent healthcare facilities. Dubai and Abu Dhabi have world-class medical facilities."
        },
        {
          question: "How is the tax situation in UAE?",
          answer: "UAE has introduced corporate tax of 9% on profits above AED 375,000 (approximately $102,000) effective from June 2023. There's still no personal income tax. We coordinate with qualified tax advisors to ensure proper compliance and optimal structuring for your situation."
        },
        {
          question: "What ongoing compliance is required?",
          answer: "Annual license renewals, visa renewals, corporate tax filings, and maintaining registered office requirements. We provide ongoing compliance support to ensure you remain in good standing with all UAE authorities. Most of this can be handled remotely if you're traveling frequently."
        }
      ]
    },
    {
      title: "Working with AMARA",
      faqs: [
        {
          question: "How much does AMARA cost?",
          answer: "Our fees vary based on the complexity of your requirements and chosen jurisdiction. We provide transparent, fixed-fee quotes after understanding your specific needs during our initial consultation. Investment in our services typically represents a small fraction of the time and cost savings we provide."
        },
        {
          question: "Do you provide ongoing support after setup?",
          answer: "Yes, we offer ongoing compliance and support services to ensure your UAE operations continue smoothly. This includes license renewals, visa renewals, corporate tax compliance, and assistance with business expansion. Many clients retain us for long-term support."
        },
        {
          question: "How do I get started?",
          answer: "Book an initial consultation where we'll assess your needs, timeline, and requirements. We'll provide a detailed proposal with recommended structure, timeline, and transparent fees. Once engaged, we assign a dedicated project coordinator to manage your entire setup process."
        },
        {
          question: "What if my situation is complex or unique?",
          answer: "Complex situations are our specialty. Whether you have multiple business lines, international holding structures, family office needs, or regulatory requirements, we've handled it. Our network includes specialized legal, tax, and regulatory advisors for any situation that arises."
        }
      ]
    }
  ]

  return (
    <main className="overflow-hidden">
      <GradientPearl />
      <Container>
        <Navbar />
      </Container>
      <Header />
      <Container className="pb-24">
        {faqSections.map((section, index) => (
          <FAQSectionComponent key={index} {...section} />
        ))}
      </Container>
      <Footer />
    </main>
  )
}

