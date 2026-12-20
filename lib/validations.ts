import { z } from "zod"

import { STATUSES } from "./constants"

export const applicationSchema = z.object({
  company: z.string().trim().min(1, "Company is required").max(100, "Keep it under 100 characters"),
  role: z.string().trim().min(1, "Role is required").max(100, "Keep it under 100 characters"),
  status: z.enum(STATUSES, { message: "Choose a status" }),
  jobUrl: z.string().trim().url("Enter a valid link, starting with https://").optional(),
  location: z.string().trim().max(100, "Keep it under 100 characters").optional(),
  salary: z.coerce
    .number()
    .int("Use a whole number")
    .positive("Must be more than 0")
    .max(2_000_000_000, "That number is too large")
    .optional(),
  appliedOn: z.string().date("Enter a valid date").optional(),
  notes: z.string().trim().max(2000, "Keep it under 2000 characters").optional(),
})