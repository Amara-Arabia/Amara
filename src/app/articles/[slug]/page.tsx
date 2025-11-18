import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientBackground } from '@/components/gradient'
import { Link } from '@/components/link'
import { Navbar } from '@/components/navbar'
import { Heading, Subheading } from '@/components/text'
import { researchImage as image } from '@/sanity/research-image'
import { getResearchArticle } from '@/sanity/research-queries'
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
  let article = await getResearchArticle(params.slug)

  return article ? { title: article.title, description: article.excerpt } : {}
}

export default async function ResearchArticle({
  params,
}: {
  params: { slug: string }
}) {
  let article = (await getResearchArticle(params.slug)) || notFound()

  // Build table of contents from heading blocks (h2/h3) if available
  function slugify(text: string) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\\s-]/g, '')
      .replace(/\\s+/g, '-')
  }

  const headings =
    Array.isArray((article as any).body)
      ? (article as any).body
          .filter(
            (b: any) =>
              b?._type === 'block' && (b.style === 'h2' || b.style === 'h3') && Array.isArray(b.children),
          )
          .map((b: any) => {
            const text = b.children?.map((c: any) => c.text).join('') ?? ''
            return { level: b.style === 'h2' ? 2 : 3, text, id: slugify(text) }
          })
      : []

  return (
    <main>
      <GradientBackground />
      <Container>
        <Navbar />
        {/* Breadcrumbs */}
        <nav className="mt-8 text-sm text-gray-600" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/articles" className="font-medium text-gray-700 data-hover:text-gray-900">
                Research Articles
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRightIcon className="size-4 align-middle text-gray-400" />
            </li>
            <li className="truncate max-w-[60vw] text-gray-500" title={article.title ?? undefined}>
              {article.title}
            </li>
          </ol>
        </nav>
        <Subheading className="mt-16">
          {dayjs(article.publishedAt).format('dddd, MMMM D, YYYY')}
        </Subheading>
        <Heading as="h1" className="mt-2">
          {article.title}
        </Heading>
        <div className="mt-16 grid grid-cols-1 gap-8 pb-24 lg:grid-cols-[15rem_1fr] xl:grid-cols-[15rem_1fr_18rem]">
          <div className="flex flex-wrap items-center gap-8 max-lg:justify-between lg:flex-col lg:items-start xl:sticky xl:top-28 xl:self-start">
            {article.author && (
              <div className="flex items-center gap-3">
                {article.author.image && (
                  <img
                    alt=""
                    src={image(article.author.image).size(64, 64).url()}
                    className="aspect-square size-6 rounded-full object-cover"
                  />
                )}
                <div className="text-sm/5 text-gray-700">
                  {article.author.name}
                </div>
              </div>
            )}
            {Array.isArray(article.categories) && (
              <div className="flex flex-wrap gap-2">
                {article.categories.map((category: { slug: string | null; title: string | null }) => (
                  <Link
                    key={category.slug}
                    href={`/articles?category=${category.slug}`}
                    className="rounded-full border border-dotted border-gray-300 bg-gray-50 px-2 text-sm/6 font-medium text-gray-500"
                  >
                    {category.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="text-gray-700 xl:pr-6">
            <div className="max-w-2xl xl:mx-auto">
              {article.mainImage?.asset && (
                <img
                  alt={article.mainImage.alt || ''}
                  src={image(article.mainImage).size(2016, 1344).url()}
                  className="mb-10 aspect-3/2 w-full rounded-2xl object-cover shadow-xl"
                />
              )}
              {article.body && (
                <PortableText
                  value={article.body}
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
                <Button variant="outline" href="/articles">
                  <ChevronLeftIcon className="size-4" />
                  Back to articles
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

