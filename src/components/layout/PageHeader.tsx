import { clsx } from 'clsx'

type Stat = {
  label: string
  value: string | number
}

export function PageHeader({
  title,
  description,
  stats,
  meta,
}: {
  title: string
  description?: string
  stats?: Stat[]
  meta?: React.ReactNode
}) {
  return (
    <div className="mb-6">
      <div className="mb-4">
        <h1 className="text-2xl font-medium tracking-tight text-gray-950 sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 text-sm/6 text-gray-600">{description}</p>
        )}
        {meta && <div className="mt-4">{meta}</div>}
      </div>
      {stats && stats.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="rounded-lg bg-white px-4 py-3 shadow-sm ring-1 ring-black/5"
            >
              <p className="text-xs font-medium text-gray-600">{stat.label}</p>
              <p className="mt-1 text-lg font-semibold text-gray-950">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

