import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientBackground } from '@/components/gradient'
import { Link } from '@/components/link'
import { Navbar } from '@/components/navbar'
import { Heading, Subheading } from '@/components/text'
import { image } from '@/sanity/image'
import { getResource } from '@/sanity/queries'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/16/solid'
import dayjs from 'dayjs'
import type { Metadata } from 'next'
import { PortableText } from 'next-sanity'
import { notFound } from 'next/navigation'

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  let resource = await getResource(params.slug)

  return resource ? { title: resource.title, description: resource.excerpt } : {}
}

export default async function ResourcePage({
  params,
}: {
  params: { slug: string }
}) {
  let resource = (await getResource(params.slug)) || notFound()

  // Build table of contents from heading blocks (h2/h3) if available
  function slugify(text: string) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\\s-]/g, '')
      .replace(/\\s+/g, '-')
  }

  const headings =
    Array.isArray((resource as any).body)
      ? (resource as any).body
          .filter(
            (b: any) =>
              b?._type === 'block' && (b.style === 'h2' || b.style === 'h3') && Array.isArray(b.children),
          )
          .map((b: any) => {
            const text = b.children?.map((c: any) => c.text).join('') ?? ''
            return { level: b.style === 'h2' ? 2 : 3, text, id: slugify(text) }
          })
      : []

  const resourceTypeLabel =
    resource.resourceType === 'case-study'
      ? 'Case Study'
      : resource.resourceType?.charAt(0).toUpperCase() + resource.resourceType?.slice(1) || 'Resource'

  return (
    <main>
      <GradientBackground />
      <Container>
        <Navbar />
        {/* Breadcrumbs */}
        <nav className="mt-8 text-sm text-gray-600" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/resources" className="font-medium text-gray-700 data-hover:text-gray-900">
                Resources
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRightIcon className="size-4 align-middle text-gray-400" />
            </li>
            <li className="truncate max-w-[60vw] text-gray-500" title={resource.title ?? undefined}>
              {resource.title}
            </li>
          </ol>
        </nav>
        <div className="mt-4 flex items-center gap-2">
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 capitalize">
            {resourceTypeLabel}
          </span>
          <Subheading className="mt-0">
            {dayjs(resource.publishedAt).format('dddd, MMMM D, YYYY')}
          </Subheading>
        </div>
        <Heading as="h1" className="mt-2">
          {resource.title}
        </Heading>
        <div className="mt-16 grid grid-cols-1 gap-8 pb-24 lg:grid-cols-[15rem_1fr] xl:grid-cols-[15rem_1fr_18rem]">
          <div className="flex flex-wrap items-center gap-8 max-lg:justify-between lg:flex-col lg:items-start xl:sticky xl:top-28 xl:self-start">
            {resource.author && (
              <div className="flex items-center gap-3">
                {resource.author.image && (
                  <img
                    alt=""
                    src={image(resource.author.image).size(64, 64).url()}
                    className="aspect-square size-6 rounded-full object-cover"
                  />
                )}
                <div className="text-sm/5 text-gray-700">
                  {resource.author.name}
                </div>
              </div>
            )}
          </div>
          <div className="text-gray-700 xl:pr-6">
            <div className="max-w-2xl xl:mx-auto">
              {resource.mainImage?.asset && (
                <img
                  alt={resource.mainImage.alt || ''}
                  src={image(resource.mainImage).size(2016, 1344).url()}
                  className="mb-10 aspect-3/2 w-full rounded-2xl object-cover shadow-xl"
                />
              )}
              {resource.body && (
                <PortableText
                  value={resource.body}
                  components={{
                    block: {
                      normal: ({ children }) => (
                        <p className="my-10 text-base/8 first:mt-0 last:mb-0">
                          {children}
                        </p>
                      ),
                      h2: ({ children }) => {
                        const text = String(
                          (Array.isArray(children) ? children : [children])
                            .map((c: any) => (typeof c === 'string' ? c : ''))
                            .join(''),
                        )
                        const id = slugify(text)
                        return (
                          <h2
                            id={id}
                            className="mt-12 mb-10 scroll-mt-24 text-2xl/8 font-medium tracking-tight text-gray-950 first:mt-0 last:mb-0"
                          >
                            {children}
                          </h2>
                        )
                      },
                      h3: ({ children }) => {
                        const text = String(
                          (Array.isArray(children) ? children : [children])
                            .map((c: any) => (typeof c === 'string' ? c : ''))
                            .join(''),
                        )
                        const id = slugify(text)
                        return (
                          <h3
                            id={id}
                            className="mt-12 mb-10 scroll-mt-24 text-xl/8 font-medium tracking-tight text-gray-950 first:mt-0 last:mb-0"
                          >
                            {children}
                          </h3>
                        )
                      },
                      blockquote: ({ children }) => (
                        <blockquote className="my-10 border-l-2 border-l-gray-300 pl-6 text-base/8 text-gray-950 first:mt-0 last:mb-0">
                          {children}
                        </blockquote>
                      ),
                    },
                    types: {
                      image: ({ value }) =>
                        value?.asset ? (
                          <img
                            alt={value.alt || ''}
                            src={image(value).width(2000).url()}
                            className="w-full rounded-2xl"
                          />
                        ) : null,
                      separator: ({ value }) => {
                        switch (value.style) {
                          case 'line':
                            return (
                              <hr className="my-8 border-t border-gray-200" />
                            )
                          case 'space':
                            return <div className="my-8" />
                          default:
                            return null
                        }
                      },
                    },
                    list: {
                      bullet: ({ children }) => (
                        <ul className="list-disc pl-4 text-base/8 marker:text-gray-400">
                          {children}
                        </ul>
                      ),
                      number: ({ children }) => (
                        <ol className="list-decimal pl-4 text-base/8 marker:text-gray-400">
                          {children}
                        </ol>
                      ),
                    },
                    listItem: {
                      bullet: ({ children }) => {
                        return (
                          <li className="my-2 pl-2 has-[br]:mb-8">
                            {children}
                          </li>
                        )
                      },
                      number: ({ children }) => {
                        return (
                          <li className="my-2 pl-2 has-[br]:mb-8">
                            {children}
                          </li>
                        )
                      },
                    },
                    marks: {
                      strong: ({ children }) => (
                        <strong className="font-semibold text-gray-950">
                          {children}
                        </strong>
                      ),
                      code: ({ children }) => (
                        <>
                          <span aria-hidden>`</span>
                          <code className="text-[15px]/8 font-semibold text-gray-950">
                            {children}
                          </code>
                          <span aria-hidden>`</span>
                        </>
                      ),
                      link: ({ value, children }) => {
                        return (
                          <Link
                            href={value.href}
                            className="font-medium text-gray-950 underline decoration-gray-400 underline-offset-4 data-hover:decoration-gray-600"
                          >
                            {children}
                          </Link>
                        )
                      },
                    },
                  }}
                />
              )}
              <div className="mt-10">
                <Button variant="outline" href="/resources">
                  <ChevronLeftIcon className="size-4" />
                  Back to resources
                </Button>
              </div>
            </div>
          </div>
          {/* Sticky Table of Contents on wide screens */}
          {headings.length > 0 ? (
            <aside className="top-36 hidden xl:block">
              <div className="sticky top-28">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#A51C30]">
                  On this page
                </div>
                <nav className="mt-4 space-y-2 text-sm">
                  {headings.map((h: { id: string; text: string; level: number }) => (
                    <div key={h.id} className={h.level === 3 ? 'ml-3' : ''}>
                      <a
                        href={`#${h.id}`}
                        className="text-gray-700 hover:text-gray-900"
                      >
                        {h.text}
                      </a>
                    </div>
                  ))}
                </nav>
              </div>
            </aside>
          ) : null}
        </div>
      </Container>
      <Footer />
    </main>
  )
}

