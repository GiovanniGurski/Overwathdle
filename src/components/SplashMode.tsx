import React, { useEffect, useMemo, useState } from 'react';
import { Check, Eye, Palette, ZoomIn } from 'lucide-react';
import { SKIN_BY_ID, SKINS_BY_HERO } from '../data/skins';
import { GameMode, HeroSkin, ModeRoundState, OverwatchHero, PlayType } from '../types';
import { buildSecondaryModeShareText } from '../utils/comparison';
import { createSeededRng, hashString } from '../utils/dailySeed';
import { soundEngine } from '../utils/audio';
import { getSkinEligibleHeroes, resolveRoundSkin, TOTAL_SKIN_COUNT } from '../utils/skinResolver';
import { HollyCornerSvg, SantaHatSvg } from './ChristmasDecor';
import { HeroAvatar } from './HeroAvatar';
import { HeroSearchInput } from './HeroSearchInput';
import { ResultShareModal } from './ResultShareModal';
import { RoleEmblem } from './RoleEmblem';
import { SkinSearchInput } from './SkinSearchInput';

interface SplashModeProps {
  heroes: OverwatchHero[];
  heroById: Record<string, OverwatchHero>;
  targetHero: OverwatchHero;
  roundState: ModeRoundState;
  playType: PlayType;
  puzzleNumber: number;
  dateKey: string;
  nextUnsolvedDailyMode: GameMode | null;
  onSubmitGuess: (hero: OverwatchHero) => void;
  onSubmitSkinGuess: (skin: HeroSkin) => void;
  onJumpToMode: (mode: GameMode) => void;
  onNextInfiniteRound: () => void;
}

const ZOOM_STEPS = [3.0, 2.5, 2.08, 1.75, 1.46, 1.22, 1.06];

