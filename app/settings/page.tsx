"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useTranslation } from "@/hooks/useTranslation";
import { motion } from "framer-motion";
import { Moon, Sun, Globe, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const lang = useSettingsStore((state) => state.lang);
  const setLang = useSettingsStore((state) => state.setLang);
  const { t, isRtl } = useTranslation();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Detect browser language on first load
  useEffect(() => {
    if (mounted) {
      const stored = localStorage.getItem("life-rpg-settings");
      if (!stored) {
        const browserLang = navigator.language.split("-")[0];
        if (browserLang === "ar") {
          setLang("ar");
        }
      }
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    }
  }, [mounted, lang, setLang]);

  if (!mounted) return null;

  const isDark = (theme === "system" ? systemTheme : theme) === "dark";

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto py-8 space-y-8"
      >
        <h1 className="text-3xl font-extrabold tracking-tight">{t("settings")}</h1>

        {/* Dark Mode */}
        <div className="clay-card bg-white/60 dark:bg-slate-800/60 p-6 rounded-3xl space-y-6">
          <h2 className="text-lg font-bold flex items-center gap-2">
            {isDark ? <Moon className="w-5 h-5 text-indigo-500" /> : <Sun className="w-5 h-5 text-amber-500" />}
            {t("darkMode")}
          </h2>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {isDark ? "Dark" : "Light"}
            </span>
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={cn(
                "relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                isDark ? "bg-indigo-600" : "bg-slate-300"
              )}
            >
              <span
                className={cn(
                  "inline-block h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-300",
                  isDark ? "translate-x-6" : "translate-x-1"
                )}
              />
            </button>
          </div>
        </div>

        {/* Language */}
        <div className="clay-card bg-white/60 dark:bg-slate-800/60 p-6 rounded-3xl space-y-6">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Globe className="w-5 h-5 text-indigo-500" />
            {t("language")}
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                setLang("en");
                document.documentElement.lang = "en";
                document.documentElement.dir = "ltr";
              }}
              className={cn(
                "p-4 rounded-2xl text-center font-medium transition-all duration-200",
                lang === "en"
                  ? "clay-btn bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500"
                  : "clay-btn bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
            >
              <span className="text-2xl mb-1 block">🇺🇸</span>
              <span className="text-sm">English</span>
            </button>

            <button
              onClick={() => {
                setLang("ar");
                document.documentElement.lang = "ar";
                document.documentElement.dir = "rtl";
              }}
              className={cn(
                "p-4 rounded-2xl text-center font-medium transition-all duration-200",
                lang === "ar"
                  ? "clay-btn bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500"
                  : "clay-btn bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
            >
              <span className="text-2xl mb-1 block">🇸🇦</span>
              <span className="text-sm">العربية</span>
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
