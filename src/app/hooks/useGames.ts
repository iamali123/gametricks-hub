/**
 * React Query hooks for games and game items.
 * Uses the CMS abstraction (Airtable or static) with loading and error states.
 */

import { useQuery } from '@tanstack/react-query';
import * as cms from '../../api/cms';

const GAMES_QUERY_KEY = ['cms', 'games'] as const;
const GAME_QUERY_KEY = (idOrSlug: string) => ['cms', 'game', idOrSlug] as const;
const GAME_ITEMS_QUERY_KEY = (gameIdOrSlug: string) =>
  ['cms', 'game', gameIdOrSlug, 'items'] as const;

export function useGames() {
  return useQuery({
    queryKey: GAMES_QUERY_KEY,
    queryFn: cms.getGames,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGame(idOrSlug: string | undefined) {
  return useQuery({
    queryKey: GAME_QUERY_KEY(idOrSlug ?? ''),
    queryFn: () => cms.getGameByIdOrSlug(idOrSlug!),
    enabled: Boolean(idOrSlug),
    staleTime: 5 * 60 * 1000,
  });
}

export function useGameItems(gameIdOrSlug: string | undefined) {
  return useQuery({
    queryKey: GAME_ITEMS_QUERY_KEY(gameIdOrSlug ?? ''),
    queryFn: () => cms.getItemsByGameIdOrSlug(gameIdOrSlug!),
    enabled: Boolean(gameIdOrSlug),
    staleTime: 5 * 60 * 1000,
  });
}
