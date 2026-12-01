import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Award, CheckCircle2, Eye, Lock, Palette, RotateCw, XCircle } from 'lucide-react';
import {
  AbilityBonusState,
  AbilityKeybind,
  GameMode,
  ModeRoundState,
  OverwatchHero,
  PlayType,
} from '../types';
import { buildSecondaryModeShareText } from '../utils/comparison';
import { createSeededRng, getAbilityChallengeRotation, hashString } from '../utils/dailySeed';
import { soundEngine } from '../utils/audio';
import { AbilityEmblem } from './AbilityEmblem';
import { HollyCornerSvg, SantaHatSvg } from './ChristmasDecor';
import { HeroAvatar } from './HeroAvatar';
import { HeroSearchInput } from './HeroSearchInput';
import { ResultShareModal } from './ResultShareModal';
import { RoleEmblem } from './RoleEmblem';

interface AbilityModeProps {
  heroes: OverwatchHero[];
  heroById: Record<string, OverwatchHero>;
  targetHero: OverwatchHero;
  roundState: ModeRoundState;
  playType: PlayType;
  puzzleNumber: number;
  dateKey: string;
  nextUnsolvedDailyMode: GameMode | null;
  onSubmitGuess: (hero: OverwatchHero) => void;
  onSubmitBonus: (bonus: AbilityBonusState) => void;
  onJumpToMode: (mode: GameMode) => void;
  onNextInfiniteRound: () => void;
}

const KEYBIND_OPTIONS: AbilityKeybind[] = ['Passiva', 'M2', 'Shift', 'E', 'Q'];
const DESC_HINT_THRESHOLD = 4;

