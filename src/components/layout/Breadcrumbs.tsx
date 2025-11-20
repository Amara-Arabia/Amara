import { Link } from '@/components/link'
import { ChevronRightIcon } from '@heroicons/react/16/solid'
import { clsx } from 'clsx'

type BreadcrumbItem = {
  label: string
  href?: string
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-600">
      <Link href="/dashboard" className="hover:text-gray-950">
        Dashboard
      </Link>
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          <ChevronRightIcon className="h-4 w-4" />
          {item.href ? (
            <Link href={item.href} className="hover:text-gray-950">
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-950 font-medium">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  )
}

