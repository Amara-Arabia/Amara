import { defineArrayMember, defineField, defineType } from 'sanity'

export const riskRegisterType = defineType({
  title: 'Risk Register',
  name: 'riskRegister',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      initialValue: 'Risk Register',
    }),
    defineField({
      name: 'items',
      type: 'array',
      title: 'Risk Items',
      of: [
        defineArrayMember({
          type: 'riskItem',
        }),
      ],
    }),
    defineField({
      name: 'notes',
      type: 'text',
      title: 'Notes',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      items: 'items',
    },
    prepare({ title, items }) {
      const itemCount = Array.isArray(items) ? items.length : 0
      return {
        title: title || 'Risk Register',
        subtitle: `${itemCount} risk${itemCount !== 1 ? 's' : ''}`,
      }
    },
  },
})

