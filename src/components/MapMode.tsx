import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Compass,
  Copy,
  Eye,
  MapPin,
  RotateCcw,
  ZoomIn,
} from 'lucide-react';
import { GameMode, ModeRoundState, OverwatchMap, PlayType } from '../types';
import { buildSecondaryModeShareText } from '../utils/comparison';
import { createSeededRng, getCountdownToMidnight, hashString } from '../utils/dailySeed';
import { soundEngine } from '../utils/audio';
import { HollyCornerSvg, SantaHatSvg } from './ChristmasDecor';
import { MapSearchInput } from './MapSearchInput';

interface MapModeProps {
  maps: OverwatchMap[];
  mapById: Record<string, OverwatchMap>;
  targetMap: OverwatchMap;
  roundState: ModeRoundState;
  playType: PlayType;
  puzzleNumber: number;
  dateKey: string;
  nextUnsolvedDailyMode: GameMode | null;
  onSubmitGuess: (mapItem: OverwatchMap) => void;
  onJumpToMode: (mode: GameMode) => void;
  onNextInfiniteRound: () => void;
}

const MAP_ZOOM_STEPS = [2.7, 2.25, 1.88, 1.56, 1.3, 1.12];

const MODE_NAMES: Record<GameMode, string> = {
  classic: 'Clássico',
  quote: 'Citação',
  ability: 'Habilidade',
  splash: 'Skins',
  map: 'Mapa',
};

