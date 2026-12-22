import { AddApplicationButton } from "@/components/add-application-button"
import { KanbanBoard } from "@/components/kanban-board"
import { PageHeader } from "@/components/page-header"
import { getApplications } from "@/lib/queries"
import { getUserId } from "@/lib/session"

export const metadata = { title: "Board" }

export const dynamic = "force-dynamic"

export default async function BoardPage() {
  const userId = await getUserId()
  const applications = await getApplications(userId)

  return (
    <div>
      <PageHeader
        title="Board"
        description="Drag a card to a new column to update its status."
      >
        <AddApplicationButton />
      </PageHeader>

      <KanbanBoard initial={applications} />
    </div>
  )
}