import { HERO_SKINS, SKIN_BY_ID, SKINS_BY_HERO } from '../data/skins';
import { HeroSkin, OverwatchHero } from '../types';

/** Heroes eligible for the Skins mode (only those with catalogued, real skins). */
export function getSkinEligibleHeroes(heroes: OverwatchHero[]): OverwatchHero[] {
  return heroes.filter((h) => (SKINS_BY_HERO[h.id]?.length ?? 0) > 0);
}

export function heroHasSkins(heroId: string): boolean {
  return (SKINS_BY_HERO[heroId]?.length ?? 0) > 0;
}

/** Resolves the round's target skin deterministically (stored subId, else first hero skin). */
export function resolveRoundSkin(heroId: string, subId?: string): HeroSkin | null {
  if (subId) {
    const stored = SKIN_BY_ID[subId];
    if (stored && stored.heroId === heroId) return stored;
  }
  return SKINS_BY_HERO[heroId]?.[0] ?? null;
}

export function normalizeSkinName(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export const TOTAL_SKIN_COUNT = HERO_SKINS.length;
