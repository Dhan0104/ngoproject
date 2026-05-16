import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { FeedLayout } from "@/components/feed/feed-layout"
import { NGOSearchContent } from "@/components/search/ngo-search-content"

export default async function SearchPage() {
  const session = await getSession()

  if (!session) {
    redirect("/signin")
  }

  return (
    <FeedLayout user={session}>
      <NGOSearchContent />
    </FeedLayout>
  )
}
