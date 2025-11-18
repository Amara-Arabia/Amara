import createImageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'
import { dataset, projectId } from './research-env'

const builder = createImageUrlBuilder({ projectId, dataset })

export function researchImage(source: SanityImageSource) {
  return builder.image(source).auto('format')
}

