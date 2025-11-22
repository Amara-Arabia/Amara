import { clsx } from 'clsx'

export type KanbanCardData = {
  id: string
  title: string
  description?: string
  tags?: string[]
  category?: string
  metadata?: Record<string, string>
}

export function KanbanCard({ card }: { card: KanbanCardData }) {
  return (
    <div
      className={clsx(
        'group rounded-lg bg-white p-4 shadow-sm ring-1 ring-black/5',
        'hover:shadow-md hover:ring-black/10 transition-all cursor-pointer',
        'mb-3'
      )}
    >
      <h3 className="text-sm font-medium text-gray-950 mb-2 line-clamp-2">
        {card.title}
      </h3>
      {card.description && (
        <p className="text-xs text-gray-600 mb-3 line-clamp-2">
          {card.description}
        </p>
      )}
      {card.tags && card.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {card.tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

