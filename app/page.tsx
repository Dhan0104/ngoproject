import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Calendar, Hand } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary">
              <Heart className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-mono text-xl font-bold text-foreground">NGO CONNECTION</span>
          </div>
          <div className="flex items-center gap-4">
            {/* <Link href="/signin">
              <Button variant="ghost">Login</Button>
            </Link> */}
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 py-16 text-center md:py-24">
        <h1 className="mb-6 text-balance text-4xl font-bold leading-tight text-foreground md:text-6xl">
          Connecting NGOs with Supporters
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          A dedicated social platform where NGOs can share their work, organize events, and connect with volunteers and
          donors to create meaningful impact.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/signup/user">
            <Button size="lg" className="w-full sm:w-auto">
              Register as People
            </Button>
          </Link>
          <Link href="/signup/ngo">
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              Register as NGO
            </Button>
          </Link>
          <Link href="/signin">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
              Login
            </Button>
          </Link>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">NGO Newsfeed</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Stay updated with posts and images from NGOs you follow. Like, comment, and share to show your
                  support.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Volunteer Opportunities</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Find and register for volunteer opportunities with NGOs working on causes you care about.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Events & Campaigns</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Discover upcoming events, fundraising campaigns, and initiatives organized by NGOs.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Hand className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Donations</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Support causes you care about with integrated payment options for one-time and recurring donations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <h2 className="mb-4 text-center text-3xl font-bold text-foreground">How It Works</h2>
        <p className="mx-auto mb-12 max-w-2xl text-center leading-relaxed text-muted-foreground">
          Join our growing community of NGOs and supporters working together for positive change.
        </p>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
              1
            </div>
            <h3 className="mb-2 text-xl font-semibold text-foreground">Create Your Profile</h3>
            <p className="leading-relaxed text-muted-foreground">
              Sign up as a user or NGO with relevant information about your organization or interests.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
              2
            </div>
            <h3 className="mb-2 text-xl font-semibold text-foreground">Connect & Engage</h3>
            <p className="leading-relaxed text-muted-foreground">
              Follow NGOs, browse the newsfeed, engage with content, and discover events and volunteer opportunities.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
              3
            </div>
            <h3 className="mb-2 text-xl font-semibold text-foreground">Make an Impact</h3>
            <p className="leading-relaxed text-muted-foreground">
              Donate to causes, volunteer for events, or if you're an NGO, share updates and organize campaigns to drive
              change.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold text-foreground">Ready to Make an Impact?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Join our growing community of NGOs and supporters working together for positive change.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup/user">Get Started</Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 NGO Connect. All rights reserved.</p>
          <div className="mt-4 flex items-center justify-center gap-6">
            <Link href="#" className="hover:text-foreground">
              About
            </Link>
            <Link href="#" className="hover:text-foreground">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
