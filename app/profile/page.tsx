import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { FeedLayout } from "@/components/feed/feed-layout"
import { ProfileContent } from "@/components/profile/profile-content"

export default async function ProfilePage() {
  const session = await getSession()

  if (!session) {
    redirect("/signin")
  }

  return (
    <FeedLayout user={session}>
      <ProfileContent user={session} />
    </FeedLayout>
  )
}
