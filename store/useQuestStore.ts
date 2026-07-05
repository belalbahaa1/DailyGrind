import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Quest, QuestDifficulty, QuestType } from '@/types';
import { usePlayerStore } from './usePlayerStore';
import { toast } from 'sonner';

interface QuestState {
  quests: Quest[];
  lastResetDate: string | null;
  addQuest: (quest: Omit<Quest, 'id' | 'completedAt' | 'progress' | 'milestones'> & { milestones?: { title: string; completed: boolean }[] }) => void;
  updateQuest: (id: string, updates: Partial<Quest>) => void;
  deleteQuest: (id: string) => void;
  completeQuest: (id: string) => void;
  checkDailyReset: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useQuestStore = create<QuestState>()(
  persist(
    (set, get) => ({
      quests: [],
      lastResetDate: null,

      addQuest: (questData) => {
        const newQuest: Quest = {
          ...questData,
          id: generateId(),
          completedAt: null,
          progress: questData.type === 'epic' ? 0 : undefined,
        };
        set((state) => ({ quests: [...state.quests, newQuest] }));
      },

      updateQuest: (id, updates) => {
        set((state) => ({
          quests: state.quests.map((q) => (q.id === id ? { ...q, ...updates } : q)),
        }));
      },

      deleteQuest: (id) => {
        set((state) => ({
          quests: state.quests.filter((q) => q.id !== id),
        }));
      },

      completeQuest: (id) => {
        const { quests } = get();
        const quest = quests.find(q => q.id === id);
        if (!quest) return;

        // Validation based on type
        const today = new Date().toISOString().split('T')[0];
        if (quest.type === 'daily' && quest.completedAt === today) {
          toast.error("You've already completed this daily quest today!");
          return;
        }

        if (quest.type === 'epic' && quest.progress === 100) {
           toast.error("This epic quest is already completed!");
           return;
        }

        // Apply rewards
        const playerStore = usePlayerStore.getState();
        playerStore.addXp(quest.xpReward);
        playerStore.addGold(quest.goldReward);
        quest.affectedStats.forEach(stat => {
          // Add standard stat points based on difficulty or fixed amount. Let's say 1 point for now.
          playerStore.addStatPoints(stat, 1);
        });
        playerStore.incrementQuestsCompleted();
        playerStore.updateStreak();

        toast.success(`Quest Completed! +${quest.xpReward} XP, +${quest.goldReward} Gold`);

        // Update quest state
        set((state) => ({
          quests: state.quests.map((q) => {
            if (q.id === id) {
              if (q.type === 'epic') {
                return { ...q, progress: 100, completedAt: today };
              }
              return { ...q, completedAt: today };
            }
            return q;
          }),
        }));
      },

      checkDailyReset: () => {
        const today = new Date().toISOString().split('T')[0];
        const { lastResetDate, quests } = get();

        if (lastResetDate !== today) {
          // New day! Reset daily quests. 
          // Note: completedAt remains the same so we know when it was last completed,
          // but if we check quest.completedAt === today, it will be false for yesterday's date.
          // Wait, actually, the check in `completeQuest` handles the reset implicitly by checking if `completedAt === today`.
          // We just need to update `lastResetDate` to keep track.
          set({ lastResetDate: today });
          // No need to map over quests to reset anything, since we check the date string directly!
        }
      }
    }),
    {
      name: 'life-rpg-quests-storage',
    }
  )
);
