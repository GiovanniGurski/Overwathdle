import React from 'react';
import {
  Calendar,
  Check,
  Flame,
  HelpCircle,
  Infinity as InfinityIcon,
  LucideIcon,
  MapPin,
  MessageSquareQuote,
  Palette,
  Shield,
  Snowflake,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { GameMode, PlayType } from '../types';
import { soundEngine } from '../utils/audio';
import { FairyLightsGarland, HollyCornerSvg, SantaHatSvg } from './ChristmasDecor';

interface NavbarProps {
  activeMode: GameMode;
  onSelectMode: (mode: GameMode) => void;
  playType: PlayType;
  onChangePlayType: (type: PlayType) => void;
  puzzleNumber: number;
  dailySolvedMap: Record<GameMode, boolean>;
  infiniteRoundNumber: number;
  streak: number;
  unlockedCount: number;
  totalAchievements: number;
  hasNewAchievement: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onOpenRules: () => void;
  onOpenTrophies: () => void;
}

const MODE_ITEMS: Array<{
  id: GameMode;
  label: string;
  icon: LucideIcon;
}> = [
  { id: 'classic', label: 'Clássico', icon: Shield },
  { id: 'quote', label: 'Citação', icon: MessageSquareQuote },
  { id: 'ability', label: 'Habilidade', icon: Zap },
  { id: 'splash', label: 'Skins', icon: Palette },
  { id: 'map', label: 'Mapa', icon: MapPin },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeMode,
  onSelectMode,
  playType,
  onChangePlayType,
  puzzleNumber,
  dailySolvedMap,
  infiniteRoundNumber,
  streak,
  unlockedCount,
  totalAchievements,
  hasNewAchievement,
  muted,
  onToggleMute,
  onOpenRules,
  onOpenTrophies,
}) => {
  return (
    <header className="ow-navbar-wrapper">
      <div className="ow-navbar-top">
        <FairyLightsGarland />
        <HollyCornerSvg size={26} className="xmas-navbar-holly" />
        <div className="ow-brand">
          <div className="ow-logo-mark" aria-hidden="true">
            <SantaHatSvg size={24} className="xmas-logo-hat" />
            <svg width="18" height="18" viewBox="0 0 64 64" fill="none">
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="#e6a62e"
                strokeWidth="6"
                strokeDasharray="116 18"
                strokeDashoffset="-12"
              />
              <path
                d="M17 44L27.5 23L32 31L36.5 23L47 44"
                stroke="#f4f9ff"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="ow-brand-title-row">
            <h1 className="ow-brand-title">
              OVERWATCH<span>DLE</span>
            </h1>
            <span className="ow-edition-badge">
              {playType === 'daily' ? `#${puzzleNumber}` : `R#${infiniteRoundNumber}`}
            </span>
            <span className="ow-winter-pill" title="Edição Especial de Natal — Paraíso Congelado">
              <Snowflake size={11} />
              <span>Paraíso Congelado</span>
            </span>
          </div>
        </div>

        <div className="ow-navbar-controls">
          <div className="ow-playtype-switch" role="group" aria-label="Modo de partida">
            <button
              type="button"
              className={`ow-playtype-btn ${playType === 'daily' ? 'active' : ''}`}
              onClick={() => {
                soundEngine.playSelect();
                onChangePlayType('daily');
              }}
            >
              <Calendar size={13} />
              <span>Diário</span>
            </button>
            <button
              type="button"
              className={`ow-playtype-btn ${playType === 'infinite' ? 'active' : ''}`}
              onClick={() => {
                soundEngine.playSelect();
                onChangePlayType('infinite');
              }}
            >
              <InfinityIcon size={14} />
              <span>Infinito</span>
            </button>
          </div>

          <div className="ow-utility-buttons">
            <div
              className="ow-streak-pill"
              title={`Sequência atual no Modo Diário: ${streak} dia(s)`}
            >
              <Flame size={14} className={streak > 0 ? 'flame-active' : ''} />
              <span>{streak}</span>
            </div>

            <button
              type="button"
              className="ow-icon-btn trophy-btn"
              onClick={() => {
                soundEngine.playSelect();
                onOpenTrophies();
              }}
              title="Sala de Troféus e Estatísticas"
            >
              <Trophy size={14} />
              <span className="ow-trophy-count">
                {unlockedCount}/{totalAchievements}
              </span>
              {hasNewAchievement && <span className="ow-notif-dot" />}
            </button>

            <button
              type="button"
              className="ow-icon-btn"
              onClick={() => {
                soundEngine.playSelect();
                onOpenRules();
              }}
              title="Como Jogar"
              aria-label="Como Jogar"
            >
              <HelpCircle size={15} />
            </button>

            <button
              type="button"
              className="ow-icon-btn"
              onClick={onToggleMute}
              title={muted ? 'Ativar efeitos sonoros' : 'Silenciar efeitos sonoros'}
              aria-label={muted ? 'Ativar efeitos sonoros' : 'Silenciar efeitos sonoros'}
            >
              {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          </div>
        </div>
      </div>

      <nav className="ow-mode-tabs" aria-label="Modos de Jogo">
        {MODE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeMode === item.id;
          const isDailyDone = playType === 'daily' && dailySolvedMap[item.id];

          return (
            <button
              key={item.id}
              type="button"
              className={`ow-mode-tab ${isActive ? 'active' : ''} ${
                isDailyDone ? 'solved' : ''
              }`}
              onClick={() => {
                if (!isActive) soundEngine.playSelect();
                onSelectMode(item.id);
              }}
              onMouseEnter={() => soundEngine.playHover()}
            >
              <div className="ow-mode-tab-inner">
                <Icon size={14} className="ow-mode-tab-icon" />
                <span className="ow-mode-tab-title">{item.label}</span>
                {isDailyDone && (
                  <span className="ow-mode-done-badge" title="Concluído hoje">
                    <Check size={10} strokeWidth={3} />
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
