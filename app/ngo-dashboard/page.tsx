'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogOut, Plus, Users, Calendar, Heart } from 'lucide-react';

export default function NGODashboardPage() {
  const router = useRouter();
  const [showPostModal, setShowPostModal] = useState(false);
  const [postContent, setPostContent] = useState('');

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: postContent,
          images: [],
        }),
      });

      if (response.ok) {
        setPostContent('');
        setShowPostModal(false);
        // Refresh posts
        window.location.reload();
      }
    } catch (error) {
      console.error('Error creating post:', error);
    }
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
            <Link href="/ngo-profile" className="text-muted-foreground hover:text-foreground transition">
              Profile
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="md:col-span-1">
            <div className="bg-white rounded-lg p-6 border border-border sticky top-20">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4" />
                <h2 className="text-xl font-bold text-foreground">NGO Name</h2>
                <p className="text-muted-foreground text-sm">Education</p>
              </div>

              <div className="space-y-3 border-t border-border pt-6">
                <div className="p-3 bg-gray-50 rounded">
                  <p className="text-muted-foreground text-xs mb-1">Followers</p>
                  <p className="text-2xl font-bold text-foreground">1,234</p>
                </div>
                <Link
                  href="/ngo-profile"
                  className="block px-4 py-2 text-foreground hover:bg-gray-100 rounded transition"
                >
                  Edit Profile
                </Link>
                <Link
                  href="/ngo-events"
                  className="block px-4 py-2 text-foreground hover:bg-gray-100 rounded transition"
                >
                  Manage Events
                </Link>
                <Link
                  href="/ngo-donations"
                  className="block px-4 py-2 text-foreground hover:bg-gray-100 rounded transition"
                >
                  View Donations
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Feed */}
          <div className="md:col-span-3">
            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-lg p-6 border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="text-blue-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Total Followers</p>
                    <p className="text-2xl font-bold text-foreground">1,234</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
                    <Calendar className="text-cyan-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Active Events</p>
                    <p className="text-2xl font-bold text-foreground">5</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <Heart className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Total Donations</p>
                    <p className="text-2xl font-bold text-foreground">$5,234</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Create Post */}
            <div className="bg-white rounded-lg p-6 border border-border mb-8">
              <button
                onClick={() => setShowPostModal(true)}
                className="w-full flex items-center gap-3 text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <div className="w-10 h-10 bg-gray-300 rounded-full" />
                <span className="text-muted-foreground">What&apos;s new with your organization?</span>
              </button>
            </div>

            {/* Posts */}
            <div className="space-y-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-lg p-6 border border-border">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-gray-300 rounded-full" />
                    <div className="flex-1">
                      <h3 className="font-bold text-foreground">Your NGO Name</h3>
                      <p className="text-muted-foreground text-sm">2 days ago</p>
                    </div>
                  </div>

                  <p className="text-foreground mb-4">
                    Check out the amazing work our team is doing in the community. We&apos;re making a real difference!
                  </p>

                  <div className="flex items-center gap-6 pt-4 border-t border-border text-muted-foreground">
                    <button className="flex items-center gap-2 hover:text-primary transition">
                      <Heart className="w-5 h-5" />
                      <span className="text-sm">123</span>
                    </button>
                    <button className="flex items-center gap-2 hover:text-primary transition">
                      <span className="text-sm">45 comments</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Post Modal */}
      {showPostModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-foreground mb-4">Create Post</h2>
            <form onSubmit={handleCreatePost} className="space-y-4">
              <textarea
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="What's on your mind?"
                rows={5}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
                required
              />

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition"
                >
                  Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
