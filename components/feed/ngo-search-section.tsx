"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import Link from "next/link"

export function NGOSearchSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [featuredEvents, setFeaturedEvents] = useState<any[]>([])

  useEffect(() => {
    // Fetch featured events
    fetch("/api/events/featured")
      .then((res) => res.json())
      .then((data) => setFeaturedEvents(data.events || []))
      .catch((err) => console.error("Failed to load events:", err))
  }, [])

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Search NGOs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Link href={`/search?q=${searchQuery}`}>
              <Button size="icon">
                <Search className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Featured Events</CardTitle>
          <CardDescription>Discover upcoming events and campaigns</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {featuredEvents.length === 0 ? (
            <p className="text-sm text-muted-foreground">No featured events at the moment</p>
          ) : (
            featuredEvents.map((event: any) => (
              <div key={event._id} className="rounded-lg border border-border p-3">
                <div
                  className="mb-2 h-8 w-8 rounded-md"
                  style={{
                    backgroundColor: event.category === "Environment" ? "hsl(var(--chart-2))" : "hsl(var(--chart-1))",
                  }}
                />
                <h4 className="font-semibold text-sm">{event.title}</h4>
                <p className="text-xs text-muted-foreground line-clamp-2">{event.description}</p>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
