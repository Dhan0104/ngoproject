import type React from "react"

import Link from "next/link"
import { Heart, Home, Search, Calendar, Hand, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { UserMenu } from "@/components/feed/user-menu"
import type { SessionUser } from "@/lib/auth"

interface FeedLayoutProps {
  children: React.ReactNode
  user: SessionUser
}

export function FeedLayout({ children, user }: FeedLayoutProps) {
  const userName = (user.name || "User").trim()

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <Link href="/feed" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary">
              <Heart className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-mono text-xl font-bold text-foreground">NGO CONNECT</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link href="/feed">
              <Button variant="ghost" size="icon">
                <Home className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/search">
              <Button variant="ghost" size="icon">
                <Search className="h-5 w-5" />
              </Button>
            </Link>
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <UserMenu user={user} />
          </div>
        </div>
      </header>

      <div className="container mx-auto flex gap-6 px-4 py-6">
        <aside className="hidden w-64 lg:block">
          <div className="sticky top-20 space-y-2">
            <Link href="/feed" className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-accent">
              <Avatar className="h-10 w-10">
                <AvatarFallback>{userName.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium">{userName}</p>
                <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
              </div>
            </Link>

            <nav className="space-y-1 pt-4">
              <Link href="/feed">
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <Search className="h-5 w-5" />
                  Search NGOs
                </Button>
              </Link>
              <Link href="/events">
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <Calendar className="h-5 w-5" />
                  Events
                </Button>
              </Link>
              <Link href="/donations">
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <Hand className="h-5 w-5" />
                  Donations
                </Button>
              </Link>
              <Link href="/notifications">
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <Bell className="h-5 w-5" />
                  Notifications
                </Button>
              </Link>
            </nav>
          </div>
        </aside>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}
