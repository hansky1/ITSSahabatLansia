"use client";

import Link from "next/link";
import { Icon } from "@/components/Icon";
import { useSettings } from "@/components/SettingsProvider";
import { guides, type Level } from "@/content/guides";
import { levelLabel } from "@/lib/i18n";

const levelStyle: Record<Level, string> = {
  mudah: "bg-brand-mint text-brand-ink",
  sedang: "bg-amber-100 text-amber-900",
  sulit: "bg-red-100 text-red-900",
};

export function LevelBadge({ level }: { level: Level }) {
  const { lang } = useSettings();
  return <span className={`rounded-full px-3 py-1 text-sm font-bold ${levelStyle[level]}`}>{levelLabel[level][lang]}</span>;
}

export function GuideCards() {
  const { lang, t } = useSettings();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {guides.map((g) => (
        <li key={g.slug}>
          <Link
            href={`/panduan/${g.slug}`}
            className="flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-brand hover:shadow-md"
          >
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-mint text-brand">
              <Icon name={g.icon} className="h-7 w-7" />
            </span>
            <span className="mb-2 flex flex-wrap gap-2">
              <LevelBadge level={g.level} />
              {g.needsLogin && (
                <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-sm font-bold text-gray-700">
                  <Icon name="lock" className="h-4 w-4" />
                  {t("needsLogin")}
                </span>
              )}
            </span>
            <span className="mb-2 text-xl font-bold text-brand-ink">{g.title[lang]}</span>
            <span className="mb-4 flex-1 text-gray-700">{g.summary[lang]}</span>
            <span className="inline-flex items-center gap-2 font-bold text-brand">
              {t("readGuide")}
              <Icon name="arrow-right" className="h-5 w-5" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
