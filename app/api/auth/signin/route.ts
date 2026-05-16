import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { verifyPassword, setSession } from "@/lib/auth"
import { signInSchema } from "@/lib/validations"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = signInSchema.parse(body)

    const db = await getDatabase()

    // Check in users collection first and honor stored role.
    let user = await db.collection("users").findOne({ email })
    let role: "user" | "ngo" | "admin" = "user"
    if (user?.role === "admin") {
      role = "admin"
    }

    // If not found in users, check NGOs
    if (!user) {
      user = await db.collection("ngos").findOne({ email, isApproved: true })
      role = "ngo"
    }

    // Check admin
    if (!user) {
      user = await db.collection("admins").findOne({ email })
      role = "admin"
    }

    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    const isValid = await verifyPassword(password, user.password)
    if (!isValid) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    await setSession({
      id: user._id.toString(),
      email: user.email,
      name: user.name || user.ngoName,
      role,
      ...(role === "ngo" && { ngoId: user._id.toString() }),
    })

    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name || user.ngoName,
        role,
      },
    })
  } catch (error: any) {
    console.error("Sign in error:", error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
