'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/16/solid'
import { KanbanColumn, type KanbanColumnData } from './KanbanColumn'

export function KanbanBoard({ columns }: { columns: KanbanColumnData[] }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(false)

  const checkScrollPosition = () => {
    const container = scrollContainerRef.current
    if (!container) return

    const { scrollLeft, scrollWidth, clientWidth } = container
    setShowLeftArrow(scrollLeft > 0)
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 1)
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    // Check initial scroll position
    checkScrollPosition()

    // Listen for scroll events
    container.addEventListener('scroll', checkScrollPosition)
    
    // Listen for resize events (columns might change)
    const resizeObserver = new ResizeObserver(checkScrollPosition)
    resizeObserver.observe(container)

    return () => {
      container.removeEventListener('scroll', checkScrollPosition)
      resizeObserver.disconnect()
    }
  }, [columns])

  const scrollLeft = () => {
    const container = scrollContainerRef.current
    if (!container) return
    container.scrollBy({ left: -300, behavior: 'smooth' })
  }

  const scrollRight = () => {
    const container = scrollContainerRef.current
    if (!container) return
    container.scrollBy({ left: 300, behavior: 'smooth' })
  }

  return (
    <div className="relative -mx-4 px-4 sm:mx-0 sm:px-0">
      {showLeftArrow && (
        <button
          onClick={scrollLeft}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-1.5 shadow-lg ring-1 ring-black/5 hover:bg-gray-50 transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeftIcon className="h-4 w-4 text-gray-700" />
        </button>
      )}
      <div
        ref={scrollContainerRef}
        className="overflow-x-auto pb-4 hide-scrollbar"
        style={{ 
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <div className="flex gap-4 min-w-max">
          {columns.map((column) => (
            <KanbanColumn key={column.id} column={column} />
          ))}
        </div>
      </div>
      {showRightArrow && (
        <button
          onClick={scrollRight}
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-1.5 shadow-lg ring-1 ring-black/5 hover:bg-gray-50 transition-colors"
          aria-label="Scroll right"
        >
          <ChevronRightIcon className="h-4 w-4 text-gray-700" />
        </button>
      )}
    </div>
  )
}

