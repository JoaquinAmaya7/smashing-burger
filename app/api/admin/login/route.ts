import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { ADMIN_SESSION_COOKIE, isValidAdminUser } from "../../../../lib/admin-auth"

export async function POST(request: Request) {
  const body = (await request.json()) as {
    username?: string
    password?: string
  }

  if (!body.username || !body.password || !isValidAdminUser(body.username, body.password)) {
    return NextResponse.json(
      { error: "Usuario o contrasena invalidos." },
      { status: 401 }
    )
  }

  const cookieStore = await cookies()
  cookieStore.set(ADMIN_SESSION_COOKIE, "authenticated", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 12,
  })

  return NextResponse.json({ ok: true })
}
