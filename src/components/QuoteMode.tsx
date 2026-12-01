import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Lock, MessageSquareQuote, Radio, ShieldAlert } from 'lucide-react';
import { ALL_QUOTES, QUOTE_BY_ID, QUOTES_BY_HERO } from '../data/quotes';
import {
  GameMode,
  ModeRoundState,
  OverwatchHero,
  PlayType,
  QuoteCategory,
  QuoteEntry,
} from '../types';
import { buildSecondaryModeShareText } from '../utils/comparison';
import { hashString } from '../utils/dailySeed';
import { soundEngine } from '../utils/audio';
import { HollyCornerSvg, SantaHatSvg } from './ChristmasDecor';
import { HeroAvatar } from './HeroAvatar';
import { HeroSearchInput } from './HeroSearchInput';
import { ResultShareModal } from './ResultShareModal';
import { RoleEmblem } from './RoleEmblem';

interface QuoteModeProps {
  heroes: OverwatchHero[];
  heroById: Record<string, OverwatchHero>;
  targetHero: OverwatchHero;
  roundState: ModeRoundState;
  playType: PlayType;
  puzzleNumber: number;
  dateKey: string;
  nextUnsolvedDailyMode: GameMode | null;
  activeQuoteFilter: QuoteCategory | 'all';
  onChangeQuoteFilter: (filter: QuoteCategory | 'all') => void;
  onSubmitGuess: (hero: OverwatchHero) => void;
  onJumpToMode: (mode: GameMode) => void;
  onNextInfiniteRound: () => void;
}

const SOURCE_HINT_THRESHOLD = 2;
const ROLE_HINT_THRESHOLD = 4;

const FILTER_OPTIONS: Array<{ value: QuoteCategory | 'all'; label: string }> = [
  { value: 'all', label: `Todas (${ALL_QUOTES.length})` },
  { value: 'Evento Comemorativo', label: 'Comemorativas' },
  { value: 'Passe / Loja / Especial', label: 'Pagas / Passe / Especial' },
  { value: 'Galeria de Heróis', label: 'Galeria Base' },
  { value: 'Suprema / Combate', label: 'Supremas' },
];

