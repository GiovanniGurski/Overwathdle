import React, { useCallback, useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { Trophy } from 'lucide-react';
import { AbilityMode } from './components/AbilityMode';
import { SantaHatSvg, SnowfallOverlay } from './components/ChristmasDecor';
import { ClassicMode } from './components/ClassicMode';
import { MapMode } from './components/MapMode';
import { Navbar } from './components/Navbar';
import { QuoteMode } from './components/QuoteMode';
import { RulesModal } from './components/RulesModal';
import { SplashMode } from './components/SplashMode';
import { TrophyRoomModal } from './components/TrophyRoomModal';
import { ACHIEVEMENTS } from './data/achievements';
import { HERO_BY_ID, HEROES } from './data/heroes';
import {
  pickNextInfiniteHero,
  pickNextInfiniteMap,
  pickRandomQuoteForHero,
  pickRandomSkinForHero,
} from './data/infiniteGenerator';
import { MAP_BY_ID, OVERWATCH_MAPS } from './data/maps';
import { ALL_QUOTES } from './data/quotes';
import {
  AbilityBonusState,
  DailyProgressStore,
  GameMode,
  HeroSkin,
  InfiniteProgressStore,
  OverwatchHero,
  OverwatchMap,
  PlayType,
  QuoteCategory,
  UserStatsStore,
} from './types';
import { soundEngine } from './utils/audio';
import { getDailyPuzzleNumber, getLocalDateKey } from './utils/dailySeed';
import { getSkinEligibleHeroes, resolveRoundSkin } from './utils/skinResolver';
import {
  loadOrCreateDailyProgress,
  loadOrCreateInfiniteProgress,
  loadUserStats,
  recordPerfectAbilityBonus,
  recordPerfectSkinBonus,
  recordRoundVictory,
  saveDailyProgress,
  saveInfiniteProgress,
} from './utils/storage';

const MODE_ORDER: GameMode[] = ['classic', 'quote', 'ability', 'splash', 'map'];

function fireOverwatchConfetti(): void {
  try {
    void confetti({
      particleCount: 40,
      spread: 56,
      origin: { y: 0.62 },
      colors: ['#d43b3b', '#e6a62e', '#2e9e62', '#f4f9ff'],
    });
  } catch {
    // Ignore environments without canvas support
  }
}

function pickInfiniteQuoteByFilter(
  filter: QuoteCategory | 'all',
  excludeQuoteId?: string,
  excludeHeroId?: string
): { heroId: string; quoteId: string } {
  const pool =
    filter === 'all' ? ALL_QUOTES : ALL_QUOTES.filter((q) => q.category === filter);
  let candidates = pool.filter(
    (q) => q.id !== excludeQuoteId && q.heroId !== excludeHeroId
  );
  if (candidates.length === 0) {
    candidates = pool.filter((q) => q.id !== excludeQuoteId);
  }
  if (candidates.length === 0) {
    candidates = ALL_QUOTES;
  }
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  return { heroId: chosen.heroId, quoteId: chosen.id };
}

export const App: React.FC = () => {
  const [dateKey, setDateKey] = useState<string>(() => getLocalDateKey());
  const [activeMode, setActiveMode] = useState<GameMode>('classic');
  const [playType, setPlayType] = useState<PlayType>('daily');
  const [quoteFilter, setQuoteFilter] = useState<QuoteCategory | 'all'>('all');

  const [dailyStore, setDailyStore] = useState<DailyProgressStore>(() =>
    loadOrCreateDailyProgress(getLocalDateKey(), HEROES, OVERWATCH_MAPS)
  );
  const [infiniteStore, setInfiniteStore] = useState<InfiniteProgressStore>(() =>
    loadOrCreateInfiniteProgress(HEROES, OVERWATCH_MAPS)
  );
  const [stats, setStats] = useState<UserStatsStore>(() => loadUserStats());

  const [muted, setMuted] = useState<boolean>(() => soundEngine.isMuted());
  const [rulesOpen, setRulesOpen] = useState<boolean>(false);
  const [trophiesOpen, setTrophiesOpen] = useState<boolean>(false);
  const [hasNewAchievement, setHasNewAchievement] = useState<boolean>(false);
  const [toastAchievementTitle, setToastAchievementTitle] = useState<string | null>(null);

  useEffect(() => {
    const checkRollover = () => {
      const latestKey = getLocalDateKey();
      if (latestKey !== dateKey) {
        setDateKey(latestKey);
        setDailyStore(loadOrCreateDailyProgress(latestKey, HEROES, OVERWATCH_MAPS));
      }
    };
    const timer = window.setInterval(checkRollover, 15000);
    window.addEventListener('focus', checkRollover);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', checkRollover);
    };
  }, [dateKey]);

  const triggerAchievementNotifications = useCallback((newlyUnlockedIds: string[]) => {
    if (newlyUnlockedIds.length === 0) return;
    setHasNewAchievement(true);
    const first = ACHIEVEMENTS.find((a) => a.id === newlyUnlockedIds[0]);
    if (first) {
      setToastAchievementTitle(first.title);
      window.setTimeout(() => {
        setToastAchievementTitle(null);
      }, 4200);
    }
  }, []);

  const puzzleNumber = useMemo(() => getDailyPuzzleNumber(dateKey), [dateKey]);

  const currentRound =
    playType === 'daily' ? dailyStore.modes[activeMode] : infiniteStore.modes[activeMode];

  const targetHero: OverwatchHero = useMemo(
    () => HERO_BY_ID[currentRound.targetHeroId] ?? HEROES[0],
    [currentRound.targetHeroId]
  );

  const targetMap: OverwatchMap = useMemo(
    () => MAP_BY_ID[currentRound.targetHeroId] ?? OVERWATCH_MAPS[0],
    [currentRound.targetHeroId]
  );

  const dailySolvedMap: Record<GameMode, boolean> = useMemo(
    () => ({
      classic: dailyStore.modes.classic.solved,
      quote: dailyStore.modes.quote.solved,
      ability: dailyStore.modes.ability.solved,
      splash: dailyStore.modes.splash.solved,
      map: dailyStore.modes.map.solved,
    }),
    [dailyStore]
  );

  const nextUnsolvedDailyMode: GameMode | null = useMemo(() => {
    for (const mode of MODE_ORDER) {
      if (mode !== activeMode && !dailyStore.modes[mode].solved) {
        return mode;
      }
    }
    return null;
  }, [activeMode, dailyStore]);

  const submitGuessById = useCallback(
    (guessedId: string) => {
      if (playType === 'daily') {
        const round = dailyStore.modes[activeMode];
        if (round.solved || round.guesses.includes(guessedId)) return;

        const nextGuesses = [...round.guesses, guessedId];
        const isSolved = activeMode !== 'splash' && guessedId === round.targetHeroId;

        const updatedDaily: DailyProgressStore = {
          ...dailyStore,
          modes: {
            ...dailyStore.modes,
            [activeMode]: {
              ...round,
              guesses: nextGuesses,
              solved: isSolved,
              solvedAt: isSolved ? Date.now() : undefined,
            },
          },
        };

        setDailyStore(updatedDaily);
        saveDailyProgress(updatedDaily);

        if (isSolved) {
          const delay = activeMode === 'classic' ? 380 : 100;
          window.setTimeout(fireOverwatchConfetti, delay);

          const { nextStats, newlyUnlockedIds } = recordRoundVictory({
            stats,
            daily: updatedDaily,
            mode: activeMode,
            playType: 'daily',
            guessCount: nextGuesses.length,
            todayKey: dateKey,
          });
          setStats(nextStats);
          triggerAchievementNotifications(newlyUnlockedIds);
        }
      } else {
        const round = infiniteStore.modes[activeMode];
        if (round.solved || round.guesses.includes(guessedId)) return;

        const nextGuesses = [...round.guesses, guessedId];
        const isSolved = activeMode !== 'splash' && guessedId === round.targetHeroId;

        const updatedInfinite: InfiniteProgressStore = {
          ...infiniteStore,
          modes: {
            ...infiniteStore.modes,
            [activeMode]: {
              ...round,
              guesses: nextGuesses,
              solved: isSolved,
              solvedAt: isSolved ? Date.now() : undefined,
            },
          },
        };

        setInfiniteStore(updatedInfinite);
        saveInfiniteProgress(updatedInfinite);

        if (isSolved) {
          const delay = activeMode === 'classic' ? 380 : 100;
          window.setTimeout(fireOverwatchConfetti, delay);

          const { nextStats, newlyUnlockedIds } = recordRoundVictory({
            stats,
            daily: dailyStore,
            mode: activeMode,
            playType: 'infinite',
            guessCount: nextGuesses.length,
            todayKey: dateKey,
          });
          setStats(nextStats);
          triggerAchievementNotifications(newlyUnlockedIds);
        }
      }
    },
    [activeMode, dailyStore, dateKey, infiniteStore, playType, stats, triggerAchievementNotifications]
  );

  const handleSubmitHeroGuess = useCallback(
    (hero: OverwatchHero) => submitGuessById(hero.id),
    [submitGuessById]
  );

  const handleSubmitMapGuess = useCallback(
    (mapItem: OverwatchMap) => submitGuessById(mapItem.id),
    [submitGuessById]
  );

  const handleSubmitAbilityBonus = useCallback(
    (bonus: AbilityBonusState) => {
      if (playType === 'daily') {
        const round = dailyStore.modes.ability;
        if (round.abilityBonus?.completed) return;

        const updatedDaily: DailyProgressStore = {
          ...dailyStore,
          modes: {
            ...dailyStore.modes,
            ability: {
              ...round,
              abilityBonus: bonus,
            },
          },
        };
        setDailyStore(updatedDaily);
        saveDailyProgress(updatedDaily);
      } else {
        const round = infiniteStore.modes.ability;
        if (round.abilityBonus?.completed) return;

        const updatedInfinite: InfiniteProgressStore = {
          ...infiniteStore,
          modes: {
            ...infiniteStore.modes,
            ability: {
              ...round,
              abilityBonus: bonus,
            },
          },
        };
        setInfiniteStore(updatedInfinite);
        saveInfiniteProgress(updatedInfinite);
      }

      if (bonus.isPerfectBonus) {
        const { nextStats, newlyUnlockedIds } = recordPerfectAbilityBonus(stats, dailyStore);
        setStats(nextStats);
        triggerAchievementNotifications(newlyUnlockedIds);
      }
    },
    [dailyStore, infiniteStore, playType, stats, triggerAchievementNotifications]
  );

  const handleSubmitSkinGuess = useCallback(
    (skin: HeroSkin) => {
      if (playType === 'daily') {
        const round = dailyStore.modes.splash;
        const currentSkinGuesses = round.skinGuesses ?? [];
        if (round.solved || currentSkinGuesses.includes(skin.id)) return;

        const targetSkin = resolveRoundSkin(round.targetHeroId, round.targetSubId);
        const nextSkinGuesses = [...currentSkinGuesses, skin.id];
        const isSolved = Boolean(targetSkin && skin.id === targetSkin.id);

        const updatedDaily: DailyProgressStore = {
          ...dailyStore,
          modes: {
            ...dailyStore.modes,
            splash: {
              ...round,
              skinGuesses: nextSkinGuesses,
              solved: isSolved,
              solvedAt: isSolved ? Date.now() : undefined,
            },
          },
        };
        setDailyStore(updatedDaily);
        saveDailyProgress(updatedDaily);

        if (isSolved) {
          window.setTimeout(fireOverwatchConfetti, 120);
          const totalGuesses = round.guesses.length + nextSkinGuesses.length;
          let latestStats = stats;
          const victoryRes = recordRoundVictory({
            stats: latestStats,
            daily: updatedDaily,
            mode: 'splash',
            playType: 'daily',
            guessCount: totalGuesses,
            todayKey: dateKey,
          });
          latestStats = victoryRes.nextStats;
          let newlyUnlocked = [...victoryRes.newlyUnlockedIds];

          if (nextSkinGuesses.length === 1) {
            const bonusRes = recordPerfectSkinBonus(latestStats, updatedDaily);
            latestStats = bonusRes.nextStats;
            newlyUnlocked = [...newlyUnlocked, ...bonusRes.newlyUnlockedIds];
          }
          setStats(latestStats);
          triggerAchievementNotifications(newlyUnlocked);
        }
      } else {
        const round = infiniteStore.modes.splash;
        const currentSkinGuesses = round.skinGuesses ?? [];
        if (round.solved || currentSkinGuesses.includes(skin.id)) return;

        const targetSkin = resolveRoundSkin(round.targetHeroId, round.targetSubId);
        const nextSkinGuesses = [...currentSkinGuesses, skin.id];
        const isSolved = Boolean(targetSkin && skin.id === targetSkin.id);

        const updatedInfinite: InfiniteProgressStore = {
          ...infiniteStore,
          modes: {
            ...infiniteStore.modes,
            splash: {
              ...round,
              skinGuesses: nextSkinGuesses,
              solved: isSolved,
              solvedAt: isSolved ? Date.now() : undefined,
            },
          },
        };
        setInfiniteStore(updatedInfinite);
        saveInfiniteProgress(updatedInfinite);

        if (isSolved) {
          window.setTimeout(fireOverwatchConfetti, 120);
          const totalGuesses = round.guesses.length + nextSkinGuesses.length;
          let latestStats = stats;
          const victoryRes = recordRoundVictory({
            stats: latestStats,
            daily: dailyStore,
            mode: 'splash',
            playType: 'infinite',
            guessCount: totalGuesses,
            todayKey: dateKey,
          });
          latestStats = victoryRes.nextStats;
          let newlyUnlocked = [...victoryRes.newlyUnlockedIds];

          if (nextSkinGuesses.length === 1) {
            const bonusRes = recordPerfectSkinBonus(latestStats, dailyStore);
            latestStats = bonusRes.nextStats;
            newlyUnlocked = [...newlyUnlocked, ...bonusRes.newlyUnlockedIds];
          }
          setStats(latestStats);
          triggerAchievementNotifications(newlyUnlocked);
        }
      }
    },
    [dailyStore, dateKey, infiniteStore, playType, stats, triggerAchievementNotifications]
  );

  const handleChangeQuoteFilter = useCallback(
    (nextFilter: QuoteCategory | 'all') => {
      setQuoteFilter(nextFilter);
      if (playType !== 'infinite') return;

      const currentQuoteRound = infiniteStore.modes.quote;
      const picked = pickInfiniteQuoteByFilter(
        nextFilter,
        currentQuoteRound.targetSubId,
        currentQuoteRound.targetHeroId
      );

      const updatedInfinite: InfiniteProgressStore = {
        ...infiniteStore,
        modes: {
          ...infiniteStore.modes,
          quote: {
            targetHeroId: picked.heroId,
            targetSubId: picked.quoteId,
            guesses: [],
            solved: false,
            roundNumber: (currentQuoteRound.roundNumber ?? 1) + 1,
          },
        },
      };
      setInfiniteStore(updatedInfinite);
      saveInfiniteProgress(updatedInfinite);
    },
    [infiniteStore, playType]
  );

  const handleNextInfiniteRound = useCallback(() => {
    const currentModeRound = infiniteStore.modes[activeMode];
    const recent = infiniteStore.recentHistory[activeMode] ?? [];

    if (activeMode === 'map') {
      const { map, updatedHistory } = pickNextInfiniteMap(
        OVERWATCH_MAPS,
        recent,
        currentModeRound.targetHeroId
      );
      const updatedInfinite: InfiniteProgressStore = {
        modes: {
          ...infiniteStore.modes,
          map: {
            targetHeroId: map.id,
            guesses: [],
            solved: false,
            roundNumber: (currentModeRound.roundNumber ?? 1) + 1,
          },
        },
        recentHistory: {
          ...infiniteStore.recentHistory,
          map: updatedHistory,
        },
      };
      setInfiniteStore(updatedInfinite);
      saveInfiniteProgress(updatedInfinite);
      return;
    }

    if (activeMode === 'quote' && quoteFilter !== 'all') {
      const picked = pickInfiniteQuoteByFilter(
        quoteFilter,
        currentModeRound.targetSubId,
        currentModeRound.targetHeroId
      );
      const updatedInfinite: InfiniteProgressStore = {
        ...infiniteStore,
        modes: {
          ...infiniteStore.modes,
          quote: {
            targetHeroId: picked.heroId,
            targetSubId: picked.quoteId,
            guesses: [],
            solved: false,
            roundNumber: (currentModeRound.roundNumber ?? 1) + 1,
          },
        },
      };
      setInfiniteStore(updatedInfinite);
      saveInfiniteProgress(updatedInfinite);
      return;
    }

    const poolForMode = activeMode === 'splash' ? getSkinEligibleHeroes(HEROES) : HEROES;
    const { hero, updatedHistory } = pickNextInfiniteHero(
      poolForMode,
      recent,
      currentModeRound.targetHeroId
    );

    const nextSubId =
      activeMode === 'quote'
        ? pickRandomQuoteForHero(hero.id, currentModeRound.targetSubId)
        : activeMode === 'splash'
        ? pickRandomSkinForHero(hero.id, currentModeRound.targetSubId)
        : undefined;

    const updatedInfinite: InfiniteProgressStore = {
      modes: {
        ...infiniteStore.modes,
        [activeMode]: {
          targetHeroId: hero.id,
          targetSubId: nextSubId,
          guesses: [],
          solved: false,
          roundNumber: (currentModeRound.roundNumber ?? 1) + 1,
        },
      },
      recentHistory: {
        ...infiniteStore.recentHistory,
        [activeMode]: updatedHistory,
      },
    };

    setInfiniteStore(updatedInfinite);
    saveInfiniteProgress(updatedInfinite);
  }, [activeMode, infiniteStore, quoteFilter]);

  const unlockedCount = useMemo(() => {
    return ACHIEVEMENTS.filter(
      (a) => Boolean(stats.unlockedAchievements[a.id]) || a.getProgress(stats, dailyStore).unlocked
    ).length;
  }, [stats, dailyStore]);

  return (
    <div className="ow-app-shell" data-mode={activeMode}>
      <div className="ow-mode-bg" aria-hidden="true" />
      <div className="ow-mode-scrim" aria-hidden="true" />
      <SnowfallOverlay />
      <div className="ow-main-container">
        <Navbar
          activeMode={activeMode}
          onSelectMode={setActiveMode}
          playType={playType}
          onChangePlayType={setPlayType}
          puzzleNumber={puzzleNumber}
          dailySolvedMap={dailySolvedMap}
          infiniteRoundNumber={infiniteStore.modes[activeMode].roundNumber ?? 1}
          streak={stats.currentDailyStreak}
          unlockedCount={unlockedCount}
          totalAchievements={ACHIEVEMENTS.length}
          hasNewAchievement={hasNewAchievement}
          muted={muted}
          onToggleMute={() => setMuted(soundEngine.toggleMute())}
          onOpenRules={() => setRulesOpen(true)}
          onOpenTrophies={() => {
            setHasNewAchievement(false);
            setTrophiesOpen(true);
          }}
        />

        <main className="ow-game-stage">
          {activeMode === 'classic' && (
            <ClassicMode
              heroes={HEROES}
              heroById={HERO_BY_ID}
              targetHero={targetHero}
              roundState={currentRound}
              playType={playType}
              puzzleNumber={puzzleNumber}
              nextUnsolvedDailyMode={nextUnsolvedDailyMode}
              onSubmitGuess={handleSubmitHeroGuess}
              onJumpToMode={setActiveMode}
              onNextInfiniteRound={handleNextInfiniteRound}
            />
          )}

          {activeMode === 'quote' && (
            <QuoteMode
              heroes={HEROES}
              heroById={HERO_BY_ID}
              targetHero={targetHero}
              roundState={currentRound}
              playType={playType}
              puzzleNumber={puzzleNumber}
              dateKey={dateKey}
              nextUnsolvedDailyMode={nextUnsolvedDailyMode}
              activeQuoteFilter={quoteFilter}
              onChangeQuoteFilter={handleChangeQuoteFilter}
              onSubmitGuess={handleSubmitHeroGuess}
              onJumpToMode={setActiveMode}
              onNextInfiniteRound={handleNextInfiniteRound}
            />
          )}

          {activeMode === 'ability' && (
            <AbilityMode
              heroes={HEROES}
              heroById={HERO_BY_ID}
              targetHero={targetHero}
              roundState={currentRound}
              playType={playType}
              puzzleNumber={puzzleNumber}
              dateKey={dateKey}
              nextUnsolvedDailyMode={nextUnsolvedDailyMode}
              onSubmitGuess={handleSubmitHeroGuess}
              onSubmitBonus={handleSubmitAbilityBonus}
              onJumpToMode={setActiveMode}
              onNextInfiniteRound={handleNextInfiniteRound}
            />
          )}

          {activeMode === 'splash' && (
            <SplashMode
              heroes={HEROES}
              heroById={HERO_BY_ID}
              targetHero={targetHero}
              roundState={currentRound}
              playType={playType}
              puzzleNumber={puzzleNumber}
              dateKey={dateKey}
              nextUnsolvedDailyMode={nextUnsolvedDailyMode}
              onSubmitGuess={handleSubmitHeroGuess}
              onSubmitSkinGuess={handleSubmitSkinGuess}
              onJumpToMode={setActiveMode}
              onNextInfiniteRound={handleNextInfiniteRound}
            />
          )}

          {activeMode === 'map' && (
            <MapMode
              maps={OVERWATCH_MAPS}
              mapById={MAP_BY_ID}
              targetMap={targetMap}
              roundState={currentRound}
              playType={playType}
              puzzleNumber={puzzleNumber}
              dateKey={dateKey}
              nextUnsolvedDailyMode={nextUnsolvedDailyMode}
              onSubmitGuess={handleSubmitMapGuess}
              onJumpToMode={setActiveMode}
              onNextInfiniteRound={handleNextInfiniteRound}
            />
          )}
        </main>

        <footer className="ow-footer">
          <p>
            <SantaHatSvg size={18} className="xmas-inline-hat" />{' '}
            <strong>OVERWATCHDLE • Edição Especial de Natal ❄</strong> • Projeto fã sem fins
            lucrativos inspirado no LoLdle. Overwatch 2 e seus personagens são marcas registradas da
            Blizzard Entertainment.
          </p>
        </footer>
      </div>

      {toastAchievementTitle && (
        <button
          type="button"
          className="ow-achievement-toast"
          onClick={() => {
            setToastAchievementTitle(null);
            setHasNewAchievement(false);
            setTrophiesOpen(true);
          }}
        >
          <Trophy size={18} className="text-ow-orange" />
          <div>
            <span>CONQUISTA DESBLOQUEADA!</span>
            <strong>{toastAchievementTitle}</strong>
          </div>
        </button>
      )}

      <RulesModal isOpen={rulesOpen} onClose={() => setRulesOpen(false)} />
      <TrophyRoomModal
        isOpen={trophiesOpen}
        onClose={() => setTrophiesOpen(false)}
        stats={stats}
        daily={dailyStore}
      />
    </div>
  );
};

export default App;
