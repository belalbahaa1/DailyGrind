"use client";

import { usePlayerStore } from "@/store/usePlayerStore";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { Flame, Coins, Award } from "lucide-react";
import { useHydration } from "@/hooks/useHydration";
import { useTranslation } from "@/hooks/useTranslation";

export function PlayerCard() {
  const isHydrated = useHydration();
  const player = usePlayerStore();
  const { t, isRtl } = useTranslation();

  if (!isHydrated) {
    return (
      <div className="clay-card bg-white/40 dark:bg-slate-800/40 p-6 rounded-3xl h-48 animate-pulse" />
    );
  }

  const xpNeeded = player.calculateXpNeeded(player.level);
  const xpProgress = (player.xp / xpNeeded) * 100;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="clay-card bg-white/60 dark:bg-slate-800/60 p-6 lg:p-8 rounded-3xl relative overflow-hidden"
    >
      <div className={cn("absolute top-0 p-8 opacity-10 pointer-events-none", isRtl ? "left-0" : "right-0")}>
        <Award className="w-48 h-48 text-indigo-500" />
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-6 relative z-10">
        <div className="flex-shrink-0 relative">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            {isRtl ? "مستوى" : "Lvl"} {player.level}
          </div>
        </div>

        <div className="flex-1 w-full">
          <div className="flex justify-between mb-2 flex-wrap gap-2">
            <h2 className="text-2xl font-bold">{t("adventurer")}</h2>
            <div className="text-sm font-medium text-muted-foreground flex gap-4">
              <span className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
                <Coins className="w-4 h-4" /> {player.gold} {t("gold")}
              </span>
              <span className="flex items-center gap-1 text-orange-500">
                <Flame className="w-4 h-4" /> {player.currentStreak} {t("streakSuffix")}
              </span>
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="flex justify-between text-sm font-medium text-slate-600 dark:text-slate-400">
              <span>{t("experience")}</span>
              <span>{Math.floor(player.xp)} / {xpNeeded} XP</span>
            </div>
            <Progress value={xpProgress} className="h-4 rounded-full bg-indigo-100 dark:bg-slate-700" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

import { cn } from "@/lib/utils";

