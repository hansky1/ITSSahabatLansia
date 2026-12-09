"use client";

import { useSettings } from "@/components/SettingsProvider";

export function SkipLink() {
  const { t } = useSettings();
  return (
    <a
      href="#isi-utama"
      className="sr-only z-50 rounded-xl bg-white px-4 py-2 font-bold text-brand focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      {t("skip")}
    </a>
  );
}
