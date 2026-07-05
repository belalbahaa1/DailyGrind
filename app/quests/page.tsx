"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QuestList } from "@/components/quests/QuestList";
import { motion } from "framer-motion";
import { CreateQuestModal } from "@/components/quests/CreateQuestModal";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";

export default function QuestsPage() {
  const { t, isRtl } = useTranslation();

  return (
    <div className={cn("space-y-8 pb-12", isRtl && "text-right")} dir={isRtl ? "rtl" : "ltr"}>
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">{t("questLog")}</h1>
          <p className="text-muted-foreground mt-1">{t("manageQuests")}</p>
        </div>
        <CreateQuestModal triggerLabel={t("createQuest")} />
      </header>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 bg-white/40 dark:bg-slate-800/40 p-1 rounded-2xl clay-card mb-8">
            <TabsTrigger value="daily" className="rounded-xl data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700 data-[state=active]:shadow-sm">{t("daily")}</TabsTrigger>
            <TabsTrigger value="bonus" className="rounded-xl data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700 data-[state=active]:shadow-sm">{t("bonus")}</TabsTrigger>
            <TabsTrigger value="epic" className="rounded-xl data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700 data-[state=active]:shadow-sm">{t("epic")}</TabsTrigger>
          </TabsList>
          
          <TabsContent value="daily" className="mt-0 outline-none">
            <QuestList type="daily" />
          </TabsContent>
          
          <TabsContent value="bonus" className="mt-0 outline-none">
            <QuestList type="bonus" />
          </TabsContent>
          
          <TabsContent value="epic" className="mt-0 outline-none">
            <QuestList type="epic" />
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
