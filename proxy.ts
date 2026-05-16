import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getSession } from "@/lib/auth"

const publicRoutes = ["/", "/signin", "/signup", "/signup/user", "/signup/ngo"]
const adminRoutes = ["/admin"]
const ngoRoutes = ["/ngo"]

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname
  const session = await getSession()

  // Allow public routes
  if (publicRoutes.includes(path)) {
    // Redirect authenticated users to feed
    if (session && (path === "/signin" || path.startsWith("/signup"))) {
      return NextResponse.redirect(new URL("/feed", request.url))
    }
    return NextResponse.next()
  }

  // Protect authenticated routes
  if (!session) {
    return NextResponse.redirect(new URL("/signin", request.url))
  }

  // Admin-only routes
  if (path.startsWith("/admin") && session.role !== "admin") {
    return NextResponse.redirect(new URL("/feed", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
}
