import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { hashPassword } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      ngoName,
      email,
      password,
      registrationNumber,
      registrationDate,
      category,
      subcategory,
      address,
      phone,
      mission,
      legalStatus,
      contactPerson,
    } = body

    const db = await getDatabase()

    // Check if NGO already exists
    const existingNGO = await db.collection("ngos").findOne({ email })
    if (existingNGO) {
      return NextResponse.json({ error: "NGO with this email already exists" }, { status: 400 })
    }

    const hashedPassword = await hashPassword(password)

    await db.collection("ngos").insertOne({
      ngoName,
      email,
      password: hashedPassword,
      registrationNumber,
      registrationDate,
      category,
      subcategory: subcategory || "",
      address,
      phone,
      mission: mission || "",
      legalStatus: legalStatus || "",
      logo: "",
      photos: [],
      documents: [],
      contactPerson,
      isApproved: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    return NextResponse.json({
      success: true,
      message: "NGO registered successfully. Pending admin approval.",
    })
  } catch (error: any) {
    console.error("NGO signup error:", error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
