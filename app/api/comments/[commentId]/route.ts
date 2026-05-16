import { type NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { connectToDatabase } from "@/lib/mongodb"
import { Comment } from "@/lib/models/comment.model"

export async function PUT(request: NextRequest, { params }: { params: { commentId: string } }) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { content } = await request.json()

    if (!content || !content.trim()) {
      return NextResponse.json({ error: "Content is required" }, { status: 400 })
    }

    await connectToDatabase()

    const comment = await Comment.findById(params.commentId)
    if (!comment) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 })
    }

    // Only allow comment owner to edit
    // if (comment.authorId.toString() !== session.user.id) {
    //   return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    // }
    if (!session?.user) {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

const user = session.user as { id: string };

if (comment.authorId.toString() !== user.id) {
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

    comment.content = content.trim()
    comment.updatedAt = new Date()
    await comment.save()

    return NextResponse.json({ success: true, comment })
  } catch (error) {
    console.error("Update comment error:", error)
    return NextResponse.json({ error: "Failed to update comment" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { commentId: string } }) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectToDatabase()

    const comment = await Comment.findById(params.commentId)
    if (!comment) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 })
    }

    // Allow comment owner or admin to delete
    // if (comment.authorId.toString() !== session.user.id && session.user.role !== "admin") {
    //   return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    // }
    if (!session?.user) {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

const user = session.user as { id: string; role: string };

if (
  comment.authorId.toString() !== user.id &&
  user.role !== "admin"
) {
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

    await Comment.findByIdAndDelete(params.commentId)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete comment error:", error)
    return NextResponse.json({ error: "Failed to delete comment" }, { status: 500 })
  }
}
