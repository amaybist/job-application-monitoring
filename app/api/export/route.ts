import { STATUS_LABELS } from "@/lib/constants"
import { getApplications } from "@/lib/queries"
import { getSession } from "@/lib/session"

// Wrap a value in quotes for CSV. Text that starts with a formula character gets a
// leading ' so Excel and Google Sheets treat it as plain text.
function cell(value: unknown) {
  let text = String(value ?? "")
  if (/^[=+\-@\t\r]/.test(text)) text = "'" + text
  return '"' + text.replaceAll('"', '""') + '"'
}

export async function GET() {
  const session = await getSession()
  if (!session) {
    return new Response("Unauthorized", { status: 401 })
  }

  const rows = await getApplications(session.user.id)

  const header = [
    "Company",
    "Role",
    "Status",
    "Applied on",
    "Location",
    "Salary",
    "Link",
    "Notes",
  ]

  const lines = rows.map((r) =>
    [
      r.company,
      r.role,
      STATUS_LABELS[r.status],
      r.appliedOn,
      r.location,
      r.salary,
      r.jobUrl,
      r.notes,
    ]
      .map(cell)
      .join(",")
  )

  const csv = "\uFEFF" + [header.map(cell).join(","), ...lines].join("\r\n")

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="applications.csv"',
    },
  })
}