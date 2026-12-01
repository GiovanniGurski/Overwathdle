import { ACHIEVEMENTS } from '../data/achievements';
import {
  pickNextInfiniteHero,
  pickNextInfiniteMap,
  pickRandomQuoteForHero,
  pickRandomSkinForHero,
} from '../data/infiniteGenerator';
import { QUOTE_BY_ID } from '../data/quotes';
import { SKIN_BY_ID } from '../data/skins';
import {
  DailyProgressStore,
  GameMode,
  InfiniteProgressStore,
  ModeRoundState,
  OverwatchHero,
  OverwatchMap,
  PlayType,
  UserStatsStore,
} from '../types';
import { getDailySelections, getYesterdayDateKey } from './dailySeed';
import { getSkinEligibleHeroes, heroHasSkins } from './skinResolver';

const DAILY_STORAGE_KEY = 'overwatchdle:v3:daily';
const INFINITE_STORAGE_KEY = 'overwatchdle:v3:infinite';
const STATS_STORAGE_KEY = 'overwatchdle:v1:stats';

const ALL_MODES: GameMode[] = ['classic', 'quote', 'ability', 'splash', 'map'];

function createEmptyRound(
  targetId: string,
  subId?: string,
  roundNumber: number = 1
): ModeRoundState {
  return {
    targetHeroId: targetId,
    targetSubId: subId,
    guesses: [],
    solved: false,
    roundNumber,
  };
}

export function loadOrCreateDailyProgress(
  dateKey: string,
  heroes: OverwatchHero[],
  maps: OverwatchMap[]
): DailyProgressStore {
  const selections = getDailySelections(heroes, maps, dateKey);
  const heroIds = new Set(heroes.map((h) => h.id));
  const mapIds = new Set(maps.map((m) => m.id));

  try {
    const raw = localStorage.getItem(DAILY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DailyProgressStore;
      if (
        parsed &&
        parsed.dateKey === dateKey &&
        parsed.modes &&
        parsed.modes.classic &&
        parsed.modes.quote &&
        parsed.modes.ability &&
        parsed.modes.splash &&
        parsed.modes.map &&
        heroIds.has(parsed.modes.classic.targetHeroId) &&
        heroIds.has(parsed.modes.quote.targetHeroId) &&
        Boolean(
          parsed.modes.quote.targetSubId && QUOTE_BY_ID[parsed.modes.quote.targetSubId]
        ) &&
        heroIds.has(parsed.modes.ability.targetHeroId) &&
        heroHasSkins(parsed.modes.splash.targetHeroId) &&
        Boolean(
          parsed.modes.splash.targetSubId && SKIN_BY_ID[parsed.modes.splash.targetSubId]
        ) &&
        mapIds.has(parsed.modes.map.targetHeroId)
      ) {
        return parsed;
      }
    }
  } catch {
    // Fallback to fresh daily state
  }

  const fresh: DailyProgressStore = {
    dateKey,
    modes: {
      classic: createEmptyRound(selections.classic.targetId),
      quote: createEmptyRound(selections.quote.targetId, selections.quote.subId),
      ability: createEmptyRound(selections.ability.targetId),
      splash: createEmptyRound(selections.splash.targetId, selections.splash.subId),
      map: createEmptyRound(selections.map.targetId),
    },
  };

  saveDailyProgress(fresh);
  return fresh;
}

