"use client";

import { useState } from "react";
import { useRewardStore } from "@/store/useRewardStore";
import { usePlayerStore } from "@/store/usePlayerStore";
import { useHydration } from "@/hooks/useHydration";
import { motion, AnimatePresence } from "framer-motion";
import { Coins, ShoppingBag, Pencil, Trash2, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/useTranslation";
import { Input } from "@/components/ui/input";
import { Reward } from "@/types";
import { toast } from "sonner";

function EditRewardModal({
  reward,
  onClose,
}: {
  reward: Reward;
  onClose: () => void;
}) {
  const updateReward = useRewardStore((state) => state.updateReward);
  const { t, isRtl } = useTranslation();
  const [title, setTitle] = useState(reward.title);
  const [description, setDescription] = useState(reward.description || "");
  const [cost, setCost] = useState(String(reward.cost));

  const handleSave = () => {
    if (!title.trim()) return;
    const numCost = Number(cost);
    if (isNaN(numCost) || numCost < 1) {
      toast.error(t("costError"));
      return;
    }
    updateReward(reward.id, { title: title.trim(), description: description.trim() || undefined, cost: numCost });
    toast.success(t("rewardUpdated"));
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="clay-card bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-md shadow-2xl"
        dir={isRtl ? "rtl" : "ltr"}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">{t("editReward")}</h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">{t("rewardTitle")}</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-xl bg-slate-50 dark:bg-slate-800/50"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">{t("rewardDesc")}</label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t("rewardDescPlaceholder")}
              className="rounded-xl bg-slate-50 dark:bg-slate-800/50"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">{t("goldCost")}</label>
            <Input
              type="number"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              className="rounded-xl bg-slate-50 dark:bg-slate-800/50"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleSave}
            className="flex-1 clay-btn bg-yellow-500 hover:bg-yellow-400 text-white py-3 rounded-2xl font-bold transition-all duration-200"
          >
            <Check className="w-4 h-4 inline mr-1" />
            {t("editReward")}
          </button>
          <button
            onClick={onClose}
            className="px-4 py-3 rounded-2xl font-medium bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-all duration-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function RewardList() {
  const isHydrated = useHydration();
  const rewards = useRewardStore((state) => state.rewards);
  const purchaseReward = useRewardStore((state) => state.purchaseReward);
  const deleteReward = useRewardStore((state) => state.deleteReward);
  const playerGold = usePlayerStore((state) => state.gold);
  const { t } = useTranslation();

  const [editingReward, setEditingReward] = useState<Reward | null>(null);

  const handleDelete = (reward: Reward) => {
    if (window.confirm(t("confirmDeleteReward"))) {
      deleteReward(reward.id);
      toast.success(t("rewardDeleted"));
    }
  };

  if (!isHydrated) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-48 clay-card bg-white/40 dark:bg-slate-800/40 rounded-3xl" />
        ))}
      </div>
    );
  }

  if (rewards.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground clay-card bg-white/40 dark:bg-slate-800/40 rounded-3xl">
        <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-20" />
        <p>{t("emptyShop")}</p>
        <p className="text-sm mt-2">{t("emptyShopSubtitle")}</p>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>
        {editingReward && (
          <EditRewardModal reward={editingReward} onClose={() => setEditingReward(null)} />
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rewards.map((reward, index) => {
          const canAfford = playerGold >= reward.cost;

          return (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              key={reward.id}
              className="clay-card bg-white/80 dark:bg-slate-800/80 p-6 rounded-3xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] group relative"
            >
              {/* Edit / Delete buttons */}
              <div className="absolute top-4 right-4 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button
                  onClick={() => setEditingReward(reward)}
                  className="p-1.5 rounded-xl bg-slate-100 hover:bg-indigo-100 hover:text-indigo-600 dark:bg-slate-700 dark:hover:bg-indigo-900/40 dark:hover:text-indigo-400 transition-all"
                  title={t("editReward")}
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(reward)}
                  className="p-1.5 rounded-xl bg-slate-100 hover:bg-rose-100 hover:text-rose-600 dark:bg-slate-700 dark:hover:bg-rose-900/40 dark:hover:text-rose-400 transition-all"
                  title={t("deleteReward")}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2 mb-6">
                <h3 className="font-bold text-xl pr-14">{reward.title}</h3>
                {reward.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">{reward.description}</p>
                )}
              </div>

              <div className="flex items-center justify-between mt-auto">
                <div className="font-bold text-yellow-600 dark:text-yellow-500 flex items-center gap-1.5">
                  <Coins className="w-5 h-5" />
                  {reward.cost}
                </div>
                <button
                  onClick={() => purchaseReward(reward.id)}
                  disabled={!canAfford}
                  className={cn(
                    "px-5 py-2.5 rounded-2xl font-bold transition-all duration-200",
                    canAfford
                      ? "clay-btn bg-yellow-500 hover:bg-yellow-400 text-white"
                      : "bg-slate-200 text-slate-400 dark:bg-slate-800 cursor-not-allowed"
                  )}
                >
                  {t("buy")}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}
