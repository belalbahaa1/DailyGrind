"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useQuestStore } from "@/store/useQuestStore";
import { usePlayerStore } from "@/store/usePlayerStore";
import { Plus, Pencil } from "lucide-react";
import { Quest, QuestType, QuestDifficulty, AttributeName } from "@/types";
import { toast } from "sonner";
import { useTranslation } from "@/hooks/useTranslation";
import { TranslationKey } from "@/lib/translations";

const questSchema = z.object({
  title: z.string().min(3, "Title is too short").max(50, "Title is too long"),
  description: z.string().max(200, "Description is too long").optional(),
  type: z.enum(["daily", "bonus", "epic"]),
  difficulty: z.enum(["easy", "medium", "hard", "epic"]),
  xpReward: z.number().min(10).max(1000),
  goldReward: z.number().min(5).max(500),
  affectedStats: z.array(z.string()).min(1, "Select at least one stat"),
});

type QuestFormValues = z.infer<typeof questSchema>;

export function CreateQuestModal({
  triggerClassName,
  triggerLabel,
  questToEdit,
}: {
  triggerClassName?: string;
  triggerLabel?: string;
  questToEdit?: Quest;
} = {}) {
  const [open, setOpen] = useState(false);
  const addQuest = useQuestStore((state) => state.addQuest);
  const updateQuest = useQuestStore((state) => state.updateQuest);
  const playerAttributes = usePlayerStore((state) => state.attributes);
  const { t, isRtl } = useTranslation();

  const attributeNames = Object.keys(playerAttributes);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<QuestFormValues>({
    resolver: zodResolver(questSchema),
    defaultValues: {
      type: "daily",
      difficulty: "medium",
      xpReward: 50,
      goldReward: 20,
      affectedStats: attributeNames.length > 0 ? [attributeNames[0]] : [],
    },
  });

  const selectedStats = watch("affectedStats");

  useEffect(() => {
    if (open) {
      if (questToEdit) {
        reset({
          title: questToEdit.title,
          description: questToEdit.description || "",
          type: questToEdit.type,
          difficulty: questToEdit.difficulty,
          xpReward: questToEdit.xpReward,
          goldReward: questToEdit.goldReward,
          affectedStats: questToEdit.affectedStats,
        });
      } else {
        reset({
          title: "",
          description: "",
          type: "daily",
          difficulty: "medium",
          xpReward: 50,
          goldReward: 20,
          affectedStats: attributeNames.length > 0 ? [attributeNames[0]] : [],
        });
      }
    }
  }, [open, questToEdit, reset, attributeNames.join(",")]);

  const onSubmit = (data: QuestFormValues) => {
    if (questToEdit) {
      updateQuest(questToEdit.id, {
        title: data.title,
        description: data.description,
        type: data.type as QuestType,
        difficulty: data.difficulty as QuestDifficulty,
        xpReward: data.xpReward,
        goldReward: data.goldReward,
        affectedStats: data.affectedStats as AttributeName[],
      });
      toast.success(t("questUpdated"));
    } else {
      addQuest({
        title: data.title,
        description: data.description,
        type: data.type as QuestType,
        difficulty: data.difficulty as QuestDifficulty,
        xpReward: data.xpReward,
        goldReward: data.goldReward,
        affectedStats: data.affectedStats as AttributeName[],
      });
      toast.success(t("questCreated"));
    }

    reset();
    setOpen(false);
  };

  const toggleStat = (stat: string) => {
    if (selectedStats.includes(stat)) {
      if (selectedStats.length > 1) {
        setValue("affectedStats", selectedStats.filter((s) => s !== stat));
      }
    } else {
      setValue("affectedStats", [stat, ...selectedStats]);
    }
  };

  const getErrorMessage = (msg: string | undefined) => {
    if (!msg) return "";
    if (msg === "Title is too short") return t("titleShortError");
    if (msg === "Title is too long") return t("titleLongError");
    if (msg === "Description is too long") return t("descLongError");
    if (msg === "Select at least one stat") return t("selectStatError");
    return msg;
  };

  const defaultTriggerClass =
    "clay-btn flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl font-bold transition-all duration-200";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button className={triggerClassName || defaultTriggerClass} />
        }
      >
        {questToEdit ? (
          triggerLabel || <Pencil className="w-4 h-4" />
        ) : (
          <>
            {!triggerClassName && <Plus className="w-5 h-5" />}
            {triggerLabel || t("createQuest")}
          </>
        )}
      </DialogTrigger>
      <DialogContent dir={isRtl ? "rtl" : "ltr"} className="sm:max-w-[500px] rounded-3xl clay-card bg-white dark:bg-slate-900 border-none">
        <DialogHeader className={isRtl ? "text-right" : "text-left"}>
          <DialogTitle className="text-2xl font-bold">
            {questToEdit ? t("editQuest") : t("createNewQuest")}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">{t("title")}</label>
            <Input
              {...register("title")}
              placeholder={t("titlePlaceholder")}
              className="rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50"
            />
            {errors.title && <p className="text-sm text-red-500">{getErrorMessage(errors.title.message)}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">{t("description")}</label>
            <Input
              {...register("description")}
              placeholder={t("descPlaceholder")}
              className="rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50"
            />
            {errors.description && <p className="text-sm text-red-500">{getErrorMessage(errors.description.message)}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">{t("type")}</label>
              <select
                {...register("type")}
                className="flex h-10 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="daily">{t("daily")}</option>
                <option value="bonus">{t("bonus")}</option>
                <option value="epic">{t("epic")}</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">{t("difficulty")}</label>
              <select
                {...register("difficulty")}
                className="flex h-10 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="easy">{t("easy")}</option>
                <option value="medium">{t("medium")}</option>
                <option value="hard">{t("hard")}</option>
                <option value="epic">{t("epic")}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">{t("xpReward")}</label>
              <Input type="number" {...register("xpReward", { valueAsNumber: true })} className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t("goldReward")}</label>
              <Input type="number" {...register("goldReward", { valueAsNumber: true })} className="rounded-xl" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">{t("affectedAttributes")}</label>
            {attributeNames.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No attributes found. Add some in the Attributes page first.
              </p>
            ) : (
              <div className="flex gap-2 flex-wrap">
                {attributeNames.map((stat) => (
                  <button
                    key={stat}
                    type="button"
                    onClick={() => toggleStat(stat)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                      selectedStats.includes(stat)
                        ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300 ring-2 ring-indigo-500"
                        : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                    }`}
                  >
                    {stat}
                  </button>
                ))}
              </div>
            )}
            {errors.affectedStats && (
              <p className="text-sm text-red-500">{getErrorMessage(errors.affectedStats.message)}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full clay-btn bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-2xl font-bold transition-all duration-200"
          >
            {questToEdit ? t("editQuest") : t("createQuest")}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
