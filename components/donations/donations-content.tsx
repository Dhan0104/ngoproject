"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Hand } from "lucide-react"
import type { SessionUser } from "@/lib/auth"

interface DonationsContentProps {
  user: SessionUser
}

export function DonationsContent({ user }: DonationsContentProps) {
  const [ngos, setNgos] = useState<any[]>([])
  const [donations, setDonations] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [ngosRes, donationsRes] = await Promise.all([fetch("/api/ngos/featured"), fetch("/api/donations/my")])

      if (ngosRes.ok) {
        const data = await ngosRes.json()
        setNgos(data.ngos || [])
      }

      if (donationsRes.ok) {
        const data = await donationsRes.json()
        setDonations(data.donations || [])
      }
    } catch (error) {
      console.error("Failed to load data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Support NGOs</CardTitle>
          <p className="text-sm text-muted-foreground">Make a difference by supporting causes you care about</p>
        </CardHeader>
        <CardContent>
          {ngos.length === 0 ? (
            <p className="text-center py-12 text-muted-foreground">No NGOs available</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {ngos.map((ngo) => (
                <Card key={ngo._id}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback>{(ngo.ngoName || "NG").slice(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold">{ngo.ngoName}</h3>
                        <p className="text-sm text-primary">{ngo.category}</p>
                        <Button className="mt-3 w-full" size="sm">
                          <Hand className="mr-2 h-4 w-4" />
                          Donate Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {user.role !== "ngo" && (
        <Card>
          <CardHeader>
            <CardTitle>Your Donations</CardTitle>
          </CardHeader>
          <CardContent>
            {donations.length === 0 ? (
              <p className="text-center py-12 text-muted-foreground">You haven't made any donations yet</p>
            ) : (
              <div className="space-y-4">
                {donations.map((donation) => (
                  <div key={donation._id} className="flex items-center justify-between border-b border-border pb-4">
                    <div>
                      <p className="font-medium">{donation.ngoName}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(donation.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <p className="font-semibold">${donation.amount}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
