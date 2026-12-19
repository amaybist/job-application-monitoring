"use client"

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
import { STATUSES, STATUS_LABELS } from "@/lib/constants"
import type { Application } from "@/lib/mock-data"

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
  const isEdit = Boolean(application)

  const statusItems = STATUSES.map((s) => ({
    value: s,
    label: STATUS_LABELS[s],
  }))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Edit application" : "Add application"}
          </DialogTitle>
          <DialogDescription>
            Fill in the details of the job you applied for.
          </DialogDescription>
        </DialogHeader>

        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            // Phase 3 replaces this with a real save
            onOpenChange(false)
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                name="company"
                placeholder="Google"
                defaultValue={application?.company}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="role">Role</Label>
              <Input
                id="role"
                name="role"
                placeholder="Frontend Engineer"
                defaultValue={application?.role}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="status">Status</Label>
              <Select
                items={statusItems}
                name="status"
                defaultValue={application?.status ?? "applied"}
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
            </div>
            <div className="grid gap-2">
              <Label htmlFor="appliedOn">Date applied</Label>
              <Input
                id="appliedOn"
                name="appliedOn"
                type="date"
                defaultValue={application?.appliedOn ?? ""}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="Bengaluru or Remote"
                defaultValue={application?.location ?? ""}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="salary">Salary (per year)</Label>
              <Input
                id="salary"
                name="salary"
                type="number"
                placeholder="1800000"
                defaultValue={application?.salary ?? ""}
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="jobUrl">Job link</Label>
            <Input
              id="jobUrl"
              name="jobUrl"
              type="url"
              placeholder="https://..."
              defaultValue={application?.jobUrl ?? ""}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              name="notes"
              rows={3}
              defaultValue={application?.notes ?? ""}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}