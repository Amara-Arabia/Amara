'use client'

import { clsx } from 'clsx'
import { Squares2X2Icon, ListBulletIcon } from '@heroicons/react/16/solid'

export type ViewMode = 'kanban' | 'list'

export function ViewToggle({
  viewMode,
  onViewModeChange,
}: {
  viewMode: ViewMode
  onViewModeChange: (mode: ViewMode) => void
}) {
  return (
    <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1 shadow-sm ring-1 ring-black/5">
      <button
        onClick={() => onViewModeChange('kanban')}
        className={clsx(
          'flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
          viewMode === 'kanban'
            ? 'bg-gray-950 text-white shadow-sm'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-950'
        )}
        aria-label="Kanban view"
      >
        <Squares2X2Icon className="h-4 w-4" />
        <span className="hidden sm:inline">Kanban</span>
      </button>
      <button
        onClick={() => onViewModeChange('list')}
        className={clsx(
          'flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
          viewMode === 'list'
            ? 'bg-gray-950 text-white shadow-sm'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-950'
        )}
        aria-label="List view"
      >
        <ListBulletIcon className="h-4 w-4" />
        <span className="hidden sm:inline">List</span>
      </button>
    </div>
  )
}

