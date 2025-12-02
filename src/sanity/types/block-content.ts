import { ImageIcon, CodeIcon, TableIcon, InfoOutlineIcon } from '@sanity/icons'
import { defineArrayMember, defineField, defineType } from 'sanity'

export const blockContentType = defineType({
  title: 'Block Content',
  name: 'blockContent',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'H4', value: 'h4' },
        { title: 'Quote', value: 'blockquote' },
      ],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Code', value: 'code' },
        ],
        annotations: [
          {
            title: 'URL',
            name: 'link',
            type: 'object',
            fields: [
              {
                title: 'URL',
                name: 'href',
                type: 'url',
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      title: 'Separator',
      name: 'separator',
      type: 'object',
      fields: [
        {
          name: 'style',
          title: 'Style',
          type: 'string',
          options: {
            list: [
              { title: 'Line', value: 'line' },
              { title: 'Space', value: 'space' },
            ],
          },
        },
      ],
    }),
    defineArrayMember({
      type: 'image',
      icon: ImageIcon,
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
        },
      ],
    }),
    defineArrayMember({
      title: 'Code Block',
      name: 'code',
      type: 'object',
      icon: CodeIcon,
      fields: [
        defineField({
          name: 'code',
          type: 'text',
          title: 'Code',
        }),
        defineField({
          name: 'language',
          type: 'string',
          title: 'Language',
          options: {
            list: [
              { title: 'JavaScript', value: 'javascript' },
              { title: 'TypeScript', value: 'typescript' },
              { title: 'HTML', value: 'html' },
              { title: 'CSS', value: 'css' },
              { title: 'JSON', value: 'json' },
              { title: 'Markdown', value: 'markdown' },
              { title: 'Plain Text', value: 'text' },
            ],
          },
          initialValue: 'text',
        }),
      ],
      preview: {
        select: {
          code: 'code',
          language: 'language',
        },
        prepare({ code, language }) {
          const preview = code ? code.split('\n')[0] : 'No code'
          return {
            title: language ? `${language.toUpperCase()}` : 'Code',
            subtitle: preview,
          }
        },
      },
    }),
    defineArrayMember({
      title: 'Table',
      name: 'table',
      type: 'object',
      icon: TableIcon,
      fields: [
        defineField({
          name: 'rows',
          type: 'array',
          title: 'Rows',
          of: [
            {
              type: 'object',
              fields: [
                defineField({
                  name: 'cells',
                  type: 'array',
                  title: 'Cells',
                  of: [{ type: 'string' }],
                }),
              ],
              preview: {
                select: {
                  cells: 'cells',
                },
                prepare({ cells }) {
                  return {
                    title: Array.isArray(cells) ? cells.join(' | ') : 'Empty row',
                  }
                },
              },
            },
          ],
        }),
        defineField({
          name: 'caption',
          type: 'string',
          title: 'Caption',
        }),
      ],
      preview: {
        select: {
          rows: 'rows',
          caption: 'caption',
        },
        prepare({ rows, caption }) {
          const rowCount = Array.isArray(rows) ? rows.length : 0
          return {
            title: caption || 'Table',
            subtitle: `${rowCount} row${rowCount !== 1 ? 's' : ''}`,
          }
        },
      },
    }),
    defineArrayMember({
      title: 'Callout',
      name: 'callout',
      type: 'object',
      icon: InfoOutlineIcon,
      fields: [
        defineField({
          name: 'tone',
          type: 'string',
          title: 'Tone',
          options: {
            list: [
              { title: 'Info', value: 'info' },
              { title: 'Warning', value: 'warning' },
              { title: 'Error', value: 'error' },
              { title: 'Success', value: 'success' },
            ],
          },
          initialValue: 'info',
        }),
        defineField({
          name: 'title',
          type: 'string',
          title: 'Title',
        }),
        defineField({
          name: 'content',
          type: 'array',
          title: 'Content',
          of: [
            defineArrayMember({
              type: 'block',
              styles: [{ title: 'Normal', value: 'normal' }],
              marks: {
                decorators: [
                  { title: 'Strong', value: 'strong' },
                  { title: 'Emphasis', value: 'em' },
                ],
              },
            }),
          ],
        }),
      ],
      preview: {
        select: {
          title: 'title',
          tone: 'tone',
        },
        prepare({ title, tone }) {
          return {
            title: title || 'Callout',
            subtitle: tone ? tone.charAt(0).toUpperCase() + tone.slice(1) : '',
          }
        },
      },
    }),
    defineArrayMember({
      title: 'Risk Register',
      name: 'riskRegister',
      type: 'riskRegister',
    }),
  ],
})
