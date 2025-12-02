'use client'

import { useState } from 'react'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatusTabs, type StatusTab } from '@/components/layout/StatusTabs'
import { ActionBar } from '@/components/layout/ActionBar'
import { ViewToggle, type ViewMode } from '@/components/layout/ViewToggle'
import { KanbanBoard } from './KanbanBoard'
import { type KanbanColumnData } from './KanbanColumn'
import { ListView } from './ListView'
import type { KanbanCardData } from './KanbanCard'
import { categories } from './categories'

const initialStatusTabs: StatusTab[] = [
  { id: 'all', label: 'All', count: 0 },
  { id: 'draft', label: 'Draft', count: 0 },
  { id: 'active', label: 'Active', count: 0 },
  { id: 'archived', label: 'Archived', count: 0 },
]

const initialColumns: KanbanColumnData[] = categories.map((category) => ({
  id: category.code.toLowerCase(),
  title: category.name,
  cards: [],
}))

export function TemplatesContent() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [activeTab, setActiveTab] = useState('all')
  const [searchValue, setSearchValue] = useState('')
  const [statusTabs] = useState(initialStatusTabs)
  const [items, setItems] = useState<KanbanCardData[]>([])

  // Filter items based on search and active tab
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      searchValue === '' ||
      item.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchValue.toLowerCase())
    const matchesTab = activeTab === 'all' || item.tags?.includes(activeTab)
    return matchesSearch && matchesTab
  })

  // Group filtered items by category for grid view
  const categoryColumns: KanbanColumnData[] = initialColumns.map((column) => ({
    ...column,
    cards: filteredItems.filter((item) => item.category?.toUpperCase() === column.id.toUpperCase()),
  }))

  return (
    <>
      <Breadcrumbs items={[{ label: 'Templates' }]} />
      <PageHeader
        title="Templates"
        description="Manage your document templates"
        stats={[
          { label: 'Total Templates', value: items.length.toString() },
          { label: 'Active', value: '0' },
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
          <ViewToggle viewMode={viewMode} onViewModeChange={setViewMode} viewType="grid" />
        </div>
      </div>
      <ActionBar
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        actionButton={{ label: 'New Template', onClick: () => {} }}
      />
      {viewMode === 'grid' ? (
        <KanbanBoard columns={categoryColumns} />
      ) : (
        <ListView items={filteredItems} />
      )}
    </>
  )
}

