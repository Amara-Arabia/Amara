'use client'

import { clsx } from 'clsx'

export type StatusTab = {
  id: string
  label: string
  count?: number
}

export function StatusTabs({
  tabs,
  activeTab,
  onTabChange,
}: {
  tabs: StatusTab[]
  activeTab: string
  onTabChange: (tabId: string) => void
}) {
  return (
    <div className="mb-4 border-b border-gray-200">
      <nav className="-mb-px flex space-x-8">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={clsx(
                'whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium transition-colors',
                isActive
                  ? 'border-gray-950 text-gray-950'
                  : 'border-transparent text-gray-600 hover:border-gray-300 hover:text-gray-950'
              )}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={clsx(
                    'ml-2 rounded-full px-2 py-0.5 text-xs',
                    isActive
                      ? 'bg-gray-950 text-white'
                      : 'bg-gray-100 text-gray-700'
                  )}
                >
                  {tab.count}
                </span>
              )}
            </button>
          )
        })}
      </nav>
    </div>
  )
}

