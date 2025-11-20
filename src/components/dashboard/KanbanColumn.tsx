import { KanbanCard, type KanbanCardData } from './KanbanCard'

export type KanbanColumnData = {
  id: string
  title: string
  cards: KanbanCardData[]
}

export function KanbanColumn({ column }: { column: KanbanColumnData }) {
  return (
    <div className="flex flex-col w-72 flex-shrink-0">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-950">{column.title}</h2>
        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
          {column.cards.length}
        </span>
      </div>
      <div className="flex-1 overflow-y-auto min-h-[200px] max-h-[calc(100vh-300px)] pr-2">
        {column.cards.map((card) => (
          <KanbanCard key={card.id} card={card} />
        ))}
        {column.cards.length === 0 && (
          <div className="rounded-lg border-2 border-dashed border-gray-200 p-8 text-center">
            <p className="text-xs text-gray-400">No items</p>
          </div>
        )}
      </div>
    </div>
  )
}

