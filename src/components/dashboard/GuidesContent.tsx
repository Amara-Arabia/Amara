'use client'

import { useState } from 'react'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatusTabs, type StatusTab } from '@/components/layout/StatusTabs'
import { ActionBar } from '@/components/layout/ActionBar'
import { ViewToggle, type ViewMode } from '@/components/layout/ViewToggle'
import { KanbanBoard, type KanbanColumnData } from './KanbanBoard'
import { ListView } from './ListView'
import type { KanbanCardData } from './KanbanCard'

const initialStatusTabs: StatusTab[] = [
  { id: 'all', label: 'All', count: 0 },
  { id: 'published', label: 'Published', count: 0 },
  { id: 'draft', label: 'Draft', count: 0 },
]

const initialColumns: KanbanColumnData[] = [
  { id: 'draft', title: 'Draft', cards: [] },
  { id: 'review', title: 'In Review', cards: [] },
  { id: 'published', title: 'Published', cards: [] },
]

export function GuidesContent() {
  const [viewMode, setViewMode] = useState<ViewMode>('kanban')
  const [activeTab, setActiveTab] = useState('all')
  const [searchValue, setSearchValue] = useState('')
  const [statusTabs] = useState(initialStatusTabs)
  const [columns, setColumns] = useState(initialColumns)
  const [items, setItems] = useState<KanbanCardData[]>([])

  const allItems: KanbanCardData[] =
    viewMode === 'list'
      ? items
      : columns.flatMap((column) => column.cards)

  const filteredItems = allItems.filter((item) => {
    const matchesSearch =
      searchValue === '' ||
      item.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchValue.toLowerCase())
    const matchesTab = activeTab === 'all' || item.tags?.includes(activeTab)
    return matchesSearch && matchesTab
  })

  return (
    <>
      <Breadcrumbs items={[{ label: 'Guides' }]} />
      <PageHeader
        title="Guides"
        description="Manage your guides and documentation"
        stats={[
          { label: 'Total Guides', value: items.length.toString() },
          { label: 'Published', value: '0' },
          { label: 'Draft', value: '0' },
        ]}
      />
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 overflow-x-auto">
          <StatusTabs
            tabs={statusTabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
        <div className="flex-shrink-0">
          <ViewToggle viewMode={viewMode} onViewModeChange={setViewMode} />
        </div>
      </div>
      <ActionBar
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        actionButton={{ label: 'New Guide', onClick: () => {} }}
      />
      {viewMode === 'kanban' ? (
        <KanbanBoard
          columns={columns.map((col) => ({
            ...col,
            cards: filteredItems.filter((item) =>
              col.cards.some((c) => c.id === item.id)
            ),
          }))}
        />
      ) : (
        <ListView items={filteredItems} />
      )}
    </>
  )
}

