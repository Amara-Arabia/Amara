import { Container } from '@/components/container'
import { Heading, Subheading } from '@/components/text'
import { Link } from '@/components/link'
import { Button } from '@/components/button'
import { getFeaturedPosts } from '@/sanity/queries'
import { image } from '@/sanity/image'
import dayjs from 'dayjs'

type FeaturedPost = Awaited<ReturnType<typeof getFeaturedPosts>>[0]

async function FeaturedResources() {
  const featuredPosts = await getFeaturedPosts(3)

  if (featuredPosts.length === 0) {
    return null
  }

  return (
    <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
      {featuredPosts.map((post: FeaturedPost) => (
        <article
          key={post.slug}
          className="group relative flex flex-col rounded-2xl bg-white p-2 shadow-sm ring-1 ring-gray-900/5 transition-shadow hover:shadow-md"
        >
          {post.mainImage?.asset && (
            <div className="overflow-hidden rounded-xl">
              <img
                alt={post.mainImage.alt || post.title}
                src={image(post.mainImage).size(800, 600).url()}
                className="aspect-4/3 w-full object-cover transition-transform group-hover:scale-105"
              />
            </div>
          )}
          <div className="flex flex-1 flex-col p-6">
            <div className="text-xs font-medium text-gray-500">
              {dayjs(post.publishedAt).format('MMMM D, YYYY')}
            </div>
            <h3 className="mt-2 text-lg font-semibold leading-7 text-[#A51C30]">
              <Link href={`/blog/${post.slug}`}>
                <span className="absolute inset-0" aria-hidden="true" />
                {post.title}
              </Link>
            </h3>
            {post.excerpt && (
              <p className="mt-3 flex-1 text-sm leading-6 text-gray-600">
                {post.excerpt}
              </p>
            )}
            <div className="mt-6">
              <Link
                href={`/blog/${post.slug}`}
                className="text-sm font-medium text-[#876542] data-hover:text-[#A51C30]"
              >
                Read more <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export async function ResourceHighlights() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Subheading>Resources</Subheading>
          <Heading as="h2" className="mt-4">
            Guides, insights, and research
          </Heading>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Explore our guides, blog posts, and jurisdiction research to help
            you navigate your UAE market entry journey.
          </p>
        </div>

        <FeaturedResources />

        <div className="mt-12 text-center">
          <Button href="/blog" variant="outline">
            View all resources
          </Button>
        </div>
      </Container>
    </section>
  )
}
