import type { LucideIcon } from "lucide-react"
import { UserMenu } from "@/components/user-menu"
import { Card } from "@/components/ui/card"

type StatCardProps = {
  title: string
  value: string | number
  hint?: string
  icon: LucideIcon
}

export function StatCard({ title, value, hint, icon: Icon }: StatCardProps) {
  return (
    <Card className="gap-0 py-0">
      <div className="space-y-2 p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <Icon className="size-4 text-muted-foreground" />
        </div>
        <div className="text-3xl font-bold tracking-tight">{value}</div>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
    </Card>
  )
}