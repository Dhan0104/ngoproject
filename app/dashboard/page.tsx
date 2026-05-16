'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogOut, Heart, Calendar, Search, Bell } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold">N</span>
            </div>
            <span className="font-bold text-lg">NGO Connect</span>
          </div>

          <nav className="flex items-center gap-8">
            <Link href="/explore" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
              <Search className="w-5 h-5" />
              <span className="hidden sm:inline">Explore</span>
            </Link>
            <Link href="/events" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
              <Calendar className="w-5 h-5" />
              <span className="hidden sm:inline">Events</span>
            </Link>
            <Link href="/donations" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
              <Heart className="w-5 h-5" />
              <span className="hidden sm:inline">Donate</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <aside className="md:col-span-1">
            <div className="bg-white rounded-lg p-6 border border-border sticky top-20">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4" />
                <h2 className="text-xl font-bold text-foreground">User Profile</h2>
                <p className="text-muted-foreground text-sm">user@example.com</p>
              </div>

              <div className="space-y-3 border-t border-border pt-6">
                <Link
                  href="/profile"
                  className="block px-4 py-2 text-foreground hover:bg-gray-100 rounded transition"
                >
                  Edit Profile
                </Link>
                <Link
                  href="/my-donations"
                  className="block px-4 py-2 text-foreground hover:bg-gray-100 rounded transition"
                >
                  My Donations
                </Link>
                <Link
                  href="/my-volunteer"
                  className="block px-4 py-2 text-foreground hover:bg-gray-100 rounded transition"
                >
                  My Volunteer Activities
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Feed */}
          <div className="md:col-span-2">
            {/* Welcome Section */}
            <div className="bg-white rounded-lg p-8 border border-border mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome to NGO Connect!</h1>
              <p className="text-muted-foreground mb-6">
                Discover NGOs, volunteer for meaningful causes, and make an impact in your community.
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                <Link
                  href="/explore"
                  className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition text-center"
                >
                  Explore NGOs
                </Link>
                <Link
                  href="/events"
                  className="px-6 py-3 border border-border rounded-lg font-semibold hover:bg-gray-50 transition text-center"
                >
                  Browse Events
                </Link>
                <Link
                  href="/donations"
                  className="px-6 py-3 border border-border rounded-lg font-semibold hover:bg-gray-50 transition text-center"
                >
                  Donate Now
                </Link>
              </div>
            </div>

            {/* Featured Events */}
            <div className="bg-white rounded-lg p-8 border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-6">Featured Events</h2>
              <div className="grid gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="p-4 border border-border rounded-lg hover:shadow-md transition">
                    <h3 className="font-bold text-foreground mb-2">Event {i}</h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      Join this amazing event and make a difference in the community.
                    </p>
                    <button className="px-4 py-2 bg-primary text-white rounded text-sm font-semibold hover:opacity-90 transition">
                      Learn More
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
