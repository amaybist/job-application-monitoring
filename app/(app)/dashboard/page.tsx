import { Briefcase, CalendarCheck, Gift, TrendingUp } from "lucide-react"

import { AddApplicationButton } from "@/components/add-application-button"
import { ApplicationsTable } from "@/components/applications-table"
import { PageHeader } from "@/components/page-header"
import { StatCard } from "@/components/stat-card"
import { mockApplications } from "@/lib/mock-data"

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="A summary of your job search."
      >
        <AddApplicationButton />
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total applied" value={7} hint="Excluding wishlist" icon={Briefcase} />
        <StatCard title="Interviews" value={2} hint="Currently in progress" icon={CalendarCheck} />
        <StatCard title="Offers" value={1} hint="Waiting for your reply" icon={Gift} />
        <StatCard title="Response rate" value="57%" hint="Interview, offer or rejected" icon={TrendingUp} />
      </div>

      <div className="mt-6">
        <ApplicationsTable applications={mockApplications} />
      </div>
    </div>
  )
}