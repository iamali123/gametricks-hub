import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Star, Package, Hammer, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Skeleton } from '../components/ui/skeleton';
import { gamePlatforms, minecraftBlocks, minecraftGamesWithBlocks } from '../data/gamesData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useGame, useGameItems } from '../hooks/useGames';

const DEFAULT_ITEM_IMAGE = 'https://images.unsplash.com/photo-1754366125781-c56897ceae8b';

export default function GameDetails() {
  const { gameId } = useParams();
  const navigate = useNavigate();

  const { data: game, isLoading: gameLoading, isError: gameError, error: gameErrorObj } = useGame(gameId);
  const { data: gameItems = [], isLoading: itemsLoading, isError: itemsError } = useGameItems(gameId);

  const isMinecraftGame = minecraftGamesWithBlocks.includes(gameId || '');

  if (!game && !gameLoading && !gameError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl mb-4">Game not found</p>
          <Button onClick={() => navigate('/')} className="bg-purple-600 hover:bg-purple-700">
            Go Back Home
          </Button>
        </div>
      </div>
    );
  }

  if (gameError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col items-center gap-4 rounded-lg bg-red-500/10 border border-red-500/30 p-8">
            <AlertCircle className="w-12 h-12 text-red-400" />
            <p className="text-red-200 text-lg">Failed to load this game. Try again later.</p>
            <p className="text-red-300/80 text-sm">{gameErrorObj instanceof Error ? gameErrorObj.message : 'Unknown error'}</p>
            <Button onClick={() => navigate('/')} variant="outline" className="border-red-500/50 text-red-200">
              Go Back Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (gameLoading || !game) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="bg-black/30 backdrop-blur-sm border-b border-purple-500/20">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center gap-4">
              <Button onClick={() => navigate('/')} variant="ghost" size="icon" className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10">
                <ArrowLeft className="w-6 h-6" />
              </Button>
              <Skeleton className="w-12 h-12 rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-4 w-96" />
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Skeleton className="h-8 w-48 mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="bg-black/40 border-purple-500/30 overflow-hidden">
                <Skeleton className="h-56 w-full rounded-none" />
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const platform = gamePlatforms.find(p => p.id === game.platformId);

  const itemImages: { [key: string]: string } = {
    'dragon-pet': 'https://images.unsplash.com/photo-1772122450080-a8753397e1d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFnb24lMjBmYW50YXN5JTIwY3JlYXR1cmV8ZW58MXx8fHwxNzcyNzc5MDE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'unicorn-pet': 'https://images.unsplash.com/photo-1759670944001-430986689b77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmljb3JuJTIwbWFnaWNhbCUyMGNyZWF0dXJlfGVufDF8fHx8MTc3Mjc3OTAxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    'neon-car': 'https://images.unsplash.com/photo-1629935389411-1bb0ae0d1ffe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwc3BvcnRzJTIwY2FyfGVufDF8fHx8MTc3Mjc3OTAxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    'mansion': 'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtYW5zaW9uJTIwaG91c2V8ZW58MXx8fHwxNzcyNzc5MDE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'light-fruit': 'https://images.unsplash.com/photo-1730387508083-7b0ffeeda8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBhcHBsZSUyMGZydWl0fGVufDF8fHx8MTc3Mjc3OTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'dark-fruit': 'https://images.unsplash.com/photo-1772122450080-a8753397e1d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFnb24lMjBmYW50YXN5JTIwY3JlYXR1cmV8ZW58MXx8fHwxNzcyNzc5MDE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'legendary-sword': 'https://images.unsplash.com/photo-1757083840090-17a7bfca08c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd29yZCUyMG1lZGlldmFsJTIwd2VhcG9ufGVufDF8fHx8MTc3Mjc3OTAxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    'ship': 'https://images.unsplash.com/photo-1551873547-51a6abbde86d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndGElMjBjaXR5JTIwY2Fyc3xlbnwxfHx8fDE3NzI3Njc5NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'diamond-sword': 'https://images.unsplash.com/photo-1757083840090-17a7bfca08c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd29yZCUyMG1lZGlldmFsJTIwd2VhcG9ufGVufDF8fHx8MTc3Mjc3OTAxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    'enchanted-armor': 'https://images.unsplash.com/photo-1662434921251-a6eba45ac40c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwY3J5c3RhbCUyMGdlbXN0b25lfGVufDF8fHx8MTc3Mjc3OTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'elytra': 'https://images.unsplash.com/photo-1759670944001-430986689b77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmljb3JuJTIwbWFnaWNhbCUyMGNyZWF0dXJlfGVufDF8fHx8MTc3Mjc3OTAxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    'golden-apple': 'https://images.unsplash.com/photo-1730387508083-7b0ffeeda8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBhcHBsZSUyMGZydWl0fGVufDF8fHx8MTc3Mjc3OTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'scar': 'https://images.unsplash.com/photo-1639136204180-86c874bd395a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMHJpZmxlJTIwd2VhcG9ufGVufDF8fHx8MTc3Mjc3OTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'pump-shotgun': 'https://images.unsplash.com/photo-1639136204180-86c874bd395a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMHJpZmxlJTIwd2VhcG9ufGVufDF8fHx8MTc3Mjc3OTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'medkit': 'https://images.unsplash.com/photo-1730387508083-7b0ffeeda8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBhcHBsZSUyMGZydWl0fGVufDF8fHx8MTc3Mjc3OTAxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'victory-umbrella': 'https://images.unsplash.com/photo-1759670944001-430986689b77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmljb3JuJTIwbWFnaWNhbCUyMGNyZWF0dXJlfGVufDF8fHx8MTc3Mjc3OTAxNnww&ixlib=rb-4.1.0&q=80&w=1080',
  };

  const getItemImage = (item: { id: string; imageUrl?: string }) =>
    item.imageUrl || itemImages[item.id] || DEFAULT_ITEM_IMAGE;

  const rarityColors: { [key: string]: string } = {
    'Common': 'bg-gray-500',
    'Rare': 'bg-blue-500',
    'Epic': 'bg-purple-500',
    'Legendary': 'bg-yellow-500',
    'Mythical': 'bg-red-500',
    'Ultra Rare': 'bg-pink-500'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-black/30 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate(`/platform/${game.platformId}`)}
              variant="ghost"
              size="icon"
              className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            {platform && (
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${platform.color} flex items-center justify-center text-3xl`}>
                {platform.icon}
              </div>
            )}
            <div>
              <h1 className="text-3xl font-black text-white">{game.name}</h1>
              <p className="text-purple-300 text-sm">{game.description ?? ''}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Minecraft Blocks Section */}
      {isMinecraftGame && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-white mb-2 flex items-center gap-2">
              <Hammer className="w-6 h-6 text-green-400" />
              Most Common Blocks
            </h2>
            <p className="text-purple-300/80">
              Essential building blocks you'll use throughout your Minecraft adventure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {minecraftBlocks.map((block) => (
              <Card
                key={block.id}
                className="bg-black/40 border-green-500/30 hover:border-green-400 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 hover:scale-105 overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-green-900/50 to-emerald-900/50">
                  <ImageWithFallback
                    src={block.imageUrl}
                    alt={block.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  {block.renewable && (
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-green-600 text-white border-0">
                        Renewable
                      </Badge>
                    </div>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="text-lg text-white group-hover:text-green-400 transition-colors">
                    {block.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-purple-300/80 text-sm">
                    {block.description}
                  </p>
                  <div className="space-y-1 pt-2 border-t border-green-500/20">
                    {block.harvestTool && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-green-400/80">Harvest Tool:</span>
                        <span className="text-green-300 font-semibold">{block.harvestTool}</span>
                      </div>
                    )}
                    {block.blastResistance && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-green-400/80">Blast Resistance:</span>
                        <span className="text-green-300 font-semibold">{block.blastResistance}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Game Items */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-black text-white mb-2 flex items-center gap-2">
            <Package className="w-6 h-6 text-purple-400" />
            In-Game Items & Objects
          </h2>
          <p className="text-purple-300/80">
            Discover all the amazing items, weapons, and objects available in {game.name}
          </p>
        </div>

        {itemsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="bg-black/40 border-purple-500/30 overflow-hidden">
                <Skeleton className="h-56 w-full rounded-none" />
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : gameItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gameItems.map((item) => (
              <Card
                key={item.id}
                className="bg-black/40 border-purple-500/30 hover:border-purple-400 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 hover:scale-105 overflow-hidden group"
              >
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-purple-900/50 to-pink-900/50">
                  <ImageWithFallback
                    src={getItemImage(item)}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  {item.rarity && (
                    <div className="absolute top-3 right-3">
                      <Badge className={`${rarityColors[item.rarity]} text-white border-0 flex items-center gap-1`}>
                        <Star className="w-3 h-3" />
                        {item.rarity}
                      </Badge>
                    </div>
                  )}
                  {item.category && (
                    <div className="absolute top-3 left-3">
                      <Badge variant="outline" className="bg-black/60 text-purple-300 border-purple-500/30">
                        {item.category}
                      </Badge>
                    </div>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-white group-hover:text-purple-400 transition-colors">
                    {item.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-purple-300/80 text-sm">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-black/20 rounded-lg border border-purple-500/20">
            <Package className="w-16 h-16 text-purple-400/50 mx-auto mb-4" />
            <p className="text-purple-300 text-lg mb-2">No items available yet</p>
            <p className="text-purple-400/60 text-sm">
              Items and objects for this game will be added soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}