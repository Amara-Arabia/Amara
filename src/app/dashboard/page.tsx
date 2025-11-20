import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { PageHeader } from '@/components/layout/PageHeader'

export default function DashboardPage() {
  return (
    <>
      <Breadcrumbs items={[]} />
      <PageHeader
        title="Dashboard"
        description="Welcome to your Amara dashboard"
        stats={[
          { label: 'Total Templates', value: '0' },
          { label: 'Active Guides', value: '0' },
          { label: 'Proposals', value: '0' },
        ]}
      />
      <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <p className="text-sm text-gray-600">
          Get started by navigating to Templates, Guides, or Proposals from the top navigation.
        </p>
      </div>
    </>
  )
}

