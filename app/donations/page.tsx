import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { FeedLayout } from "@/components/feed/feed-layout"
import { DonationsContent } from "@/components/donations/donations-content"

export default async function DonationsPage() {
  const session = await getSession()

  if (!session) {
    redirect("/signin")
  }

  return (
    <FeedLayout user={session}>
      <DonationsContent user={session} />
    </FeedLayout>
  )
}
