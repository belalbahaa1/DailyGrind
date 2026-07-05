"use client";

import { RewardList } from "@/components/shop/RewardList";
import { CreateRewardModal } from "@/components/shop/CreateRewardModal";
import { usePlayerStore } from "@/store/usePlayerStore";
import { useHydration } from "@/hooks/useHydration";
import { Coins } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";

export default function ShopPage() {
  const isHydrated = useHydration();
  const gold = usePlayerStore((state) => state.gold);
  const { t, isRtl } = useTranslation();

  return (
    <div className={cn("space-y-8 pb-12", isRtl && "text-right")} dir={isRtl ? "rtl" : "ltr"}>
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-yellow-600 dark:text-yellow-500 flex items-center gap-2 justify-start">
            {t("rewardShop")}
          </h1>
          <p className="text-muted-foreground mt-1">{t("shopSubtitle")}</p>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          {isHydrated && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-2 bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-400 px-4 py-2 rounded-xl font-bold"
            >
              <Coins className="w-5 h-5" />
              {gold} {t("gold")}
            </motion.div>
          )}
          <CreateRewardModal />
        </div>
      </header>

      <RewardList />
    </div>
  );
}
