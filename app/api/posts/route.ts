import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { getSession } from "@/lib/auth"
import { Post } from "@/lib/models/post.model"

export async function GET() {
  try {
    await connectToDatabase()
    const posts = await Post.find({}).sort({ createdAt: -1 }).limit(50)
    return NextResponse.json({ posts })
  } catch (error) {
    console.error("[v0] Error fetching posts:", error)
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { content, images } = await request.json()
    await connectToDatabase()

    const post = await Post.create({
      authorId: session.id,
      authorType: session.role === "ngo" ? "ngo" : "user",
      authorName: session.name,
      content,
      images: images || [],
    })

    return NextResponse.json({ success: true, post })
  } catch (error) {
    console.error("[v0] Error creating post:", error)
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 })
  }
}
