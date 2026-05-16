'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin, Globe, Phone, Heart, Users, Calendar } from 'lucide-react';

interface NGOProfile {
  ngo: {
    _id: string;
    name: string;
    category: string;
    address: string;
    phone: string;
    website?: string;
    mission: string;
    logo?: string;
    followerCount: number;
  };
  recentPosts: any[];
  upcomingEvents: any[];
}

export default function NGOProfilePage({ params }: { params: { id: string } }) {
  const [profile, setProfile] = useState<NGOProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [followed, setFollowed] = useState(false);

  useEffect(() => {
    fetchNGOProfile();
  }, [params.id]);

  const fetchNGOProfile = async () => {
    try {
      const response = await fetch(`/api/ngos/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setProfile(data);
      }
    } catch (error) {
      console.error('Error fetching NGO profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      const response = await fetch(`/api/ngos/${params.id}/follow`, {
        method: 'POST',
      });

      if (response.ok) {
        const data = await response.json();
        setFollowed(data.following);
        if (profile) {
          setProfile({
            ...profile,
            ngo: {
              ...profile.ngo,
              followerCount: data.followerCount,
            },
          });
        }
      }
    } catch (error) {
      console.error('Error following NGO:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">NGO not found</p>
      </div>
    );
  }

  const ngo = profile.ngo;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold">N</span>
            </div>
            <span className="font-bold text-lg">NGO Connect</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/explore" className="text-muted-foreground hover:text-foreground transition">
              Back to Explore
            </Link>
          </div>
        </div>
      </header>

      {/* Cover and Profile */}
      <div className="bg-white border-b border-border">
        <div className="h-64 bg-gradient-to-br from-primary to-primary-foreground" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="flex flex-col md:flex-row gap-6 -mt-24 relative z-10">
            <div className="w-32 h-32 rounded-lg bg-gray-300 border-4 border-white shadow-lg" />

            <div className="flex-1 flex flex-col justify-between pt-8">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">{ngo.name}</h1>
                <span className="inline-block px-4 py-1 bg-gray-100 text-gray-700 text-sm font-semibold rounded-full mb-4">
                  {ngo.category}
                </span>
              </div>

              <button
                onClick={handleFollow}
                className={`w-full md:w-48 px-6 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
                  followed
                    ? 'bg-gray-200 text-foreground hover:bg-gray-300'
                    : 'bg-primary text-white hover:opacity-90'
                }`}
              >
                <Heart className={`w-5 h-5 ${followed ? 'fill-current' : ''}`} />
                {followed ? 'Following' : 'Follow'}
              </button>
            </div>

            <div className="flex items-start gap-8 pt-8">
              <div>
                <p className="text-muted-foreground text-sm">Followers</p>
                <p className="text-3xl font-bold text-foreground">{ngo.followerCount}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <aside className="md:col-span-1">
            <div className="bg-white rounded-lg border border-border p-6 sticky top-20">
              <h2 className="text-lg font-bold text-foreground mb-4">About</h2>

              <div className="space-y-4">
                {ngo.mission && (
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Mission</p>
                    <p className="text-foreground text-sm">{ngo.mission}</p>
                  </div>
                )}

                <div className="border-t border-border pt-4">
                  <p className="text-muted-foreground text-sm mb-3 font-semibold">Contact Info</p>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <span className="text-foreground">{ngo.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                      <a href={`tel:${ngo.phone}`} className="text-primary hover:underline">
                        {ngo.phone}
                      </a>
                    </div>
                    {ngo.website && (
                      <div className="flex items-center gap-3">
                        <Globe className="w-4 h-4 text-primary flex-shrink-0" />
                        <a
                          href={ngo.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          Visit Website
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="md:col-span-2">
            {/* Recent Posts */}
            {profile.recentPosts.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-foreground mb-6">Recent Posts</h2>
                <div className="space-y-6">
                  {profile.recentPosts.map(post => (
                    <div key={post._id} className="bg-white rounded-lg border border-border p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gray-300" />
                        <div className="flex-1">
                          <h3 className="font-bold text-foreground">{ngo.name}</h3>
                          <p className="text-muted-foreground text-sm">
                            {new Date(post.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <p className="text-foreground mb-4">{post.content}</p>

                      <div className="flex items-center gap-6 pt-4 border-t border-border text-muted-foreground">
                        <button className="flex items-center gap-2 hover:text-primary transition">
                          <Heart className="w-5 h-5" />
                          <span className="text-sm">{post.likeCount}</span>
                        </button>
                        <button className="flex items-center gap-2 hover:text-primary transition">
                          <span className="text-sm">{post.commentCount} comments</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Upcoming Events */}
            {profile.upcomingEvents.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Upcoming Events</h2>
                <div className="space-y-4">
                  {profile.upcomingEvents.map(event => (
                    <div key={event._id} className="bg-white rounded-lg border border-border p-6">
                      <h3 className="text-xl font-bold text-foreground mb-2">{event.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {event.description}
                      </p>

                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(event.startDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{event.volunteers_count} volunteers</span>
                        </div>
                      </div>

                      <button className="mt-4 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-red-50 transition font-semibold">
                        Apply to Volunteer
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {profile.recentPosts.length === 0 && profile.upcomingEvents.length === 0 && (
              <div className="bg-white rounded-lg border border-border p-12 text-center">
                <p className="text-muted-foreground">No posts or events yet</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
