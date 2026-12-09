"use client";

import Link from "next/link";
import { useState } from "react";
import { GuideCards } from "@/components/GuideCards";
import { Icon } from "@/components/Icon";
import { useSettings } from "@/components/SettingsProvider";

export function HomeView() {
  const { t, openTutor } = useSettings();
  const [q, setQ] = useState("");

  return (
    <>
      <section className="bg-gradient-to-b from-brand-mint/60 to-brand-bg">
        <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-16">
          <p className="mb-4 inline-block -rotate-1 rounded-full bg-brand-mint px-4 py-1.5 text-base font-bold text-brand-ink">
            {t("siteTagline")}
          </p>
          <h1 className="mb-4 max-w-3xl text-4xl font-bold leading-tight text-brand-ink md:text-5xl">{t("heroTitle")}</h1>
          <p className="mb-6 max-w-2xl text-lg text-gray-700">{t("heroBody")}</p>

          <form
            className="mb-6 flex max-w-2xl flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              openTutor(q.trim() || undefined);
              setQ("");
            }}
          >
            <label htmlFor="home-ask" className="sr-only">
              {t("tutorPlaceholder")}
            </label>
            <input
              id="home-ask"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              maxLength={500}
              placeholder={t("tutorPlaceholder")}
              className="min-h-14 flex-1 rounded-2xl border-2 border-gray-200 bg-white px-4 focus:border-brand focus:outline-none"
            />
            <button type="submit" className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-brand px-6 font-bold text-white hover:bg-brand-ink">
              <Icon name="chat" />
              {t("heroAsk")}
            </button>
          </form>

          <Link
            href="/panduan"
            className="inline-flex min-h-14 items-center gap-2 rounded-2xl border-2 border-brand bg-white px-6 font-bold text-brand hover:bg-brand-soft"
          >
            <Icon name="list" />
            {t("heroBrowse")}
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <h2 className="mb-2 text-3xl font-bold text-brand-ink">{t("guidesTitle")}</h2>
        <p className="mb-6 text-gray-700">{t("guidesBody")}</p>
        <GuideCards />
      </section>
    </>
  );
}

export function GuideListView() {
  const { t } = useSettings();
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <h1 className="mb-2 text-4xl font-bold text-brand-ink">{t("allGuides")}</h1>
      <p className="mb-6 text-gray-700">{t("guidesBody")}</p>
      <GuideCards />
    </section>
  );
}
