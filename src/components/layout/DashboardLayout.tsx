import { DashboardNav } from './DashboardNav'
import { GradientPearl } from '@/components/gradient'

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <GradientPearl className="fixed inset-0 -z-10 opacity-50" />
      <DashboardNav />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
    </div>
  )
}

