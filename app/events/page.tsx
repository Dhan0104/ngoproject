import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { FeedLayout } from "@/components/feed/feed-layout"
import { EventsContent } from "@/components/events/events-content"

export default async function EventsPage() {
  const session = await getSession()

  if (!session) {
    redirect("/signin")
  }

  return (
    <FeedLayout user={session}>
      <EventsContent user={session} />
    </FeedLayout>
  )
}
