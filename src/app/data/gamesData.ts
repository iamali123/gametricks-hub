export interface GamePlatform {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  tipsCount?: number;
}

export interface Game {
  id: string;
  platformId: string;
  name: string;
  description: string;
  imageUrl: string;
  items: GameItem[];
  tips?: GameTip[];
}

export interface GameTip {
  id: string;
  title: string;
  description: string;
  category: 'Beginner' | 'Advanced' | 'Pro' | 'Strategy' | 'Combat' | 'Building' | 'Survival';
  difficulty?: string;
}

export interface GameItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  rarity?: string;
  category?: string;
  tips?: string;
}

export interface MinecraftBlock {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  harvestTool?: string;
  blastResistance?: string;
  renewable?: boolean;
  tips?: string;
}

export const gamePlatforms: GamePlatform[] = [
  {
    id: 'roblox',
    name: 'Roblox',
    description: 'Imagination Platform - Create, Play, Share',
    icon: '🎮',
    color: 'from-red-500 to-red-600'
  },
  {
    id: 'minecraft',
    name: 'Minecraft',
    description: 'Build, Explore, Survive',
    icon: '⛏️',
    color: 'from-green-500 to-green-600'
  },
  {
    id: 'fortnite',
    name: 'Fortnite',
    description: 'Battle Royale - Last One Standing',
    icon: '🎯',
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'gta',
    name: 'GTA V',
    description: 'Open World Action Adventure',
    icon: '🚗',
    color: 'from-yellow-500 to-orange-600'
  },
  {
    id: 'valorant',
    name: 'Valorant',
    description: 'Tactical 5v5 Shooter',
    icon: '🔫',
    color: 'from-pink-500 to-rose-600'
  },
  {
    id: 'league',
    name: 'League of Legends',
    description: 'MOBA - Summoner\'s Rift',
    icon: '⚔️',
    color: 'from-blue-500 to-cyan-600'
  }
];

export const games: Game[] = [
  // Roblox Games
  {
    id: 'adopt-me',
    platformId: 'roblox',
    name: 'Adopt Me!',
    description: 'Raise and dress cute pets, decorate your house, and play with friends',
    imageUrl: '',
    items: []
  },
  {
    id: 'blox-fruits',
    platformId: 'roblox',
    name: 'Blox Fruits',
    description: 'Become a master swordsman or a powerful blox fruit user',
    imageUrl: '',
    items: []
  },
  {
    id: 'brookhaven',
    platformId: 'roblox',
    name: 'Brookhaven RP',
    description: 'Welcome to Brookhaven! Role-play in your dream home',
    imageUrl: '',
    items: []
  },
  {
    id: 'tower-of-hell',
    platformId: 'roblox',
    name: 'Tower of Hell',
    description: 'Race to the top in this intense obby challenge',
    imageUrl: '',
    items: []
  },
  // Minecraft Games
  {
    id: 'survival',
    platformId: 'minecraft',
    name: 'Survival Mode',
    description: 'Gather resources, build shelter, and survive the night',
    imageUrl: '',
    items: []
  },
  {
    id: 'creative',
    platformId: 'minecraft',
    name: 'Creative Mode',
    description: 'Unlimited resources to build anything you can imagine',
    imageUrl: '',
    items: []
  },
  {
    id: 'skyblock',
    platformId: 'minecraft',
    name: 'Skyblock',
    description: 'Start on a floating island and expand your empire',
    imageUrl: '',
    items: []
  },
  {
    id: 'bedwars',
    platformId: 'minecraft',
    name: 'Bed Wars',
    description: 'Protect your bed and destroy the enemy beds',
    imageUrl: '',
    items: []
  },
  // Fortnite
  {
    id: 'battle-royale',
    platformId: 'fortnite',
    name: 'Battle Royale',
    description: '100 players, last one standing wins',
    imageUrl: '',
    items: []
  },
  {
    id: 'zero-build',
    platformId: 'fortnite',
    name: 'Zero Build',
    description: 'Pure gunplay without building mechanics',
    imageUrl: '',
    items: []
  },
  {
    id: 'creative-mode',
    platformId: 'fortnite',
    name: 'Creative',
    description: 'Build your own islands and game modes',
    imageUrl: '',
    items: []
  },
  // GTA V
  {
    id: 'story-mode',
    platformId: 'gta',
    name: 'Story Mode',
    description: 'Follow the story of three criminals in Los Santos',
    imageUrl: '',
    items: []
  },
  {
    id: 'gta-online',
    platformId: 'gta',
    name: 'GTA Online',
    description: 'Build your criminal empire in multiplayer',
    imageUrl: '',
    items: []
  },
  // Valorant
  {
    id: 'competitive',
    platformId: 'valorant',
    name: 'Competitive',
    description: 'Ranked matches with skill-based matchmaking',
    imageUrl: '',
    items: []
  },
  {
    id: 'spike-rush',
    platformId: 'valorant',
    name: 'Spike Rush',
    description: 'Quick 4-round matches with random abilities',
    imageUrl: '',
    items: []
  },
  // League of Legends
  {
    id: 'summoners-rift',
    platformId: 'league',
    name: 'Summoner\'s Rift',
    description: 'Classic 5v5 MOBA experience',
    imageUrl: '',
    items: []
  },
  {
    id: 'aram',
    platformId: 'league',
    name: 'ARAM',
    description: 'All Random All Mid - fast-paced 5v5 battles',
    imageUrl: '',
    items: []
  }
];

