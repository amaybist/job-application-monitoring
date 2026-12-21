"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { UserMenu } from "@/components/user-menu"
import { ApplicationsTable } from "@/components/applications-table"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { STATUSES, STATUS_LABELS } from "@/lib/constants"
import type { Application } from "@/lib/mock-data"

export function ApplicationsList({
  applications,
}: {
  applications: Application[]
}) {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")

  const filtered = applications.filter((app) => {
    const text = (app.company + " " + app.role).toLowerCase()
    const matchesQuery = text.includes(query.trim().toLowerCase())
    const matchesStatus = status === "all" || app.status === status
    return matchesQuery && matchesStatus
  })

  const statusItems = [
    { value: "all", label: "All statuses" },
    ...STATUSES.map((s) => ({ value: s, label: STATUS_LABELS[s] })),
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company or role..."
            aria-label="Search applications"
            className="pl-9"
          />
        </div>

        <Select
          items={statusItems}
          value={status}
          onValueChange={(value) => setStatus(value ?? "all")}
        >
          <SelectTrigger className="w-full sm:w-48" aria-label="Filter by status">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            {statusItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {applications.length}
      </p>

            <ApplicationsTable
        applications={filtered}
        emptyTitle={
          applications.length === 0 ? "No applications yet" : "No matches found"
        }
        emptyDescription={
          applications.length === 0
            ? "Click Add application to track your first job."
            : "Try a different search or status filter."
        }
      />
    </div>
  )
}