export const AbilityMode: React.FC<AbilityModeProps> = ({
  heroes,
  heroById,
  targetHero,
  roundState,
  playType,
  puzzleNumber,
  dateKey,
  nextUnsolvedDailyMode,
  onSubmitGuess,
  onSubmitBonus,
  onJumpToMode,
  onNextInfiniteRound,
}) => {
  const [rotateChallenge, setRotateChallenge] = useState(true);
  const [grayscaleChallenge, setGrayscaleChallenge] = useState(true);
  const [openDescHint, setOpenDescHint] = useState(false);
  const prevWrongRef = useRef<number>(0);

  const [selectedAbilityName, setSelectedAbilityName] = useState<string | null>(
    roundState.abilityBonus?.guessedAbilityName ?? null
  );
  const [selectedKeybind, setSelectedKeybind] = useState<AbilityKeybind | null>(
    roundState.abilityBonus?.guessedKeybind ?? null
  );

  useEffect(() => {
    setOpenDescHint(false);
    prevWrongRef.current = 0;
    setSelectedAbilityName(roundState.abilityBonus?.guessedAbilityName ?? null);
    setSelectedKeybind(roundState.abilityBonus?.guessedKeybind ?? null);
  }, [targetHero.id, playType, roundState.roundNumber, roundState.abilityBonus]);

  const wrongCount = useMemo(
    () => roundState.guesses.filter((id) => id !== targetHero.id).length,
    [roundState.guesses, targetHero.id]
  );

  useEffect(() => {
    if (wrongCount >= DESC_HINT_THRESHOLD && prevWrongRef.current < DESC_HINT_THRESHOLD) {
      setOpenDescHint(true);
      soundEngine.playHintUnlock();
    }
    prevWrongRef.current = wrongCount;
  }, [wrongCount]);

  const baseRotation = useMemo(
    () => getAbilityChallengeRotation(`${dateKey}:${targetHero.id}:${roundState.roundNumber ?? 1}`),
    [dateKey, targetHero.id, roundState.roundNumber]
  );

  const effectiveRotation = useMemo(() => {
    if (roundState.solved || !rotateChallenge || wrongCount >= 5) return 0;
    return baseRotation;
  }, [roundState.solved, rotateChallenge, wrongCount, baseRotation]);

  const effectiveGrayscale = useMemo(() => {
    if (roundState.solved || !grayscaleChallenge || wrongCount >= 3) return false;
    return true;
  }, [roundState.solved, grayscaleChallenge, wrongCount]);

  const shuffledKitNames = useMemo(() => {
    const baseSet = new Set(targetHero.kitAbilityNames);
    baseSet.add(targetHero.ability.name);
    const list = Array.from(baseSet);
    const rng = createSeededRng(hashString(`kit:${targetHero.id}:${dateKey}`));
    for (let i = list.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }, [targetHero, dateKey]);

  const guessedHeroesNewestFirst = useMemo(() => {
    return [...roundState.guesses]
      .reverse()
      .map((id) => heroById[id])
      .filter((h): h is OverwatchHero => Boolean(h));
  }, [roundState.guesses, heroById]);

  const canUseDescHint = wrongCount >= DESC_HINT_THRESHOLD || roundState.solved;

  const handleSelectHero = (hero: OverwatchHero) => {
    if (hero.id === targetHero.id) {
      soundEngine.playVictory();
    } else {
      soundEngine.playMiss();
    }
    onSubmitGuess(hero);
  };

  const handleConfirmBonus = () => {
    if (!selectedAbilityName || !selectedKeybind) return;
    const isNameCorrect = selectedAbilityName === targetHero.ability.name;
    const isKeyCorrect = selectedKeybind === targetHero.ability.keybind;
    const isPerfectBonus = isNameCorrect && isKeyCorrect;

    if (isPerfectBonus) {
      soundEngine.playVictory();
    } else {
      soundEngine.playMiss();
    }

    onSubmitBonus({
      guessedAbilityName: selectedAbilityName,
      guessedKeybind: selectedKeybind,
      completed: true,
      isPerfectBonus,
    });
  };

  const shareText = useMemo(
    () =>
      buildSecondaryModeShareText(
        'ability',
        roundState.guesses.length,
        puzzleNumber,
        playType === 'daily',
        roundState.abilityBonus?.isPerfectBonus
      ),
    [roundState.guesses.length, puzzleNumber, playType, roundState.abilityBonus]
  );

  const bonusCompleted = Boolean(roundState.abilityBonus?.completed);

  return (
    <section className="game-mode-section">
      <div className="mode-prompt-card">
        <SantaHatSvg size={28} className="xmas-card-hat" />
        <HollyCornerSvg size={30} className="xmas-card-holly" />
        <div className="mode-prompt-header">
          <h2>Qual herói possui esta habilidade?</h2>
          <p>
            Reconheça o ícone da habilidade abaixo. Após 3 erros as cores originais do herói
            aparecem, e após 5 erros a rotação se alinha!
          </p>
        </div>

        <div className="ability-showcase-box">
          <AbilityEmblem
            ability={targetHero.ability}
            accentColor={targetHero.accentColor}
            secondaryColor={targetHero.secondaryColor}
            rotationDeg={effectiveRotation}
            grayscale={effectiveGrayscale}
            size={108}
          />

          <div className="ability-status-readout">
            <span>Rotação: {effectiveRotation}°</span>
            <span>•</span>
            <span>{effectiveGrayscale ? 'P&B Ativo' : 'Paleta do Herói Revelada'}</span>
          </div>

          {!roundState.solved && (
            <div className="modifier-toggles-row">
              <button
                type="button"
                className={`modifier-chip ${effectiveRotation !== 0 ? 'active' : ''}`}
                onClick={() => {
                  soundEngine.playSelect();
                  setRotateChallenge((v) => !v);
                }}
              >
                <RotateCw size={14} />
                <span>{rotateChallenge ? 'Desfazer Giro' : 'Ativar Giro'}</span>
              </button>
              <button
                type="button"
                className={`modifier-chip ${effectiveGrayscale ? 'active' : ''}`}
                onClick={() => {
                  soundEngine.playSelect();
                  setGrayscaleChallenge((v) => !v);
                }}
              >
                <Palette size={14} />
                <span>{grayscaleChallenge ? 'Revelar Cor do Herói' : 'Voltar P&B'}</span>
              </button>
            </div>
          )}
        </div>

        <div className="classic-hints-bar">
          <button
            type="button"
            disabled={!canUseDescHint}
            className={`hint-chip ${canUseDescHint ? 'unlocked' : 'locked'} ${
              openDescHint ? 'active' : ''
            }`}
            onClick={() => {
              if (!canUseDescHint) return;
              if (!openDescHint) soundEngine.playHintUnlock();
              setOpenDescHint((v) => !v);
            }}
          >
            {canUseDescHint ? <Eye size={15} /> : <Lock size={14} />}
            <span>
              {canUseDescHint
                ? 'Dica: Efeito da Habilidade'
                : `Dica em ${DESC_HINT_THRESHOLD - wrongCount} erro(s)`}
            </span>
          </button>
        </div>

        {openDescHint && canUseDescHint && (
          <div className="hints-reveal-drawer">
            <div className="hint-reveal-item">
              <span className="hint-tag">EFEITO</span>
              <span>{targetHero.ability.description}</span>
            </div>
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
        <div className="bonus-challenge-card">
          <div className="bonus-header">
            <Award size={22} className="text-ow-orange" />
            <div>
              <h3>Desafio Bônus — Domínio de Kit ({targetHero.name})</h3>
              <p>Identifique o nome exato desta habilidade e sua tecla padrão!</p>
            </div>
          </div>

          <div className="bonus-group">
            <span className="bonus-label">1. Nome da Habilidade:</span>
            <div className="bonus-options-grid">
              {shuffledKitNames.map((abName) => {
                const isSelected = selectedAbilityName === abName;
                const isRightAnswer = abName === targetHero.ability.name;
                let stateClass = '';
                if (bonusCompleted) {
                  if (isRightAnswer) stateClass = 'correct';
                  else if (isSelected) stateClass = 'incorrect';
                } else if (isSelected) {
                  stateClass = 'selected';
                }

                return (
                  <button
                    key={abName}
                    type="button"
                    disabled={bonusCompleted}
                    className={`bonus-choice-btn ${stateClass}`}
                    onClick={() => {
                      soundEngine.playSelect();
                      setSelectedAbilityName(abName);
                    }}
                  >
                    <span>{abName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bonus-group">
            <span className="bonus-label">2. Atalho Padrão:</span>
            <div className="bonus-keybinds-row">
              {KEYBIND_OPTIONS.map((keyOpt) => {
                const isSelected = selectedKeybind === keyOpt;
                const isRightKey = keyOpt === targetHero.ability.keybind;
                let stateClass = '';
                if (bonusCompleted) {
                  if (isRightKey) stateClass = 'correct';
                  else if (isSelected) stateClass = 'incorrect';
                } else if (isSelected) {
                  stateClass = 'selected';
                }

                return (
                  <button
                    key={keyOpt}
                    type="button"
                    disabled={bonusCompleted}
                    className={`keycap-btn ${stateClass}`}
                    onClick={() => {
                      soundEngine.playSelect();
                      setSelectedKeybind(keyOpt);
                    }}
                  >
                    {keyOpt}
                  </button>
                );
              })}
            </div>
          </div>

          {!bonusCompleted ? (
            <button
              type="button"
              className="ow-primary-btn confirm-bonus-btn"
              disabled={!selectedAbilityName || !selectedKeybind}
              onClick={handleConfirmBonus}
            >
              <span>Validar Desafio Bônus</span>
            </button>
          ) : (
            <div
              className={`bonus-result-banner ${
                roundState.abilityBonus?.isPerfectBonus ? 'perfect' : 'partial'
              }`}
            >
              {roundState.abilityBonus?.isPerfectBonus ? (
                <>
                  <CheckCircle2 size={18} />
                  <span>
                    Impecável! É <strong>{targetHero.ability.name}</strong> na tecla{' '}
                    <strong>[{targetHero.ability.keybind}]</strong>!
                  </span>
                </>
              ) : (
                <>
                  <XCircle size={18} />
                  <span>
                    Resposta correta: <strong>{targetHero.ability.name}</strong> — tecla{' '}
                    <strong>[{targetHero.ability.keybind}]</strong>.
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      )}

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
          Nenhum palpite ainda • Ao acertar o herói, jogue o bônus de Nome + Tecla
        </p>
      )}
    </section>
  );
};
