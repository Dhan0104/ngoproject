import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"

export async function GET() {
  try {
    const session = await getSession()
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const ngos = await db.collection("ngos").find({ isApproved: false }).toArray()

    return NextResponse.json({ ngos })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch pending NGOs" }, { status: 500 })
  }
}
