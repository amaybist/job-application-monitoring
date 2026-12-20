import { desc, eq } from "drizzle-orm"

import { db } from "@/db"
import { application } from "@/db/schema"

export async function getApplications(userId: string) {
  return db
    .select()
    .from(application)
    .where(eq(application.userId, userId))
    .orderBy(desc(application.createdAt))
}