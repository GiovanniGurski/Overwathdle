import { QUOTES_BY_HERO } from '../data/quotes';
import { SKINS_BY_HERO } from '../data/skins';
import { OverwatchHero, OverwatchMap } from '../types';
import { getSkinEligibleHeroes } from './skinResolver';

const LAUNCH_DATE_PARTS = { year: 2026, month: 1, day: 1 };

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayDateKey(date: Date = new Date()): string {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1);
  return getLocalDateKey(copy);
}

export function getDailyPuzzleNumber(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  const currentUtc = Date.UTC(y, (m || 1) - 1, d || 1);
  const launchUtc = Date.UTC(
    LAUNCH_DATE_PARTS.year,
    LAUNCH_DATE_PARTS.month - 1,
    LAUNCH_DATE_PARTS.day
  );
  const diffDays = Math.floor((currentUtc - launchUtc) / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays + 1);
}

export function hashString(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface DailyModeSelection {
  targetId: string;
  subId?: string;
}

export function getDailySelections(
  heroes: OverwatchHero[],
  maps: OverwatchMap[],
  dateKey: string
): {
  classic: DailyModeSelection;
  quote: DailyModeSelection;
  ability: DailyModeSelection;
  splash: DailyModeSelection;
  map: DailyModeSelection;
} {
  const rng = createSeededRng(hashString(`overwatchdle-daily-v3:${dateKey}`));
  const pool = [...heroes];

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const temp = pool[i];
    pool[i] = pool[j];
    pool[j] = temp;
  }

  const classicHero = pool[0 % pool.length];
  const quoteHero = pool[1 % pool.length];
  const abilityHero = pool[2 % pool.length];

  const skinEligible = getSkinEligibleHeroes(heroes);
  const usedIds = new Set([classicHero.id, quoteHero.id, abilityHero.id]);
  const preferredSkinPool = skinEligible.filter((h) => !usedIds.has(h.id));
  const finalSkinPool = preferredSkinPool.length > 0 ? preferredSkinPool : skinEligible;
  const splashHero =
    finalSkinPool[hashString(`skin-hero:${dateKey}`) % finalSkinPool.length] ?? skinEligible[0];

  const heroQuotes = QUOTES_BY_HERO[quoteHero.id] ?? [];
  const quoteIdx =
    heroQuotes.length > 0
      ? hashString(`quote-sub:${dateKey}:${quoteHero.id}`) % heroQuotes.length
      : 0;

  const heroSkins = SKINS_BY_HERO[splashHero.id] ?? [];
  const skinIdx =
    heroSkins.length > 0
      ? hashString(`skin-sub:${dateKey}:${splashHero.id}`) % heroSkins.length
      : 0;

  const mapIdx = hashString(`map-daily:${dateKey}`) % maps.length;
  const chosenMap = maps[mapIdx];

  return {
    classic: { targetId: classicHero.id },
    quote: {
      targetId: quoteHero.id,
      subId: heroQuotes[quoteIdx]?.id,
    },
    ability: { targetId: abilityHero.id },
    splash: {
      targetId: splashHero.id,
      subId: heroSkins[skinIdx]?.id,
    },
    map: { targetId: chosenMap.id },
  };
}

export function getAbilityChallengeRotation(seedKey: string): number {
  const angles = [90, 180, 270];
  const idx = hashString(`ability-rot:${seedKey}`) % angles.length;
  return angles[idx];
}

export function getCountdownToMidnight(now: Date = new Date()): {
  hours: string;
  minutes: string;
  seconds: string;
  formatted: string;
} {
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    0,
    0
  );
  const diffMs = Math.max(0, nextMidnight.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);

  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');

  return {
    hours,
    minutes,
    seconds,
    formatted: `${hours}:${minutes}:${seconds}`,
  };
}
