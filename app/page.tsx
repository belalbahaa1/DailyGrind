"use client";

import { PlayerCard } from "@/components/dashboard/PlayerCard";
import { StatCard } from "@/components/dashboard/StatCard";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useQuestStore } from "@/store/useQuestStore";
import { useHydration } from "@/hooks/useHydration";
import { useTranslation } from "@/hooks/useTranslation";
import Link from "next/link";
import { CreateQuestModal } from "@/components/quests/CreateQuestModal";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const [quoteIndex, setQuoteIndex] = useState<number | null>(null);
  const [quote, setQuote] = useState("");
  const isHydrated = useHydration();
  const checkDailyReset = useQuestStore((state) => state.checkDailyReset);
  const allQuests = useQuestStore((state) => state.quests);
  const completeQuest = useQuestStore((state) => state.completeQuest);
  const { t, isRtl } = useTranslation();

  useEffect(() => {
    if (isHydrated) {
      const quotesList = [
        t("quote1"),
        t("quote2"),
        t("quote3"),
        t("quote4"),
      ];
      if (quoteIndex === null) {
        const idx = Math.floor(Math.random() * quotesList.length);
        setQuoteIndex(idx);
        setQuote(quotesList[idx]);
      } else {
        setQuote(quotesList[quoteIndex]);
      }
      checkDailyReset();
    }
  }, [isHydrated, checkDailyReset, quoteIndex, t]);

  const today = new Date().toISOString().split("T")[0];
  const todaysQuests = allQuests.filter((q) => {
    if (q.type === "epic" && q.progress === 100) return false;
    if (q.type === "daily" && q.completedAt === today) return false;
    return true;
  });

  return (
    <div className={cn("space-y-8 pb-12", isRtl && "text-right")} dir={isRtl ? "rtl" : "ltr"}>
      <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          {t("welcomeBack")}{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
            {t("adventurer")}
          </span>
        </h1>
        {quote && <p className="text-muted-foreground italic">&quot;{quote}&quot;</p>}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 space-y-8">
          <PlayerCard />

          {/* Today's Quests Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">{t("todaysQuests")}</h3>
              <Link
                href="/quests"
                className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
              >
                {t("quests")} →
              </Link>
            </div>

            {!isHydrated ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-20 clay-card bg-white/40 dark:bg-slate-800/40 rounded-3xl" />
                <div className="h-20 clay-card bg-white/40 dark:bg-slate-800/40 rounded-3xl" />
              </div>
            ) : todaysQuests.length === 0 ? (
              <div className="clay-card bg-white/60 dark:bg-slate-800/60 p-8 rounded-3xl text-center text-muted-foreground">
                <p>{t("noQuestsToday")}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todaysQuests.map((quest, index) => {
                  const typeBadge =
                    quest.type === "daily"
                      ? { label: t("daily"), color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400" }
                      : quest.type === "bonus"
                        ? { label: t("bonus"), color: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400" }
                        : { label: t("epic"), color: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400" };

                  return (
                    <motion.div
                      key={quest.id}
                      initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="clay-card bg-white/80 dark:bg-slate-800/80 p-4 rounded-2xl flex items-center justify-between gap-3 hover:scale-[1.01] transition-transform"
                    >
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={cn("px-2 py-0.5 text-xs rounded-full font-semibold", typeBadge.color)}>
                            {typeBadge.label}
                          </span>
                          <h4 className="font-bold text-sm truncate">{quest.title}</h4>
                        </div>
                        <div className="flex items-center gap-3 text-xs font-semibold">
                          <span className="text-indigo-600 dark:text-indigo-400">+{quest.xpReward} XP</span>
                          <span className="text-yellow-600 dark:text-yellow-500">+{quest.goldReward} Gold</span>
                        </div>
                      </div>
                      <button
                        onClick={() => completeQuest(quest.id)}
                        className="flex-shrink-0 clay-btn bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>

        <div className="space-y-8">
          <StatCard />

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="clay-card bg-white/60 dark:bg-slate-800/60 p-6 rounded-3xl"
          >
            <h3 className="text-xl font-bold mb-4">{t("quickActions")}</h3>
            <div className="grid grid-cols-2 gap-3">
              <CreateQuestModal
                triggerClassName="clay-btn bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 p-4 rounded-2xl font-medium text-sm text-center w-full"
                triggerLabel={t("addQuest")}
              />
              <Link href="/shop" className="block">
                <span className="clay-btn bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 p-4 rounded-2xl font-medium text-sm text-center block">
                  {t("shop")}
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
