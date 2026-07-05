"use client";

import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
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
  Settings 
} from 'lucide-react';
import { useState } from 'react';
import type { TranslationKey } from '@/lib/translations';

const navItems: { nameKey: TranslationKey; href: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { nameKey: 'dashboard', href: '/', icon: LayoutDashboard },
  { nameKey: 'quests', href: '/quests', icon: Swords },
  { nameKey: 'attributesTab', href: '/attributes', icon: Settings }, // uses a temporary/generic icon like Settings or we can use another one
  { nameKey: 'rewardShop', href: '/shop', icon: Store },
  { nameKey: 'achievements', href: '/achievements', icon: Trophy },
  { nameKey: 'analytics', href: '/analytics', icon: BarChart },
  { nameKey: 'settings', href: '/settings', icon: Settings },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t, isRtl } = useTranslation();

  return (
    <header className="md:hidden flex items-center justify-between p-4 sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b" dir={isRtl ? "rtl" : "ltr"}>
      <div className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
        DailyGrind
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger 
          render={
            <button className="p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors" />
          }
        >
          <Menu className="w-6 h-6" />
        </SheetTrigger>
        <SheetContent side={isRtl ? "right" : "left"} className="w-[280px] p-6">
          <div className="mb-8 mt-4">
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
              DailyGrind
            </h1>
          </div>
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.nameKey} href={item.href} onClick={() => setOpen(false)}>
                  <span
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200",
                      isActive 
                        ? "bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-medium" 
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    )}
                  >
                    <item.icon className={cn("w-5 h-5", isActive && "text-indigo-600 dark:text-indigo-400")} />
                    {t(item.nameKey)}
                  </span>
                </Link>
              );
            })}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
