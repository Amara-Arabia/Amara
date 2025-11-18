import { DocumentIcon } from '@heroicons/react/16/solid'
import { defineField, defineType } from 'sanity'

export const resourceType = defineType({
  name: 'resource',
  title: 'Resource',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {
        source: 'title',
      },
      validation: (Rule) =>
        Rule.required().error('A slug is required for the resource URL.'),
    }),
    defineField({
      name: 'resourceType',
      type: 'string',
      title: 'Resource Type',
      options: {
        list: [
          { title: 'Guide', value: 'guide' },
          { title: 'FAQ', value: 'faq' },
          { title: 'Case Study', value: 'case-study' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      validation: (Rule) =>
        Rule.required().error(
          'A publication date is required for ordering resources.',
        ),
    }),
    defineField({
      name: 'isFeatured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'author',
      type: 'reference',
      to: { type: 'author' },
    }),
    defineField({
      name: 'mainImage',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        },
      ],
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'body',
      type: 'blockContent',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
      author: 'author.name',
      resourceType: 'resourceType',
      isFeatured: 'isFeatured',
    },
    prepare({ title, author, media, resourceType, isFeatured }) {
      return {
        title,
        subtitle: [
          resourceType && resourceType.charAt(0).toUpperCase() + resourceType.slice(1),
          isFeatured && 'Featured',
          author && `By ${author}`,
        ]
          .filter(Boolean)
          .join(' | '),
        media,
      }
    },
  },
  orderings: [
    {
      name: 'publishedAtDesc',
      title: 'Latest Published',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
    {
      name: 'resourceTypeAndPublishedAtDesc',
      title: 'Type & Latest Published',
      by: [
        { field: 'resourceType', direction: 'asc' },
        { field: 'publishedAt', direction: 'desc' },
      ],
    },
  ],
})

