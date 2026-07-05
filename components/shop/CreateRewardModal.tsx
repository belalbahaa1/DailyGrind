"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useRewardStore } from "@/store/useRewardStore";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "@/hooks/useTranslation";

const rewardSchema = z.object({
  title: z.string().min(3, "Title is too short").max(50, "Title is too long"),
  description: z.string().max(200, "Description is too long").optional(),
  cost: z.number().min(1, "Cost must be greater than 0"),
});

type RewardFormValues = z.infer<typeof rewardSchema>;

export function CreateRewardModal() {
  const [open, setOpen] = useState(false);
  const addReward = useRewardStore((state) => state.addReward);
  const { t, isRtl } = useTranslation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RewardFormValues>({
    resolver: zodResolver(rewardSchema),
    defaultValues: {
      cost: 50,
    },
  });

  const onSubmit = (data: RewardFormValues) => {
    addReward({
      title: data.title,
      description: data.description,
      cost: data.cost,
    });
    
    toast.success(t("rewardCreated"));
    reset();
    setOpen(false);
  };

  const getErrorMessage = (msg: string | undefined) => {
    if (!msg) return "";
    if (msg === "Title is too short") return t("titleShortError");
    if (msg === "Title is too long") return t("titleLongError");
    if (msg === "Description is too long") return t("descLongError");
    if (msg === "Cost must be greater than 0") return t("costError");
    return msg;
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button className="clay-btn flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-white px-6 py-3 rounded-2xl font-bold transition-all duration-200" />
        }
      >
        <Plus className="w-5 h-5" />
        {t("createReward")}
      </DialogTrigger>
      <DialogContent dir={isRtl ? "rtl" : "ltr"} className="sm:max-w-[400px] rounded-3xl clay-card bg-white dark:bg-slate-900 border-none">
        <DialogHeader className={isRtl ? "text-right" : "text-left"}>
          <DialogTitle className="text-2xl font-bold">{t("newCustomReward")}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">{t("rewardTitle")}</label>
            <Input 
              {...register("title")} 
              placeholder={t("rewardTitlePlaceholder")} 
              className="rounded-xl bg-slate-50 dark:bg-slate-800/50" 
            />
            {errors.title && <p className="text-sm text-red-500">{getErrorMessage(errors.title.message)}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">{t("rewardDesc")}</label>
            <Input 
              {...register("description")} 
              placeholder={t("rewardDescPlaceholder")} 
              className="rounded-xl bg-slate-50 dark:bg-slate-800/50" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">{t("goldCost")}</label>
            <Input 
              type="number" 
              {...register("cost", { valueAsNumber: true })} 
              className="rounded-xl bg-slate-50 dark:bg-slate-800/50" 
            />
            {errors.cost && <p className="text-sm text-red-500">{getErrorMessage(errors.cost.message)}</p>}
          </div>

          <button 
            type="submit" 
            className="w-full clay-btn bg-yellow-500 hover:bg-yellow-400 text-white p-4 rounded-2xl font-bold transition-all duration-200"
          >
            {t("addToShop")}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
