import { AddApplicationButton } from "@/components/add-application-button"
import { ApplicationsList } from "@/components/applications-list"
import { PageHeader } from "@/components/page-header"
import { getApplications } from "@/lib/queries"
import { getUserId } from "@/lib/session"

export const dynamic = "force-dynamic"

export default async function ApplicationsPage() {
  const userId = await getUserId()
  const applications = await getApplications(userId)

  return (
    <div>
      <PageHeader
        title="Applications"
        description="Every job you have applied for, in one place."
      >
        <AddApplicationButton />
      </PageHeader>

      <ApplicationsList applications={applications} />
    </div>
  )
}