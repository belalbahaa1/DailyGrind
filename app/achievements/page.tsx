"use client";

import { Trophy, Star, Flame, Shield, Crown } from "lucide-react";
import { usePlayerStore } from "@/store/usePlayerStore";
import { useHydration } from "@/hooks/useHydration";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/useTranslation";
import { TranslationKey } from "@/lib/translations";

const ALL_ACHIEVEMENTS = [
  { id: 1, titleKey: "achievement1Title" as TranslationKey, descKey: "achievement1Desc" as TranslationKey, icon: Star, condition: (p: any) => p.totalQuestsCompleted >= 1 },
  { id: 2, titleKey: "achievement2Title" as TranslationKey, descKey: "achievement2Desc" as TranslationKey, icon: Flame, condition: (p: any) => p.longestStreak >= 3 },
  { id: 3, titleKey: "achievement3Title" as TranslationKey, descKey: "achievement3Desc" as TranslationKey, icon: Flame, condition: (p: any) => p.longestStreak >= 7 },
  { id: 4, titleKey: "achievement4Title" as TranslationKey, descKey: "achievement4Desc" as TranslationKey, icon: Shield, condition: (p: any) => p.level >= 5 },
  { id: 5, titleKey: "achievement5Title" as TranslationKey, descKey: "achievement5Desc" as TranslationKey, icon: Crown, condition: (p: any) => p.level >= 10 },
  { id: 6, titleKey: "achievement6Title" as TranslationKey, descKey: "achievement6Desc" as TranslationKey, icon: Trophy, condition: (p: any) => p.totalQuestsCompleted >= 50 },
];

export default function AchievementsPage() {
  const isHydrated = useHydration();
  const player = usePlayerStore();
  const { t, isRtl } = useTranslation();

  if (!isHydrated) return null;

  return (
    <div className={cn("space-y-8 pb-12", isRtl && "text-right")} dir={isRtl ? "rtl" : "ltr"}>
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2 justify-start">
          <Trophy className="w-8 h-8 text-yellow-500" />
          {t("achievements")}
        </h1>
        <p className="text-muted-foreground mt-1">{t("achievementsSubtitle")}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ALL_ACHIEVEMENTS.map((achievement) => {
          const unlocked = achievement.condition(player);

          return (
            <div 
              key={achievement.id}
              className={cn(
                "clay-card p-6 rounded-3xl flex items-center gap-4 transition-all duration-300",
                unlocked ? "bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20" : "bg-slate-50 dark:bg-slate-900 grayscale opacity-60"
              )}
            >
              <div className={cn(
                "p-4 rounded-2xl flex-shrink-0",
                unlocked ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/50 dark:text-yellow-400" : "bg-slate-200 text-slate-400 dark:bg-slate-800"
              )}>
                <achievement.icon className="w-8 h-8" />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-lg truncate">{t(achievement.titleKey)}</h3>
                <p className="text-sm text-muted-foreground">{t(achievement.descKey)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
