import { and, count, desc, eq, gte, isNotNull } from "drizzle-orm"

import { db } from "@/db"
import { application } from "@/db/schema"
import { STATUSES, type Status } from "@/lib/constants"

export async function getApplications(userId: string) {
  return db
    .select()
    .from(application)
    .where(eq(application.userId, userId))
    .orderBy(desc(application.createdAt))
}

export async function getRecentApplications(userId: string, limit = 5) {
  return db
    .select()
    .from(application)
    .where(eq(application.userId, userId))
    .orderBy(desc(application.createdAt))
    .limit(limit)
}

// How many applications are in each status. This is the GROUP BY query.
export async function getStatusCounts(userId: string) {
  const rows = await db
    .select({ status: application.status, total: count() })
    .from(application)
    .where(eq(application.userId, userId))
    .groupBy(application.status)

  // GROUP BY only returns statuses that have rows, so start every status at 0.
  const counts = Object.fromEntries(
    STATUSES.map((s) => [s, 0])
  ) as Record<Status, number>

  for (const row of rows) {
    counts[row.status] = row.total
  }
  return counts
}

// The Monday of the week that contains this date (all in UTC, so time zones can't shift it).
function mondayOf(date: Date) {
  const d = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  )
  const daysSinceMonday = (d.getUTCDay() + 6) % 7
  d.setUTCDate(d.getUTCDate() - daysSinceMonday)
  return d
}

function isoDate(d: Date) {
  return d.toISOString().slice(0, 10)
}

// Applications per week for the last N weeks, including weeks with 0.
export async function getWeeklyCounts(userId: string, weeks = 8) {
  const thisMonday = mondayOf(new Date())

  const starts: Date[] = []
  for (let i = weeks - 1; i >= 0; i--) {
    const d = new Date(thisMonday)
    d.setUTCDate(d.getUTCDate() - i * 7)
    starts.push(d)
  }

  const rows = await db
    .select({ appliedOn: application.appliedOn })
    .from(application)
    .where(
      and(
        eq(application.userId, userId),
        isNotNull(application.appliedOn),
        gte(application.appliedOn, isoDate(starts[0]))
      )
    )

  const totals = new Map<string, number>(starts.map((d) => [isoDate(d), 0]))
  for (const row of rows) {
    if (!row.appliedOn) continue
    const key = isoDate(mondayOf(new Date(row.appliedOn + "T00:00:00Z")))
    if (totals.has(key)) totals.set(key, (totals.get(key) ?? 0) + 1)
  }

  return starts.map((d) => ({
    week: d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }),
    total: totals.get(isoDate(d)) ?? 0,
  }))
}