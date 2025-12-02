import { defineQuery } from 'next-sanity'
import { sanityFetch } from './client'

const TOTAL_POSTS_QUERY = defineQuery(/* groq */ `count(*[
  _type == "post"
  && defined(slug.current)
  && ($category == null || $category in categories[]->slug.current)
])`)

export async function getPostsCount(category?: string) {
  return await sanityFetch({
    query: TOTAL_POSTS_QUERY,
    params: { category: category ?? null },
  })
}

const POSTS_QUERY = defineQuery(/* groq */ `*[
  _type == "post"
  && defined(slug.current)
  && ($category == null || $category in categories[]->slug.current)
]|order(isFeatured desc, publishedAt desc)[$startIndex...$endIndex]{
  title,
  "slug": slug.current,
  publishedAt,
  mainImage,
  excerpt,
  author->{
    name,
    image,
  },
}`)

export async function getPosts(
  startIndex: number,
  endIndex: number,
  category?: string,
) {
  return await sanityFetch({
    query: POSTS_QUERY,
    params: {
      startIndex,
      endIndex,
      category: category ?? null,
    },
  })
}

const FEATURED_POSTS_QUERY = defineQuery(/* groq */ `*[
  _type == "post"
  && isFeatured == true
  && defined(slug.current)
]|order(publishedAt desc)[0...$quantity]{
  title,
  "slug": slug.current,
  publishedAt,
  mainImage,
  excerpt,
  author->{
    name,
    image,
  },
}`)

export async function getFeaturedPosts(quantity: number) {
  return await sanityFetch({
    query: FEATURED_POSTS_QUERY,
    params: { quantity },
  })
}

const FEED_POSTS_QUERY = defineQuery(/* groq */ `*[
  _type == "post"
  && defined(slug.current)
]|order(isFeatured, publishedAt desc){
  title,
  "slug": slug.current,
  publishedAt,
  mainImage,
  excerpt,
  author->{
    name,
  },
}`)

export async function getPostsForFeed() {
  return await sanityFetch({
    query: FEED_POSTS_QUERY,
  })
}

const POST_QUERY = defineQuery(/* groq */ `*[
  _type == "post"
  && slug.current == $slug
][0]{
  publishedAt,
  title,
  mainImage,
  excerpt,
  body,
  author->{
    name,
    image,
  },
  categories[]->{
    title,
    "slug": slug.current,
  }
}
`)

export async function getPost(slug: string) {
  return await sanityFetch({
    query: POST_QUERY,
    params: { slug },
  })
}

const CATEGORIES_QUERY = defineQuery(/* groq */ `*[
  _type == "category"
  && count(*[_type == "post" && defined(slug.current) && ^._id in categories[]._ref]) > 0
]|order(title asc){
  title,
  "slug": slug.current,
}`)

export async function getCategories() {
  return await sanityFetch({
    query: CATEGORIES_QUERY,
  })
}

// Resource queries
const TOTAL_RESOURCES_QUERY = defineQuery(/* groq */ `count(*[
  _type == "resource"
  && defined(slug.current)
  && ($resourceType == null || resourceType == $resourceType)
  && ($searchQuery == null || title match $searchQuery || excerpt match $searchQuery)
])`)

export async function getResourcesCount(
  resourceType?: string,
  searchQuery?: string,
) {
  return await sanityFetch({
    query: TOTAL_RESOURCES_QUERY,
    params: {
      resourceType: resourceType ?? null,
      searchQuery: searchQuery ? `*${searchQuery}*` : null,
    },
  })
}

const RESOURCES_QUERY = defineQuery(/* groq */ `*[
  _type == "resource"
  && defined(slug.current)
  && ($resourceType == null || resourceType == $resourceType)
  && ($searchQuery == null || title match $searchQuery || excerpt match $searchQuery)
]|order(isFeatured desc, publishedAt desc)[$startIndex...$endIndex]{
  title,
  "slug": slug.current,
  publishedAt,
  mainImage,
  excerpt,
  resourceType,
  author->{
    name,
    image,
  },
}`)

export async function getResources(
  startIndex: number,
  endIndex: number,
  resourceType?: string,
  searchQuery?: string,
) {
  return await sanityFetch({
    query: RESOURCES_QUERY,
    params: {
      startIndex,
      endIndex,
      resourceType: resourceType ?? null,
      searchQuery: searchQuery ? `*${searchQuery}*` : null,
    },
  })
}

const FEATURED_RESOURCES_QUERY = defineQuery(/* groq */ `*[
  _type == "resource"
  && isFeatured == true
  && defined(slug.current)
]|order(publishedAt desc)[0...$quantity]{
  title,
  "slug": slug.current,
  publishedAt,
  mainImage,
  excerpt,
  resourceType,
  author->{
    name,
    image,
  },
}`)

export async function getFeaturedResources(quantity: number) {
  return await sanityFetch({
    query: FEATURED_RESOURCES_QUERY,
    params: { quantity },
  })
}

const RESOURCE_QUERY = defineQuery(/* groq */ `*[
  _type == "resource"
  && slug.current == $slug
][0]{
  publishedAt,
  title,
  mainImage,
  excerpt,
  body,
  resourceType,
  author->{
    name,
    image,
  },
}
`)

export async function getResource(slug: string) {
  return await sanityFetch({
    query: RESOURCE_QUERY,
    params: { slug },
  })
}

const SEARCH_RESOURCES_QUERY = defineQuery(/* groq */ `*[
  _type == "resource"
  && defined(slug.current)
  && (title match $searchQuery || excerpt match $searchQuery)
]|order(publishedAt desc){
  title,
  "slug": slug.current,
  publishedAt,
  mainImage,
  excerpt,
  resourceType,
  author->{
    name,
    image,
  },
}`)

export async function searchResources(searchQuery: string) {
  return await sanityFetch({
    query: SEARCH_RESOURCES_QUERY,
    params: { searchQuery: `*${searchQuery}*` },
  })
}

// Proposal queries
const PROPOSALS_QUERY = defineQuery(/* groq */ `*[
  _type == "proposal"
  && defined(slug.current)
]|order(preparedAt desc){
  title,
  "slug": slug.current,
  clientName,
  preparedAt,
  summary,
}`)

export async function getProposals() {
  return await sanityFetch({
    query: PROPOSALS_QUERY,
  })
}

const PROPOSAL_QUERY = defineQuery(/* groq */ `*[
  _type == "proposal"
  && slug.current == $slug
][0]{
  title,
  "slug": slug.current,
  clientName,
  preparedAt,
  summary,
  sections[]{
    sectionKey,
    title,
    description,
    content
  }
}`)

export async function getProposal(slug: string) {
  return await sanityFetch({
    query: PROPOSAL_QUERY,
    params: { slug },
  })
}
