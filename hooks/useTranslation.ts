"use client";

import { useSettingsStore } from "@/store/useSettingsStore";
import { translations, TranslationKey } from "@/lib/translations";

export function useTranslation() {
  const lang = useSettingsStore((state) => state.lang);

  const t = (key: TranslationKey): string => {
    return translations[lang]?.[key] ?? translations.en[key] ?? key;
  };

  const isRtl = lang === "ar";

  return { t, lang, isRtl };
}
