import {
  AttributeEvaluation,
  ClassicComparisonResult,
  GameMode,
  MatchStatus,
  NumericDirection,
  OverwatchHero,
  OverwatchMap,
} from '../types';

function evaluateSingle<T extends string>(guessed: T, target: T): AttributeEvaluation<T> {
  return {
    value: guessed,
    status: guessed === target ? 'exact' : 'wrong',
  };
}

function evaluateArray<T extends string>(guessed: T[], target: T[]): AttributeEvaluation<T[]> {
  const targetSet = new Set(target);
  const guessedSet = new Set(guessed);

  let matchCount = 0;
  guessedSet.forEach((item) => {
    if (targetSet.has(item)) {
      matchCount += 1;
    }
  });

  let status: MatchStatus = 'wrong';
  if (matchCount === targetSet.size && guessedSet.size === targetSet.size) {
    status = 'exact';
  } else if (matchCount > 0) {
    status = 'partial';
  }

  return {
    value: guessed,
    status,
  };
}

function evaluateNumeric(guessed: number, target: number): AttributeEvaluation<number> {
  if (guessed === target) {
    return {
      value: guessed,
      status: 'exact',
      direction: 'equal',
    };
  }

  const direction: NumericDirection = guessed < target ? 'higher' : 'lower';
  return {
    value: guessed,
    status: 'wrong',
    direction,
  };
}

export function compareHeroes(
  guessedHero: OverwatchHero,
  targetHero: OverwatchHero
): ClassicComparisonResult {
  return {
    guessedHero,
    isCorrect: guessedHero.id === targetHero.id,
    gender: evaluateSingle(guessedHero.gender, targetHero.gender),
    role: evaluateSingle(guessedHero.role, targetHero.role),
    weaponTypes: evaluateArray(guessedHero.weaponTypes, targetHero.weaponTypes),
    baseHp: evaluateNumeric(guessedHero.baseHp, targetHero.baseHp),
    species: evaluateSingle(guessedHero.species, targetHero.species),
    affiliations: evaluateArray(guessedHero.affiliations, targetHero.affiliations),
    region: evaluateSingle(guessedHero.region, targetHero.region),
    releaseYear: evaluateNumeric(guessedHero.releaseYear, targetHero.releaseYear),
  };
}

export interface MapComparisonResult {
  guessedMap: OverwatchMap;
  isCorrect: boolean;
  gamemode: MatchStatus;
  continent: MatchStatus;
  country: MatchStatus;
}

export function compareMaps(
  guessedMap: OverwatchMap,
  targetMap: OverwatchMap
): MapComparisonResult {
  return {
    guessedMap,
    isCorrect: guessedMap.id === targetMap.id,
    gamemode: guessedMap.gamemode === targetMap.gamemode ? 'exact' : 'wrong',
    continent: guessedMap.continent === targetMap.continent ? 'exact' : 'wrong',
    country: guessedMap.country === targetMap.country ? 'exact' : 'wrong',
  };
}

function cellToEmoji(evalItem: AttributeEvaluation<string | string[] | number>): string {
  if (evalItem.status === 'exact') return '🟩';
  if (evalItem.direction === 'higher') return '⬆️';
  if (evalItem.direction === 'lower') return '⬇️';
  if (evalItem.status === 'partial') return '🟧';
  return '🟥';
}

const MODE_LABELS: Record<GameMode, string> = {
  classic: 'Clássico',
  quote: 'Citação',
  ability: 'Habilidade',
  splash: 'Skins',
  map: 'Mapa',
};

export function buildClassicShareText(
  resultsChronological: ClassicComparisonResult[],
  puzzleNumber: number,
  isDaily: boolean
): string {
  const total = Math.max(1, resultsChronological.length);
  const header = isDaily
    ? `Descobri o herói do #Overwatchdle #${puzzleNumber} (Clássico) em ${total} ${
        total === 1 ? 'palpite' : 'palpites'
      }! ⚔️`
    : `Descobri o herói no #Overwatchdle (Infinito • Clássico) em ${total} ${
        total === 1 ? 'palpite' : 'palpites'
      }! ♾️`;

  const maxVisibleRows = 6;
  const visible =
    resultsChronological.length > maxVisibleRows
      ? resultsChronological.slice(resultsChronological.length - maxVisibleRows)
      : resultsChronological;

  const hiddenCount = resultsChronological.length - visible.length;

  const lines = visible.map((row) =>
    [
      cellToEmoji(row.gender),
      cellToEmoji(row.role),
      cellToEmoji(row.weaponTypes),
      cellToEmoji(row.baseHp),
      cellToEmoji(row.species),
      cellToEmoji(row.affiliations),
      cellToEmoji(row.region),
      cellToEmoji(row.releaseYear),
    ].join('')
  );

  const overflowNote = hiddenCount > 0 ? `+ ${hiddenCount} palpite(s) anterior(es)\n` : '';
  return `${header}\n\n${overflowNote}${lines.join('\n')}`;
}

export function buildSecondaryModeShareText(
  mode: GameMode,
  guessCount: number,
  puzzleNumber: number,
  isDaily: boolean,
  bonusPerfect?: boolean
): string {
  const modeName = MODE_LABELS[mode];
  const safeCount = Math.max(1, guessCount);
  const header = isDaily
    ? `Acertei o desafio de ${modeName} do #Overwatchdle #${puzzleNumber} em ${safeCount} ${
        safeCount === 1 ? 'tentativa' : 'tentativas'
      }! 🎯`
    : `Acertei o desafio de ${modeName} no #Overwatchdle (Infinito) em ${safeCount} ${
        safeCount === 1 ? 'tentativa' : 'tentativas'
      }! ♾️`;

  const misses = Math.max(0, safeCount - 1);
  const trailCount = Math.min(misses, 7);
  const trail = '🟥'.repeat(trailCount) + '🟩';
  const extra = misses > 7 ? ` (+${misses - 7})` : '';
  const bonusTag =
    mode === 'ability' && bonusPerfect
      ? '\n⭐ Bônus de Nome + Tecla impecável!'
      : mode === 'splash' && bonusPerfect
      ? '\n⭐ Bônus de Nome da Skin impecável!'
      : '';

  return `${header}\n${trail}${extra}${bonusTag}`;
}
