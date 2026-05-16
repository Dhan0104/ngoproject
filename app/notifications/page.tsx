import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { FeedLayout } from "@/components/feed/feed-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function NotificationsPage() {
  const session = await getSession()

  if (!session) {
    redirect("/signin")
  }

  return (
    <FeedLayout user={session}>
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center py-12 text-muted-foreground">No new notifications</p>
        </CardContent>
      </Card>
    </FeedLayout>
  )
}
