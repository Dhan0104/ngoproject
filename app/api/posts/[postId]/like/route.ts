import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"
import { ObjectId } from "mongodb"

export async function POST(request: NextRequest, { params }: { params: Promise<{ postId: string }> }) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { postId } = await params
    const db = await getDatabase()
    const userId = new ObjectId(session.id)

    const post = await db.collection("posts").findOne({ _id: new ObjectId(postId) })
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    const likes = post.likes || []
    const userIdString = userId.toString()
    const hasLiked = likes.some((id: ObjectId) => id.toString() === userIdString)

    if (hasLiked) {
      await db.collection("posts").updateOne(
        { _id: new ObjectId(postId) },
        {
          $pull: { likes: userId },
          $inc: { likesCount: -1 },
        },
      )
    } else {
      await db.collection("posts").updateOne(
        { _id: new ObjectId(postId) },
        {
          $push: { likes: userId },
          $inc: { likesCount: 1 },
        },
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to like post" }, { status: 500 })
  }
}
