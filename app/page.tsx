import { Briefcase } from "lucide-react"
import Link from "next/link"
import { redirect } from "next/navigation"

import { buttonVariants } from "@/components/ui/button"
import { getSession } from "@/lib/session"
import { cn } from "@/lib/utils"

export default async function Home() {
  const session = await getSession()
  if (session) redirect("/dashboard")

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
        <Briefcase className="size-7" />
      </div>
      <div className="max-w-xl space-y-3">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Track every job application in one place
        </h1>
        <p className="text-lg text-muted-foreground">
          Log your applications, move them across a Kanban board and see how
          your job search is going.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/signup" className={cn(buttonVariants({ size: "lg" }))}>
          Create an account
        </Link>
        <Link
          href="/login"
          className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
        >
          Log in
        </Link>
      </div>
    </main>
  )
}