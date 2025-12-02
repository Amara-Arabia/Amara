import { Link } from '@/components/link'
import { image } from '@/sanity/image'
import {
  InformationCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/solid'
import type { PortableTextComponents } from 'next-sanity'
import { PortableText } from 'next-sanity'

// Helper function to slugify text for heading IDs
function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
}

// Helper to extract text from children for heading IDs
function extractText(children: any): string {
  if (typeof children === 'string') return children
  if (Array.isArray(children)) {
    return children
      .map((c: any) => (typeof c === 'string' ? c : extractText(c)))
      .join('')
  }
  return String(children || '')
}

export const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="my-10 text-base/8 first:mt-0 last:mb-0">{children}</p>
    ),
    h2: ({ children }) => {
      const text = extractText(children)
      const id = slugify(text)
      return (
        <h2
          id={id}
          className="mt-12 mb-10 scroll-mt-24 text-2xl/8 font-medium tracking-tight text-gray-950 first:mt-0 last:mb-0"
        >
          {children}
        </h2>
      )
    },
    h3: ({ children }) => {
      const text = extractText(children)
      const id = slugify(text)
      return (
        <h3
          id={id}
          className="mt-12 mb-10 scroll-mt-24 text-xl/8 font-medium tracking-tight text-gray-950 first:mt-0 last:mb-0"
        >
          {children}
        </h3>
      )
    },
    h4: ({ children }) => {
      const text = extractText(children)
      const id = slugify(text)
      return (
        <h4
          id={id}
          className="mt-10 mb-8 scroll-mt-24 text-lg/8 font-medium tracking-tight text-gray-950 first:mt-0 last:mb-0"
        >
          {children}
        </h4>
      )
    },
    blockquote: ({ children }) => (
      <blockquote className="my-10 border-l-2 border-l-gray-300 pl-6 text-base/8 text-gray-950 first:mt-0 last:mb-0">
        {children}
      </blockquote>
    ),
  },
  types: {
    image: ({ value }) =>
      value?.asset ? (
        <img
          alt={value.alt || ''}
          src={image(value).width(2000).url()}
          className="w-full rounded-2xl"
        />
      ) : null,
    separator: ({ value }) => {
      switch (value.style) {
        case 'line':
          return <hr className="my-8 border-t border-gray-200" />
        case 'space':
          return <div className="my-8" />
        default:
          return null
      }
    },
    code: ({ value }) => {
      const codeText = value?.code || ''
      const language = value?.language || 'text'
      return (
        <div className="my-10 overflow-x-auto rounded-lg bg-gray-100 p-4 first:mt-0 last:mb-0">
          <pre className="text-sm/7">
            <code className={`language-${language}`}>{codeText}</code>
          </pre>
        </div>
      )
    },
    table: ({ value }) => {
      const rows = value?.rows || []
      if (rows.length === 0) return null

      // First row is typically the header
      const headerRow = rows[0]
      const dataRows = rows.slice(1)

      return (
        <div className="my-10 overflow-x-auto first:mt-0 last:mb-0">
          <table className="min-w-full border-collapse">
            {headerRow?.cells && (
              <thead>
                <tr>
                  {headerRow.cells.map((cell: string, idx: number) => (
                    <th
                      key={idx}
                      className="sticky top-0 border-b-2 border-gray-300 bg-gray-50 px-4 py-3 text-left text-sm font-semibold text-gray-950"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {dataRows.map((row: { cells: string[] }, rowIdx: number) => (
                <tr
                  key={rowIdx}
                  className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  {row.cells?.map((cell: string, cellIdx: number) => (
                    <td
                      key={cellIdx}
                      className="border-b border-gray-200 px-4 py-3 text-sm text-gray-700"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {value?.caption && (
            <p className="mt-2 text-xs text-gray-500">{value.caption}</p>
          )}
        </div>
      )
    },
    callout: ({ value }) => {
      const tone = value?.tone || 'info'
      const title = value?.title
      const content = value?.content

      const toneStyles = {
        info: {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          icon: InformationCircleIcon,
          iconColor: 'text-blue-600',
        },
        warning: {
          bg: 'bg-amber-50',
          border: 'border-amber-200',
          icon: ExclamationTriangleIcon,
          iconColor: 'text-amber-600',
        },
        error: {
          bg: 'bg-red-50',
          border: 'border-red-200',
          icon: XCircleIcon,
          iconColor: 'text-red-600',
        },
        success: {
          bg: 'bg-green-50',
          border: 'border-green-200',
          icon: CheckCircleIcon,
          iconColor: 'text-green-600',
        },
      }

      const style = toneStyles[tone as keyof typeof toneStyles] || toneStyles.info
      const Icon = style.icon

      return (
        <div
          className={`my-10 rounded-lg border-l-4 ${style.border} ${style.bg} p-4 first:mt-0 last:mb-0`}
        >
          <div className="flex gap-3">
            <Icon className={`mt-0.5 size-5 shrink-0 ${style.iconColor}`} />
            <div className="flex-1">
              {title && (
                <h4 className={`mb-2 text-sm font-semibold ${style.iconColor}`}>
                  {title}
                </h4>
              )}
              {content && (
                <div className="text-sm text-gray-700 [&_p]:mb-2 [&_p]:last:mb-0">
                  <PortableText
                    value={content}
                    components={{
                      block: {
                        normal: ({ children }) => (
                          <p className="mb-2 last:mb-0">{children}</p>
                        ),
                      },
                      marks: {
                        strong: ({ children }) => (
                          <strong className="font-semibold">{children}</strong>
                        ),
                        em: ({ children }) => <em className="italic">{children}</em>,
                      },
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )
    },
    riskRegister: ({ value }) => {
      const items = value?.items || []
      const title = value?.title || 'Risk Register'
      const notes = value?.notes

      if (items.length === 0) return null

      const getBadgeColor = (level: string) => {
        switch (level) {
          case 'High':
            return 'bg-red-100 text-red-800 border-red-200'
          case 'Medium':
            return 'bg-amber-100 text-amber-800 border-amber-200'
          case 'Low':
            return 'bg-gray-100 text-gray-800 border-gray-200'
          default:
            return 'bg-gray-100 text-gray-800 border-gray-200'
        }
      }

      return (
        <div className="my-10 overflow-x-auto first:mt-0 last:mb-0">
          <h3 className="mb-4 text-lg font-semibold text-gray-950">{title}</h3>
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border-b-2 border-gray-300 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                    #
                  </th>
                  <th className="border-b-2 border-gray-300 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                    Risk / Unknown
                  </th>
                  <th className="border-b-2 border-gray-300 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                    Impact
                  </th>
                  <th className="border-b-2 border-gray-300 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                    Likelihood
                  </th>
                  <th className="border-b-2 border-gray-300 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                    Mitigation Strategy
                  </th>
                  <th className="border-b-2 border-gray-300 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                    Responsibility / Dependencies
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item: any, idx: number) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                  >
                    <td className="border-b border-gray-200 px-4 py-3 text-sm font-medium text-gray-900">
                      {idx + 1}
                    </td>
                    <td className="border-b border-gray-200 px-4 py-3 text-sm text-gray-700">
                      <div className="font-medium">{item.title || 'Untitled'}</div>
                      {item.description && (
                        <div className="mt-1 text-xs text-gray-500">
                          {item.description}
                        </div>
                      )}
                    </td>
                    <td className="border-b border-gray-200 px-4 py-3 text-sm">
                      {item.impact && (
                        <span
                          className={`inline-flex rounded-full border px-2 py-1 text-xs font-medium ${getBadgeColor(item.impact)}`}
                        >
                          {item.impact}
                        </span>
                      )}
                    </td>
                    <td className="border-b border-gray-200 px-4 py-3 text-sm">
                      {item.likelihood && (
                        <span
                          className={`inline-flex rounded-full border px-2 py-1 text-xs font-medium ${getBadgeColor(item.likelihood)}`}
                        >
                          {item.likelihood}
                        </span>
                      )}
                    </td>
                    <td className="border-b border-gray-200 px-4 py-3 text-sm text-gray-700">
                      {item.mitigation || '—'}
                    </td>
                    <td className="border-b border-gray-200 px-4 py-3 text-sm text-gray-700">
                      {item.dependencies || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {notes && (
            <p className="mt-4 text-sm text-gray-600 italic">{notes}</p>
          )}
        </div>
      )
    },
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-4 text-base/8 marker:text-gray-400">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-4 text-base/8 marker:text-gray-400">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="my-2 pl-2 has-[br]:mb-8">{children}</li>
    ),
    number: ({ children }) => (
      <li className="my-2 pl-2 has-[br]:mb-8">{children}</li>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-gray-950">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic text-gray-950">{children}</em>
    ),
    code: ({ children }) => (
      <>
        <span aria-hidden>`</span>
        <code className="text-[15px]/8 font-semibold text-gray-950">
          {children}
        </code>
        <span aria-hidden>`</span>
      </>
    ),
    link: ({ value, children }) => {
      return (
        <Link
          href={value.href}
          className="font-medium text-gray-950 underline decoration-gray-400 underline-offset-4 data-hover:decoration-gray-600"
        >
          {children}
        </Link>
      )
    },
  },
}

