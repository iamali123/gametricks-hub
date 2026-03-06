/**
 * Games API – fetches games and game items from Airtable.
 * Maps Airtable records to app domain models.
 */

import { airtableFetchAll } from './airtableClient';
import type { AirtableGameFields, AirtableGameItemFields } from './types';
import type { CmsGame, CmsGameItem } from './types';

const GAMES_TABLE = 'Games';
const GAME_ITEMS_TABLE = 'Game Items';

/** Map Airtable "Platform Id" values to app platform slugs (Home page uses these slugs in URLs). */
const AIRTABLE_PLATFORM_TO_APP: Record<string, string> = {
  PLT001: 'roblox',
  PLT002: 'minecraft',
  PLT003: 'fortnite',
  PLT004: 'gta',
  PLT005: 'valorant',
  PLT006: 'league',
  roblox: 'roblox',
  minecraft: 'minecraft',
  fortnite: 'fortnite',
  gta: 'gta',
  valorant: 'valorant',
  league: 'league',
};

function toAppPlatformId(airtablePlatformId: string): string {
  const mapped = AIRTABLE_PLATFORM_TO_APP[airtablePlatformId];
  if (mapped) return mapped;
  return airtablePlatformId;
}

function firstAttachmentUrl(thumb: AirtableGameFields['Thumbnail']): string {
  if (!thumb) return '';
  if (typeof thumb === 'string') return thumb;
  if (Array.isArray(thumb) && thumb.length > 0) {
    const first = thumb[0];
    return typeof first === 'string' ? first : (first as { url: string }).url;
  }
  return '';
}

function recordToGame(record: { id: string; fields: AirtableGameFields }): CmsGame {
  const f = record.fields;
  const rawPlatformId = f['Platform Id'] ?? '';
  return {
    id: f.Slug || record.id,
    name: f.Name ?? '',
    slug: f.Slug ?? record.id,
    thumbnail: firstAttachmentUrl(f.Thumbnail),
    platformId: toAppPlatformId(rawPlatformId) || rawPlatformId,
    description: f.Description,
  };
}

function firstImageUrl(images: AirtableGameItemFields['Images']): string {
  if (!images) return '';
  if (typeof images === 'string') return images;
  if (Array.isArray(images) && images.length > 0) {
    const first = images[0];
    return typeof first === 'string' ? first : (first as { url: string }).url;
  }
  return '';
}

function allImageUrls(images: AirtableGameItemFields['Images']): string[] {
  if (!images) return [];
  if (typeof images === 'string') return [images];
  if (Array.isArray(images)) {
    return images.map((img) => (typeof img === 'string' ? img : (img as { url: string }).url));
  }
  return [];
}

function recordToGameItem(
  record: { id: string; fields: AirtableGameItemFields },
  _gameSlugOrId: string
): CmsGameItem {
  const f = record.fields;
  const imageUrl = firstImageUrl(f.Images);
  return {
    id: record.id,
    name: f.Title ?? '',
    description: f.Description ?? '',
    imageUrl,
    images: allImageUrls(f.Images),
    rarity: f.Rarity,
    category: f.Category,
  };
}

/**
 * Fetch all games from Airtable.
 */
export async function fetchAllGames(): Promise<CmsGame[]> {
  const records = await airtableFetchAll<AirtableGameFields>(GAMES_TABLE, {
    sort: [{ field: 'Name', direction: 'asc' }],
  });
  return records.map(recordToGame);
}

/**
 * Fetch game items for a game by slug or id.
 * Uses "Game Slug" field on Game Items table (filterByFormula) so only that game's items are fetched.
 * If your base uses a different field name, change GAME_SLUG_FIELD below.
 */
const GAME_SLUG_FIELD = 'Game Slug';

export async function fetchItemsByGameSlugOrId(gameSlugOrId: string): Promise<CmsGameItem[]> {
  const formula = `{${GAME_SLUG_FIELD}} = "${gameSlugOrId.replace(/"/g, '\\"')}"`;
  const records = await airtableFetchAll<AirtableGameItemFields>(GAME_ITEMS_TABLE, {
    filterByFormula: formula,
  });
  return records.map((r) => recordToGameItem(r, gameSlugOrId));
}

/**
 * Fetch a single game by slug or id.
 */
export async function fetchGameBySlugOrId(gameSlugOrId: string): Promise<CmsGame | null> {
  const games = await fetchAllGames();
  return games.find((g) => g.id === gameSlugOrId || g.slug === gameSlugOrId) ?? null;
}
