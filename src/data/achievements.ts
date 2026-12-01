import { AchievementDefinition } from '../types';

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first-strike',
    title: 'Chamado da Overwatch',
    description: 'Descubra seu primeiro desafio secreto em qualquer modo de jogo.',
    icon: 'trophy',
    tier: 'bronze',
    getProgress: (stats) => {
      const total = stats.totalDailyWins + stats.totalInfiniteWins;
      return {
        current: Math.min(total, 1),
        target: 1,
        unlocked: total >= 1,
      };
    },
  },
  {
    id: 'one-shot-one-kill',
    title: 'Um Tiro, Uma Baixa',
    description: 'Acerte um desafio logo no 1º palpite ("One-Shot").',
    icon: 'crosshair',
    tier: 'gold',
    getProgress: (stats) => ({
      current: Math.min(stats.oneShotWins, 1),
      target: 1,
      unlocked: stats.oneShotWins >= 1,
    }),
  },
  {
    id: 'streak-3',
    title: 'Em Chamas!',
    description: 'Alcance uma sequência de 3 dias consecutivos no Modo Diário.',
    icon: 'flame',
    tier: 'bronze',
    getProgress: (stats) => ({
      current: Math.min(stats.bestDailyStreak, 3),
      target: 3,
      unlocked: stats.bestDailyStreak >= 3,
    }),
  },
  {
    id: 'streak-7',
    title: 'Lenda da Overwatch',
    description: 'Alcance uma sequência de 7 dias consecutivos no Modo Diário.',
    icon: 'crown',
    tier: 'legendary',
    getProgress: (stats) => ({
      current: Math.min(stats.bestDailyStreak, 7),
      target: 7,
      unlocked: stats.bestDailyStreak >= 7,
    }),
  },
  {
    id: 'daily-grand-slam',
    title: 'Agente Polivalente',
    description: 'Complete todos os 5 modos Diários (Clássico, Citação, Habilidade, Skins e Mapa) no mesmo dia.',
    icon: 'zap',
    tier: 'gold',
    getProgress: (stats, daily) => {
      const solvedTodayCount = Object.values(daily.modes).filter((m) => m.solved).length;
      const everDone = stats.completedAllFourDates.length > 0;
      return {
        current: everDone ? 5 : solvedTodayCount,
        target: 5,
        unlocked: everDone || solvedTodayCount === 5,
      };
    },
  },
  {
    id: 'lore-scholar',
    title: 'Arquivista de Vozes',
    description: 'Vença 5 desafios no modo Citação (incluindo falas comemorativas e especiais).',
    icon: 'message',
    tier: 'silver',
    getProgress: (stats) => ({
      current: Math.min(stats.winsByMode.quote, 5),
      target: 5,
      unlocked: stats.winsByMode.quote >= 5,
    }),
  },
  {
    id: 'tactical-master',
    title: 'Mestre do Arsenal & Skins',
    description: 'Acerte 3 bônus perfeitos em Habilidade ou descubra o nome da Skin de primeira.',
    icon: 'eye',
    tier: 'silver',
    getProgress: (stats) => {
      const totalPerfects = stats.abilityBonusPerfects + stats.skinBonusPerfects;
      return {
        current: Math.min(totalPerfects, 3),
        target: 3,
        unlocked: totalPerfects >= 3,
      };
    },
  },
  {
    id: 'world-cartographer',
    title: 'Cartógrafo Global',
    description: 'Identifique corretamente 5 cenários no modo Mapa.',
    icon: 'map',
    tier: 'silver',
    getProgress: (stats) => ({
      current: Math.min(stats.winsByMode.map, 5),
      target: 5,
      unlocked: stats.winsByMode.map >= 5,
    }),
  },
  {
    id: 'infinite-grinder',
    title: 'Sala de Simulação',
    description: 'Vença 10 rodadas no Modo Infinito.',
    icon: 'infinity',
    tier: 'silver',
    getProgress: (stats) => ({
      current: Math.min(stats.totalInfiniteWins, 10),
      target: 10,
      unlocked: stats.totalInfiniteWins >= 10,
    }),
  },
];
