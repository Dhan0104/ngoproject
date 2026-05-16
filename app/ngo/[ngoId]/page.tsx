import { getSession } from "@/lib/auth"
import { redirect, notFound } from "next/navigation"
import { FeedLayout } from "@/components/feed/feed-layout"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Calendar } from "lucide-react"

export default async function NGOProfilePage({ params }: { params: Promise<{ ngoId: string }> }) {
  const session = await getSession()
  const { ngoId } = await params

  if (!session) {
    redirect("/signin")
  }

  const db = await getDatabase()
  const ngo = await db.collection("ngos").findOne({ _id: new ObjectId(ngoId), isApproved: true })

  if (!ngo) {
    notFound()
  }

  return (
    <FeedLayout user={session}>
      <Card>
        <CardHeader>
          <div className="flex items-start gap-6">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="text-2xl">{(ngo.ngoName || "NG").slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-3xl font-bold">{ngo.ngoName}</h1>
              <p className="text-primary font-medium">{ngo.category}</p>
              {ngo.mission && <p className="mt-2 text-muted-foreground leading-relaxed">{ngo.mission}</p>}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Address</p>
                <p className="text-sm text-muted-foreground">{ngo.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Phone</p>
                <p className="text-sm text-muted-foreground">{ngo.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Email</p>
                <p className="text-sm text-muted-foreground">{ngo.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Registration</p>
                <p className="text-sm text-muted-foreground">{ngo.registrationNumber}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Button className="flex-1">Follow</Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              Donate
            </Button>
          </div>
        </CardContent>
      </Card>
    </FeedLayout>
  )
}
