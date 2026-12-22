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
import { WeeklyChart } from "@/components/weekly-chart"
import { STATUSES } from "@/lib/constants"
import {
  getRecentApplications,
  getStatusCounts,
  getWeeklyCounts,
} from "@/lib/queries"
import { getUserId } from "@/lib/session"

export const metadata = { title: "Dashboard" }

export const dynamic = "force-dynamic"

export default async function DashboardPage() {
  const userId = await getUserId()

  const [counts, weekly, recent] = await Promise.all([
    getStatusCounts(userId),
    getWeeklyCounts(userId),
    getRecentApplications(userId, 5),
  ])

  const total = STATUSES.reduce((sum, s) => sum + counts[s], 0)
  const applied = total - counts.wishlist
  const responses = counts.interview + counts.offer + counts.rejected
  const responseRate =
    applied === 0 ? "—" : Math.round((responses / applied) * 100) + "%"
  const hasWeekly = weekly.some((w) => w.total > 0)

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
          value={applied}
          hint="Excluding wishlist"
          icon={Briefcase}
        />
        <StatCard
          title="Interviews"
          value={counts.interview}
          hint="Currently in progress"
          icon={CalendarCheck}
        />
        <StatCard
          title="Offers"
          value={counts.offer}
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
            <CardDescription>The last 8 weeks, by date applied.</CardDescription>
          </CardHeader>
          <CardContent>
            {hasWeekly ? (
              <WeeklyChart data={weekly} />
            ) : (
              <div className="flex h-56 items-center justify-center rounded-md border border-dashed px-4 text-center text-sm text-muted-foreground">
                Add applications with a date applied to see your weekly
                activity.
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent applications</CardTitle>
            <CardDescription>The last five you added.</CardDescription>
          </CardHeader>
          <CardContent>
            {recent.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Nothing here yet. Click Add application to start.
              </p>
            ) : (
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
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Applications by status</CardTitle>
          <CardDescription>Where everything stands right now.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {STATUSES.map((status) => {
            const value = counts[status]
            const percent = total === 0 ? 0 : Math.round((value / total) * 100)

            return (
              <div key={status} className="flex items-center gap-3">
                <div className="w-24 shrink-0">
                  <StatusBadge status={status} />
                </div>
                <div className="h-2 flex-1 rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: percent + "%" }}
                  />
                </div>
                <span className="w-8 shrink-0 text-right text-sm tabular-nums">
                  {value}
                </span>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}