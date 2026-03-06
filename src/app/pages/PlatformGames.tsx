import React from 'react';
import { Link, useParams, useNavigate } from 'react-router';
import { ArrowLeft, Gamepad2, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Skeleton } from '../components/ui/skeleton';
import { gamePlatforms } from '../data/gamesData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useGames } from '../hooks/useGames';

const DEFAULT_GAME_IMAGE = 'https://images.unsplash.com/photo-1754366125781-c56897ceae8b';

export default function PlatformGames() {
  const { platformId } = useParams();
  const navigate = useNavigate();
  const { data: games = [], isLoading, isError, error } = useGames();

  const platform = gamePlatforms.find(p => p.id === platformId);
  const platformGames = games.filter((g) => g.platformId === platformId);

  if (!platform) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl mb-4">Platform not found</p>
          <Button onClick={() => navigate('/')} className="bg-purple-600 hover:bg-purple-700">
            Go Back Home
          </Button>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col items-center gap-4 rounded-lg bg-red-500/10 border border-red-500/30 p-8">
            <AlertCircle className="w-12 h-12 text-red-400" />
            <p className="text-red-200 text-lg">Failed to load games. Try again later.</p>
            <p className="text-red-300/80 text-sm">{error instanceof Error ? error.message : 'Unknown error'}</p>
            <Button onClick={() => navigate('/')} variant="outline" className="border-red-500/50 text-red-200">
              Go Back Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="bg-black/30 backdrop-blur-sm border-b border-purple-500/20">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => navigate('/')}
                variant="ghost"
                size="icon"
                className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
              >
                <ArrowLeft className="w-6 h-6" />
              </Button>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${platform.color} flex items-center justify-center text-3xl`}>
                {platform.icon}
              </div>
              <div>
                <h1 className="text-3xl font-black text-white">{platform.name}</h1>
                <p className="text-purple-300 text-sm">{platform.description}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-purple-400" />
            Available Games
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="h-full bg-black/40 border-purple-500/30 overflow-hidden">
                <Skeleton className="h-48 w-full rounded-none" />
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-24" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const gameImages: { [key: string]: string } = {
    'adopt-me': 'https://images.unsplash.com/photo-1754366125781-c56897ceae8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2Jsb3glMjBnYW1lJTIwY29sb3JmdWx8ZW58MXx8fHwxNzcyNzMxNTg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'blox-fruits': 'https://images.unsplash.com/photo-1772122450080-a8753397e1d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFnb24lMjBmYW50YXN5JTIwY3JlYXR1cmV8ZW58MXx8fHwxNzcyNzc5MDE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'brookhaven': 'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtYW5zaW9uJTIwaG91c2V8ZW58MXx8fHwxNzcyNzc5MDE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'tower-of-hell': 'https://images.unsplash.com/photo-1629935389411-1bb0ae0d1ffe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwc3BvcnRzJTIwY2FyfGVufDF8fHx8MTc3Mjc3OTAxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    'survival': 'https://images.unsplash.com/photo-1565438811979-41973030bd7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lY3JhZnQlMjBsYW5kc2NhcGUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzI3NzkwMTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'creative': 'https://images.unsplash.com/photo-1662434921251-a6eba45ac40c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwY3J5c3RhbCUyMGdlbXN0b25lfGVufDF8fHx8MTc3Mjc3OTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'skyblock': 'https://images.unsplash.com/photo-1757083840090-17a7bfca08c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd29yZCUyMG1lZGlldmFsJTIwd2VhcG9ufGVufDF8fHx8MTc3Mjc3OTAxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    'bedwars': 'https://images.unsplash.com/photo-1730387508083-7b0ffeeda8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBhcHBsZSUyMGZydWl0fGVufDF8fHx8MTc3Mjc3OTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'battle-royale': 'https://images.unsplash.com/photo-1726935043403-29a87cfe895c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3J0bml0ZSUyMGJhdHRsZSUyMHJveWFsZXxlbnwxfHx8fDE3NzI3NzkwMTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'zero-build': 'https://images.unsplash.com/photo-1639136204180-86c874bd395a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMHJpZmxlJTIwd2VhcG9ufGVufDF8fHx8MTc3Mjc3OTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'creative-mode': 'https://images.unsplash.com/photo-1754366125781-c56897ceae8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2Jsb3glMjBnYW1lJTIwY29sb3JmdWx8ZW58MXx8fHwxNzcyNzMxNTg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'story-mode': 'https://images.unsplash.com/photo-1551873547-51a6abbde86d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndGElMjBjaXR5JTIwY2Fyc3xlbnwxfHx8fDE3NzI3Njc5NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'gta-online': 'https://images.unsplash.com/photo-1629935389411-1bb0ae0d1ffe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwc3BvcnRzJTIwY2FyfGVufDF8fHx8MTc3Mjc3OTAxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    'competitive': 'https://images.unsplash.com/photo-1639136204180-86c874bd395a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMHJpZmxlJTIwd2VhcG9ufGVufDF8fHx8MTc3Mjc3OTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'spike-rush': 'https://images.unsplash.com/photo-1757083840090-17a7bfca08c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd29yZCUyMG1lZGlldmFsJTIwd2VhcG9ufGVufDF8fHx8MTc3Mjc3OTAxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    'summoners-rift': 'https://images.unsplash.com/photo-1772122450080-a8753397e1d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFnb24lMjBmYW50YXN5JTIwY3JlYXR1cmV8ZW58MXx8fHwxNzcyNzc5MDE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'aram': 'https://images.unsplash.com/photo-1759670944001-430986689b77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmljb3JuJTIwbWFnaWNhbCUyMGNyZWF0dXJlfGVufDF8fHx8MTc3Mjc3OTAxNnww&ixlib=rb-4.1.0&q=80&w=1080',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-black/30 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate('/')}
              variant="ghost"
              size="icon"
              className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${platform.color} flex items-center justify-center text-3xl`}>
              {platform.icon}
            </div>
            <div>
              <h1 className="text-3xl font-black text-white">{platform.name}</h1>
              <p className="text-purple-300 text-sm">{platform.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
          <Gamepad2 className="w-6 h-6 text-purple-400" />
          Available Games
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platformGames.map((game) => (
            <Link
              key={game.id}
              to={`/game/${game.id}`}
              className="group"
            >
              <Card className="h-full bg-black/40 border-purple-500/30 hover:border-purple-400 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 hover:scale-105 overflow-hidden">
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-900/50 to-pink-900/50">
                  <ImageWithFallback
                    src={game.thumbnail || gameImages[game.id] || DEFAULT_GAME_IMAGE}
                    alt={game.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-white group-hover:text-purple-400 transition-colors">
                    {game.name}
                  </CardTitle>
                  <CardDescription className="text-purple-300/80">
                    {game.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-purple-400 text-sm font-semibold">
                    <span>View Details</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {platformGames.length === 0 && (
          <div className="text-center py-12">
            <p className="text-purple-300 text-lg">No games available for this platform yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
