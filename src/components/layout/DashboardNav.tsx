'use client'

import { Link } from '@/components/link'
import { Mark } from '@/components/logo'
import { Button } from '@/components/button'
import { clsx } from 'clsx'
import { usePathname, useRouter } from 'next/navigation'
import {
  QuestionMarkCircleIcon,
  BellIcon,
  ChevronDownIcon,
} from '@heroicons/react/16/solid'
import * as Headless from '@headlessui/react'
import { createClient } from '@/lib/supabase/client'
import { useState, useEffect } from 'react'

const navItems = [
  { name: 'Templates', href: '/dashboard/templates' },
  { name: 'Guides', href: '/dashboard/guides' },
  { name: 'Proposals', href: '/dashboard/proposals' },
  { name: 'Studio', href: '/dashboard/studio' },
]

export function DashboardNav() {
  const pathname = usePathname()
  const router = useRouter()
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUserEmail(user?.email || null)
    })
  }, [supabase.auth])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <nav className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/dashboard" title="Dashboard" className="flex items-center">
              <Mark className="h-8 fill-black" />
            </Link>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={clsx(
                    'text-sm/6 font-medium transition-colors',
                    isActive
                      ? 'text-gray-950'
                      : 'text-gray-600 hover:text-gray-950'
                  )}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>

          {/* Mobile menu button - can be added later if needed */}
          <div className="md:hidden">
            <button
              type="button"
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
              aria-label="Menu"
            >
              {/* Mobile menu icon can be added here */}
            </button>
          </div>

          {/* Right side icons */}
          <div className="flex items-center gap-4">
            {/* Help Icon */}
            <button
              type="button"
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-950 transition-colors"
              aria-label="Help"
            >
              <QuestionMarkCircleIcon className="h-5 w-5" />
            </button>

            {/* Notifications Bell */}
            <button
              type="button"
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-950 transition-colors relative"
              aria-label="Notifications"
            >
              <BellIcon className="h-5 w-5" />
              {/* Notification badge can be added here */}
            </button>

            {/* User Profile Dropdown */}
            <Headless.Menu as="div" className="relative">
              <Headless.MenuButton className="flex items-center gap-2 rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-950 transition-colors">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-xs font-medium text-gray-700">
                  {userEmail ? userEmail.charAt(0).toUpperCase() : 'U'}
                </div>
                <ChevronDownIcon className="h-4 w-4" />
              </Headless.MenuButton>
              <Headless.MenuItems className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
                <div className="p-1">
                  <div className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100">
                    <p className="font-medium">{userEmail || 'User'}</p>
                    <p className="text-xs text-gray-500">{userEmail}</p>
                  </div>
                  <Headless.MenuItem>
                    {({ focus }) => (
                      <button
                        onClick={handleSignOut}
                        className={clsx(
                          'w-full text-left px-4 py-2 text-sm rounded-lg transition-colors',
                          focus
                            ? 'bg-gray-100 text-gray-950'
                            : 'text-gray-700 hover:bg-gray-100'
                        )}
                      >
                        Sign out
                      </button>
                    )}
                  </Headless.MenuItem>
                </div>
              </Headless.MenuItems>
            </Headless.Menu>
          </div>
        </div>
      </div>
    </nav>
  )
}

