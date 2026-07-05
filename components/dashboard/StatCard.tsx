"use client";

import { usePlayerStore } from "@/store/usePlayerStore";
import { Progress } from "@/components/ui/progress";
import { useHydration } from "@/hooks/useHydration";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

const PALETTE = [
  { color: "text-indigo-500", bgClass: "bg-indigo-100 dark:bg-indigo-950" },
  { color: "text-blue-500",   bgClass: "bg-blue-100 dark:bg-blue-950" },
  { color: "text-emerald-500",bgClass: "bg-emerald-100 dark:bg-emerald-950" },
  { color: "text-rose-500",   bgClass: "bg-rose-100 dark:bg-rose-950" },
  { color: "text-amber-500",  bgClass: "bg-amber-100 dark:bg-amber-950" },
  { color: "text-purple-500", bgClass: "bg-purple-100 dark:bg-purple-950" },
];

export function StatCard() {
  const isHydrated = useHydration();
  const player = usePlayerStore();
  const { t } = useTranslation();

  if (!isHydrated) {
    return <div className="clay-card bg-white/40 dark:bg-slate-800/40 p-6 rounded-3xl h-64 animate-pulse" />;
  }

  const attributeEntries = Object.entries(player.attributes);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="clay-card bg-white/60 dark:bg-slate-800/60 p-6 rounded-3xl"
    >
      <h3 className="text-xl font-bold mb-6">{t("attributes")}</h3>
      {attributeEntries.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-4">
          No attributes yet. Add some in the Attributes tab!
        </p>
      ) : (
        <div className="space-y-6">
          {attributeEntries.map(([key, value], index) => {
            const palette = PALETTE[index % PALETTE.length];
            const displayName = key.charAt(0).toUpperCase() + key.slice(1);
            return (
              <div key={key} className="space-y-2">
                <div className="flex justify-between items-center text-sm font-medium">
                  <span className="flex items-center gap-2">
                    <span className={`p-1.5 rounded-lg ${palette.bgClass} ${palette.color}`}>
                      <Zap className="w-4 h-4" />
                    </span>
                    {displayName}
                  </span>
                  <span className="text-muted-foreground">{value} {t("pts")}</span>
                </div>
                <Progress
                  value={(value % 100) || (value > 0 ? 100 : 0)}
                  className="h-2"
                />
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
