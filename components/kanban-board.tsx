"use client"

import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { ApplicationCard } from "@/components/application-card"
import { ApplicationForm } from "@/components/application-form"
import { KanbanColumn } from "@/components/kanban-column"
import { updateApplicationStatus } from "@/lib/actions"
import { STATUSES, type Status } from "@/lib/constants"
import type { Application } from "@/lib/mock-data"

export function KanbanBoard({ initial }: { initial: Application[] }) {
  const [items, setItems] = useState(initial)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [editing, setEditing] = useState<Application | null>(null)

  // When the server sends fresh rows (after a save), use them.
  useEffect(() => {
    setItems(initial)
  }, [initial])

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 8 },
    })
  )

  async function moveApplication(id: string, newStatus: Status) {
    const current = items.find((a) => a.id === id)
    if (!current || current.status === newStatus) return

    const oldStatus = current.status

    // 1. Move the card on screen straight away.
    setItems((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
    )

    // 2. Save it. If that fails, put the card back.
    try {
      const result = await updateApplicationStatus(id, newStatus)
      if (!result.success) throw new Error(result.message)
    } catch {
      setItems((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: oldStatus } : a))
      )
      toast.error("Could not move the card. It was put back.")
    }
  }

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id))
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveId(null)

    const { active, over } = event
    if (!over) return

    const target = String(over.id)
    if (!(STATUSES as readonly string[]).includes(target)) return

    void moveApplication(String(active.id), target as Status)
  }

  const activeApplication = items.find((a) => a.id === activeId) ?? null

  return (
    <>
      <DndContext
        id="kanban-board"
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STATUSES.map((status) => (
            <KanbanColumn
              key={status}
              status={status}
              applications={items.filter((a) => a.status === status)}
              activeId={activeId}
              onEdit={setEditing}
              onMove={moveApplication}
            />
          ))}
        </div>

        <DragOverlay>
          {activeApplication ? (
            <div className="rotate-2 cursor-grabbing shadow-lg">
              <ApplicationCard application={activeApplication} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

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
    </>
  )
}