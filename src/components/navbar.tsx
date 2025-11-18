'use client'

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from '@headlessui/react'
import { Bars2Icon, ChevronDownIcon } from '@heroicons/react/24/solid'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link } from './link'
import { Logo } from './logo'
import { PlusGrid, PlusGridItem, PlusGridRow } from './plus-grid'

type MobileLink = {
  href: string
  label: string
  isHeader?: boolean
  isSubItem?: boolean
}

const navigationItems = [
  
  { href: '/company', label: 'Services' },
  { href: '/#pricing', label: 'Fees' },
  { href: '/company#about', label: 'About Us' },
  { href: '/blog', label: 'Learn More' },
  { 
    label: 'Resources',
    dropdown: [
      { href: '/resources', label: 'All Resources' },
      { href: '/setup-guide', label: 'Guides' },
      { href: '/faq', label: 'FAQ' },
    ]
  },
  { href: '/articles', label: 'Research' },
  
]

function DesktopNav({ isLocalhost }: { isLocalhost: boolean }) {
  return (
    <nav className="relative hidden lg:flex">
      {navigationItems.map((item) => (
        <PlusGridItem key={item.label} className="relative flex">
          {item.dropdown ? (
            <Menu>
              <MenuButton className="flex items-center gap-1 px-4 py-3 text-base font-medium text-gray-950 bg-blend-multiply data-hover:bg-black/2.5 data-open:bg-black/2.5">
                {item.label}
                <ChevronDownIcon className="size-4 fill-gray-950/60" />
              </MenuButton>
              <MenuItems
                anchor="bottom start"
                className="min-w-64 origin-top-left rounded-lg bg-white p-1 shadow-lg ring-1 ring-black/5 [--anchor-gap:8px] [--anchor-offset:0px] [--anchor-padding:16px] focus:outline-none"
              >
                {item.dropdown.map((dropdownItem) => (
                  <MenuItem key={dropdownItem.href}>
                    <Link
                      href={dropdownItem.href}
                      className="block rounded-md px-4 py-2 text-sm font-medium text-gray-950 data-focus:bg-gray-50"
                    >
                      {dropdownItem.label}
                    </Link>
                  </MenuItem>
                ))}
              </MenuItems>
            </Menu>
          ) : (
            <Link
              href={item.href!}
              className="flex items-center px-4 py-3 text-base font-medium text-gray-950 bg-blend-multiply data-hover:bg-black/2.5"
            >
              {item.label}
            </Link>
          )}
        </PlusGridItem>
      ))}
      {isLocalhost && (
        <PlusGridItem className="relative flex">
          <Link
            href="/studio"
            className="flex items-center px-4 py-3 text-base font-medium text-gray-950 bg-blend-multiply data-hover:bg-black/2.5"
          >
            Studio
          </Link>
        </PlusGridItem>
      )}
    </nav>
  )
}

function MobileNavButton() {
  return (
    <DisclosureButton
      className="flex size-12 items-center justify-center self-center rounded-lg data-hover:bg-black/5 lg:hidden"
      aria-label="Open Amara navigation menu"
    >
      <Bars2Icon className="size-6" />
    </DisclosureButton>
  )
}

function MobileNav({ isLocalhost }: { isLocalhost: boolean }) {
  const allLinks: MobileLink[] = navigationItems.flatMap((item) => {
    if (item.dropdown) {
      return [
        { href: '#', label: item.label, isHeader: true },
        ...item.dropdown.map((dropdownItem) => ({ ...dropdownItem, isSubItem: true })),
      ]
    }
    return [{ href: item.href!, label: item.label }]
  })

  if (isLocalhost) {
    allLinks.push({ href: '/studio', label: 'Studio' })
  }

  return (
    <DisclosurePanel className="lg:hidden">
      <div className="flex flex-col gap-3 py-4">
        {allLinks.map((link, linkIndex) => (
          <motion.div
            initial={{ opacity: 0, rotateX: -90 }}
            animate={{ opacity: 1, rotateX: 0 }}
            transition={{
              duration: 0.15,
              ease: 'easeInOut',
              rotateX: { duration: 0.3, delay: linkIndex * 0.05 },
            }}
            key={`${link.href}-${link.label}`}
          >
            {link.isHeader ? (
              <div className="text-sm font-semibold text-gray-950/75 uppercase tracking-wider">
                {link.label}
              </div>
            ) : (
              <Link 
                href={link.href} 
                className={`text-base font-medium text-gray-950 ${
                  link.isSubItem ? 'ml-4 text-gray-950/75' : ''
                }`}
              >
                {link.label}
              </Link>
            )}
          </motion.div>
        ))}
      </div>
      <div className="absolute left-1/2 w-screen -translate-x-1/2">
        <div className="absolute inset-x-0 top-0 border-t border-black/5" />
        <div className="absolute inset-x-0 top-2 border-t border-black/5" />
      </div>
    </DisclosurePanel>
  )
}

export function Navbar({ banner }: { banner?: React.ReactNode }) {
  const [isLocalhost, setIsLocalhost] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const host = window.location.hostname
      setIsLocalhost(host === 'localhost' || host === '127.0.0.1')
    }
  }, [])

  return (
    <Disclosure as="header" className="pt-12 sm:pt-16">
      <PlusGrid>
        <PlusGridRow className="relative flex justify-between">
          <div className="relative flex gap-6">
            <PlusGridItem className="py-3">
              <Link href="/" title="Amara - Home">
                <Logo className="h-24 W-auto" showLabel={false} />
              </Link>
            </PlusGridItem>
            {banner && (
              <div className="relative hidden items-center py-3 lg:flex">
                {banner}
              </div>
            )}
          </div>
          <DesktopNav isLocalhost={isLocalhost} />
          <MobileNavButton />
        </PlusGridRow>
      </PlusGrid>
      <MobileNav isLocalhost={isLocalhost} />
    </Disclosure>
  )
}
