"use client"

import { useActionState, useEffect } from "react"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  createApplication,
  updateApplication,
  type FormState,
} from "@/lib/actions"
import { STATUSES, STATUS_LABELS } from "@/lib/constants"
import type { Application } from "@/lib/mock-data"

const initialState: FormState = {}

const statusItems = STATUSES.map((s) => ({
  value: s,
  label: STATUS_LABELS[s],
}))

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages || messages.length === 0) return null
  return <p className="text-sm text-destructive">{messages[0]}</p>
}

type FormBodyProps = {
  onOpenChange: (open: boolean) => void
  application?: Application
}

function ApplicationFormBody({ onOpenChange, application }: FormBodyProps) {
    const [state, formAction, pending] = useActionState(
    application ? updateApplication : createApplication,
    initialState
  )

  useEffect(() => {
    if (state.success) {
      toast.success(state.message ?? "Saved")
      onOpenChange(false)
    }
  }, [state, onOpenChange])

  const errors = state.errors ?? {}
  const values = state.values ?? {}

  return (
    <form action={formAction} className="grid gap-4">
      {application && <input type="hidden" name="id" value={application.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            name="company"
            placeholder="Google"
            defaultValue={values.company ?? application?.company}
            aria-invalid={Boolean(errors.company)}
          />
          <FieldError messages={errors.company} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="role">Role</Label>
          <Input
            id="role"
            name="role"
            placeholder="Frontend Engineer"
            defaultValue={values.role ?? application?.role}
            aria-invalid={Boolean(errors.role)}
          />
          <FieldError messages={errors.role} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="status">Status</Label>
          <Select
            items={statusItems}
            name="status"
            defaultValue={values.status ?? application?.status ?? "applied"}
          >
            <SelectTrigger id="status" className="w-full">
              <SelectValue placeholder="Choose a status" />
            </SelectTrigger>
            <SelectContent>
              {statusItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError messages={errors.status} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="appliedOn">Date applied</Label>
          <Input
            id="appliedOn"
            name="appliedOn"
            type="date"
            defaultValue={values.appliedOn ?? application?.appliedOn ?? ""}
            aria-invalid={Boolean(errors.appliedOn)}
          />
          <FieldError messages={errors.appliedOn} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            name="location"
            placeholder="Bengaluru or Remote"
            defaultValue={values.location ?? application?.location ?? ""}
            aria-invalid={Boolean(errors.location)}
          />
          <FieldError messages={errors.location} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="salary">Salary (per year)</Label>
          <Input
            id="salary"
            name="salary"
            type="number"
            placeholder="1800000"
            defaultValue={values.salary ?? application?.salary ?? ""}
            aria-invalid={Boolean(errors.salary)}
          />
          <FieldError messages={errors.salary} />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="jobUrl">Job link</Label>
        <Input
          id="jobUrl"
          name="jobUrl"
          placeholder="https://..."
          defaultValue={values.jobUrl ?? application?.jobUrl ?? ""}
          aria-invalid={Boolean(errors.jobUrl)}
        />
        <FieldError messages={errors.jobUrl} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          name="notes"
          rows={3}
          defaultValue={values.notes ?? application?.notes ?? ""}
          aria-invalid={Boolean(errors.notes)}
        />
        <FieldError messages={errors.notes} />
      </div>

            {state.message && !state.success && (
        <p className="text-sm text-destructive">{state.message}</p>
      )}

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={() => onOpenChange(false)}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : "Save"}
        </Button>
      </DialogFooter>
    </form>
  )
}

type ApplicationFormProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  application?: Application
}

export function ApplicationForm({
  open,
  onOpenChange,
  application,
}: ApplicationFormProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {application ? "Edit application" : "Add application"}
          </DialogTitle>
          <DialogDescription>
            Fill in the details of the job you applied for.
          </DialogDescription>
        </DialogHeader>
        <ApplicationFormBody
          onOpenChange={onOpenChange}
          application={application}
        />
      </DialogContent>
    </Dialog>
  )
}