// Game items for Adopt Me
export const adoptMeItems: GameItem[] = [
  {
    id: 'dragon-pet',
    name: 'Dragon',
    description: 'A legendary flying pet that breathes fire',
    imageUrl: '',
    rarity: 'Legendary',
    category: 'Pet'
  },
  {
    id: 'unicorn-pet',
    name: 'Unicorn',
    description: 'A magical legendary pet with a golden horn',
    imageUrl: '',
    rarity: 'Legendary',
    category: 'Pet'
  },
  {
    id: 'neon-car',
    name: 'Neon Sports Car',
    description: 'A sleek vehicle with glowing neon lights',
    imageUrl: '',
    rarity: 'Ultra Rare',
    category: 'Vehicle'
  },
  {
    id: 'mansion',
    name: 'Luxury Mansion',
    description: 'A multi-story house with premium furniture',
    imageUrl: '',
    rarity: 'Rare',
    category: 'House'
  }
];

export const bloxFruitsItems: GameItem[] = [
  {
    id: 'light-fruit',
    name: 'Light Fruit',
    description: 'Move at the speed of light and shoot laser beams',
    imageUrl: '',
    rarity: 'Legendary',
    category: 'Devil Fruit'
  },
  {
    id: 'dark-fruit',
    name: 'Dark Fruit',
    description: 'Control darkness and create black holes',
    imageUrl: '',
    rarity: 'Legendary',
    category: 'Devil Fruit'
  },
  {
    id: 'legendary-sword',
    name: 'True Triple Katana',
    description: 'The ultimate sword with devastating attacks',
    imageUrl: '',
    rarity: 'Mythical',
    category: 'Weapon'
  },
  {
    id: 'ship',
    name: 'Pirate Ship',
    description: 'Sail across the seas in style',
    imageUrl: '',
    rarity: 'Rare',
    category: 'Vehicle'
  }
];

export const minecraftSurvivalItems: GameItem[] = [
  {
    id: 'diamond-sword',
    name: 'Diamond Sword',
    description: 'A powerful weapon crafted from diamonds',
    imageUrl: '',
    rarity: 'Rare',
    category: 'Weapon'
  },
  {
    id: 'enchanted-armor',
    name: 'Enchanted Diamond Armor',
    description: 'Full set with Protection IV and Unbreaking III',
    imageUrl: '',
    rarity: 'Epic',
    category: 'Armor'
  },
  {
    id: 'elytra',
    name: 'Elytra',
    description: 'Wings that let you glide through the air',
    imageUrl: '',
    rarity: 'Legendary',
    category: 'Equipment'
  },
  {
    id: 'golden-apple',
    name: 'Enchanted Golden Apple',
    description: 'Provides powerful regeneration and absorption',
    imageUrl: '',
    rarity: 'Epic',
    category: 'Consumable'
  }
];

export const fortniteBRItems: GameItem[] = [
  {
    id: 'scar',
    name: 'Legendary SCAR',
    description: 'High-damage assault rifle with perfect accuracy',
    imageUrl: '',
    rarity: 'Legendary',
    category: 'Weapon'
  },
  {
    id: 'pump-shotgun',
    name: 'Pump Shotgun',
    description: 'One-shot potential with headshots',
    imageUrl: '',
    rarity: 'Epic',
    category: 'Weapon'
  },
  {
    id: 'medkit',
    name: 'Medkit',
    description: 'Restore health to full in 10 seconds',
    imageUrl: '',
    rarity: 'Rare',
    category: 'Healing'
  },
  {
    id: 'victory-umbrella',
    name: 'Victory Umbrella',
    description: 'Exclusive glider for winning a match',
    imageUrl: '',
    rarity: 'Legendary',
    category: 'Cosmetic'
  }
];

// Map game items to games
export const gameItemsMap: { [gameId: string]: GameItem[] } = {
  'adopt-me': adoptMeItems,
  'blox-fruits': bloxFruitsItems,
  'survival': minecraftSurvivalItems,
  'battle-royale': fortniteBRItems
};

