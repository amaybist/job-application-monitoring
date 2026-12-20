"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"

import { db } from "@/db"
import { application } from "@/db/schema"
import { getUserId } from "@/lib/session"
import { applicationSchema } from "@/lib/validations"

export type FormState = {
  success?: boolean
  message?: string
  errors?: Record<string, string[] | undefined>
  values?: Record<string, string>
}

// Forms send empty fields as "". Turn those into undefined so optional fields stay optional.
function formToObject(formData: FormData) {
  const obj: Record<string, FormDataEntryValue | undefined> = {}
  for (const [key, value] of formData.entries()) {
    obj[key] = value === "" ? undefined : value
  }
  return obj
}

// The typed values, sent back so the form can keep them after an error.
function formToValues(formData: FormData) {
  const values: Record<string, string> = {}
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string" && !key.startsWith("$ACTION")) {
      values[key] = value
    }
  }
  return values
}

function refresh() {
  revalidatePath("/applications")
  revalidatePath("/dashboard")
  revalidatePath("/board")
}

export async function createApplication(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const userId = await getUserId()

  const parsed = applicationSchema.safeParse(formToObject(formData))
  if (!parsed.success) {
    return {
      errors: z.flattenError(parsed.error).fieldErrors,
      values: formToValues(formData),
    }
  }

  const d = parsed.data
  await db.insert(application).values({
    userId,
    company: d.company,
    role: d.role,
    status: d.status,
    jobUrl: d.jobUrl ?? null,
    location: d.location ?? null,
    salary: d.salary ?? null,
    appliedOn: d.appliedOn ?? null,
    notes: d.notes ?? null,
  })

  refresh()
  return { success: true, message: "Application added" }
}