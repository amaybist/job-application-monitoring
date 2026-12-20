import { Briefcase, CalendarCheck, Gift, TrendingUp } from "lucide-react"

import { AddApplicationButton } from "@/components/add-application-button"
import { PageHeader } from "@/components/page-header"
import { StatCard } from "@/components/stat-card"
import { StatusBadge } from "@/components/status-badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getApplications } from "@/lib/queries"
import { getUserId } from "@/lib/session"

export const dynamic = "force-dynamic"

export default async function DashboardPage() {
  const userId = await getUserId()
  const applications = await getApplications(userId)
  const applied = applications.filter((a) => a.status !== "wishlist")
  const interviews = applications.filter((a) => a.status === "interview").length
  const offers = applications.filter((a) => a.status === "offer").length
  const rejected = applications.filter((a) => a.status === "rejected").length

  const responses = interviews + offers + rejected
  const responseRate =
    applied.length === 0
      ? "—"
      : Math.round((responses / applied.length) * 100) + "%"

  const recent = [...applications]
    .filter((a) => a.appliedOn)
    .sort((a, b) => (b.appliedOn ?? "").localeCompare(a.appliedOn ?? ""))
    .slice(0, 5)

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="A summary of your job search."
      >
        <AddApplicationButton />
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total applied"
          value={applied.length}
          hint="Excluding wishlist"
          icon={Briefcase}
        />
        <StatCard
          title="Interviews"
          value={interviews}
          hint="Currently in progress"
          icon={CalendarCheck}
        />
        <StatCard
          title="Offers"
          value={offers}
          hint="Waiting for your reply"
          icon={Gift}
        />
        <StatCard
          title="Response rate"
          value={responseRate}
          hint="Interview, offer or rejected"
          icon={TrendingUp}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Applications per week</CardTitle>
            <CardDescription>The real chart is built in Phase 5.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
              Chart goes here
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent applications</CardTitle>
            <CardDescription>Your latest five.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {recent.map((app) => (
                <li
                  key={app.id}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{app.company}</p>
                    <p className="truncate text-sm text-muted-foreground">
                      {app.role}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}