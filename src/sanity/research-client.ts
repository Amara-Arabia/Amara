import { createClient, type QueryParams } from 'next-sanity'
import { apiVersion, dataset, projectId } from './research-env'

const isDevelopment = process.env.NODE_ENV === 'development'

export const researchClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: isDevelopment ? false : true,
})

export async function researchFetch<const QueryString extends string>({
  query,
  params = {},
  revalidate = 60,
  tags = [],
}: {
  query: QueryString
  params?: QueryParams
  revalidate?: number | false
  tags?: string[]
}) {
  return researchClient.fetch(query, params, {
    next: {
      revalidate: false, // Disable caching for now to ensure fresh data
      tags,
    },
  })
}

