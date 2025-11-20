import { KanbanColumn, type KanbanColumnData } from './KanbanColumn'

export function KanbanBoard({ columns }: { columns: KanbanColumnData[] }) {
  return (
    <div className="overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
      <div className="flex gap-4 min-w-max">
        {columns.map((column) => (
          <KanbanColumn key={column.id} column={column} />
        ))}
      </div>
    </div>
  )
}

