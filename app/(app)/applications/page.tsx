import { AddApplicationButton } from "@/components/add-application-button"
import { ApplicationsList } from "@/components/applications-list"
import { PageHeader } from "@/components/page-header"
import { mockApplications } from "@/lib/mock-data"

export default function ApplicationsPage() {
  return (
    <div>
      <PageHeader
        title="Applications"
        description="Every job you have applied for, in one place."
      >
        <AddApplicationButton />
      </PageHeader>

      <ApplicationsList applications={mockApplications} />
    </div>
  )
}