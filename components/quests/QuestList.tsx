"use client";

import { useQuestStore } from "@/store/useQuestStore";
import { useHydration } from "@/hooks/useHydration";
import { QuestType } from "@/types";
import { motion } from "framer-motion";
import { CheckCircle2, Swords, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/useTranslation";
import { TranslationKey } from "@/lib/translations";
import { CreateQuestModal } from "./CreateQuestModal";
import { toast } from "sonner";

interface QuestListProps {
  type: QuestType;
}

export function QuestList({ type }: QuestListProps) {
  const isHydrated = useHydration();
  const allQuests = useQuestStore((state) => state.quests);
  const quests = allQuests.filter(q => q.type === type);
  const completeQuest = useQuestStore((state) => state.completeQuest);
  const deleteQuest = useQuestStore((state) => state.deleteQuest);
  const { t, isRtl } = useTranslation();

  if (!isHydrated) {
    return <div className="space-y-4 animate-pulse">
      <div className="h-24 clay-card bg-white/40 dark:bg-slate-800/40 rounded-3xl" />
      <div className="h-24 clay-card bg-white/40 dark:bg-slate-800/40 rounded-3xl" />
    </div>;
  }

  if (quests.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground clay-card bg-white/40 dark:bg-slate-800/40 rounded-3xl">
        <Swords className="w-12 h-12 mx-auto mb-4 opacity-20" />
        <p>{t("noQuestsInCategory")}</p>
        <p className="text-sm mt-2">{t("createToEarn")}</p>
      </div>
    );
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="space-y-4">
      {quests.map((quest, index) => {
        const isCompletedToday = quest.type === 'daily' && quest.completedAt === today;
        const isEpicCompleted = quest.type === 'epic' && quest.progress === 100;
        const isCompleted = isCompletedToday || isEpicCompleted;

        return (
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            key={quest.id}
            className={cn(
              "clay-card p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300",
              isCompleted ? "bg-slate-50 dark:bg-slate-900 opacity-60 grayscale" : "bg-white/80 dark:bg-slate-800/80 hover:scale-[1.01]"
            )}
          >
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <h3 className={cn("font-bold text-lg", isCompleted && "line-through text-muted-foreground")}>
                  {quest.title}
                </h3>
                {quest.difficulty === 'epic' && (
                   <span className="px-2 py-0.5 text-xs rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 font-bold">
                     {t("epic").toUpperCase()}
                   </span>
                )}
              </div>
              {quest.description && (
                <p className="text-sm text-muted-foreground line-clamp-2">{quest.description}</p>
              )}
              
              <div className="flex items-center gap-4 mt-3 text-xs font-semibold flex-wrap">
                <span className="text-indigo-600 dark:text-indigo-400">+{quest.xpReward} XP</span>
                <span className="text-yellow-600 dark:text-yellow-500">+{quest.goldReward} {t("gold")}</span>
                <div className="flex gap-1 flex-wrap">
                  {quest.affectedStats.map(stat => (
                    <span key={stat} className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 capitalize">
                      {t(stat as TranslationKey)}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-shrink-0 flex items-center gap-2 w-full md:w-auto justify-end flex-wrap">
              {!isCompleted && (
                <>
                  <CreateQuestModal
                    questToEdit={quest}
                    triggerClassName="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 transition-colors flex-shrink-0"
                    triggerLabel=""
                  />
                  <button
                    onClick={() => {
                      if (confirm(t("confirmDelete"))) {
                        deleteQuest(quest.id);
                        toast.success(t("questDeleted"));
                      }
                    }}
                    className="p-3 rounded-2xl bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-950/50 text-red-600 dark:text-red-400 transition-colors flex-shrink-0"
                    title={t("delete")}
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </>
              )}

              <button
                onClick={() => completeQuest(quest.id)}
                disabled={isCompleted}
                className={cn(
                  "flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all duration-200 w-full md:w-auto flex-shrink-0",
                  isCompleted 
                    ? "bg-slate-200 text-slate-400 dark:bg-slate-800 cursor-not-allowed" 
                    : "clay-btn bg-emerald-500 hover:bg-emerald-400 text-white"
                )}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" /> {t("completed")}
                  </>
                ) : (
                  <>
                    {t("completeQuest")}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
