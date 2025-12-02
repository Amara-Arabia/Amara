import { defineField, defineType } from 'sanity'

export const riskItemType = defineType({
  title: 'Risk Item',
  name: 'riskItem',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Risk / Unknown',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      title: 'Description',
    }),
    defineField({
      name: 'impact',
      type: 'string',
      title: 'Impact',
      options: {
        list: [
          { title: 'High', value: 'High' },
          { title: 'Medium', value: 'Medium' },
          { title: 'Low', value: 'Low' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'likelihood',
      type: 'string',
      title: 'Likelihood',
      options: {
        list: [
          { title: 'High', value: 'High' },
          { title: 'Medium', value: 'Medium' },
          { title: 'Low', value: 'Low' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mitigation',
      type: 'text',
      title: 'Mitigation Strategy',
    }),
    defineField({
      name: 'dependencies',
      type: 'text',
      title: 'Responsibility / External Dependencies',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      impact: 'impact',
      likelihood: 'likelihood',
    },
    prepare({ title, impact, likelihood }) {
      return {
        title: title || 'Untitled Risk',
        subtitle: `Impact: ${impact || 'N/A'}, Likelihood: ${likelihood || 'N/A'}`,
      }
    },
  },
})

