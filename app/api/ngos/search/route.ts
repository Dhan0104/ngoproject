import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const name = searchParams.get("name")
    const location = searchParams.get("location")
    const category = searchParams.get("category")

    const db = await getDatabase()
    const query: any = { isApproved: true }

    if (name) {
      query.ngoName = { $regex: name, $options: "i" }
    }

    if (location) {
      query.address = { $regex: location, $options: "i" }
    }

    if (category) {
      query.category = category
    }

    const ngos = await db.collection("ngos").find(query).limit(30).toArray()

    return NextResponse.json({ ngos })
  } catch (error) {
    return NextResponse.json({ error: "Failed to search NGOs" }, { status: 500 })
  }
}
