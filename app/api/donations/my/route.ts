import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"
import { ObjectId } from "mongodb"

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const donations = await db
      .collection("donations")
      .find({ userId: new ObjectId(session.id) })
      .sort({ createdAt: -1 })
      .toArray()

    return NextResponse.json({ donations })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch donations" }, { status: 500 })
  }
}
