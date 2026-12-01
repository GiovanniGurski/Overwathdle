export type GameMode = 'classic' | 'quote' | 'ability' | 'splash' | 'map';

export type PlayType = 'daily' | 'infinite';

export type HeroRole = 'Tanque' | 'Dano' | 'Suporte';

export type HeroGender = 'Masculino' | 'Feminino' | 'Não-Binário' | 'Nenhum/Ômnico';

export type WeaponType = 'Hitscan' | 'Projétil' | 'Feixe' | 'Corpo a Corpo' | 'Escopeta';

export type HeroSpecies =
  | 'Humano'
  | 'Humano Aprimorado'
  | 'Ciborgue'
  | 'Ômnico'
  | 'Animal Geneticamente Modificado';

export type AbilityKeybind = 'Passiva' | 'M2' | 'Shift' | 'E' | 'Q';

export type AbilityVisualMotif =
  | 'chrono'
  | 'barrier'
  | 'blade'
  | 'sonic'
  | 'rocket'
  | 'biotic'
  | 'gravity'
  | 'mecha'
  | 'hook'
  | 'leap'
  | 'beam'
  | 'turret'
  | 'frost'
  | 'stealth'
  | 'wings'
  | 'orb'
  | 'spear'
  | 'fist'
  | 'explosive'
  | 'lamp'
  | 'rail'
  | 'lotus'
  | 'solar'
  | 'drill'
  | 'orbital'
  | 'spikes'
  | 'crossbow';

export interface HeroHealthBreakdown {
  hp: number;
  armor: number;
  shields: number;
}

export interface HeroQuote {
  text: string;
  context: string;
  triggerType: 'Suprema Aliada' | 'Suprema Inimiga' | 'Entrada em Partida' | 'Habilidade Icônica';
}

export type QuoteCategory =
  | 'Suprema / Combate'
  | 'Galeria de Heróis'
  | 'Evento Comemorativo'
  | 'Passe / Loja / Especial';

export interface QuoteEntry {
  id: string;
  heroId: string;
  text: string;
  category: QuoteCategory;
  sourceLabel: string;
  audioUrl?: string;
}

export type SkinTier = 'Épica' | 'Lendária' | 'Mítica' | 'Evento' | 'Especial / Loja';

export interface HeroSkin {
  id: string;
  heroId: string;
  name: string;
  tier: SkinTier;
  eventOrSource: string;
  imageUrl: string;
  focal?: { x: number; y: number };
}

export type MapGameMode =
  | 'Escolta'
  | 'Híbrido'
  | 'Controle'
  | 'Avanço'
  | 'Ponto de Conflito'
  | 'Embate'
  | 'Ataque'
  | 'Arena / Arcade';

export interface OverwatchMap {
  id: string;
  name: string;
  aliases?: string[];
  gamemode: MapGameMode;
  country: string;
  continent: string;
  locationDetail: string;
  screenshotUrl: string;
}

export interface HeroSignatureAbility {
  name: string;
  keybind: AbilityKeybind;
  description: string;
  motif: AbilityVisualMotif;
  iconUrl: string;
}

export interface SplashFocalPoint {
  x: number;
  y: number;
}

export interface OverwatchHero {
  id: string;
  name: string;
  aliases?: string[];
  role: HeroRole;
  gender: HeroGender;
  weaponTypes: WeaponType[];
  baseHp: number;
  healthBreakdown: HeroHealthBreakdown;
  species: HeroSpecies;
  affiliations: string[];
  region: string;
  releaseYear: number;
  ultimateName: string;
  ultimateCallout: string;
  hintAbilityName: string;
  kitAbilityNames: string[];
  quote: HeroQuote;
  ability: HeroSignatureAbility;
  portraitUrl: string;
  splashFocal: SplashFocalPoint;
  accentColor: string;
  secondaryColor: string;
}

export type MatchStatus = 'exact' | 'partial' | 'wrong';

export type NumericDirection = 'higher' | 'lower' | 'equal';

export interface AttributeEvaluation<T = string | string[] | number> {
  value: T;
  status: MatchStatus;
  direction?: NumericDirection;
}

export interface ClassicComparisonResult {
  guessedHero: OverwatchHero;
  isCorrect: boolean;
  gender: AttributeEvaluation<HeroGender>;
  role: AttributeEvaluation<HeroRole>;
  weaponTypes: AttributeEvaluation<WeaponType[]>;
  baseHp: AttributeEvaluation<number>;
  species: AttributeEvaluation<HeroSpecies>;
  affiliations: AttributeEvaluation<string[]>;
  region: AttributeEvaluation<string>;
  releaseYear: AttributeEvaluation<number>;
}

export interface AbilityBonusState {
  guessedAbilityName: string | null;
  guessedKeybind: AbilityKeybind | null;
  completed: boolean;
  isPerfectBonus: boolean;
}

export interface ModeRoundState {
  targetHeroId: string; // stores heroId for classic/quote/ability/splash, or mapId for map mode
  targetSubId?: string; // stores skinId (splash) or quoteId (quote)
  guesses: string[];
  skinGuesses?: string[]; // splash mode: typed skin names guessed after the hero is found
  solved: boolean;
  solvedAt?: number;
  abilityBonus?: AbilityBonusState;
  roundNumber?: number;
}

export interface DailyProgressStore {
  dateKey: string;
  modes: Record<GameMode, ModeRoundState>;
}

export interface InfiniteProgressStore {
  modes: Record<GameMode, ModeRoundState>;
  recentHistory: Record<GameMode, string[]>;
}

export interface UserStatsStore {
  totalDailyWins: number;
  totalInfiniteWins: number;
  currentDailyStreak: number;
  bestDailyStreak: number;
  lastDailyWinDate: string | null;
  completedAllFourDates: string[];
  oneShotWins: number;
  winsByMode: Record<GameMode, number>;
  abilityBonusPerfects: number;
  skinBonusPerfects: number;
  guessDistribution: Record<'1' | '2' | '3' | '4' | '5' | '6+', number>;
  unlockedAchievements: Record<string, string>;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  icon: 'flame' | 'crosshair' | 'trophy' | 'crown' | 'zap' | 'eye' | 'message' | 'infinity' | 'map';
  tier: 'bronze' | 'silver' | 'gold' | 'legendary';
  getProgress: (stats: UserStatsStore, daily: DailyProgressStore) => {
    current: number;
    target: number;
    unlocked: boolean;
  };
}
