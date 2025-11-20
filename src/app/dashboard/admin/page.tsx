import { requireAdmin } from '@/lib/auth'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { PageHeader } from '@/components/layout/PageHeader'

export default async function AdminPage() {
  // Ensure user is admin
  await requireAdmin()

  return (
    <>
      <Breadcrumbs items={[{ label: 'Admin' }]} />
      <PageHeader
        title="Admin"
        description="Administrative dashboard for managing users and settings"
      />
      <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <p className="text-sm text-gray-600">Admin features coming soon.</p>
      </div>
    </>
  )
}

