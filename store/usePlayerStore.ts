import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Player, AttributeName } from '@/types';
import { toast } from 'sonner';
import { useSettingsStore } from './useSettingsStore';

interface PlayerState extends Player {
  addXp: (amount: number) => void;
  addGold: (amount: number) => void;
  spendGold: (amount: number) => boolean;
  addStatPoints: (stat: AttributeName, amount: number) => void;
  incrementQuestsCompleted: () => void;
  updateStreak: () => void;
  calculateXpNeeded: (level: number) => number;
  // Attribute CRUD
  addAttribute: (name: AttributeName, value?: number) => void;
  updateAttribute: (name: AttributeName, value: number) => void;
  renameAttribute: (oldName: AttributeName, newName: AttributeName) => void;
  deleteAttribute: (name: AttributeName) => void;
}

const calculateXpNeeded = (level: number) => {
  return Math.floor(100 * Math.pow(1.5, level - 1));
};

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      level: 1,
      xp: 0,
      gold: 0,
      totalQuestsCompleted: 0,
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: null,
      attributes: {
        spirituality: 0,
        intelligence: 0,
        vitality: 0,
      },

      calculateXpNeeded,

      addXp: (amount: number) =>
        set((state) => {
          let newXp = state.xp + amount;
          let newLevel = state.level;
          let xpNeeded = calculateXpNeeded(newLevel);
          let leveledUp = false;

          while (newXp >= xpNeeded) {
            newXp -= xpNeeded;
            newLevel += 1;
            xpNeeded = calculateXpNeeded(newLevel);
            leveledUp = true;
          }

          if (leveledUp) {
            setTimeout(() => {
              const lang = useSettingsStore.getState().lang;
              const message =
                lang === 'ar'
                  ? `ارتفع المستوى! أنت الآن في المستوى ${newLevel}! 🎉`
                  : `Level Up! You are now Level ${newLevel}! 🎉`;
              toast.success(message, { duration: 5000 });
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('levelUp'));
              }
            }, 100);
          }

          return { xp: newXp, level: newLevel };
        }),

      addGold: (amount: number) =>
        set((state) => ({ gold: state.gold + amount })),

      spendGold: (amount: number) => {
        const { gold } = get();
        if (gold >= amount) {
          set({ gold: gold - amount });
          return true;
        }
        return false;
      },

      addStatPoints: (stat: AttributeName, amount: number) =>
        set((state) => ({
          attributes: {
            ...state.attributes,
            [stat]: (state.attributes[stat] ?? 0) + amount,
          },
        })),

      incrementQuestsCompleted: () =>
        set((state) => ({
          totalQuestsCompleted: state.totalQuestsCompleted + 1,
        })),

      updateStreak: () =>
        set((state) => {
          const today = new Date().toISOString().split('T')[0];
          if (state.lastActiveDate === today) {
            return {};
          }

          let newStreak = state.currentStreak;
          if (state.lastActiveDate) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];
            if (state.lastActiveDate === yesterdayStr) {
              newStreak += 1;
            } else {
              newStreak = 1;
            }
          } else {
            newStreak = 1;
          }

          const newLongest = Math.max(newStreak, state.longestStreak);
          return {
            currentStreak: newStreak,
            longestStreak: newLongest,
            lastActiveDate: today,
          };
        }),

      // Attribute CRUD
      addAttribute: (name: AttributeName, value: number = 0) =>
        set((state) => ({
          attributes: { ...state.attributes, [name]: value },
        })),

      updateAttribute: (name: AttributeName, value: number) =>
        set((state) => ({
          attributes: { ...state.attributes, [name]: value },
        })),

      renameAttribute: (oldName: AttributeName, newName: AttributeName) =>
        set((state) => {
          const currentValue = state.attributes[oldName] ?? 0;
          const { [oldName]: _removed, ...rest } = state.attributes;
          return { attributes: { ...rest, [newName]: currentValue } };
        }),

      deleteAttribute: (name: AttributeName) =>
        set((state) => {
          const { [name]: _removed, ...rest } = state.attributes;
          return { attributes: rest };
        }),
    }),
    {
      name: 'life-rpg-player-storage',
    }
  )
);
