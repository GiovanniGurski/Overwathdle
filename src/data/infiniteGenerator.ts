import { QUOTES_BY_HERO } from './quotes';
import { SKINS_BY_HERO } from './skins';
import { OverwatchHero, OverwatchMap } from '../types';

const MAX_RECENT_HISTORY = 15;

export function pickNextInfiniteItem<T extends { id: string }>(
  items: T[],
  recentIds: string[],
  excludeCurrentId?: string
): { item: T; updatedHistory: string[] } {
  const blocked = new Set(recentIds);
  if (excludeCurrentId) {
    blocked.add(excludeCurrentId);
  }

  let candidates = items.filter((item) => !blocked.has(item.id));
  if (candidates.length === 0) {
    candidates = items.filter((item) => item.id !== excludeCurrentId);
  }
  if (candidates.length === 0) {
    candidates = items;
  }

  const randomIndex = Math.floor(Math.random() * candidates.length);
  const chosen = candidates[randomIndex];

  const updatedHistory = [...recentIds.filter((id) => id !== chosen.id), chosen.id].slice(
    -MAX_RECENT_HISTORY
  );

  return {
    item: chosen,
    updatedHistory,
  };
}

export function pickNextInfiniteHero(
  heroes: OverwatchHero[],
  recentIds: string[],
  excludeCurrentId?: string
): { hero: OverwatchHero; updatedHistory: string[] } {
  const { item, updatedHistory } = pickNextInfiniteItem(heroes, recentIds, excludeCurrentId);
  return { hero: item, updatedHistory };
}

export function pickNextInfiniteMap(
  maps: OverwatchMap[],
  recentIds: string[],
  excludeCurrentId?: string
): { map: OverwatchMap; updatedHistory: string[] } {
  const { item, updatedHistory } = pickNextInfiniteItem(maps, recentIds, excludeCurrentId);
  return { map: item, updatedHistory };
}

export function pickRandomQuoteForHero(heroId: string, excludeSubId?: string): string | undefined {
  const pool = QUOTES_BY_HERO[heroId] ?? [];
  if (pool.length === 0) return undefined;
  const filtered = pool.length > 1 ? pool.filter((q) => q.id !== excludeSubId) : pool;
  const chosen = filtered[Math.floor(Math.random() * filtered.length)] ?? pool[0];
  return chosen.id;
}

export function pickRandomSkinForHero(heroId: string, excludeSubId?: string): string | undefined {
  const pool = SKINS_BY_HERO[heroId] ?? [];
  if (pool.length === 0) return undefined;
  const filtered = pool.length > 1 ? pool.filter((s) => s.id !== excludeSubId) : pool;
  const chosen = filtered[Math.floor(Math.random() * filtered.length)] ?? pool[0];
  return chosen.id;
}
