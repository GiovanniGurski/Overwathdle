import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Clock, Copy, RotateCcw } from 'lucide-react';
import { GameMode, OverwatchHero, PlayType } from '../types';
import { getCountdownToMidnight } from '../utils/dailySeed';
import { soundEngine } from '../utils/audio';
import { HeroAvatar } from './HeroAvatar';
import { HollyCornerSvg, SantaHatSvg } from './ChristmasDecor';
import { RoleEmblem } from './RoleEmblem';

interface ResultSharePanelProps {
  hero: OverwatchHero;
  guessCount: number;
  shareText: string;
  playType: PlayType;
  nextUnsolvedDailyMode: GameMode | null;
  subtitleOverride?: string;
  attemptsBreakdown?: string;
  onJumpToMode: (mode: GameMode) => void;
  onNextInfiniteRound: () => void;
}

const MODE_NAMES: Record<GameMode, string> = {
  classic: 'Clássico',
  quote: 'Citação',
  ability: 'Habilidade',
  splash: 'Skins',
  map: 'Mapa',
};

export const ResultShareModal: React.FC<ResultSharePanelProps> = ({
  hero,
  guessCount,
  shareText,
  playType,
  nextUnsolvedDailyMode,
  subtitleOverride,
  attemptsBreakdown,
  onJumpToMode,
  onNextInfiniteRound,
}) => {
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState(() => getCountdownToMidnight().formatted);

  useEffect(() => {
    if (playType !== 'daily') return;
    const timer = window.setInterval(() => {
      setCountdown(getCountdownToMidnight().formatted);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playType]);

  const handleCopy = async () => {
    soundEngine.playSelect();
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const area = document.createElement('textarea');
      area.value = shareText;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="victory-banner-card">
      <SantaHatSvg size={28} className="xmas-card-hat" />
      <HollyCornerSvg size={30} className="xmas-card-holly" />
      <div className="victory-top-row">
        <span className="victory-header-badge">❄ RESPOSTA CORRETA</span>
        <span className="victory-attempts-stat">
          {attemptsBreakdown ? (
            <strong>{attemptsBreakdown}</strong>
          ) : (
            <>
              Resolvido em{' '}
              <strong>
                {guessCount} {guessCount === 1 ? 'palpite' : 'palpites'}
              </strong>
            </>
          )}
        </span>
      </div>

      <div className="victory-hero-showcase">
        <HeroAvatar hero={hero} size={58} />
        <div className="victory-hero-details">
          <div className="victory-hero-name-row">
            <h3>{hero.name}</h3>
            <span className={`role-pill role-${hero.role.toLowerCase()}`}>
              <RoleEmblem role={hero.role} size={12} />
              <span>{hero.role}</span>
            </span>
          </div>
          <p className="victory-hero-quote">
            {subtitleOverride ?? `“${hero.ultimateCallout}”`}
          </p>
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
            <span>Próxima Rodada</span>
          </button>
        )}
      </div>
    </div>
  );
};
