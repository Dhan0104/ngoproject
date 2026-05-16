import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"
import { ObjectId } from "mongodb"

export async function GET() {
  try {
    const db = await getDatabase()
    const events = await db.collection("events").find({}).sort({ date: 1 }).toArray()

    return NextResponse.json({ events })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch events" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session || session.role !== "ngo") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { title, description, date, location, category } = await request.json()
    const db = await getDatabase()

    await db.collection("events").insertOne({
      ngoId: new ObjectId(session.id),
      ngoName: session.name,
      title,
      description,
      date,
      location,
      category,
      attendees: [],
      createdAt: new Date(),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create event" }, { status: 500 })
  }
}
