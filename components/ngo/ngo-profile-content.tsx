"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Globe, Phone, Mail, Calendar } from "lucide-react"
import { format } from "date-fns"
import type { SessionUser } from "@/lib/auth"

interface NGOProfileContentProps {
  ngo: any
  currentUser: SessionUser
}

export function NGOProfileContent({ ngo, currentUser }: NGOProfileContentProps) {
  return (
    <div className="container max-w-4xl mx-auto py-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start gap-6">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="text-2xl">{(ngo.ngoName || "NG").slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl font-bold">{ngo.ngoName}</h1>
                <Badge className="mt-2">{ngo.category}</Badge>
              </div>
              {ngo.bio && <p className="text-muted-foreground leading-relaxed">{ngo.bio}</p>}
              {ngo.mission && (
                <div>
                  <h3 className="font-semibold mb-1">Mission</h3>
                  <p className="text-sm text-muted-foreground">{ngo.mission}</p>
                </div>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 text-sm">
            {ngo.address && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{ngo.address}</span>
              </div>
            )}
            {ngo.email && (
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{ngo.email}</span>
              </div>
            )}
            {ngo.phone && (
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{ngo.phone}</span>
              </div>
            )}
            {ngo.website && (
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <a
                  href={ngo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {ngo.website}
                </a>
              </div>
            )}
            {ngo.registrationDate && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Registered {format(new Date(ngo.registrationDate), "MMMM yyyy")}</span>
              </div>
            )}
            {ngo.registrationNumber && (
              <div className="text-xs text-muted-foreground">Registration No: {ngo.registrationNumber}</div>
            )}
          </div>
          <Button className="w-full">Follow</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent>
          {ngo.contactPerson && (
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-medium">Contact Person:</span> {ngo.contactPerson.name}
              </p>
              {ngo.contactPerson.position && (
                <p>
                  <span className="font-medium">Position:</span> {ngo.contactPerson.position}
                </p>
              )}
              {ngo.contactPerson.email && (
                <p>
                  <span className="font-medium">Email:</span> {ngo.contactPerson.email}
                </p>
              )}
              {ngo.contactPerson.phone && (
                <p>
                  <span className="font-medium">Phone:</span> {ngo.contactPerson.phone}
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
