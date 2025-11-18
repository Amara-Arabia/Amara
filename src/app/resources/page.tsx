import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientPearl } from '@/components/gradient'
import { Link } from '@/components/link'
import { Navbar } from '@/components/navbar'
import { SearchBar } from '@/components/search-bar'
import { Heading, Lead, Subheading } from '@/components/text'
import { image } from '@/sanity/image'
import {
  getFeaturedResources,
  getResources,
  getResourcesCount,
} from '@/sanity/queries'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/16/solid'
import { clsx } from 'clsx'
import dayjs from 'dayjs'
import { notFound } from 'next/navigation'

const resourcesPerPage = 9

const resourceTypes = [
  { value: '', label: 'All' },
  { value: 'guide', label: 'Guides' },
  { value: 'faq', label: 'FAQs' },
  { value: 'case-study', label: 'Case Studies' },
]

async function FeaturedResources() {
  let featuredResources = await getFeaturedResources(3)

  if (featuredResources.length === 0) {
    return null
  }

  return (
    <div className="mt-16 bg-linear-to-t from-gray-100 pb-14">
      <Container>
        <h2 className="text-2xl font-medium tracking-tight">Featured</h2>
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {featuredResources.map((resource: any) => (
            <div
              key={resource.slug}
              className="relative flex flex-col rounded-3xl bg-white p-2 shadow-md ring-1 shadow-black/5 ring-black/5"
            >
              {resource.mainImage?.asset && (
                <img
                  alt={resource.mainImage.alt || ''}
                  src={image(resource.mainImage).size(1170, 780).url()}
                  className="aspect-3/2 w-full rounded-2xl object-cover"
                />
              )}
              <div className="flex flex-1 flex-col p-8">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700 capitalize">
                    {resource.resourceType?.replace('-', ' ')}
                  </span>
                  <div className="text-sm/5 text-gray-700">
                    {dayjs(resource.publishedAt).format('dddd, MMMM D, YYYY')}
                  </div>
                </div>
                <div className="mt-2 text-base/7 font-medium">
                  <Link href={`/resources/${resource.slug}`}>
                    <span className="absolute inset-0" />
                    {resource.title}
                  </Link>
                </div>
                <div className="mt-2 flex-1 text-sm/6 text-gray-500">
                  {resource.excerpt}
                </div>
                {resource.author && (
                  <div className="mt-6 flex items-center gap-3">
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
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}

function ResourceFilters({ selectedType }: { selectedType?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {resourceTypes.map((type) => {
        const params = new URLSearchParams()
        if (type.value) params.set('type', type.value)
        const href = params.size > 0 ? `/resources?${params.toString()}` : '/resources'
        const isActive = (selectedType || '') === type.value

        return (
          <Link
            key={type.value}
            href={href}
            className={clsx(
              'rounded-full px-4 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
            )}
          >
            {type.label}
          </Link>
        )
      })}
    </div>
  )
}

async function ResourcesList({
  page,
  resourceType,
  searchQuery,
}: {
  page: number
  resourceType?: string
  searchQuery?: string
}) {
  let resources = await getResources(
    (page - 1) * resourcesPerPage,
    page * resourcesPerPage,
    resourceType || undefined,
    searchQuery || undefined,
  )

  if (resources.length === 0 && (page > 1 || resourceType || searchQuery)) {
    notFound()
  }

  if (resources.length === 0) {
    return <p className="mt-6 text-gray-500">No resources found.</p>
  }

  return (
    <div className="mt-6">
      {resources.map((resource: any) => (
        <div
          key={resource.slug}
          className="relative grid grid-cols-1 border-b border-b-gray-100 py-10 first:border-t first:border-t-gray-200 max-sm:gap-3 sm:grid-cols-3"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700 capitalize">
                {resource.resourceType?.replace('-', ' ')}
              </span>
            </div>
            <div className="mt-2.5 text-sm/5 max-sm:text-gray-700 sm:font-medium">
              {dayjs(resource.publishedAt).format('dddd, MMMM D, YYYY')}
            </div>
            {resource.author && (
              <div className="mt-2.5 flex items-center gap-3">
                {resource.author.image && (
                  <img
                    alt=""
                    src={image(resource.author.image).width(64).height(64).url()}
                    className="aspect-square size-6 rounded-full object-cover"
                  />
                )}
                <div className="text-sm/5 text-gray-700">
                  {resource.author.name}
                </div>
              </div>
            )}
          </div>
          <div className="sm:col-span-2 sm:max-w-2xl">
            <h2 className="text-sm/5 font-medium">{resource.title}</h2>
            <p className="mt-3 text-sm/6 text-gray-500">{resource.excerpt}</p>
            <div className="mt-4">
              <Link
                href={`/resources/${resource.slug}`}
                className="flex items-center gap-1 text-sm/5 font-medium"
              >
                <span className="absolute inset-0" />
                Read more
                <ChevronRightIcon className="size-4 fill-gray-400" />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

async function Pagination({
  page,
  resourceType,
  searchQuery,
}: {
  page: number
  resourceType?: string
  searchQuery?: string
}) {
  function url(page: number, type?: string, search?: string) {
    let params = new URLSearchParams()

    if (type) params.set('type', type)
    if (search) params.set('search', search)
    if (page > 1) params.set('page', page.toString())

    return params.size !== 0 ? `/resources?${params.toString()}` : '/resources'
  }

  let totalResources = await getResourcesCount(
    resourceType || undefined,
    searchQuery || undefined,
  )
  let hasPreviousPage = page - 1
  let previousPageUrl = hasPreviousPage
    ? url(page - 1, resourceType, searchQuery)
    : undefined
  let hasNextPage = page * resourcesPerPage < totalResources
  let nextPageUrl = hasNextPage
    ? url(page + 1, resourceType, searchQuery)
    : undefined
  let pageCount = Math.ceil(totalResources / resourcesPerPage)

  if (pageCount < 2) {
    return null
  }

  return (
    <div className="mt-6 flex items-center justify-between gap-2">
      <Button
        variant="outline"
        href={previousPageUrl}
        disabled={!previousPageUrl}
      >
        <ChevronLeftIcon className="size-4" />
        Previous
      </Button>
      <div className="flex gap-2 max-sm:hidden">
        {Array.from({ length: pageCount }, (_, i) => (
          <Link
            key={i + 1}
            href={url(i + 1, resourceType, searchQuery)}
            data-active={i + 1 === page ? true : undefined}
            className={clsx(
              'size-7 rounded-lg text-center text-sm/7 font-medium',
              'data-hover:bg-gray-100',
              'data-active:shadow-sm data-active:ring-1 data-active:ring-black/10',
              'data-active:data-hover:bg-gray-50',
            )}
          >
            {i + 1}
          </Link>
        ))}
      </div>
      <Button variant="outline" href={nextPageUrl} disabled={!nextPageUrl}>
        Next
        <ChevronRightIcon className="size-4" />
      </Button>
    </div>
  )
}


export default async function Resources({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  let page =
    'page' in searchParams
      ? typeof searchParams.page === 'string' && parseInt(searchParams.page) > 1
        ? parseInt(searchParams.page)
        : 1
      : 1

  let resourceType =
    typeof searchParams.type === 'string' ? searchParams.type : undefined

  let searchQuery =
    typeof searchParams.search === 'string' ? searchParams.search : undefined

  return (
    <main className="overflow-hidden">
      <GradientPearl />
      <Container>
        <Navbar />
        <Subheading className="mt-16">Resources</Subheading>
        <Heading as="h1" className="mt-2">
          Guides, FAQs, and Case Studies
        </Heading>
        <Lead className="mt-6 max-w-3xl">
          Find helpful guides, frequently asked questions, and real-world case
          studies to help you navigate business setup in the UAE.
        </Lead>
      </Container>
      <Container className="mt-16">
        <div className="mb-8 space-y-6">
          <SearchBar searchQuery={searchQuery} />
          <ResourceFilters selectedType={resourceType} />
        </div>
      </Container>
      {page === 1 && !resourceType && !searchQuery && (
        <FeaturedResources />
      )}
      <Container className="mt-16 pb-24">
        <ResourcesList
          page={page}
          resourceType={resourceType}
          searchQuery={searchQuery}
        />
        <Pagination
          page={page}
          resourceType={resourceType}
          searchQuery={searchQuery}
        />
      </Container>
      <Footer />
    </main>
  )
}
