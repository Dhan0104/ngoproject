"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import type { SessionUser } from "@/lib/auth"
import { PostCard } from "@/components/feed/post-card"

interface ProfileContentProps {
  user: SessionUser
}

export function ProfileContent({ user }: ProfileContentProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(user.name)
  const [bio, setBio] = useState("")
  const [phone, setPhone] = useState("")
  const [location, setLocation] = useState("")
  const [website, setWebsite] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [userPosts, setUserPosts] = useState<any[]>([])

  useEffect(() => {
    loadProfile()
    loadUserPosts()
  }, [])

  const loadProfile = async () => {
    try {
      const response = await fetch("/api/profile")
      if (response.ok) {
        const data = await response.json()
        setName(data.profile.name)
        setBio(data.profile.bio || "")
        setPhone(data.profile.phone || "")
        setLocation(data.profile.location || "")
        setWebsite(data.profile.website || "")
      }
    } catch (error) {
      console.error("Failed to load profile:", error)
    }
  }

  const loadUserPosts = async () => {
    try {
      const response = await fetch("/api/profile/posts")
      if (response.ok) {
        const data = await response.json()
        setUserPosts(data.posts)
      }
    } catch (error) {
      console.error("Failed to load posts:", error)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, bio, phone, location, website }),
      })

      if (!response.ok) throw new Error("Failed to update profile")

      toast.success("Profile updated successfully")
      setIsEditing(false)
    } catch (error: any) {
      toast.error(error.message || "Failed to update profile")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Profile</CardTitle>
            <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
              {isEditing ? "Cancel" : "Edit Profile"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-6">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="text-2xl">{(name || "User").slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-4">
              {isEditing ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Tell us about yourself..."
                      rows={4}
                    />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your phone number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Your location"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://yourwebsite.com"
                    />
                  </div>
                  <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                </>
              ) : (
                <>
                  <div>
                    <h2 className="text-2xl font-bold">{name}</h2>
                    <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
                    {user.email && <p className="text-sm text-muted-foreground">{user.email}</p>}
                  </div>
                  {bio && <p className="text-sm leading-relaxed">{bio}</p>}
                  <div className="space-y-2 text-sm">
                    {phone && (
                      <p>
                        <span className="font-medium">Phone:</span> {phone}
                      </p>
                    )}
                    {location && (
                      <p>
                        <span className="font-medium">Location:</span> {location}
                      </p>
                    )}
                    {website && (
                      <p>
                        <span className="font-medium">Website:</span>{" "}
                        <a
                          href={website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {website}
                        </a>
                      </p>
                    )}
                  </div>
                  <div className="flex gap-6 text-sm">
                    <div>
                      <span className="font-semibold">{userPosts.length}</span> Posts
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Posts</CardTitle>
        </CardHeader>
        <CardContent>
          {userPosts.length === 0 ? (
            <p className="text-center py-12 text-muted-foreground">You haven't posted anything yet</p>
          ) : (
            <div className="space-y-4">
              {userPosts.map((post) => (
                <PostCard key={post._id} post={post} currentUser={user} onUpdate={loadUserPosts} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
