import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Reward } from '@/types';
import { usePlayerStore } from './usePlayerStore';
import { toast } from 'sonner';

interface RewardState {
  rewards: Reward[];
  addReward: (reward: Omit<Reward, 'id' | 'purchasedCount'>) => void;
  updateReward: (id: string, data: { title?: string; description?: string; cost?: number }) => void;
  deleteReward: (id: string) => void;
  purchaseReward: (id: string) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

const defaultRewards: Reward[] = [
  { id: '1', title: 'Buy Coffee', description: 'Treat yourself to a nice cup of coffee.', cost: 50, purchasedCount: 0 },
  { id: '2', title: 'Watch a Movie', description: 'Take 2 hours off to watch a movie.', cost: 150, purchasedCount: 0 },
  { id: '3', title: 'Gaming Session', description: '1 hour of guilt-free gaming.', cost: 100, purchasedCount: 0 },
];

export const useRewardStore = create<RewardState>()(
  persist(
    (set, get) => ({
      rewards: defaultRewards,

      addReward: (rewardData) => {
        set((state) => ({
          rewards: [...state.rewards, { ...rewardData, id: generateId(), purchasedCount: 0 }],
        }));
      },

      updateReward: (id, data) => {
        set((state) => ({
          rewards: state.rewards.map((r) =>
            r.id === id ? { ...r, ...data } : r
          ),
        }));
      },

      deleteReward: (id) => {
        set((state) => ({
          rewards: state.rewards.filter((r) => r.id !== id),
        }));
      },

      purchaseReward: (id) => {
        const { rewards } = get();
        const reward = rewards.find((r) => r.id === id);
        if (!reward) return;

        const playerStore = usePlayerStore.getState();
        if (playerStore.spendGold(reward.cost)) {
          set((state) => ({
            rewards: state.rewards.map((r) =>
              r.id === id ? { ...r, purchasedCount: r.purchasedCount + 1 } : r
            ),
          }));
          toast.success(`Purchased: ${reward.title}! Enjoy! 🎉`);
        } else {
          toast.error('Not enough gold!');
        }
      },
    }),
    {
      name: 'life-rpg-rewards-storage',
    }
  )
);
