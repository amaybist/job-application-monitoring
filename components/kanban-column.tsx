"use client"

import { useDroppable } from "@dnd-kit/core"

import { KanbanCard } from "@/components/kanban-card"
import { STATUS_LABELS, type Status } from "@/lib/constants"
import type { Application } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

type KanbanColumnProps = {
  status: Status
  applications: Application[]
  activeId: string | null
  onEdit: (application: Application) => void
  onMove: (id: string, status: Status) => void
}

export function KanbanColumn({
  status,
  applications,
  activeId,
  onEdit,
  onMove,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status })

  return (
    <section
      ref={setNodeRef}
      className={cn(
        "min-h-48 w-72 shrink-0 rounded-lg bg-muted/50 p-3 transition-colors",
        isOver && "bg-primary/10 ring-2 ring-primary/40"
      )}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <h2 className="text-sm font-semibold">{STATUS_LABELS[status]}</h2>
        <span className="text-sm text-muted-foreground">
          {applications.length}
        </span>
      </div>

      <div className="space-y-3">
        {applications.map((app) => (
          <KanbanCard
            key={app.id}
            application={app}
            dimmed={app.id === activeId}
            onEdit={onEdit}
            onMove={onMove}
          />
        ))}
        {applications.length === 0 && (
          <p className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">
            Drop a card here
          </p>
        )}
      </div>
    </section>
  )
}