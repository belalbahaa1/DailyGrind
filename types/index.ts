export type AttributeName = string;
export type Attributes = Record<AttributeName, number>;

export interface Player {
  level: number;
  xp: number;
  gold: number;
  totalQuestsCompleted: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  attributes: Attributes;
}

export type QuestType = 'daily' | 'bonus' | 'epic';
export type QuestDifficulty = 'easy' | 'medium' | 'hard' | 'epic';

export interface Quest {
  id: string;
  title: string;
  description?: string;
  type: QuestType;
  difficulty: QuestDifficulty;
  xpReward: number;
  goldReward: number;
  affectedStats: AttributeName[];
  icon?: string;
  color?: string;
  
  // For Daily/Bonus
  completedAt?: string | null; // ISO date string of last completion
  
  // For Epic
  progress?: number; // 0-100
  milestones?: { title: string; completed: boolean }[];
}

export interface Reward {
  id: string;
  title: string;
  description?: string;
  cost: number;
  icon?: string;
  color?: string;
  purchasedCount: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
  condition: 'level' | 'quests' | 'streak' | 'custom';
  targetValue: number;
}
