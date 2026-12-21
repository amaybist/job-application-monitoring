"use client"

import { useState } from "react"
import { ExternalLink, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { UserMenu } from "@/components/user-menu"
import { ApplicationForm } from "@/components/application-form"
import { DeleteApplicationDialog } from "@/components/delete-application-dialog"
import { StatusBadge } from "@/components/status-badge"
import { buttonVariants } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Application } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

function formatDate(date: string | null) {
  if (!date) return "—"
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

type ApplicationsTableProps = {
  applications: Application[]
  emptyTitle?: string
  emptyDescription?: string
}

export function ApplicationsTable({
  applications,
  emptyTitle = "No applications yet",
  emptyDescription = "Click Add application to track your first job.",
}: ApplicationsTableProps) {
  const [editing, setEditing] = useState<Application | null>(null)
  const [deleting, setDeleting] = useState<Application | null>(null)

  if (applications.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-10 text-center">
        <p className="font-medium">{emptyTitle}</p>
        <p className="text-sm text-muted-foreground">{emptyDescription}</p>
      </div>
    )
  }

  return (
    <>
      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Applied</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {applications.map((app) => (
              <TableRow key={app.id}>
                <TableCell>
                  <div className="flex items-center gap-2 font-medium">
                    {app.company}
                    {app.jobUrl && (
                      <a
                        href={app.jobUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={"Open job link for " + app.company}
                      >
                        <ExternalLink className="size-3.5 text-muted-foreground" />
                      </a>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground">{app.role}</div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={app.status} />
                </TableCell>
                <TableCell>{app.location ?? "—"}</TableCell>
                <TableCell>{formatDate(app.appliedOn)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label={"Actions for " + app.company}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "icon" })
                      )}
                    >
                      <MoreHorizontal className="size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setEditing(app)}>
                        <Pencil className="size-4" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive focus:text-destructive"
                        onClick={() => setDeleting(app)}
                      >
                        <Trash2 className="size-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {editing && (
        <ApplicationForm
          key={editing.id}
          open
          onOpenChange={(open) => {
            if (!open) setEditing(null)
          }}
          application={editing}
        />
      )}

      {deleting && (
        <DeleteApplicationDialog
          application={deleting}
          onClose={() => setDeleting(null)}
        />
      )}
    </>
  )
}