export function saveDailyProgress(store: DailyProgressStore): void {
  try {
    localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadOrCreateInfiniteProgress(
  heroes: OverwatchHero[],
  maps: OverwatchMap[]
): InfiniteProgressStore {
  const heroIds = new Set(heroes.map((h) => h.id));
  const mapIds = new Set(maps.map((m) => m.id));

  try {
    const raw = localStorage.getItem(INFINITE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as InfiniteProgressStore;
      if (
        parsed &&
        parsed.modes &&
        parsed.recentHistory &&
        parsed.modes.classic &&
        parsed.modes.quote &&
        parsed.modes.ability &&
        parsed.modes.splash &&
        parsed.modes.map &&
        heroIds.has(parsed.modes.classic.targetHeroId) &&
        heroIds.has(parsed.modes.quote.targetHeroId) &&
        Boolean(
          parsed.modes.quote.targetSubId && QUOTE_BY_ID[parsed.modes.quote.targetSubId]
        ) &&
        heroIds.has(parsed.modes.ability.targetHeroId) &&
        heroHasSkins(parsed.modes.splash.targetHeroId) &&
        Boolean(
          parsed.modes.splash.targetSubId && SKIN_BY_ID[parsed.modes.splash.targetSubId]
        ) &&
        mapIds.has(parsed.modes.map.targetHeroId)
      ) {
        return parsed;
      }
    }
  } catch {
    // Fallback to fresh infinite state
  }

  const classicPick = pickNextInfiniteHero(heroes, []);
  const quotePick = pickNextInfiniteHero(heroes, [classicPick.hero.id]);
  const abilityPick = pickNextInfiniteHero(heroes, [
    classicPick.hero.id,
    quotePick.hero.id,
  ]);
  const skinEligible = getSkinEligibleHeroes(heroes);
  const splashPick = pickNextInfiniteHero(skinEligible, [
    classicPick.hero.id,
    quotePick.hero.id,
    abilityPick.hero.id,
  ]);
  const mapPick = pickNextInfiniteMap(maps, []);

  const fresh: InfiniteProgressStore = {
    modes: {
      classic: createEmptyRound(classicPick.hero.id, undefined, 1),
      quote: createEmptyRound(
        quotePick.hero.id,
        pickRandomQuoteForHero(quotePick.hero.id),
        1
      ),
      ability: createEmptyRound(abilityPick.hero.id, undefined, 1),
      splash: createEmptyRound(
        splashPick.hero.id,
        pickRandomSkinForHero(splashPick.hero.id),
        1
      ),
      map: createEmptyRound(mapPick.map.id, undefined, 1),
    },
    recentHistory: {
      classic: [classicPick.hero.id],
      quote: [quotePick.hero.id],
      ability: [abilityPick.hero.id],
      splash: [splashPick.hero.id],
      map: [mapPick.map.id],
    },
  };

  saveInfiniteProgress(fresh);
  return fresh;
}

export function saveInfiniteProgress(store: InfiniteProgressStore): void {
  try {
    localStorage.setItem(INFINITE_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadUserStats(): UserStatsStore {
  const defaults: UserStatsStore = {
    totalDailyWins: 0,
    totalInfiniteWins: 0,
    currentDailyStreak: 0,
    bestDailyStreak: 0,
    lastDailyWinDate: null,
    completedAllFourDates: [],
    oneShotWins: 0,
    winsByMode: {
      classic: 0,
      quote: 0,
      ability: 0,
      splash: 0,
      map: 0,
    },
    abilityBonusPerfects: 0,
    skinBonusPerfects: 0,
    guessDistribution: {
      '1': 0,
      '2': 0,
      '3': 0,
      '4': 0,
      '5': 0,
      '6+': 0,
    },
    unlockedAchievements: {},
  };

  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<UserStatsStore>;
    return {
      ...defaults,
      ...parsed,
      winsByMode: { ...defaults.winsByMode, ...(parsed.winsByMode ?? {}) },
      guessDistribution: {
        ...defaults.guessDistribution,
        ...(parsed.guessDistribution ?? {}),
      },
      unlockedAchievements: { ...(parsed.unlockedAchievements ?? {}) },
      completedAllFourDates: Array.isArray(parsed.completedAllFourDates)
        ? parsed.completedAllFourDates
        : [],
    };
  } catch {
    return defaults;
  }
}

export function saveUserStats(stats: UserStatsStore): void {
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
}

export function syncUnlockedAchievements(
  stats: UserStatsStore,
  daily: DailyProgressStore
): { nextStats: UserStatsStore; newlyUnlockedIds: string[] } {
  const newlyUnlockedIds: string[] = [];
  const nextUnlocked = { ...stats.unlockedAchievements };
  const nowIso = new Date().toISOString();

  ACHIEVEMENTS.forEach((ach) => {
    if (!nextUnlocked[ach.id]) {
      const progress = ach.getProgress(stats, daily);
      if (progress.unlocked) {
        nextUnlocked[ach.id] = nowIso;
        newlyUnlockedIds.push(ach.id);
      }
    }
  });

  if (newlyUnlockedIds.length === 0) {
    return { nextStats: stats, newlyUnlockedIds: [] };
  }

  const nextStats: UserStatsStore = {
    ...stats,
    unlockedAchievements: nextUnlocked,
  };
  saveUserStats(nextStats);
  return { nextStats, newlyUnlockedIds };
}

export function recordRoundVictory(params: {
  stats: UserStatsStore;
  daily: DailyProgressStore;
  mode: GameMode;
  playType: PlayType;
  guessCount: number;
  todayKey: string;
}): { nextStats: UserStatsStore; newlyUnlockedIds: string[] } {
  const { stats, daily, mode, playType, guessCount, todayKey } = params;

  const bucket: keyof UserStatsStore['guessDistribution'] =
    guessCount === 1
      ? '1'
      : guessCount === 2
      ? '2'
      : guessCount === 3
      ? '3'
      : guessCount === 4
      ? '4'
      : guessCount === 5
      ? '5'
      : '6+';

  const nextStats: UserStatsStore = {
    ...stats,
    winsByMode: {
      ...stats.winsByMode,
      [mode]: (stats.winsByMode[mode] ?? 0) + 1,
    },
    guessDistribution: {
      ...stats.guessDistribution,
      [bucket]: stats.guessDistribution[bucket] + 1,
    },
    oneShotWins: guessCount === 1 ? stats.oneShotWins + 1 : stats.oneShotWins,
  };

  if (playType === 'daily') {
    nextStats.totalDailyWins += 1;

    if (nextStats.lastDailyWinDate !== todayKey) {
      const yesterdayKey = getYesterdayDateKey();
      const nextStreak =
        nextStats.lastDailyWinDate === yesterdayKey
          ? nextStats.currentDailyStreak + 1
          : 1;
      nextStats.currentDailyStreak = nextStreak;
      nextStats.bestDailyStreak = Math.max(nextStats.bestDailyStreak, nextStreak);
      nextStats.lastDailyWinDate = todayKey;
    }

    const allSolved = ALL_MODES.every((m) => daily.modes[m].solved);
    if (allSolved && !nextStats.completedAllFourDates.includes(todayKey)) {
      nextStats.completedAllFourDates = [...nextStats.completedAllFourDates, todayKey];
    }
  } else {
    nextStats.totalInfiniteWins += 1;
  }

  saveUserStats(nextStats);
  return syncUnlockedAchievements(nextStats, daily);
}

export function recordPerfectAbilityBonus(
  stats: UserStatsStore,
  daily: DailyProgressStore
): { nextStats: UserStatsStore; newlyUnlockedIds: string[] } {
  const nextStats: UserStatsStore = {
    ...stats,
    abilityBonusPerfects: stats.abilityBonusPerfects + 1,
  };
  saveUserStats(nextStats);
  return syncUnlockedAchievements(nextStats, daily);
}

export function recordPerfectSkinBonus(
  stats: UserStatsStore,
  daily: DailyProgressStore
): { nextStats: UserStatsStore; newlyUnlockedIds: string[] } {
  const nextStats: UserStatsStore = {
    ...stats,
    skinBonusPerfects: (stats.skinBonusPerfects ?? 0) + 1,
  };
  saveUserStats(nextStats);
  return syncUnlockedAchievements(nextStats, daily);
}
