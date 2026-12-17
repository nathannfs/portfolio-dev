import { NextResponse } from "next/server"

import { auth } from "@/auth"

/**
 * Guard for the routes that change site content.
 *
 * The admin area only hides its buttons from visitors; the routes themselves
 * have to refuse a request without a session, or anyone could create, edit or
 * delete content with a plain HTTP call.
 *
 * Returns a 401 response to send back, or null when the caller is signed in.
 */
export async function requireAdmin() {
  const session = await auth()

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  return null
}
