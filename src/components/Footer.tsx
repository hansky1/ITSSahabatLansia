"use client";

import { Icon, Logo } from "@/components/Icon";
import { useSettings } from "@/components/SettingsProvider";
import { APP_URL } from "@/content/guides";

export function Footer() {
  const { t } = useSettings();
  return (
    <footer className="mb-20 bg-brand-ink text-white md:mb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex items-start gap-3">
          <span className="rounded-xl bg-white p-1">
            <Logo className="h-8 w-8" />
          </span>
          <div>
            <p className="font-bold">{t("siteName")}</p>
            <p className="max-w-xl text-base text-white/80">{t("footer")}</p>
          </div>
        </div>
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start rounded-2xl bg-white px-4 py-3 font-bold text-brand-ink hover:bg-brand-mint"
        >
          {t("openApp")}
          <Icon name="external" className="h-5 w-5" />
        </a>
      </div>
    </footer>
  );
}
