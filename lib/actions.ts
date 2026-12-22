"use server"

import { and, eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { z } from "zod"

import { db } from "@/db"
import { application } from "@/db/schema"
import { getUserId } from "@/lib/session"
import { applicationSchema } from "@/lib/validations"
import { STATUSES } from "@/lib/constants"

export type FormState = {
  success?: boolean
  message?: string
  errors?: Record<string, string[] | undefined>
  values?: Record<string, string>
}

const idSchema = z.string().uuid()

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

export async function updateApplication(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const userId = await getUserId()

  const id = idSchema.safeParse(formData.get("id"))
  if (!id.success) {
    return {
      message: "Could not find this application.",
      values: formToValues(formData),
    }
  }

  const parsed = applicationSchema.safeParse(formToObject(formData))
  if (!parsed.success) {
    return {
      errors: z.flattenError(parsed.error).fieldErrors,
      values: formToValues(formData),
    }
  }

  const d = parsed.data
  const updated = await db
    .update(application)
    .set({
      company: d.company,
      role: d.role,
      status: d.status,
      jobUrl: d.jobUrl ?? null,
      location: d.location ?? null,
      salary: d.salary ?? null,
      appliedOn: d.appliedOn ?? null,
      notes: d.notes ?? null,
    })
    .where(and(eq(application.id, id.data), eq(application.userId, userId)))
    .returning({ id: application.id })

  if (updated.length === 0) {
    return {
      message: "Application not found.",
      values: formToValues(formData),
    }
  }

  refresh()
  return { success: true, message: "Application updated" }
}

export async function deleteApplication(
  id: string
): Promise<{ success: boolean; message?: string }> {
  const userId = await getUserId()

  const parsedId = idSchema.safeParse(id)
  if (!parsedId.success) {
    return { success: false, message: "Could not find this application." }
  }

  const deleted = await db
    .delete(application)
    .where(
      and(eq(application.id, parsedId.data), eq(application.userId, userId))
    )
    .returning({ id: application.id })

  if (deleted.length === 0) {
    return { success: false, message: "Application not found." }
  }

  refresh()
  return { success: true }
}

export async function updateApplicationStatus(
  id: string,
  status: string
): Promise<{ success: boolean; message?: string }> {
  const userId = await getUserId()

  const parsedId = idSchema.safeParse(id)
  const parsedStatus = z.enum(STATUSES).safeParse(status)
  if (!parsedId.success || !parsedStatus.success) {
    return { success: false, message: "Invalid request." }
  }

  const updated = await db
    .update(application)
    .set({ status: parsedStatus.data })
    .where(
      and(eq(application.id, parsedId.data), eq(application.userId, userId))
    )
    .returning({ id: application.id })

  if (updated.length === 0) {
    return { success: false, message: "Application not found." }
  }

  refresh()
  return { success: true }
}