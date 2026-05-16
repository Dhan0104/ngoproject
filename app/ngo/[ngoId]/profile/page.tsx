import { redirect } from "next/navigation"
import { getSession } from "@/lib/auth"
import type { SessionUser } from "@/lib/auth"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"
import { NGOProfileContent } from "@/components/ngo/ngo-profile-content"

export default async function NGOProfilePage({ params }: { params: { ngoId: string } }) {
  const session = await getSession()
  if (!session) {
    redirect("/signin")
  }

  const db = await getDatabase()
  const ngo = await db.collection("ngos").findOne({ _id: new ObjectId(params.ngoId) })

  if (!ngo) {
    redirect("/feed")
  }

  return <NGOProfileContent ngo={JSON.parse(JSON.stringify(ngo))} currentUser={session.user as SessionUser} />
}
