"use client";

import { useHydration } from "@/hooks/useHydration";
import { BarChart as BarChartIcon } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useTranslation } from "@/hooks/useTranslation";
import { usePlayerStore } from "@/store/usePlayerStore";
import { TranslationKey } from "@/lib/translations";
import { cn } from "@/lib/utils";

const mockData = [
  { name: 'Mon', xp: 120 },
  { name: 'Tue', xp: 250 },
  { name: 'Wed', xp: 180 },
  { name: 'Thu', xp: 390 },
  { name: 'Fri', xp: 420 },
  { name: 'Sat', xp: 550 },
  { name: 'Sun', xp: 700 },
];

export default function AnalyticsPage() {
  const isHydrated = useHydration();
  const player = usePlayerStore();
  const { t, isRtl } = useTranslation();

  if (!isHydrated) return null;

  const translatedData = mockData.map(item => ({
    ...item,
    name: t(item.name.toLowerCase() as TranslationKey)
  }));

  return (
    <div className={cn("space-y-8 pb-12", isRtl && "text-right")} dir={isRtl ? "rtl" : "ltr"}>
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2 justify-start">
          <BarChartIcon className="w-8 h-8 text-indigo-500" />
          {t("analytics")}
        </h1>
        <p className="text-muted-foreground mt-1">{t("analyticsSubtitle")}</p>
      </header>

      <div className="clay-card bg-white/60 dark:bg-slate-800/60 p-6 rounded-3xl h-[400px]">
        <h3 className="text-xl font-bold mb-6">{t("weeklyXpGain")}</h3>
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={translatedData}
              margin={{
                top: 10,
                right: isRtl ? 0 : 30,
                left: isRtl ? 30 : 0,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} orientation={isRtl ? "right" : "left"} />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', direction: isRtl ? 'rtl' : 'ltr' }}
              />
              <Area type="monotone" dataKey="xp" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorXp)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="clay-card bg-white/60 dark:bg-slate-800/60 p-6 rounded-3xl text-center">
           <h4 className="text-sm text-muted-foreground font-medium mb-2">{t("totalQuestsCompleted")}</h4>
           <div className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">{player.totalQuestsCompleted}</div>
        </div>
        <div className="clay-card bg-white/60 dark:bg-slate-800/60 p-6 rounded-3xl text-center">
           <h4 className="text-sm text-muted-foreground font-medium mb-2">{t("longestStreak")}</h4>
           <div className="text-4xl font-extrabold text-orange-500">{player.longestStreak} {t("days")}</div>
        </div>
      </div>
    </div>
  );
}
