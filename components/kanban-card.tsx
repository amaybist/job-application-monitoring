"use client"

import { useDraggable } from "@dnd-kit/core"
import { MoreHorizontal, Pencil } from "lucide-react"

import { ApplicationCard } from "@/components/application-card"
import { buttonVariants } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { STATUSES, STATUS_LABELS, type Status } from "@/lib/constants"
import type { Application } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

type KanbanCardProps = {
  application: Application
  dimmed?: boolean
  onEdit: (application: Application) => void
  onMove: (id: string, status: Status) => void
}

export function KanbanCard({
  application,
  dimmed,
  onEdit,
  onMove,
}: KanbanCardProps) {
  const { setNodeRef, listeners } = useDraggable({ id: application.id })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      className={cn(
        "relative cursor-grab touch-manipulation active:cursor-grabbing",
        dimmed && "opacity-40"
      )}
    >
      <ApplicationCard application={application} />

      <div
        className="absolute right-2 top-2"
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
      >
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={"Actions for " + application.company}
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "size-7"
            )}
          >
            <MoreHorizontal className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(application)}>
              <Pencil className="size-4" /> Edit
            </DropdownMenuItem>
            {STATUSES.filter((s) => s !== application.status).map((s) => (
              <DropdownMenuItem key={s} onClick={() => onMove(application.id, s)}>
                Move to {STATUS_LABELS[s]}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}