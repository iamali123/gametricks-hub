import React, { useState } from 'react';
import { Link } from 'react-router';
import { Search, Gamepad2 } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { gamePlatforms } from '../data/gamesData';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlatforms = gamePlatforms.filter(platform =>
    platform.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    platform.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-black/30 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Gamepad2 className="w-10 h-10 text-purple-400" />
            <div>
              <h1 className="text-3xl font-black text-white">GameTricks Hub</h1>
              <p className="text-purple-300 text-sm">Your Ultimate Source for Gaming Tips, Tricks & Information</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Search Bar */}
        <div className="mb-12">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
              <Input
                type="text"
                placeholder="Search for game platforms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg bg-black/40 border-purple-500/30 text-white placeholder:text-purple-300/50 focus:border-purple-400 focus:ring-purple-400/20"
              />
            </div>
          </div>
        </div>

        {/* Platform Cards */}
        <div>
          <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
            <span className="text-purple-400">▶</span> Game Platforms
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlatforms.map((platform) => (
              <Link
                key={platform.id}
                to={`/platform/${platform.id}`}
                className="group"
              >
                <Card className="h-full bg-black/40 border-purple-500/30 hover:border-purple-400 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 hover:scale-105 cursor-pointer">
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${platform.color} flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform`}>
                      {platform.icon}
                    </div>
                    <CardTitle className="text-2xl text-white group-hover:text-purple-400 transition-colors">
                      {platform.name}
                    </CardTitle>
                    <CardDescription className="text-purple-300/80">
                      {platform.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-purple-400 text-sm font-semibold">
                      <span>Explore Games</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* No Results */}
        {filteredPlatforms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-purple-300 text-lg">No platforms found. Try a different search!</p>
          </div>
        )}
      </div>
    </div>
  );
}