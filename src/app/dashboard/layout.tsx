import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { requireAuth } from '@/lib/auth'
import { Italiana, Amiri } from 'next/font/google'
import type { Metadata } from 'next'

const italiana = Italiana({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
})

const amiri = Amiri({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-elegante',
})

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Your Amara dashboard',
}

export default async function DashboardLayoutWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  // Ensure user is authenticated
  await requireAuth()

  return (
    <div className={`${italiana.variable} ${amiri.variable}`}>
      <DashboardLayout>{children}</DashboardLayout>
    </div>
  )
}

