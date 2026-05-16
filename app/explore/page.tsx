'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, MapPin, Users, Heart } from 'lucide-react';

interface NGO {
  _id: string;
  name: string;
  category: string;
  address: string;
  logo?: string;
  followerCount: number;
  mission?: string;
}

export default function ExplorePage() {
  const [ngos, setNgos] = useState<NGO[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = [
    'All Categories',
    'Education',
    'Health',
    'Environment',
    'Women',
    'Children',
    'Disability',
    'Other',
  ];

  useEffect(() => {
    fetchNGOs();
  }, [searchTerm, selectedCategory]);

  const fetchNGOs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (selectedCategory && selectedCategory !== 'All Categories') {
        params.append('category', selectedCategory);
      }

      const response = await fetch(`/api/ngos?${params}`);
      const data = await response.json();
      setNgos(data.data || []);
    } catch (error) {
      console.error('Error fetching NGOs:', error);
    } finally {
      setLoading(false);
    }
  };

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
            <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition">
              Dashboard
            </Link>
            <Link href="/events" className="text-muted-foreground hover:text-foreground transition">
              Events
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">
            Discover NGOs Making a Difference
          </h1>
          <p className="text-lg text-muted-foreground text-balance">
            Find and connect with organizations working towards causes you care about.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg p-6 border border-border mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Search NGO
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name or mission..."
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                {' '}
              </label>
              <button
                onClick={fetchNGOs}
                className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition font-semibold"
              >
                Search
              </button>
            </div>
          </div>
        </div>

        {/* NGO Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">Loading NGOs...</p>
            </div>
          ) : ngos.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No NGOs found. Try different search criteria.</p>
            </div>
          ) : (
            ngos.map(ngo => (
              <Link
                key={ngo._id}
                href={`/ngos/${ngo._id}`}
                className="bg-white rounded-lg border border-border overflow-hidden hover:shadow-lg transition group"
              >
                <div className="h-40 bg-gradient-to-br from-primary to-primary-foreground" />

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition">
                      {ngo.name}
                    </h3>
                  </div>

                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full">
                      {ngo.category}
                    </span>
                  </div>

                  {ngo.mission && (
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {ngo.mission}
                    </p>
                  )}

                  <div className="space-y-2 border-t border-border pt-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{ngo.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{ngo.followerCount} followers</span>
                    </div>
                  </div>

                  <button className="w-full mt-4 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-red-50 transition font-semibold flex items-center justify-center gap-2">
                    <Heart className="w-4 h-4" />
                    Follow
                  </button>
                </div>
              </Link>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
