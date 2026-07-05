"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/useTranslation';
import { 
  LayoutDashboard, 
  Swords, 
  Store, 
  Trophy, 
  BarChart, 
  Settings,
  Layers,
} from 'lucide-react';
import type { TranslationKey } from '@/lib/translations';

type NavItem = {
  nameKey: TranslationKey;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

const navItems: NavItem[] = [
  { nameKey: 'dashboard',     href: '/',            icon: LayoutDashboard },
  { nameKey: 'quests',        href: '/quests',      icon: Swords },
  { nameKey: 'attributesTab', href: '/attributes',  icon: Layers },
  { nameKey: 'rewardShop',    href: '/shop',        icon: Store },
  { nameKey: 'achievements',  href: '/achievements',icon: Trophy },
  { nameKey: 'analytics',     href: '/analytics',   icon: BarChart },
  { nameKey: 'settings',      href: '/settings',    icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { t, isRtl } = useTranslation();

  return (
    <aside className="w-64 flex-shrink-0 hidden md:flex flex-col p-6 h-screen sticky top-0" dir={isRtl ? "rtl" : "ltr"}>
      <div className="mb-10 px-4">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
          DailyGrind
        </h1>
        <p className="text-xs text-muted-foreground mt-1">{t("levelUpPrefix")}</p>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.nameKey} href={item.href}>
              <span
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 group font-medium",
                  isActive 
                    ? "bg-white/60 dark:bg-slate-800/60 clay-card text-indigo-600 dark:text-indigo-400" 
                    : "text-slate-600 dark:text-slate-400 hover:bg-white/40 dark:hover:bg-slate-800/40 hover:translate-x-1"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5 transition-transform duration-200",
                  isActive ? "scale-110" : "group-hover:scale-110"
                )} />
                {t(item.nameKey)}
              </span>
            </Link>
          );
        })}
      </nav>
      
      <div className="mt-auto px-4">
        <div className="clay-card p-4 rounded-2xl bg-white/50 dark:bg-slate-800/50 text-center text-xs text-muted-foreground">
          {t("version")}
        </div>
      </div>
    </aside>
  );
}