export const MapMode: React.FC<MapModeProps> = ({
  maps,
  mapById,
  targetMap,
  roundState,
  playType,
  puzzleNumber,
  dateKey,
  nextUnsolvedDailyMode,
  onSubmitGuess,
  onJumpToMode,
  onNextInfiniteRound,
}) => {
  const [grayscaleMode, setGrayscaleMode] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState(() => getCountdownToMidnight().formatted);

  useEffect(() => {
    setImgFailed(false);
    setCopied(false);
  }, [targetMap.id, playType, roundState.roundNumber]);

  useEffect(() => {
    if (playType !== 'daily' || !roundState.solved) return;
    const timer = window.setInterval(() => {
      setCountdown(getCountdownToMidnight().formatted);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playType, roundState.solved]);

  const guessedMapsNewestFirst = useMemo(() => {
    return [...roundState.guesses]
      .reverse()
      .map((id) => mapById[id])
      .filter((m): m is OverwatchMap => Boolean(m));
  }, [roundState.guesses, mapById]);

  const wrongCount = useMemo(
    () => roundState.guesses.filter((id) => id !== targetMap.id).length,
    [roundState.guesses, targetMap.id]
  );

  const currentZoom = useMemo(() => {
    if (roundState.solved) return 1;
    const index = Math.min(wrongCount, MAP_ZOOM_STEPS.length - 1);
    return MAP_ZOOM_STEPS[index];
  }, [roundState.solved, wrongCount]);

  // Deterministic crop spot inside the map screenshot (24%..76% X, 26%..74% Y)
  const focalPoint = useMemo(() => {
    const rng = createSeededRng(
      hashString(`map-spot:${dateKey}:${targetMap.id}:${roundState.roundNumber ?? 1}`)
    );
    return {
      x: Math.round(24 + rng() * 52),
      y: Math.round(26 + rng() * 48),
    };
  }, [dateKey, targetMap.id, roundState.roundNumber]);

  const handleSelectMap = (mapItem: OverwatchMap) => {
    if (mapItem.id === targetMap.id) {
      soundEngine.playVictory();
    } else {
      soundEngine.playMiss();
    }
    onSubmitGuess(mapItem);
  };

  const shareText = useMemo(
    () =>
      buildSecondaryModeShareText(
        'map',
        roundState.guesses.length,
        puzzleNumber,
        playType === 'daily'
      ),
    [roundState.guesses.length, puzzleNumber, playType]
  );

  const handleCopy = async () => {
    soundEngine.playSelect();
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section className="game-mode-section">
      <div className="mode-prompt-card">
        <SantaHatSvg size={28} className="xmas-card-hat" />
        <HollyCornerSvg size={30} className="xmas-card-holly" />
        <div className="mode-prompt-header">
          <h2>Em qual mapa de Overwatch você está?</h2>
          <p>
            Reconheça o cenário pela imagem ({maps.length} mapas). Cada erro apenas afasta o zoom.
          </p>
        </div>

        <div className="splash-stage-wrapper">
          <div className="map-viewport">
            <div className="splash-studio-backdrop" aria-hidden="true" />
            {!imgFailed ? (
              <img
                src={targetMap.screenshotUrl}
                alt="Local Misterioso do Mapa"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                draggable={false}
                className="splash-zoom-img"
                style={{
                  transform: `scale(${currentZoom})`,
                  transformOrigin: `${focalPoint.x}% ${focalPoint.y}%`,
                  filter: !roundState.solved && grayscaleMode ? 'grayscale(1)' : 'none',
                }}
              />
            ) : (
              <div className="splash-fallback-crest">
                <Compass size={48} className="text-ow-orange" />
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

        <MapSearchInput
          maps={maps}
          excludedMapIds={roundState.guesses}
          onSelectMap={handleSelectMap}
          disabled={roundState.solved}
        />
      </div>

      {roundState.solved && (
        <div className="victory-banner-card">
          <div className="victory-top-row">
            <span className="victory-header-badge">LOCAL IDENTIFICADO</span>
            <span className="victory-attempts-stat">
              Descoberto em{' '}
              <strong>
                {roundState.guesses.length}{' '}
                {roundState.guesses.length === 1 ? 'palpite' : 'palpites'}
              </strong>
            </span>
          </div>

          <div className="victory-hero-showcase">
            <div className="victory-map-thumb">
              <img
                src={targetMap.screenshotUrl}
                alt={targetMap.name}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="victory-hero-details">
              <div className="victory-hero-name-row">
                <h3>{targetMap.name}</h3>
                <span className="role-pill">{targetMap.gamemode}</span>
              </div>
              <p className="victory-hero-quote">{targetMap.locationDetail}</p>
            </div>
          </div>

          <div className="victory-share-box">
            <pre className="victory-emoji-preview">{shareText}</pre>
            <button type="button" className="ow-primary-btn" onClick={handleCopy}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? 'Copiado!' : 'Copiar Resultado'}</span>
            </button>
          </div>

          <div className="victory-footer-actions">
            {playType === 'daily' ? (
              <>
                <div className="victory-countdown-box">
                  <Clock size={15} className="text-muted" />
                  <div>
                    <span className="countdown-label">Próximo reset diário</span>
                    <strong className="countdown-clock">{countdown}</strong>
                  </div>
                </div>

                {nextUnsolvedDailyMode ? (
                  <button
                    type="button"
                    className="ow-secondary-btn"
                    onClick={() => {
                      soundEngine.playSelect();
                      onJumpToMode(nextUnsolvedDailyMode);
                    }}
                  >
                    <span>Modo {MODE_NAMES[nextUnsolvedDailyMode]}</span>
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <div className="all-daily-complete-pill">
                    <Check size={14} />
                    <span>5/5 modos diários concluídos</span>
                  </div>
                )}
              </>
            ) : (
              <button
                type="button"
                className="ow-primary-btn"
                onClick={() => {
                  soundEngine.playSelect();
                  onNextInfiniteRound();
                }}
              >
                <RotateCcw size={14} />
                <span>Próximo Mapa</span>
              </button>
            )}
          </div>
        </div>
      )}

      {guessedMapsNewestFirst.length > 0 ? (
        <div className="simple-guesses-list">
          {guessedMapsNewestFirst.map((mapItem, idx) => {
            const isCorrect = mapItem.id === targetMap.id;
            const attemptNumber = guessedMapsNewestFirst.length - idx;
            return (
              <div
                key={mapItem.id}
                className={`simple-guess-row ${isCorrect ? 'exact' : 'wrong'}`}
              >
                <span className="simple-guess-num">#{attemptNumber}</span>
                <div className="map-mini-icon">
                  <MapPin size={14} />
                </div>
                <div className="simple-guess-info">
                  <strong>{mapItem.name}</strong>
                </div>
                <span className="simple-guess-verdict">
                  {isCorrect ? 'CORRETO' : 'INCORRETO'}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="empty-guesses-caption">
          Nenhum palpite ainda • Identifique o mapa apenas pela imagem!
        </p>
      )}
    </section>
  );
};
