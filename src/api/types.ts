/**
 * API types for Airtable and app domain.
 * Keeps Airtable field names separate from app models for easy CMS swapping.
 */

/** Airtable Games table fields (column names in base – must match Airtable exactly) */
export interface AirtableGameFields {
  Name: string;
  Slug: string;
  Thumbnail?: string | { url: string }[];
  'Platform Id'?: string;
  Description?: string;
}

/** Airtable Game Items table fields */
export interface AirtableGameItemFields {
  Title: string;
  Description?: string;
  Images?: string | string[] | { url: string }[];
  /** Text field: slug of the game (e.g. "adopt-me"). Use when not using linked "Game" field. */
  'Game Slug'?: string;
  /** Linked record to Games table – API returns record IDs. Use for filtering when this field exists. */
  Game?: string[];
  Rarity?: string;
  Category?: string;
}

/** Normalized game as used by the app (matches existing Game type shape where needed) */
export interface CmsGame {
  id: string;
  name: string;
  slug: string;
  thumbnail: string;
  platformId: string;
  description?: string;
  /** Airtable record ID – used to filter Game Items when table uses a linked "Game" field */
  airtableRecordId?: string;
}

/** Normalized game item (matches existing GameItem shape) */
export interface CmsGameItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  images?: string[];
  rarity?: string;
  category?: string;
}
