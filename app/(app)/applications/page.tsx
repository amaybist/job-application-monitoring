import { Download } from "lucide-react"

import { AddApplicationButton } from "@/components/add-application-button"
import { ApplicationsList } from "@/components/applications-list"
import { PageHeader } from "@/components/page-header"
import { buttonVariants } from "@/components/ui/button"
import { getApplications } from "@/lib/queries"
import { getUserId } from "@/lib/session"
import { cn } from "@/lib/utils"

export const dynamic = "force-dynamic"
export const metadata = { title: "Applications" }

export default async function ApplicationsPage() {
  const userId = await getUserId()
  const applications = await getApplications(userId)

  return (
    <div>
      <PageHeader
        title="Applications"
        description="Every job you have applied for, in one place."
      >
        <a
          href="/api/export"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          <Download className="size-4" />
          Export CSV
        </a>
        <AddApplicationButton />
      </PageHeader>

      <ApplicationsList applications={applications} />
    </div>
  )
}