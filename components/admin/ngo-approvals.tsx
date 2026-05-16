"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Check, X } from "lucide-react"
import { toast } from "sonner"

interface NGOApprovalsProps {
  onUpdate: () => void
}

export function NGOApprovals({ onUpdate }: NGOApprovalsProps) {
  const [pendingNGOs, setPendingNGOs] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadPendingNGOs()
  }, [])

  const loadPendingNGOs = async () => {
    try {
      const response = await fetch("/api/admin/ngos/pending")
      if (response.ok) {
        const data = await response.json()
        setPendingNGOs(data.ngos)
      }
    } catch (error) {
      console.error("Failed to load pending NGOs:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleApprove = async (ngoId: string) => {
    try {
      const response = await fetch(`/api/admin/ngos/${ngoId}/approve`, {
        method: "POST",
      })

      if (!response.ok) throw new Error("Failed to approve NGO")

      toast.success("NGO approved successfully")
      loadPendingNGOs()
      onUpdate()
    } catch (error: any) {
      toast.error(error.message || "Failed to approve NGO")
    }
  }

  const handleReject = async (ngoId: string) => {
    try {
      const response = await fetch(`/api/admin/ngos/${ngoId}/reject`, {
        method: "POST",
      })

      if (!response.ok) throw new Error("Failed to reject NGO")

      toast.success("NGO rejected")
      loadPendingNGOs()
      onUpdate()
    } catch (error: any) {
      toast.error(error.message || "Failed to reject NGO")
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">Loading...</CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending NGO Approvals</CardTitle>
        <p className="text-sm text-muted-foreground">Review and approve NGO registration requests</p>
      </CardHeader>
      <CardContent>
        {pendingNGOs.length === 0 ? (
          <p className="text-center py-12 text-muted-foreground">No pending approvals</p>
        ) : (
          <div className="space-y-4">
            {pendingNGOs.map((ngo) => (
              <div key={ngo._id} className="flex items-start gap-4 rounded-lg border border-border p-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback>{(ngo.ngoName || "NG").slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold">{ngo.ngoName}</h3>
                  <p className="text-sm text-primary">{ngo.category}</p>
                  <div className="mt-2 grid gap-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Registration Number:</span> {ngo.registrationNumber}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Address:</span> {ngo.address}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Contact:</span> {ngo.phone} | {ngo.email}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Contact Person:</span> {ngo.contactPerson.fullName} (
                      {ngo.contactPerson.position})
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleApprove(ngo._id)}>
                    <Check className="mr-2 h-4 w-4" />
                    Approve
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleReject(ngo._id)}>
                    <X className="mr-2 h-4 w-4" />
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
