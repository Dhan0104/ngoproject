"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"

export function NGOSearchContent() {
  const [searchName, setSearchName] = useState("")
  const [searchLocation, setSearchLocation] = useState("")
  const [searchCategory, setSearchCategory] = useState("all")
  const [ngos, setNgos] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchName) params.append("name", searchName)
      if (searchLocation) params.append("location", searchLocation)
      if (searchCategory !== "all") params.append("category", searchCategory)

      const response = await fetch(`/api/ngos/search?${params}`)
      if (response.ok) {
        const data = await response.json()
        setNgos(data.ngos)
      }
    } catch (error) {
      console.error("Search failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    handleSearch()
  }, [])

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Search NGOs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium mb-2 block">NGO Name</label>
              <Input
                placeholder="e.g. Hope Foundation"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Location</label>
              <Input
                placeholder="e.g. Nairobi"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium mb-2 block">Category</label>
              <Select value={searchCategory} onValueChange={setSearchCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Education">Education</SelectItem>
                  <SelectItem value="Health">Health</SelectItem>
                  <SelectItem value="Environment">Environment</SelectItem>
                  <SelectItem value="Women">Women</SelectItem>
                  <SelectItem value="Children">Children</SelectItem>
                  <SelectItem value="Animals">Animals</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSearch} disabled={isLoading} className="flex-1">
              <Search className="mr-2 h-4 w-4" />
              {isLoading ? "Searching..." : "Search"}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSearchName("")
                setSearchLocation("")
                setSearchCategory("all")
                handleSearch()
              }}
            >
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Search Results</CardTitle>
          <p className="text-sm text-muted-foreground">{ngos.length} NGOs found</p>
        </CardHeader>
        <CardContent>
          {ngos.length === 0 ? (
            <p className="text-center py-12 text-muted-foreground">No NGOs found. Try different search criteria.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {ngos.map((ngo) => (
                <Card key={ngo._id}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarFallback>{(ngo.ngoName || "NG").slice(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold">{ngo.ngoName}</h3>
                        <p className="text-sm text-primary font-medium">{ngo.category}</p>
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                          {ngo.mission || "No description available"}
                        </p>
                        <div className="mt-3">
                          <Link href={`/ngo/${ngo._id}`}>
                            <Button size="sm" variant="outline" className="w-full bg-transparent">
                              View Profile
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
