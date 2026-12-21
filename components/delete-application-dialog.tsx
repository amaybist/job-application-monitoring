"use client"

import { useTransition } from "react"
import { toast } from "sonner"
import { UserMenu } from "@/components/user-menu"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { deleteApplication } from "@/lib/actions"
import type { Application } from "@/lib/mock-data"

type DeleteApplicationDialogProps = {
  application: Application
  onClose: () => void
}

export function DeleteApplicationDialog({
  application,
  onClose,
}: DeleteApplicationDialogProps) {
  const [pending, startTransition] = useTransition()

  function handleDelete() {
    startTransition(async () => {
      try {
        const result = await deleteApplication(application.id)
        if (result.success) {
          toast.success("Application deleted")
          onClose()
        } else {
          toast.error(result.message ?? "Could not delete the application")
        }
      } catch {
        toast.error("Something went wrong. Please try again.")
      }
    })
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !pending) onClose()
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete this application?</DialogTitle>
          <DialogDescription>
            {application.company} ({application.role}) will be deleted
            permanently. This cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={pending}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={pending}
          >
            {pending ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}