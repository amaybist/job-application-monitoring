import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"

// Returns the session, or null when nobody is logged in.
export async function getSession() {
  return auth.api.getSession({ headers: await headers() })
}

// Returns the logged-in user, or sends the visitor to the login page.
export async function requireUser() {
  const session = await getSession()
  if (!session) redirect("/login")
  return session.user
}

// Every query and Server Action already calls this.
export async function getUserId() {
  const user = await requireUser()
  return user.id
}