import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Lang = 'en' | 'ar';

interface SettingsState {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      lang: 'en',
      setLang: (lang) => set({ lang }),
    }),
    { name: 'life-rpg-settings' }
  )
);
