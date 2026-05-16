import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest, { params }: { params: Promise<{ postId: string }> }) {
  try {
    const { postId } = await params
    const db = await getDatabase()

    const comments = await db
      .collection("comments")
      .find({ postId: new ObjectId(postId) })
      .sort({ createdAt: 1 })
      .toArray()

    return NextResponse.json({ comments })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ postId: string }> }) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { postId } = await params
    const { content } = await request.json()
    const db = await getDatabase()

    await db.collection("comments").insertOne({
      postId: new ObjectId(postId),
      authorId: new ObjectId(session.id),
      authorType: session.role === "ngo" ? "ngo" : "user",
      authorName: session.name,
      authorAvatar: "",
      content,
      createdAt: new Date(),
    })

    await db.collection("posts").updateOne({ _id: new ObjectId(postId) }, { $inc: { commentsCount: 1 } })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to add comment" }, { status: 500 })
  }
}
