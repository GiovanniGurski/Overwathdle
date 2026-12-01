import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Lightbulb, Lock, Sparkles } from 'lucide-react';
import {
  ClassicComparisonResult,
  GameMode,
  ModeRoundState,
  OverwatchHero,
  PlayType,
} from '../types';
import { buildClassicShareText, compareHeroes } from '../utils/comparison';
import { soundEngine } from '../utils/audio';
import { HollyCornerSvg, SantaHatSvg } from './ChristmasDecor';
import { HeroAvatar } from './HeroAvatar';
import { HeroSearchInput } from './HeroSearchInput';
import { ResultShareModal } from './ResultShareModal';
import { RoleEmblem } from './RoleEmblem';

interface ClassicModeProps {
  heroes: OverwatchHero[];
  heroById: Record<string, OverwatchHero>;
  targetHero: OverwatchHero;
  roundState: ModeRoundState;
  playType: PlayType;
  puzzleNumber: number;
  nextUnsolvedDailyMode: GameMode | null;
  onSubmitGuess: (hero: OverwatchHero) => void;
  onJumpToMode: (mode: GameMode) => void;
  onNextInfiniteRound: () => void;
}

const HINT_1_THRESHOLD = 4;
const HINT_2_THRESHOLD = 7;

export const ClassicMode: React.FC<ClassicModeProps> = ({
  heroes,
  heroById,
  targetHero,
  roundState,
  playType,
  puzzleNumber,
  nextUnsolvedDailyMode,
  onSubmitGuess,
  onJumpToMode,
  onNextInfiniteRound,
}) => {
  const [animatedHeroId, setAnimatedHeroId] = useState<string | null>(null);
  const [showVictoryCard, setShowVictoryCard] = useState<boolean>(roundState.solved);
  const [openHint1, setOpenHint1] = useState(false);
  const [openHint2, setOpenHint2] = useState(false);
  const prevWrongRef = useRef<number>(0);

  useEffect(() => {
    setAnimatedHeroId(null);
    setShowVictoryCard(roundState.solved);
    setOpenHint1(false);
    setOpenHint2(false);
    prevWrongRef.current = 0;
  }, [targetHero.id, playType, roundState.roundNumber]);

  useEffect(() => {
    if (roundState.solved && !animatedHeroId) {
      setShowVictoryCard(true);
    }
  }, [roundState.solved, animatedHeroId]);

  const chronologicalResults: ClassicComparisonResult[] = useMemo(() => {
    return roundState.guesses
      .map((id) => heroById[id])
      .filter((h): h is OverwatchHero => Boolean(h))
      .map((guessed) => compareHeroes(guessed, targetHero));
  }, [roundState.guesses, heroById, targetHero]);

  const newestFirstResults = useMemo(
    () => [...chronologicalResults].reverse(),
    [chronologicalResults]
  );

  const wrongGuessesCount = useMemo(
    () => chronologicalResults.filter((r) => !r.isCorrect).length,
    [chronologicalResults]
  );

  useEffect(() => {
    if (wrongGuessesCount >= HINT_1_THRESHOLD && prevWrongRef.current < HINT_1_THRESHOLD) {
      setOpenHint1(true);
      soundEngine.playHintUnlock();
    }
    if (wrongGuessesCount >= HINT_2_THRESHOLD && prevWrongRef.current < HINT_2_THRESHOLD) {
      setOpenHint2(true);
      soundEngine.playHintUnlock();
    }
    prevWrongRef.current = wrongGuessesCount;
  }, [wrongGuessesCount]);

  const canUseHint1 = wrongGuessesCount >= HINT_1_THRESHOLD || roundState.solved;
  const canUseHint2 = wrongGuessesCount >= HINT_2_THRESHOLD || roundState.solved;

  const handleSelectHero = (hero: OverwatchHero) => {
    const result = compareHeroes(hero, targetHero);
    setAnimatedHeroId(hero.id);
    onSubmitGuess(hero);

    if (result.isCorrect) {
      soundEngine.playVictory();
      setShowVictoryCard(false);
      window.setTimeout(() => {
        setShowVictoryCard(true);
      }, 340);
    } else {
      soundEngine.playMiss();
    }
  };

  const shareText = useMemo(
    () => buildClassicShareText(chronologicalResults, puzzleNumber, playType === 'daily'),
    [chronologicalResults, puzzleNumber, playType]
  );

  return (
    <section className="game-mode-section">
      <div className="mode-prompt-card">
        <SantaHatSvg size={28} className="xmas-card-hat" />
        <HollyCornerSvg size={30} className="xmas-card-holly" />
        <div className="mode-prompt-header">
          <h2>Adivinhe o Herói de Overwatch</h2>
          <p>Compare função, armas, vida base 5v5, afiliações, origem e ano de lançamento.</p>
        </div>

        <div className="classic-hints-bar">
          <button
            type="button"
            disabled={!canUseHint1}
            className={`hint-chip ${canUseHint1 ? 'unlocked' : 'locked'} ${
              openHint1 ? 'active' : ''
            }`}
            onClick={() => {
              if (!canUseHint1) return;
              if (!openHint1) soundEngine.playHintUnlock();
              setOpenHint1((v) => !v);
            }}
          >
            {canUseHint1 ? <Lightbulb size={13} /> : <Lock size={12} />}
            <span>
              {canUseHint1
                ? 'Dica 1: Habilidade'
                : `Dica 1 (${wrongGuessesCount}/${HINT_1_THRESHOLD})`}
            </span>
          </button>

          <button
            type="button"
            disabled={!canUseHint2}
            className={`hint-chip ${canUseHint2 ? 'unlocked' : 'locked'} ${
              openHint2 ? 'active' : ''
            }`}
            onClick={() => {
              if (!canUseHint2) return;
              if (!openHint2) soundEngine.playHintUnlock();
              setOpenHint2((v) => !v);
            }}
          >
            {canUseHint2 ? <Sparkles size={13} /> : <Lock size={12} />}
            <span>
              {canUseHint2
                ? 'Dica 2: Suprema'
                : `Dica 2 (${wrongGuessesCount}/${HINT_2_THRESHOLD})`}
            </span>
          </button>
        </div>

        {(openHint1 || openHint2) && (
          <div className="hints-reveal-drawer">
            {openHint1 && canUseHint1 && (
              <div className="hint-reveal-item">
                <span className="hint-tag">DICA 1</span>
                <span>
                  Habilidade do kit: <strong>{targetHero.hintAbilityName}</strong>
                </span>
              </div>
            )}
            {openHint2 && canUseHint2 && (
              <div className="hint-reveal-item">
                <span className="hint-tag">DICA 2</span>
                <span>
                  Fala da Suprema: <strong>“{targetHero.ultimateCallout}”</strong>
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

      {roundState.solved && showVictoryCard && (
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

      <div className="classic-table-wrapper">
        <div className="classic-table-scroll">
          <div className="classic-grid-header" role="row">
            <div className="classic-col-head">Herói</div>
            <div className="classic-col-head">Gênero</div>
            <div className="classic-col-head">Função</div>
            <div className="classic-col-head">Arma</div>
            <div className="classic-col-head">Vida Base</div>
            <div className="classic-col-head">Espécie</div>
            <div className="classic-col-head">Afiliação</div>
            <div className="classic-col-head">Origem</div>
            <div className="classic-col-head">Ano</div>
          </div>

          {newestFirstResults.length > 0 ? (
            <div className="classic-grid-body">
              {newestFirstResults.map((row) => {
                const isAnimating = animatedHeroId === row.guessedHero.id;
                const { hp, armor, shields } = row.guessedHero.healthBreakdown;
                const hpTooltip = `Total: ${row.guessedHero.baseHp} | Vida: ${hp}${
                  armor > 0 ? ` | Armadura: ${armor}` : ''
                }${shields > 0 ? ` | Escudo: ${shields}` : ''}`;

                return (
                  <div key={row.guessedHero.id} className="classic-grid-row" role="row">
                    <div className="classic-cell hero-identity-cell">
                      <HeroAvatar hero={row.guessedHero} size={36} />
                      <span className="classic-hero-name">{row.guessedHero.name}</span>
                    </div>

                    <div
                      className={`classic-cell status-${row.gender.status} ${
                        isAnimating ? 'flip-in' : ''
                      }`}
                      style={isAnimating ? { animationDelay: '30ms' } : undefined}
                    >
                      <span>{row.gender.value}</span>
                    </div>

                    <div
                      className={`classic-cell status-${row.role.status} ${
                        isAnimating ? 'flip-in' : ''
                      }`}
                      style={isAnimating ? { animationDelay: '70ms' } : undefined}
                    >
                      <RoleEmblem role={row.role.value} size={15} />
                      <span>{row.role.value}</span>
                    </div>

                    <div
                      className={`classic-cell status-${row.weaponTypes.status} ${
                        isAnimating ? 'flip-in' : ''
                      }`}
                      style={isAnimating ? { animationDelay: '110ms' } : undefined}
                    >
                      <span>{row.weaponTypes.value.join(', ')}</span>
                    </div>

                    <div
                      className={`classic-cell numeric-cell status-${row.baseHp.status} ${
                        isAnimating ? 'flip-in' : ''
                      }`}
                      style={isAnimating ? { animationDelay: '150ms' } : undefined}
                      title={hpTooltip}
                    >
                      {row.baseHp.direction === 'higher' && (
                        <ArrowUp className="direction-watermark" size={34} />
                      )}
                      {row.baseHp.direction === 'lower' && (
                        <ArrowDown className="direction-watermark" size={34} />
                      )}
                      <span className="numeric-main">{row.baseHp.value}</span>
                      <span className="numeric-sub">
                        {armor > 0 ? `${hp}+${armor}A` : shields > 0 ? `${hp}+${shields}S` : 'HP'}
                      </span>
                    </div>

                    <div
                      className={`classic-cell status-${row.species.status} ${
                        isAnimating ? 'flip-in' : ''
                      }`}
                      style={isAnimating ? { animationDelay: '190ms' } : undefined}
                    >
                      <span>{row.species.value}</span>
                    </div>

                    <div
                      className={`classic-cell status-${row.affiliations.status} ${
                        isAnimating ? 'flip-in' : ''
                      }`}
                      style={isAnimating ? { animationDelay: '230ms' } : undefined}
                    >
                      <span>{row.affiliations.value.join(', ')}</span>
                    </div>

                    <div
                      className={`classic-cell status-${row.region.status} ${
                        isAnimating ? 'flip-in' : ''
                      }`}
                      style={isAnimating ? { animationDelay: '270ms' } : undefined}
                    >
                      <span>{row.region.value}</span>
                    </div>

                    <div
                      className={`classic-cell numeric-cell status-${row.releaseYear.status} ${
                        isAnimating ? 'flip-in' : ''
                      }`}
                      style={isAnimating ? { animationDelay: '310ms' } : undefined}
                    >
                      {row.releaseYear.direction === 'higher' && (
                        <ArrowUp className="direction-watermark" size={34} />
                      )}
                      {row.releaseYear.direction === 'lower' && (
                        <ArrowDown className="direction-watermark" size={34} />
                      )}
                      <span className="numeric-main">{row.releaseYear.value}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="empty-guesses-caption">
              Faça o primeiro palpite acima • {heroes.length} heróis disponíveis
            </p>
          )}
        </div>

        <div className="classic-legend-bar">
          <span className="legend-pill">
            <i className="legend-dot exact" /> Exato
          </span>
          <span className="legend-pill">
            <i className="legend-dot partial" /> Parcial
          </span>
          <span className="legend-pill">
            <i className="legend-dot wrong" /> Incorreto
          </span>
          <span className="legend-pill">
            <ArrowUp size={12} /> Maior / Mais recente
          </span>
          <span className="legend-pill">
            <ArrowDown size={12} /> Menor / Mais antigo
          </span>
        </div>
      </div>
    </section>
  );
};