export const SplashMode: React.FC<SplashModeProps> = ({
  heroes,
  heroById,
  targetHero,
  roundState,
  playType,
  puzzleNumber,
  dateKey,
  nextUnsolvedDailyMode,
  onSubmitGuess,
  onSubmitSkinGuess,
  onJumpToMode,
  onNextInfiniteRound,
}) => {
  const [grayscaleMode, setGrayscaleMode] = useState(false);
  const [skinImgFailed, setSkinImgFailed] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const skinEligibleHeroes = useMemo(() => getSkinEligibleHeroes(heroes), [heroes]);

  const activeSkin: HeroSkin = useMemo(() => {
    const resolved = resolveRoundSkin(targetHero.id, roundState.targetSubId);
    if (resolved) return resolved;
    return {
      id: `${targetHero.id}-default`,
      heroId: targetHero.id,
      name: 'Visual Clássico',
      tier: 'Épica',
      eventOrSource: 'Galeria de Heróis',
      imageUrl: targetHero.portraitUrl,
      focal: targetHero.splashFocal,
    };
  }, [roundState.targetSubId, targetHero]);

  const heroFound = useMemo(
    () => roundState.solved || roundState.guesses.includes(targetHero.id),
    [roundState.solved, roundState.guesses, targetHero.id]
  );

  const heroSkinsList = useMemo(
    () => SKINS_BY_HERO[targetHero.id] ?? [],
    [targetHero.id]
  );

  const skinGuessesIds = roundState.skinGuesses ?? [];

  useEffect(() => {
    setSkinImgFailed(false);
    setPortraitFailed(false);
  }, [activeSkin.id, targetHero.id, playType, roundState.roundNumber]);

  const wrongHeroCount = useMemo(
    () => roundState.guesses.filter((id) => id !== targetHero.id).length,
    [roundState.guesses, targetHero.id]
  );

  // Step 1 zooms out per wrong hero guess; Step 2 opens to full 1.0x view so player can name the skin
  const currentZoom = useMemo(() => {
    if (roundState.solved || heroFound) return 1;
    const index = Math.min(wrongHeroCount, ZOOM_STEPS.length - 1);
    return ZOOM_STEPS[index];
  }, [roundState.solved, heroFound, wrongHeroCount]);

  const focalPoint = useMemo(() => {
    const base = activeSkin.focal ?? { x: 50, y: 29 };
    const rng = createSeededRng(
      hashString(`skin-focal:${dateKey}:${activeSkin.id}:${roundState.roundNumber ?? 1}`)
    );
    const jitterX = Math.round((rng() - 0.5) * 12);
    const jitterY = Math.round((rng() - 0.5) * 10);
    return {
      x: Math.min(58, Math.max(42, base.x + jitterX)),
      y: Math.min(38, Math.max(22, base.y + jitterY)),
    };
  }, [dateKey, activeSkin, roundState.roundNumber]);

  const guessedHeroesNewestFirst = useMemo(() => {
    return [...roundState.guesses]
      .reverse()
      .map((id) => heroById[id])
      .filter((h): h is OverwatchHero => Boolean(h));
  }, [roundState.guesses, heroById]);

  const guessedSkinsNewestFirst = useMemo(() => {
    return [...skinGuessesIds]
      .reverse()
      .map((id) => SKIN_BY_ID[id])
      .filter((s): s is HeroSkin => Boolean(s));
  }, [skinGuessesIds]);

  const handleSelectHero = (hero: OverwatchHero) => {
    if (hero.id === targetHero.id) {
      soundEngine.playHintUnlock();
    } else {
      soundEngine.playMiss();
    }
    onSubmitGuess(hero);
  };

  const handleSelectSkin = (skin: HeroSkin) => {
    if (skin.id === activeSkin.id) {
      soundEngine.playVictory();
    } else {
      soundEngine.playMiss();
    }
    onSubmitSkinGuess(skin);
  };

  const totalAttempts = roundState.guesses.length + skinGuessesIds.length;

  const shareText = useMemo(
    () =>
      buildSecondaryModeShareText(
        'splash',
        totalAttempts,
        puzzleNumber,
        playType === 'daily',
        skinGuessesIds.length === 1 && roundState.solved
      ),
    [totalAttempts, puzzleNumber, playType, skinGuessesIds.length, roundState.solved]
  );

  const effectiveImgUrl = !skinImgFailed ? activeSkin.imageUrl : targetHero.portraitUrl;

  return (
    <section className="game-mode-section">
      <div className="mode-prompt-card">
        <SantaHatSvg size={28} className="xmas-card-hat" />
        <HollyCornerSvg size={30} className="xmas-card-holly" />
        <div className="mode-prompt-header">
          <h2>Adivinhe o Herói e o Nome da Skin</h2>
          <p>
            Acervo com {TOTAL_SKIN_COUNT} Skins oficiais ({skinEligibleHeroes.length} heróis). Descubra o
            boneco e digite o nome exato da Skin para vencer.
          </p>
        </div>

        {/* 2-Step Progress Strip */}
        <div className="skin-steps-strip">
          <div className={`skin-step-pill ${heroFound ? 'done' : 'active'}`}>
            {heroFound ? <Check size={12} strokeWidth={3} /> : <span>1</span>}
            <span>Herói{heroFound ? `: ${targetHero.name}` : ''}</span>
          </div>
          <span className="skin-step-arrow">→</span>
          <div
            className={`skin-step-pill ${
              roundState.solved ? 'done' : heroFound ? 'active' : 'pending'
            }`}
          >
            {roundState.solved ? <Check size={12} strokeWidth={3} /> : <span>2</span>}
            <span>Nome da Skin</span>
          </div>
        </div>

        <div className="splash-stage-wrapper">
          <div className="splash-viewport">
            <div className="splash-studio-backdrop" aria-hidden="true" />
            {!portraitFailed ? (
              <img
                src={effectiveImgUrl}
                alt="Skin Misteriosa"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (!skinImgFailed) {
                    setSkinImgFailed(true);
                  } else {
                    setPortraitFailed(true);
                  }
                }}
                draggable={false}
                className="splash-zoom-img"
                style={{
                  transform: `scale(${currentZoom})`,
                  transformOrigin: `${focalPoint.x}% ${focalPoint.y}%`,
                  filter: !roundState.solved && grayscaleMode ? 'grayscale(1)' : 'none',
                }}
              />
            ) : (
              <div
                className="splash-fallback-crest"
                style={{
                  transform: `scale(${currentZoom})`,
                  transformOrigin: `${focalPoint.x}% ${focalPoint.y}%`,
                  borderBottom: `3px solid ${targetHero.accentColor}`,
                }}
              >
                <RoleEmblem role={targetHero.role} size={72} />
              </div>
            )}

            <div className="splash-hud-corner top-left" />
            <div className="splash-hud-corner top-right" />
            <div className="splash-hud-corner bottom-left" />
            <div className="splash-hud-corner bottom-right" />

            <div className="splash-zoom-readout">
              <ZoomIn size={12} />
              <span>{currentZoom.toFixed(1)}x</span>
            </div>
          </div>

          {!roundState.solved && (
            <div className="modifier-toggles-row">
              <button
                type="button"
                className={`modifier-chip ${grayscaleMode ? 'active' : ''}`}
                onClick={() => {
                  soundEngine.playSelect();
                  setGrayscaleMode((v) => !v);
                }}
              >
                <Eye size={13} />
                <span>{grayscaleMode ? 'Desativar P&B' : 'Desafio P&B'}</span>
              </button>
            </div>
          )}
        </div>

        {!heroFound ? (
          <HeroSearchInput
            heroes={skinEligibleHeroes}
            excludedHeroIds={roundState.guesses}
            onSelectHero={handleSelectHero}
            disabled={roundState.solved}
            placeholder="Passo 1: Digite o nome do herói da Skin..."
          />
        ) : (
          !roundState.solved && (
            <SkinSearchInput
              skins={heroSkinsList}
              excludedSkinIds={skinGuessesIds}
              heroName={targetHero.name}
              onSelectSkin={handleSelectSkin}
              disabled={roundState.solved}
            />
          )
        )}
      </div>

      {roundState.solved && (
        <ResultShareModal
          hero={targetHero}
          guessCount={totalAttempts}
          shareText={shareText}
          playType={playType}
          nextUnsolvedDailyMode={nextUnsolvedDailyMode}
          subtitleOverride={`Skin: ${activeSkin.name} (${activeSkin.tier} • ${activeSkin.eventOrSource})`}
          attemptsBreakdown={`Herói: ${roundState.guesses.length} • Skin: ${skinGuessesIds.length} (Total: ${totalAttempts})`}
          onJumpToMode={onJumpToMode}
          onNextInfiniteRound={onNextInfiniteRound}
        />
      )}

      {/* Skin Name Guess Comparison Table (Step 2) */}
      {guessedSkinsNewestFirst.length > 0 && (
        <div className="map-guesses-wrapper">
          <div className="skin-guesses-header">
            <div>Nome da Skin</div>
            <div>Raridade</div>
            <div>Origem / Evento</div>
          </div>
          <div className="map-guesses-body">
            {guessedSkinsNewestFirst.map((sk) => {
              const isExactSkin = sk.id === activeSkin.id;
              const tierMatch = sk.tier === activeSkin.tier;
              const sourceMatch = sk.eventOrSource === activeSkin.eventOrSource;
              return (
                <div key={sk.id} className="skin-guess-grid-row">
                  <div
                    className={`classic-cell ${
                      isExactSkin ? 'status-exact' : 'status-wrong'
                    }`}
                  >
                    <Palette size={13} />
                    <span>{sk.name}</span>
                  </div>
                  <div className={`classic-cell ${tierMatch ? 'status-exact' : 'status-wrong'}`}>
                    <span>{sk.tier}</span>
                  </div>
                  <div className={`classic-cell ${sourceMatch ? 'status-exact' : 'status-wrong'}`}>
                    <span>{sk.eventOrSource}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Hero Guess History (Step 1) */}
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
                  {isCorrect ? 'HERÓI CORRETO' : 'INCORRETO'}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="empty-guesses-caption">
          Passo 1: Identifique o herói • Passo 2: Digite o nome exato da Skin para vencer!
        </p>
      )}
    </section>
  );
};