// Minecraft Blocks Data
export const minecraftBlocks: MinecraftBlock[] = [
  {
    id: 'dirt',
    name: 'Dirt',
    description: 'The most basic and abundant block in Minecraft. Found everywhere underground and on the surface.',
    imageUrl: 'https://images.unsplash.com/photo-1713000774360-1b1b465696fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXJ0JTIwc29pbCUyMGVhcnRofGVufDF8fHx8MTc3Mjc3OTQ5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    harvestTool: 'Shovel',
    blastResistance: '0.5',
    renewable: true
  },
  {
    id: 'stone',
    name: 'Stone',
    description: 'A solid block found underground. Can be mined for cobblestone and is essential for crafting.',
    imageUrl: 'https://images.unsplash.com/photo-1621848257160-b59dd77aea99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9uZSUyMHJvY2slMjB0ZXh0dXJlfGVufDF8fHx8MTc3Mjc3OTQ5OHww&ixlib=rb-4.1.0&q=80&w=1080',
    harvestTool: 'Pickaxe',
    blastResistance: '6',
    renewable: false
  },
  {
    id: 'grass-block',
    name: 'Grass Block',
    description: 'Dirt with grass on top. Spreads to nearby dirt blocks and is where most passive mobs spawn.',
    imageUrl: 'https://images.unsplash.com/photo-1643297797538-55e1cd426565?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFzcyUyMGdyZWVuJTIwbmF0dXJlfGVufDF8fHx8MTc3Mjc3OTQ5OHww&ixlib=rb-4.1.0&q=80&w=1080',
    harvestTool: 'Shovel',
    blastResistance: '0.6',
    renewable: true
  },
  {
    id: 'wood-planks',
    name: 'Wood Planks',
    description: 'Crafted from logs. Used for building and crafting tools, weapons, and furniture.',
    imageUrl: 'https://images.unsplash.com/photo-1738965742812-bc1f957c01e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kJTIwcGxhbmtzJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzI3MjYxMjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    harvestTool: 'Axe',
    blastResistance: '3',
    renewable: true
  },
  {
    id: 'cobblestone',
    name: 'Cobblestone',
    description: 'Obtained from mining stone. Used for building and crafting furnaces and stone tools.',
    imageUrl: 'https://images.unsplash.com/photo-1711486275643-6a4761887424?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2JibGVzdG9uZSUyMHRleHR1cmUlMjB3YWxsfGVufDF8fHx8MTc3Mjc3OTQ5OXww&ixlib=rb-4.1.0&q=80&w=1080',
    harvestTool: 'Pickaxe',
    blastResistance: '6',
    renewable: true
  },
  {
    id: 'sand',
    name: 'Sand',
    description: 'Found near water and in deserts. Used for making glass and concrete. Affected by gravity.',
    imageUrl: 'https://images.unsplash.com/photo-1686042573444-b6c7cf093fc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kJTIwYmVhY2glMjB0ZXh0dXJlfGVufDF8fHx8MTc3Mjc3OTQ5OXww&ixlib=rb-4.1.0&q=80&w=1080',
    harvestTool: 'Shovel',
    blastResistance: '0.5',
    renewable: true
  },
  {
    id: 'glass',
    name: 'Glass',
    description: 'Transparent block made from smelting sand. Perfect for windows and greenhouses.',
    imageUrl: 'https://images.unsplash.com/photo-1549839731-9652aa56a8cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFzcyUyMHRyYW5zcGFyZW50JTIwd2luZG93fGVufDF8fHx8MTc3Mjc3OTUwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    harvestTool: 'None',
    blastResistance: '0.3',
    renewable: true
  },
  {
    id: 'bricks',
    name: 'Bricks',
    description: 'Crafted from clay. A decorative building block with a classic look.',
    imageUrl: 'https://images.unsplash.com/photo-1612254284411-072ef43e0095?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmljayUyMHdhbGwlMjByZWR8ZW58MXx8fHwxNzcyNzc5NTAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    harvestTool: 'Pickaxe',
    blastResistance: '6',
    renewable: true
  }
];

// Map Minecraft blocks to games
export const minecraftGamesWithBlocks = ['survival', 'creative', 'skyblock', 'bedwars'];

