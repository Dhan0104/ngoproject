import { redirect } from "next/navigation"
import { getSession } from "@/lib/auth"
import { FeedLayout } from "@/components/feed/feed-layout"
import { NGOSearchSection } from "@/components/feed/ngo-search-section"
import { FeedContent } from "@/components/feed/feed-content"

export default async function FeedPage() {
  const session = await getSession()

  if (!session) {
    redirect("/signin")
  }

  return (
    <FeedLayout user={session}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FeedContent user={session} />
        </div>
        <div className="lg:col-span-1">
          <NGOSearchSection />
        </div>
      </div>
    </FeedLayout>
  )
}
