/**
 * CMS – games and game items from Airtable only.
 * Set VITE_AIRTABLE_API_KEY and VITE_AIRTABLE_BASE_ID. When not set, APIs return empty/null.
 */

import { isAirtableConfigured } from './airtableClient';
import * as gamesApi from './gamesApi';

export async function getGames() {
  if (!isAirtableConfigured()) return [];
  return gamesApi.fetchAllGames();
}

export async function getGameByIdOrSlug(idOrSlug: string) {
  if (!isAirtableConfigured()) return null;
  return gamesApi.fetchGameBySlugOrId(idOrSlug);
}

export async function getItemsByGameIdOrSlug(gameIdOrSlug: string) {
  if (!isAirtableConfigured()) return [];
  return gamesApi.fetchItemsByGameSlugOrId(gameIdOrSlug);
}

export { isAirtableConfigured };
