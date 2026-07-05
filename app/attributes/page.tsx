"use client";

import { useState } from "react";
import { usePlayerStore } from "@/store/usePlayerStore";
import { useTranslation } from "@/hooks/useTranslation";
import { useHydration } from "@/hooks/useHydration";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, Zap, X, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const PALETTE = [
  { color: "text-indigo-500", bgClass: "bg-indigo-100 dark:bg-indigo-950/60", ring: "ring-indigo-400" },
  { color: "text-blue-500",   bgClass: "bg-blue-100 dark:bg-blue-950/60",    ring: "ring-blue-400" },
  { color: "text-emerald-500",bgClass: "bg-emerald-100 dark:bg-emerald-950/60", ring: "ring-emerald-400" },
  { color: "text-rose-500",   bgClass: "bg-rose-100 dark:bg-rose-950/60",   ring: "ring-rose-400" },
  { color: "text-amber-500",  bgClass: "bg-amber-100 dark:bg-amber-950/60", ring: "ring-amber-400" },
  { color: "text-purple-500", bgClass: "bg-purple-100 dark:bg-purple-950/60",ring: "ring-purple-400" },
];

export default function AttributesPage() {
  const isHydrated = useHydration();
  const { attributes, addAttribute, renameAttribute, deleteAttribute } = usePlayerStore();
  const { t, isRtl } = useTranslation();

  // Add form state
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");

  // Edit state — stores the current draft name while editing
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const attributeEntries = Object.entries(attributes);

  if (!isHydrated) {
    return (
      <div className="p-6 space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 clay-card bg-white/40 dark:bg-slate-800/40 rounded-3xl animate-pulse" />
        ))}
      </div>
    );
  }

  // ── Add ─────────────────────────────────────────────────────────────────────
  const handleAdd = () => {
    const name = newName.trim();
    if (name.length < 2) {
      toast.error(t("attributeNameError"));
      return;
    }
    if (Object.keys(attributes).some((k) => k.toLowerCase() === name.toLowerCase())) {
      toast.error(t("attributeNameTakenError"));
      return;
    }
    addAttribute(name, 0);
    toast.success(t("attributeCreated"));
    setNewName("");
    setShowForm(false);
  };

  // ── Rename ───────────────────────────────────────────────────────────────────
  const handleRenameSave = (oldKey: string) => {
    const name = editName.trim();
    if (name.length < 2) {
      toast.error(t("attributeNameError"));
      return;
    }
    if (
      name.toLowerCase() !== oldKey.toLowerCase() &&
      Object.keys(attributes).some((k) => k.toLowerCase() === name.toLowerCase())
    ) {
      toast.error(t("attributeNameTakenError"));
      return;
    }
    if (name !== oldKey) {
      renameAttribute(oldKey, name);
    }
    toast.success(t("attributeUpdated"));
    setEditingKey(null);
  };

  // ── Delete ───────────────────────────────────────────────────────────────────
  const handleDelete = (key: string) => {
    if (window.confirm(t("confirmDeleteAttribute"))) {
      deleteAttribute(key);
      toast.success(t("attributeDeleted"));
    }
  };

  return (
    <div className={cn("space-y-8 pb-12", isRtl && "text-right")} dir={isRtl ? "rtl" : "ltr"}>
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            {t("attributesTab")}
          </h1>
          <p className="text-muted-foreground mt-1">{t("attributesSubtitle")}</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingKey(null); }}
          className="clay-btn flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl font-bold transition-all duration-200"
        >
          <Plus className="w-5 h-5" />
          {t("addAttribute")}
        </button>
      </header>

      {/* ── Add Form ─────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="clay-card bg-white/70 dark:bg-slate-800/70 p-6 rounded-3xl mb-6 border border-indigo-100 dark:border-indigo-900/40"
          >
            <h2 className="font-bold text-lg mb-4">{t("addAttribute")}</h2>
            <div className="flex gap-3">
              <Input
                autoFocus
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder={t("attributeNamePlaceholder")}
                className="flex-1 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAdd();
                  if (e.key === "Escape") setShowForm(false);
                }}
              />
              <button
                onClick={handleAdd}
                className="clay-btn bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-2xl font-bold text-sm transition-all duration-200 whitespace-nowrap"
              >
                {t("addAttribute")}
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="px-3 py-2.5 rounded-2xl text-sm bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Attribute List ────────────────────────────────────────────────────── */}
      {attributeEntries.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 clay-card bg-white/40 dark:bg-slate-800/40 rounded-3xl"
        >
          <Zap className="w-12 h-12 mx-auto mb-4 opacity-20" />
          <p className="font-medium text-muted-foreground">{t("noAttributes")}</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {attributeEntries.map(([key, value], index) => {
              const palette = PALETTE[index % PALETTE.length];
              const displayName = key.charAt(0).toUpperCase() + key.slice(1);
              const isEditing = editingKey === key;

              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className={cn(
                    "clay-card bg-white/80 dark:bg-slate-800/80 p-5 rounded-3xl flex items-center gap-4 transition-all duration-300",
                    isEditing && `ring-2 ${palette.ring}`
                  )}
                >
                  {/* Icon */}
                  <span className={cn("p-3 rounded-2xl shrink-0", palette.bgClass, palette.color)}>
                    <Zap className="w-5 h-5" />
                  </span>

                  {/* Name (editable) + pts */}
                  <div className="flex-1 min-w-0">
                    {isEditing ? (
                      <Input
                        autoFocus
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleRenameSave(key);
                          if (e.key === "Escape") setEditingKey(null);
                        }}
                        className="rounded-xl h-9 text-sm bg-slate-50 dark:bg-slate-800/50 font-semibold"
                      />
                    ) : (
                      <p className="font-bold text-base capitalize">{displayName}</p>
                    )}
                    <p className={cn("text-sm font-semibold mt-0.5", palette.color)}>
                      {value} {t("pts")}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    {isEditing ? (
                      <>
                        <button
                          onClick={() => handleRenameSave(key)}
                          className="p-2 rounded-xl bg-emerald-100 text-emerald-600 hover:bg-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-400 dark:hover:bg-emerald-900/60 transition-all"
                          title="Save"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingKey(null)}
                          className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 transition-all"
                          title="Cancel"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingKey(key);
                            setEditName(key);
                            setShowForm(false);
                          }}
                          className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-indigo-100 hover:text-indigo-600 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-indigo-900/40 dark:hover:text-indigo-400 transition-all"
                          title={t("editAttribute")}
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(key)}
                          className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-rose-100 hover:text-rose-600 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-rose-900/40 dark:hover:text-rose-400 transition-all"
                          title={t("deleteAttribute")}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
