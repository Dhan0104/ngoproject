import { type NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { connectToDatabase } from "@/lib/mongodb"
import { Event } from "@/lib/models/event.model"

export async function PUT(request: NextRequest, { params }: { params: { eventId: string } }) {
  try {
   const session = await getSession();

if (!session || (session.user as any).role !== "ngo") {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

    const { title, description, date, location, category } = await request.json()

    if (!title || !date || !location) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    await connectToDatabase()

    const event = await Event.findById(params.eventId)
    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    // Only allow event owner to edit
   if (
  event.ngoId.toString() !== (session.user as any).id
) {
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

    event.title = title
    event.description = description || ""
    event.date = new Date(date)
    event.location = location
    event.category = category || "Community"
    event.updatedAt = new Date()
    await event.save()

    return NextResponse.json({ success: true, event })
  } catch (error) {
    console.error("Update event error:", error)
    return NextResponse.json({ error: "Failed to update event" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { eventId: string } }) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectToDatabase()

    const event = await Event.findById(params.eventId)
    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    // Allow event owner or admin to delete
    if (event.ngoId.toString() !== (session.user as any).id && (session.user as any).role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    await Event.findByIdAndDelete(params.eventId)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete event error:", error)
    return NextResponse.json({ error: "Failed to delete event" }, { status: 500 })
  }
}
