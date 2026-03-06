/**
 * CMS abstraction – single place to get games and items.
 * When Airtable is configured (env vars set), uses Airtable; otherwise uses static data.
 * Swap or add CMS sources here without changing pages.
 */

import { isAirtableConfigured } from './airtableClient';
import * as gamesApi from './gamesApi';
import type { CmsGame, CmsGameItem } from '../api/types';
import {
  games as staticGames,
  gameItemsMap,
  type Game,
  type GameItem,
} from '../app/data/gamesData';

function staticGameToCms(g: Game): CmsGame {
  return {
    id: g.id,
    name: g.name,
    slug: g.id,
    thumbnail: g.imageUrl || '',
    platformId: g.platformId,
    description: g.description,
  };
}

function staticItemToCms(i: GameItem): CmsGameItem {
  return {
    id: i.id,
    name: i.name,
    description: i.description,
    imageUrl: i.imageUrl || '',
    rarity: i.rarity,
    category: i.category,
  };
}

export async function getGames(): Promise<CmsGame[]> {
  if (isAirtableConfigured()) {
    return gamesApi.fetchAllGames();
  }
  return staticGames.map(staticGameToCms);
}

export async function getGameByIdOrSlug(idOrSlug: string): Promise<CmsGame | null> {
  if (isAirtableConfigured()) {
    return gamesApi.fetchGameBySlugOrId(idOrSlug);
  }
  const game = staticGames.find((g) => g.id === idOrSlug);
  return game ? staticGameToCms(game) : null;
}

export async function getItemsByGameIdOrSlug(gameIdOrSlug: string): Promise<CmsGameItem[]> {
  if (isAirtableConfigured()) {
    return gamesApi.fetchItemsByGameSlugOrId(gameIdOrSlug);
  }
  const items = gameItemsMap[gameIdOrSlug] ?? [];
  return items.map(staticItemToCms);
}

export { isAirtableConfigured };
