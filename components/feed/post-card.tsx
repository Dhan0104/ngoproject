"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Heart, MessageCircle, Send, MoreVertical, Edit2, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { formatDistanceToNow } from "date-fns"
import type { SessionUser } from "@/lib/auth"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface PostCardProps {
  post: any
  currentUser: SessionUser
  onUpdate: () => void
}

export function PostCard({ post, currentUser, onUpdate }: PostCardProps) {
  const [showComments, setShowComments] = useState(false)
  const [comment, setComment] = useState("")
  const [comments, setComments] = useState<any[]>([])
  const [isLiked, setIsLiked] = useState(post.likes?.includes(currentUser.id))
  const [likesCount, setLikesCount] = useState(post.likesCount || 0)
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(post.content)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null)
  const [editCommentContent, setEditCommentContent] = useState("")

  const isOwnPost = post.authorId === currentUser.id
  const isAdmin = currentUser.role === "admin"
  const postAuthorName = (post.authorName || "Unknown User").trim()
  const currentUserName = (currentUser.name || "User").trim()

  const handleLike = async () => {
    try {
      const response = await fetch(`/api/posts/${post._id}/like`, {
        method: "POST",
      })

      if (!response.ok) throw new Error("Failed to like post")

      setIsLiked(!isLiked)
      setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)
    } catch (error) {
      toast.error("Failed to like post")
    }
  }

  const loadComments = async () => {
    if (showComments && comments.length === 0) {
      try {
        const response = await fetch(`/api/posts/${post._id}/comments`)
        if (response.ok) {
          const data = await response.json()
          setComments(data.comments)
        }
      } catch (error) {
        console.error("Failed to load comments:", error)
      }
    }
  }

  const handleComment = async () => {
    if (!comment.trim()) return

    try {
      const response = await fetch(`/api/posts/${post._id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: comment }),
      })

      if (!response.ok) throw new Error("Failed to add comment")

      setComment("")
      const res = await fetch(`/api/posts/${post._id}/comments`)
      if (res.ok) {
        const data = await res.json()
        setComments(data.comments)
      }
      onUpdate()
    } catch (error) {
      toast.error("Failed to add comment")
    }
  }

  const toggleComments = () => {
    setShowComments(!showComments)
    if (!showComments) {
      loadComments()
    }
  }

  const handleEdit = async () => {
    if (!editContent.trim()) {
      toast.error("Post content cannot be empty")
      return
    }

    try {
      const response = await fetch(`/api/posts/${post._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: editContent }),
      })

      if (!response.ok) throw new Error("Failed to update post")

      toast.success("Post updated successfully")
      setIsEditing(false)
      onUpdate()
    } catch (error) {
      toast.error("Failed to update post")
    }
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      const response = await fetch(`/api/posts/${post._id}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete post")

      toast.success("Post deleted successfully")
      onUpdate()
    } catch (error) {
      toast.error("Failed to delete post")
    } finally {
      setIsDeleting(false)
      setShowDeleteDialog(false)
    }
  }

  const handleEditComment = async (commentId: string) => {
    if (!editCommentContent.trim()) {
      toast.error("Comment cannot be empty")
      return
    }

    try {
      const response = await fetch(`/api/comments/${commentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: editCommentContent }),
      })

      if (!response.ok) throw new Error("Failed to update comment")

      toast.success("Comment updated")
      setEditingCommentId(null)
      loadComments()
    } catch (error) {
      toast.error("Failed to update comment")
    }
  }

  const handleDeleteComment = async (commentId: string) => {
    try {
      const response = await fetch(`/api/comments/${commentId}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete comment")

      toast.success("Comment deleted")
      loadComments()
    } catch (error) {
      toast.error("Failed to delete comment")
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>{postAuthorName.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{postAuthorName}</p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>
          {(isOwnPost || isAdmin) && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {isOwnPost && (
                  <DropdownMenuItem onClick={() => setIsEditing(true)}>
                    <Edit2 className="mr-2 h-4 w-4" />
                    Edit Post
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  onClick={() => setShowDeleteDialog(true)}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Post
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-2">
            <Textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              rows={4}
              className="resize-none"
            />
            <div className="flex gap-2 justify-end">
              <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleEdit}>
                Save Changes
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-foreground leading-relaxed">{post.content}</p>
        )}
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <div className="flex w-full items-center gap-4">
          <Button variant="ghost" size="sm" onClick={handleLike}>
            <Heart className={`mr-2 h-4 w-4 ${isLiked ? "fill-primary text-primary" : ""}`} />
            {likesCount} {likesCount === 1 ? "Like" : "Likes"}
          </Button>
          <Button variant="ghost" size="sm" onClick={toggleComments}>
            <MessageCircle className="mr-2 h-4 w-4" />
            {post.commentsCount || 0} {post.commentsCount === 1 ? "Comment" : "Comments"}
          </Button>
        </div>

        {showComments && (
          <div className="w-full space-y-4">
            <div className="flex items-start gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback>{currentUserName.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="flex-1 flex gap-2">
                <Input
                  placeholder="Write a comment..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleComment()}
                />
                <Button size="icon" onClick={handleComment} disabled={!comment.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {comments.length > 0 && (
              <div className="space-y-3 pl-10">
                {comments.map((c) => (
                  <div key={c._id} className="flex items-start gap-2 group">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{(c.authorName || "User").slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      {editingCommentId === c._id ? (
                        <div className="space-y-2">
                          <Input
                            value={editCommentContent}
                            onChange={(e) => setEditCommentContent(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleEditComment(c._id)}
                          />
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => setEditingCommentId(null)}>
                              Cancel
                            </Button>
                            <Button size="sm" onClick={() => handleEditComment(c._id)}>
                              Save
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="rounded-lg bg-secondary px-3 py-2">
                            <p className="text-sm font-medium">{c.authorName || "Unknown User"}</p>
                            <p className="text-sm">{c.content}</p>
                          </div>
                          {(c.authorId === currentUser.id || isAdmin) && (
                            <div className="flex gap-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              {c.authorId === currentUser.id && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-6 text-xs"
                                  onClick={() => {
                                    setEditingCommentId(c._id)
                                    setEditCommentContent(c.content)
                                  }}
                                >
                                  Edit
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 text-xs text-destructive"
                                onClick={() => handleDeleteComment(c._id)}
                              >
                                Delete
                              </Button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </CardFooter>
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Post</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this post? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}
