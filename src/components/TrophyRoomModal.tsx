import React, { useEffect } from 'react';
import {
  Crosshair,
  Crown,
  Eye,
  Flame,
  Infinity as InfinityIcon,
  LucideIcon,
  MapPin,
  MessageSquareQuote,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { AchievementDefinition, DailyProgressStore, UserStatsStore } from '../types';
import { soundEngine } from '../utils/audio';

interface TrophyRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  stats: UserStatsStore;
  daily: DailyProgressStore;
}

const ICON_MAP: Record<AchievementDefinition['icon'], LucideIcon> = {
  trophy: Trophy,
  crosshair: Crosshair,
  flame: Flame,
  crown: Crown,
  zap: Zap,
  message: MessageSquareQuote,
  eye: Eye,
  infinity: InfinityIcon,
  map: MapPin,
};

const TIER_LABELS: Record<AchievementDefinition['tier'], string> = {
  bronze: 'BRONZE',
  silver: 'PRATA',
  gold: 'OURO',
  legendary: 'LENDÁRIA',
};

export const TrophyRoomModal: React.FC<TrophyRoomModalProps> = ({
  isOpen,
  onClose,
  stats,
  daily,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const distValues = Object.values(stats.guessDistribution);
  const maxBucket = Math.max(1, ...distValues);
  const buckets: Array<keyof UserStatsStore['guessDistribution']> = [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6+',
  ];

  return (
    <div className="ow-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="ow-modal-card trophy-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="ow-modal-header">
          <div className="ow-modal-title-group">
            <Trophy size={22} className="text-ow-orange" />
            <h2>Sala de Troféus & Estatísticas</h2>
          </div>
          <button
            type="button"
            className="ow-modal-close"
            onClick={() => {
              soundEngine.playSelect();
              onClose();
            }}
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="ow-modal-body">
          <div className="stats-kpi-grid">
            <div className="kpi-box">
              <span className="kpi-value">{stats.totalDailyWins}</span>
              <span className="kpi-label">Vitórias Diárias</span>
            </div>
            <div className="kpi-box highlight-orange">
              <span className="kpi-value">{stats.currentDailyStreak}</span>
              <span className="kpi-label">Sequência Atual</span>
            </div>
            <div className="kpi-box">
              <span className="kpi-value">{stats.bestDailyStreak}</span>
              <span className="kpi-label">Melhor Sequência</span>
            </div>
            <div className="kpi-box">
              <span className="kpi-value">{stats.totalInfiniteWins}</span>
              <span className="kpi-label">Vitórias Infinito</span>
            </div>
          </div>

          <section className="trophy-section">
            <h3>Distribuição de Tentativas</h3>
            <div className="distribution-chart">
              {buckets.map((bucket) => {
                const count = stats.guessDistribution[bucket];
                const widthPct = Math.max(7, Math.round((count / maxBucket) * 100));
                return (
                  <div key={bucket} className="dist-row">
                    <span className="dist-bucket-label">{bucket}</span>
                    <div className="dist-bar-track">
                      <div
                        className={`dist-bar-fill ${count > 0 ? 'non-zero' : ''}`}
                        style={{ width: `${widthPct}%` }}
                      >
                        <span>{count}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="trophy-section">
            <h3>Conquistas de Agente</h3>
            <div className="achievements-grid">
              {ACHIEVEMENTS.map((ach) => {
                const Icon = ICON_MAP[ach.icon];
                const progress = ach.getProgress(stats, daily);
                const isUnlocked = Boolean(stats.unlockedAchievements[ach.id]) || progress.unlocked;
                const pct = Math.min(100, Math.round((progress.current / progress.target) * 100));

                return (
                  <div
                    key={ach.id}
                    className={`achievement-card tier-${ach.tier} ${
                      isUnlocked ? 'unlocked' : 'locked'
                    }`}
                  >
                    <div className="achievement-icon-wrap">
                      <Icon size={20} />
                    </div>
                    <div className="achievement-content">
                      <div className="achievement-top-row">
                        <strong>{ach.title}</strong>
                        <span className="achievement-tier-tag">{TIER_LABELS[ach.tier]}</span>
                      </div>
                      <p>{ach.description}</p>
                      <div className="achievement-progress-row">
                        <div className="achievement-progress-track">
                          <div
                            className="achievement-progress-fill"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="achievement-progress-text">
                          {progress.current}/{progress.target}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
