import { DocumentIcon } from '@heroicons/react/16/solid'
import { defineArrayMember, defineField, defineType } from 'sanity'

export const proposalType = defineType({
  name: 'proposal',
  title: 'Proposal',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'title',
      },
      validation: (Rule) =>
        Rule.required().error('A slug is required for the proposal URL.'),
    }),
    defineField({
      name: 'clientName',
      type: 'string',
      title: 'Client Name',
    }),
    defineField({
      name: 'preparedAt',
      type: 'datetime',
      title: 'Prepared At',
      validation: (Rule) =>
        Rule.required().error(
          'A preparation date is required for ordering proposals.',
        ),
    }),
    defineField({
      name: 'summary',
      type: 'text',
      title: 'Summary',
      rows: 4,
    }),
    defineField({
      name: 'sections',
      type: 'array',
      title: 'Sections',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'sectionKey',
              type: 'string',
              title: 'Section Key',
              description:
                'Unique identifier for the section (e.g., "internal-research", "licensing-mapping")',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'title',
              type: 'string',
              title: 'Title',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              type: 'text',
              title: 'Description',
              rows: 2,
            }),
            defineField({
              name: 'content',
              type: 'blockContent',
              title: 'Content',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              sectionKey: 'sectionKey',
            },
            prepare({ title, sectionKey }) {
              return {
                title: title || 'Untitled Section',
                subtitle: sectionKey || '',
              }
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      clientName: 'clientName',
      preparedAt: 'preparedAt',
    },
    prepare({ title, clientName, preparedAt }) {
      const date = preparedAt
        ? new Date(preparedAt).toLocaleDateString()
        : 'No date'
      return {
        title,
        subtitle: [clientName && `Client: ${clientName}`, date]
          .filter(Boolean)
          .join(' | '),
      }
    },
  },
  orderings: [
    {
      name: 'preparedAtDesc',
      title: 'Latest Prepared',
      by: [{ field: 'preparedAt', direction: 'desc' }],
    },
  ],
})