// Tips and Tricks for Minecraft Survival
export const minecraftSurvivalTips: GameTip[] = [
  {
    id: 'tip-1',
    title: 'Never dig straight down',
    description: 'Always dig in a staircase pattern or 2x1 blocks to avoid falling into lava or caves. This is the golden rule of Minecraft survival!',
    category: 'Beginner',
    difficulty: 'Essential'
  },
  {
    id: 'tip-2',
    title: 'Build a shelter before nightfall',
    description: 'On your first day, gather wood and build a simple shelter before night. Hostile mobs spawn in darkness and will attack you.',
    category: 'Beginner',
    difficulty: 'Essential'
  },
  {
    id: 'tip-3',
    title: 'Create a bed as soon as possible',
    description: 'Craft a bed using 3 wool (from sheep) and 3 planks. Sleeping sets your spawn point and skips the dangerous night.',
    category: 'Beginner',
    difficulty: 'Important'
  },
  {
    id: 'tip-4',
    title: 'Always carry a water bucket',
    description: 'A water bucket can save your life! Use it to extinguish fires, create obsidian, climb down cliffs safely, or stop fall damage.',
    category: 'Advanced',
    difficulty: 'Pro Tip'
  },
  {
    id: 'tip-5',
    title: 'Mine at Y-level 11 for diamonds',
    description: 'Press F3 to see coordinates. Mine at Y=11 to find diamonds while avoiding most lava lakes. Use branch mining for efficiency.',
    category: 'Advanced',
    difficulty: 'Important'
  },
  {
    id: 'tip-6',
    title: 'Enchant smartly with the best levels',
    description: 'Use level 30 enchantments for best results. Build bookshelves around your enchanting table (15 bookshelves for max level).',
    category: 'Pro',
    difficulty: 'Advanced'
  },
  {
    id: 'tip-7',
    title: 'Create an automated food farm',
    description: 'Build farms for wheat, carrots, and potatoes near water. Use bone meal to speed up growth. Never go hungry again!',
    category: 'Survival',
    difficulty: 'Important'
  },
  {
    id: 'tip-8',
    title: 'Use shields to block creeper explosions',
    description: 'Craft a shield with planks and iron. Right-click to block attacks. Shields can completely block creeper explosions!',
    category: 'Combat',
    difficulty: 'Essential'
  }
];

// Tips for Fortnite Battle Royale
export const fortniteBRTips: GameTip[] = [
  {
    id: 'fn-tip-1',
    title: 'Land at the edge of the map first',
    description: 'As a beginner, land at less popular locations on the edge of the map to gather loot safely before engaging in combat.',
    category: 'Beginner',
    difficulty: 'Essential'
  },
  {
    id: 'fn-tip-2',
    title: 'Always gather materials',
    description: 'Hit weak points on structures for faster gathering. Wood is fastest to build with, metal is strongest. Aim for 500+ materials.',
    category: 'Building',
    difficulty: 'Important'
  },
  {
    id: 'fn-tip-3',
    title: 'High ground wins fights',
    description: 'Always try to build above your opponent. High ground gives you better angles, vision, and control of the fight.',
    category: 'Combat',
    difficulty: 'Pro Tip'
  },
  {
    id: 'fn-tip-4',
    title: 'Listen for audio cues',
    description: 'Use headphones! You can hear footsteps, chests, building, and shots. Audio awareness is crucial for survival.',
    category: 'Advanced',
    difficulty: 'Important'
  },
  {
    id: 'fn-tip-5',
    title: 'Prioritize shield over health items',
    description: 'Shields regenerate your blue bar and effectively double your HP. Always carry mini shields or big pots.',
    category: 'Strategy',
    difficulty: 'Important'
  },
  {
    id: 'fn-tip-6',
    title: 'Third-party fights wisely',
    description: 'When two teams fight, wait until they\'re weak then attack. But be aware others might third-party you too!',
    category: 'Pro',
    difficulty: 'Advanced'
  }
];

// Tips for Roblox Games
export const adoptMeTips: GameTip[] = [
  {
    id: 'am-tip-1',
    title: 'Complete daily tasks for rewards',
    description: 'Log in daily and complete tasks to earn bucks and special items. Consistency is key to building wealth!',
    category: 'Beginner',
    difficulty: 'Essential'
  },
  {
    id: 'am-tip-2',
    title: 'Age up pets for better trades',
    description: 'Fully grown pets (from newborn to full grown) are worth more in trades. Take care of your pets to increase value!',
    category: 'Strategy',
    difficulty: 'Important'
  },
  {
    id: 'am-tip-3',
    title: 'Know the value before trading',
    description: 'Research pet values online before making trades. Don\'t get scammed! Legendary pets vary greatly in worth.',
    category: 'Advanced',
    difficulty: 'Essential'
  },
  {
    id: 'am-tip-4',
    title: 'Save up for limited-time eggs',
    description: 'Limited eggs often have the most valuable pets. Save your bucks for special events and new egg releases.',
    category: 'Pro',
    difficulty: 'Pro Tip'
  }
];

// Map tips to games
export const gameTipsMap: { [gameId: string]: GameTip[] } = {
  'survival': minecraftSurvivalTips,
  'battle-royale': fortniteBRTips,
  'adopt-me': adoptMeTips
};