export const QuoteMode: React.FC<QuoteModeProps> = ({
  heroes,
  heroById,
  targetHero,
  roundState,
  playType,
  puzzleNumber,
  dateKey,
  nextUnsolvedDailyMode,
  activeQuoteFilter,
  onChangeQuoteFilter,
  onSubmitGuess,
  onJumpToMode,
  onNextInfiniteRound,
}) => {
  const [openSourceHint, setOpenSourceHint] = useState(false);
  const [openRoleHint, setOpenRoleHint] = useState(false);
  const prevWrongRef = useRef<number>(0);

  const activeQuote: QuoteEntry = useMemo(() => {
    if (roundState.targetSubId && QUOTE_BY_ID[roundState.targetSubId]) {
      return QUOTE_BY_ID[roundState.targetSubId];
    }
    const heroQuotes = QUOTES_BY_HERO[targetHero.id] ?? [];
    if (heroQuotes.length > 0) {
      const idx = hashString(`fallback-quote:${dateKey}:${targetHero.id}`) % heroQuotes.length;
      return heroQuotes[idx];
    }
    return {
      id: `${targetHero.id}-fallback`,
      heroId: targetHero.id,
      text: targetHero.quote.text,
      category: 'Suprema / Combate',
      sourceLabel: targetHero.quote.triggerType,
    };
  }, [roundState.targetSubId, targetHero, dateKey]);

  useEffect(() => {
    setOpenSourceHint(false);
    setOpenRoleHint(false);
    prevWrongRef.current = 0;
  }, [activeQuote.id, targetHero.id, playType, roundState.roundNumber]);

  const guessedHeroesNewestFirst = useMemo(() => {
    return [...roundState.guesses]
      .reverse()
      .map((id) => heroById[id])
      .filter((h): h is OverwatchHero => Boolean(h));
  }, [roundState.guesses, heroById]);

  const wrongCount = useMemo(
    () => roundState.guesses.filter((id) => id !== targetHero.id).length,
    [roundState.guesses, targetHero.id]
  );

  useEffect(() => {
    if (wrongCount >= SOURCE_HINT_THRESHOLD && prevWrongRef.current < SOURCE_HINT_THRESHOLD) {
      setOpenSourceHint(true);
      soundEngine.playHintUnlock();
    }
    if (wrongCount >= ROLE_HINT_THRESHOLD && prevWrongRef.current < ROLE_HINT_THRESHOLD) {
      setOpenRoleHint(true);
      soundEngine.playHintUnlock();
    }
    prevWrongRef.current = wrongCount;
  }, [wrongCount]);

  const canUseSourceHint = wrongCount >= SOURCE_HINT_THRESHOLD || roundState.solved;
  const canUseRoleHint = wrongCount >= ROLE_HINT_THRESHOLD || roundState.solved;

  const handleSelectHero = (hero: OverwatchHero) => {
    if (hero.id === targetHero.id) {
      soundEngine.playVictory();
    } else {
      soundEngine.playMiss();
    }
    onSubmitGuess(hero);
  };

  const shareText = useMemo(
    () =>
      buildSecondaryModeShareText(
        'quote',
        roundState.guesses.length,
        puzzleNumber,
        playType === 'daily'
      ),
    [roundState.guesses.length, puzzleNumber, playType]
  );

  return (
    <section className="game-mode-section">
      <div className="mode-prompt-card">
        <SantaHatSvg size={28} className="xmas-card-hat" />
        <HollyCornerSvg size={30} className="xmas-card-holly" />
        <div className="mode-prompt-header">
          <h2>De qual herói é esta fala?</h2>
          <p>
            Acervo em Português (PT-BR) com {ALL_QUOTES.length} falas (Supremas, Galeria, Eventos
            Comemorativos e Passe/Loja).
          </p>
        </div>

        {playType === 'infinite' && (
          <div className="modifier-toggles-row" role="group" aria-label="Filtro de categoria de fala">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`modifier-chip ${activeQuoteFilter === opt.value ? 'active' : ''}`}
                onClick={() => {
                  soundEngine.playSelect();
                  onChangeQuoteFilter(opt.value);
                }}
              >
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        )}

        <div className="quote-transmission-card">
          <div className="quote-comms-header">
            <Radio size={13} className="text-ow-orange" />
            <span>FALA EQUIPÁVEL / COMBATE</span>
          </div>
          <blockquote className="quote-featured-text">“{activeQuote.text}”</blockquote>
        </div>

        <div className="classic-hints-bar">
          <button
            type="button"
            disabled={!canUseSourceHint}
            className={`hint-chip ${canUseSourceHint ? 'unlocked' : 'locked'} ${
              openSourceHint ? 'active' : ''
            }`}
            onClick={() => {
              if (!canUseSourceHint) return;
              if (!openSourceHint) soundEngine.playHintUnlock();
              setOpenSourceHint((v) => !v);
            }}
          >
            {canUseSourceHint ? <MessageSquareQuote size={13} /> : <Lock size={12} />}
            <span>
              {canUseSourceHint
                ? 'Dica 1: Evento / Origem'
                : `Dica 1 (${wrongCount}/${SOURCE_HINT_THRESHOLD})`}
            </span>
          </button>

          <button
            type="button"
            disabled={!canUseRoleHint}
            className={`hint-chip ${canUseRoleHint ? 'unlocked' : 'locked'} ${
              openRoleHint ? 'active' : ''
            }`}
            onClick={() => {
              if (!canUseRoleHint) return;
              if (!openRoleHint) soundEngine.playHintUnlock();
              setOpenRoleHint((v) => !v);
            }}
          >
            {canUseRoleHint ? <ShieldAlert size={13} /> : <Lock size={12} />}
            <span>
              {canUseRoleHint
                ? 'Dica 2: Função & Região'
                : `Dica 2 (${wrongCount}/${ROLE_HINT_THRESHOLD})`}
            </span>
          </button>
        </div>

        {(openSourceHint || openRoleHint) && (
          <div className="hints-reveal-drawer">
            {openSourceHint && canUseSourceHint && (
              <div className="hint-reveal-item">
                <span className="hint-tag">ORIGEM</span>
                <span>
                  <strong>{activeQuote.category}:</strong> {activeQuote.sourceLabel}
                </span>
              </div>
            )}
            {openRoleHint && canUseRoleHint && (
              <div className="hint-reveal-item">
                <span className="hint-tag">HERÓI</span>
                <span>
                  Função: <strong>{targetHero.role}</strong> • Origem:{' '}
                  <strong>{targetHero.region}</strong>
                </span>
              </div>
            )}
          </div>
        )}

        <HeroSearchInput
          heroes={heroes}
          excludedHeroIds={roundState.guesses}
          onSelectHero={handleSelectHero}
          disabled={roundState.solved}
        />
      </div>

      {roundState.solved && (
        <ResultShareModal
          hero={targetHero}
          guessCount={roundState.guesses.length}
          shareText={shareText}
          playType={playType}
          nextUnsolvedDailyMode={nextUnsolvedDailyMode}
          onJumpToMode={onJumpToMode}
          onNextInfiniteRound={onNextInfiniteRound}
        />
      )}

      {guessedHeroesNewestFirst.length > 0 ? (
        <div className="simple-guesses-list">
          {guessedHeroesNewestFirst.map((hero, idx) => {
            const isCorrect = hero.id === targetHero.id;
            const attemptNumber = guessedHeroesNewestFirst.length - idx;
            return (
              <div
                key={hero.id}
                className={`simple-guess-row ${isCorrect ? 'exact' : 'wrong'}`}
              >
                <span className="simple-guess-num">#{attemptNumber}</span>
                <HeroAvatar hero={hero} size={34} />
                <div className="simple-guess-info">
                  <strong>{hero.name}</strong>
                  <span>
                    {hero.region} • {hero.releaseYear}
                  </span>
                </div>
                <span className={`role-pill role-${hero.role.toLowerCase()}`}>
                  <RoleEmblem role={hero.role} size={12} />
                  <span>{hero.role}</span>
                </span>
                <span className="simple-guess-verdict">
                  {isCorrect ? 'CORRETO' : 'INCORRETO'}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="empty-guesses-caption">
          Nenhum palpite ainda • No modo Infinito você pode filtrar por Comemorativas ou Pagas/Passe!
        </p>
      )}
    </section>
  );
};
