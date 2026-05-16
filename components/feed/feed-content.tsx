"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send } from "lucide-react"
import { toast } from "sonner"
import type { SessionUser } from "@/lib/auth"
import { PostCard } from "./post-card"

interface FeedContentProps {
  user: SessionUser
}

export function FeedContent({ user }: FeedContentProps) {
  const [posts, setPosts] = useState<any[]>([])
  const [newPost, setNewPost] = useState("")
  const [isPosting, setIsPosting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const userName = (user.name || "User").trim()

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const response = await fetch("/api/posts")
      if (response.ok) {
        const data = await response.json()
        setPosts(data.posts)
      }
    } catch (error) {
      console.error("Failed to fetch posts:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreatePost = async () => {
    if (!newPost.trim()) {
      toast.error("Please write something")
      return
    }

    setIsPosting(true)
    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newPost }),
      })

      if (!response.ok) throw new Error("Failed to create post")

      toast.success("Post created successfully")
      setNewPost("")
      fetchPosts()
    } catch (error: any) {
      toast.error(error.message || "Failed to create post")
    } finally {
      setIsPosting(false)
    }
  }

  return (
    <div className="space-y-6">
      {user.role !== "admin" && (
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <Avatar>
                <AvatarFallback>{userName.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-3">
                <Textarea
                  placeholder="What's on your mind?"
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  rows={3}
                  disabled={isPosting}
                />
                <div className="flex justify-end">
                  <Button onClick={handleCreatePost} disabled={isPosting || !newPost.trim()}>
                    <Send className="mr-2 h-4 w-4" />
                    {isPosting ? "Posting..." : "Post"}
                  </Button>
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>
      )}

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading posts...</div>
      ) : posts.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <p>No posts yet. Be the first to share something!</p>
          </CardContent>
        </Card>
      ) : (
        posts.map((post) => <PostCard key={post._id} post={post} currentUser={user} onUpdate={fetchPosts} />)
      )}
    </div>
  )
}
