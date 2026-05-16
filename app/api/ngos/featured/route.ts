import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"

export async function GET() {
  try {
    const db = await getDatabase()
    const ngos = await db.collection("ngos").find({ isApproved: true }).limit(6).toArray()

    return NextResponse.json({ ngos })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch NGOs" }, { status: 500 })
  }
}
