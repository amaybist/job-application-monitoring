import { MapPin } from "lucide-react"
import { UserMenu } from "@/components/user-menu"
import { Card } from "@/components/ui/card"
import type { Application } from "@/lib/mock-data"

export function ApplicationCard({
  application,
}: {
  application: Application
}) {
  return (
    <Card className="gap-1 p-4">
      <p className="font-medium">{application.company}</p>
      <p className="text-sm text-muted-foreground">{application.role}</p>
      {application.location && (
        <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3" />
          {application.location}
        </p>
      )}
    </Card>
  )
}