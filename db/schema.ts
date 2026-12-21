import {
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core"

import { STATUSES } from "../lib/constants"
import { user } from "./auth-schema"

export * from "./auth-schema"

export const statusEnum = pgEnum("application_status", STATUSES)

export const application = pgTable(
  "application",
  {
    id: uuid("id").defaultRandom().primaryKey(),
        userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    company: text("company").notNull(),
    role: text("role").notNull(),
    status: statusEnum("status").notNull().default("applied"),
    jobUrl: text("job_url"),
    location: text("location"),
    salary: integer("salary"),
    appliedOn: date("applied_on"),
    notes: text("notes"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [index("application_user_id_idx").on(table.userId)]
)

export type ApplicationRow = typeof application.$inferSelect
export type NewApplication = typeof application.$inferInsert