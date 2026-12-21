"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { UserMenu } from "@/components/user-menu"
import { ApplicationForm } from "@/components/application-form"
import { Button } from "@/components/ui/button"

export function AddApplicationButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="size-4" />
        Add application
      </Button>
      <ApplicationForm open={open} onOpenChange={setOpen} />
    </>
  )
}