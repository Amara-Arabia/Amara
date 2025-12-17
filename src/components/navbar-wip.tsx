'use client'

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'
import { Bars2Icon } from '@heroicons/react/24/solid'
import { motion } from 'framer-motion'
import { Button } from './button'
import { Link } from './link'
import { Logo } from './logo'
import { PlusGrid, PlusGridItem, PlusGridRow } from './plus-grid'

type MobileLink = {
  href: string
  label: string
  isHeader?: boolean
  isSubItem?: boolean
}

type NavigationItem = {
  href: string
  label: string
}

const navigationItems: NavigationItem[] = [
  
]

function DesktopNav() {
  return (
    <nav className="relative hidden lg:flex">
      {navigationItems.map((item) => (
        <PlusGridItem key={item.label} className="relative flex">
          <Link
            href={item.href!}
            className="flex items-center px-4 py-3 text-base font-medium text-gray-950 bg-blend-multiply data-hover:bg-black/2.5"
          >
            {item.label}
          </Link>
        </PlusGridItem>
      ))}
      <PlusGridItem className="relative flex items-center">
        <Button 
          href="https://calendar.app.google/FZYeizGZVpkj3fdGA" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          Book an Intro Call
        </Button>
      </PlusGridItem>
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

function MobileNav() {
  const allLinks: MobileLink[] = navigationItems.map((item) => ({
    href: item.href!,
    label: item.label,
  }))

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
        <motion.div
          initial={{ opacity: 0, rotateX: -90 }}
          animate={{ opacity: 1, rotateX: 0 }}
          transition={{
            duration: 0.15,
            ease: 'easeInOut',
            rotateX: { duration: 0.3, delay: allLinks.length * 0.05 },
          }}
        >
          <Button 
            href="https://calendar.app.google/FZYeizGZVpkj3fdGA" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            Book an Intro Call
          </Button>
        </motion.div>
      </div>
      <div className="absolute left-1/2 w-screen -translate-x-1/2">
        <div className="absolute inset-x-0 top-0 border-t border-black/5" />
        <div className="absolute inset-x-0 top-2 border-t border-black/5" />
      </div>
    </DisclosurePanel>
  )
}

export function Navbar({ banner }: { banner?: React.ReactNode }) {
  return (
    <Disclosure as="header" className="py-4 sm:py-6 lg:py-8">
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
          <DesktopNav />
          <MobileNavButton />
        </PlusGridRow>
      </PlusGrid>
      <MobileNav />
    </Disclosure>
  )
}
