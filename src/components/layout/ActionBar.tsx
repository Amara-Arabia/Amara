'use client'

import { Button } from '@/components/button'
import { Input } from '@headlessui/react'
import { MagnifyingGlassIcon } from '@heroicons/react/16/solid'
import { clsx } from 'clsx'

export function ActionBar({
  searchValue,
  onSearchChange,
  actionButton,
}: {
  searchValue: string
  onSearchChange: (value: string) => void
  actionButton?: {
    label: string
    onClick: () => void
  }
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex-1 max-w-md">
        <div className="relative">
          <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input
            type="search"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search..."
            className={clsx(
              'block w-full rounded-lg border border-transparent shadow-sm ring-1 ring-black/10',
              'pl-10 pr-3 py-2 text-sm/6',
              'data-focus:outline-2 data-focus:-outline-offset-1 data-focus:outline-black'
            )}
          />
        </div>
      </div>
      {actionButton && (
        <Button onClick={actionButton.onClick}>{actionButton.label}</Button>
      )}
    </div>
  )
}

