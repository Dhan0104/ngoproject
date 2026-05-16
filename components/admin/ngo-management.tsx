"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"

export function NGOManagement() {
  const [ngos, setNgos] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadNGOs()
  }, [])

  const loadNGOs = async () => {
    try {
      const response = await fetch("/api/admin/ngos")
      if (response.ok) {
        const data = await response.json()
        setNgos(data.ngos)
      }
    } catch (error) {
      console.error("Failed to load NGOs:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (ngoId: string) => {
    if (!confirm("Are you sure you want to delete this NGO?")) return

    try {
      const response = await fetch(`/api/admin/ngos/${ngoId}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete NGO")

      toast.success("NGO deleted successfully")
      loadNGOs()
    } catch (error: any) {
      toast.error(error.message || "Failed to delete NGO")
    }
  }

  const filteredNGOs = ngos.filter(
    (ngo) =>
      ngo.ngoName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ngo.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ngo.registrationNumber.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>NGO List</CardTitle>
        <p className="text-sm text-muted-foreground">List of all the registered NGOs</p>
      </CardHeader>
      <CardContent>
        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <Input
            placeholder="Search By NGO Name"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Input placeholder="Search By Category" />
          <Input placeholder="Search By Registration Number" />
        </div>

        {isLoading ? (
          <p className="text-center py-12 text-muted-foreground">Loading...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="pb-3 text-sm font-medium">S.N</th>
                  <th className="pb-3 text-sm font-medium">NGO Name</th>
                  <th className="pb-3 text-sm font-medium">Category</th>
                  <th className="pb-3 text-sm font-medium">Address</th>
                  <th className="pb-3 text-sm font-medium">Registration Number</th>
                  <th className="pb-3 text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredNGOs.map((ngo, index) => (
                  <tr key={ngo._id} className="border-b border-border">
                    <td className="py-4 text-sm">{index + 1}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{(ngo.ngoName || "NG").slice(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{ngo.ngoName}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm">{ngo.category}</td>
                    <td className="py-4 text-sm">{ngo.address}</td>
                    <td className="py-4 text-sm">{ngo.registrationNumber}</td>
                    <td className="py-4">
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(ngo._id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
