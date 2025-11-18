import { defineQuery } from 'next-sanity'
import { researchFetch } from './research-client'

const TOTAL_RESEARCH_ARTICLES_QUERY = defineQuery(/* groq */ `count(*[
  _type == "post"
  && defined(slug.current)
  && ($category == null || $category in categories[]->slug.current)
])`)

export async function getResearchArticlesCount(category?: string) {
  return await researchFetch({
    query: TOTAL_RESEARCH_ARTICLES_QUERY,
    params: { category: category ?? null },
  })
}

const RESEARCH_ARTICLES_QUERY = defineQuery(/* groq */ `*[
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

export async function getResearchArticles(
  startIndex: number,
  endIndex: number,
  category?: string,
) {
  return await researchFetch({
    query: RESEARCH_ARTICLES_QUERY,
    params: {
      startIndex,
      endIndex,
      category: category ?? null,
    },
  })
}

const FEATURED_RESEARCH_ARTICLES_QUERY = defineQuery(/* groq */ `*[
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

export async function getFeaturedResearchArticles(quantity: number) {
  return await researchFetch({
    query: FEATURED_RESEARCH_ARTICLES_QUERY,
    params: { quantity },
  })
}

const RESEARCH_ARTICLE_QUERY = defineQuery(/* groq */ `*[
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

export async function getResearchArticle(slug: string) {
  return await researchFetch({
    query: RESEARCH_ARTICLE_QUERY,
    params: { slug },
  })
}

const RESEARCH_CATEGORIES_QUERY = defineQuery(/* groq */ `*[
  _type == "category"
  && count(*[_type == "post" && defined(slug.current) && ^._id in categories[]._ref]) > 0
]|order(title asc){
  title,
  "slug": slug.current,
}`)

export async function getResearchCategories() {
  return await researchFetch({
    query: RESEARCH_CATEGORIES_QUERY,
  })
}

