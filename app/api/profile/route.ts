import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"
import { ObjectId } from "mongodb"

export async function GET() {
  try {
    const session = await getSession()
    if (!session || !session.user || typeof session.user !== "object") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const collection = (session.user as any).role === "ngo" ? "ngos" : "users"
    const profile = await db.collection(collection).findOne({ _id: new ObjectId((session.user as any).id) })

    if (!profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 })
    }

    return NextResponse.json({
      profile: {
        name: profile.name || profile.ngoName,
        email: profile.email,
        bio: profile.bio || "",
        phone: profile.phone || "",
        location: profile.location || profile.address || "",
        website: profile.website || "",
        category: profile.category || "",
        registrationNumber: profile.registrationNumber || "",
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session || !session.user || typeof session.user !== "object") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { name, bio, phone, location, website } = await request.json()
    const db = await getDatabase()
    const collection = (session.user as any).role === "ngo" ? "ngos" : "users"

    const updateData: any = {
      bio,
      phone,
      website,
      updatedAt: new Date(),
    }

    if ((session.user as any).role === "ngo") {
      updateData.ngoName = name
      updateData.address = location
    } else {
      updateData.name = name
      updateData.location = location
    }

    await db.collection(collection).updateOne({ _id: new ObjectId((session.user as any).id) }, { $set: updateData })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 })
  }
}
