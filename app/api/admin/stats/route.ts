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

    const [totalNGOs, totalUsers, pendingApprovals, reportedPosts, donations] = await Promise.all([
      db.collection("ngos").countDocuments({ isApproved: true }),
      db.collection("users").countDocuments({}),
      db.collection("ngos").countDocuments({ isApproved: false }),
      db.collection("reports").countDocuments({}),
      db
        .collection("donations")
        .aggregate([{ $group: { _id: null, total: { $sum: "$amount" } } }])
        .toArray(),
    ])

    return NextResponse.json({
      totalNGOs,
      totalUsers,
      pendingApprovals,
      reportedPosts,
      totalDonations: donations[0]?.total || 0,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
