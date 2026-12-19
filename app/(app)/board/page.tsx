import { AddApplicationButton } from "@/components/add-application-button"
import { ApplicationCard } from "@/components/application-card"
import { PageHeader } from "@/components/page-header"
import { STATUSES, STATUS_LABELS } from "@/lib/constants"
import { mockApplications } from "@/lib/mock-data"

export default function BoardPage() {
  return (
    <div>
      <PageHeader
        title="Board"
        description="See where every application stands."
      >
        <AddApplicationButton />
      </PageHeader>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {STATUSES.map((status) => {
          const items = mockApplications.filter((a) => a.status === status)

          return (
            <section
              key={status}
              className="w-72 shrink-0 rounded-lg bg-muted/50 p-3"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <h2 className="text-sm font-semibold">
                  {STATUS_LABELS[status]}
                </h2>
                <span className="text-sm text-muted-foreground">
                  {items.length}
                </span>
              </div>

              <div className="space-y-3">
                {items.map((app) => (
                  <ApplicationCard key={app.id} application={app} />
                ))}
                {items.length === 0 && (
                  <p className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">
                    Nothing here yet
                  </p>
                )}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}