import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientBackground } from '@/components/gradient'
import { ProposalNavbar } from '@/components/ProposalNavbar'
import { Heading, Subheading } from '@/components/text'
import { portableTextComponents } from '@/components/PortableTextComponents'
import { getProposal } from '@/sanity/queries'
import { ChevronLeftIcon } from '@heroicons/react/16/solid'
import dayjs from 'dayjs'
import type { Metadata } from 'next'
import { PortableText } from 'next-sanity'
import { notFound } from 'next/navigation'

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const proposal = await getProposal(params.slug)

  return proposal
    ? {
        title: proposal.title,
        description: proposal.summary || undefined,
      }
    : {}
}

// Helper function to slugify text for section navigation
function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
}

export default async function ProposalPage({
  params,
}: {
  params: { slug: string }
}) {
  const proposal = (await getProposal(params.slug)) || notFound()

  const sections = Array.isArray(proposal.sections) ? proposal.sections : []

  return (
    <main>
      <GradientBackground />
      <Container>
        <ProposalNavbar />
        {/* Header */}
        <div className="mt-16">
          {proposal.clientName && (
            <Subheading className="text-gray-600 uppercase">
              Client: {proposal.clientName}
            </Subheading>
          )}
          <Heading as="h1" className="mt-2">
            {proposal.title}
          </Heading>
          {proposal.preparedAt && (
            <p className="mt-4 text-sm text-gray-600">
              Prepared: {dayjs(proposal.preparedAt).format('MMMM D, YYYY')}
            </p>
          )}
          {proposal.summary && (
            <p className="mt-6 max-w-3xl text-base text-gray-700">
              {proposal.summary}
            </p>
          )}
        </div>

        {/* Main Content with Section Navigation */}
        <div className="mt-16 grid grid-cols-1 gap-8 pb-24 lg:grid-cols-[15rem_1fr] xl:grid-cols-[15rem_1fr_18rem]">
          {/* Section Navigation - Sticky on desktop */}
          {sections.length > 0 && (
            <aside className="top-36 hidden lg:block xl:sticky xl:self-start">
              <div className="sticky top-28">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#A51C30]">
                  Sections
                </div>
                <nav className="mt-4 space-y-2 text-sm">
                  {sections.map((section: any) => {
                    const sectionId = section.sectionKey
                      ? slugify(section.sectionKey)
                      : slugify(section.title || '')
                    return (
                      <a
                        key={sectionId}
                        href={`#${sectionId}`}
                        className="block text-gray-700 data-hover:text-gray-900"
                      >
                        {section.title}
                      </a>
                    )
                  })}
                </nav>
              </div>
            </aside>
          )}

          {/* Sections Content */}
          <div className="text-gray-700 xl:pr-6">
            <div className="max-w-2xl xl:mx-auto">
              {sections.length === 0 ? (
                <p className="text-gray-500">No sections available.</p>
              ) : (
                sections.map((section: any, idx: number) => {
                  const sectionId = section.sectionKey
                    ? slugify(section.sectionKey)
                    : slugify(section.title || `section-${idx}`)
                  return (
                    <section
                      key={sectionId}
                      id={sectionId}
                      className="mb-16 scroll-mt-24 rounded-lg border border-gray-200 bg-white p-6 shadow-sm last:mb-0"
                    >
                      <h2 className="mb-4 text-2xl font-medium tracking-tight text-gray-950">
                        {section.title}
                      </h2>
                      {section.description && (
                        <p className="mb-6 text-sm text-gray-600">
                          {section.description}
                        </p>
                      )}
                      {section.content && (
                        <div className="prose prose-sm max-w-none">
                          <PortableText
                            value={section.content}
                            components={portableTextComponents}
                          />
                        </div>
                      )}
                    </section>
                  )
                })
              )}

              <div className="mt-10">
                <Button variant="outline" href="/blog">
                  <ChevronLeftIcon className="size-4" />
                  Back to articles
                </Button>
              </div>
            </div>
          </div>

          {/* Right sidebar placeholder for consistency with blog layout */}
          <div className="hidden xl:block" />
        </div>
      </Container>
      <Footer />
    </main>
  )
}

