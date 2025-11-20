import { clsx } from 'clsx'
import { type KanbanCardData } from './KanbanCard'

export function ListView({ items }: { items: KanbanCardData[] }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-700"
            >
              Title
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-700"
            >
              Description
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-700"
            >
              Tags
            </th>
            <th
              scope="col"
              className="relative px-6 py-3"
            >
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {items.map((item) => (
            <tr
              key={item.id}
              className="hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-950">
                {item.title}
              </td>
              <td className="px-6 py-4 text-sm text-gray-600 max-w-md">
                <p className="truncate">{item.description || '-'}</p>
              </td>
              <td className="whitespace-nowrap px-6 py-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags && item.tags.length > 0 ? (
                    item.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700"
                      >
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-gray-400">-</span>
                  )}
                </div>
              </td>
              <td className="relative whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                <button className="text-gray-600 hover:text-gray-950">
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      {items.length === 0 && (
        <div className="p-12 text-center">
          <p className="text-sm text-gray-500">No items found</p>
        </div>
      )}
    </div>
  )
}

