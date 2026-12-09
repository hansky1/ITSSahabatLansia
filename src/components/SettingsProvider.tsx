"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Lang } from "@/content/guides";
import { ui } from "@/lib/i18n";

export type TextSize = "sm" | "md" | "lg";

type Settings = {
  lang: Lang;
  textSize: TextSize;
  setLang: (lang: Lang) => void;
  setTextSize: (size: TextSize) => void;
  t: (key: keyof typeof ui) => string;
  tutorOpen: boolean;
  openTutor: (question?: string) => void;
  closeTutor: () => void;
  pendingQuestion: string | null;
  clearPendingQuestion: () => void;
};

const SettingsContext = createContext<Settings | null>(null);

const STORAGE_KEY = "its-sahabat-lansia:settings";

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");
  const [textSize, setTextSizeState] = useState<TextSize>("md");
  const [tutorOpen, setTutorOpen] = useState(false);
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);

  // Muat pengaturan yang tersimpan di perangkat.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- membaca localStorage hanya bisa di klien
      if (saved.lang === "id" || saved.lang === "en") setLangState(saved.lang);
      if (["sm", "md", "lg"].includes(saved.textSize)) setTextSizeState(saved.textSize);
    } catch {
      // abaikan data rusak
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.textSize = textSize;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ lang, textSize }));
    } catch {
      // penyimpanan mungkin dimatikan
    }
  }, [lang, textSize]);

  const t = useCallback((key: keyof typeof ui) => ui[key][lang], [lang]);
  const openTutor = useCallback((question?: string) => {
    if (question) setPendingQuestion(question);
    setTutorOpen(true);
  }, []);

  const value = useMemo<Settings>(
    () => ({
      lang,
      textSize,
      setLang: setLangState,
      setTextSize: setTextSizeState,
      t,
      tutorOpen,
      openTutor,
      closeTutor: () => setTutorOpen(false),
      pendingQuestion,
      clearPendingQuestion: () => setPendingQuestion(null),
    }),
    [lang, textSize, t, tutorOpen, openTutor, pendingQuestion],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
}
