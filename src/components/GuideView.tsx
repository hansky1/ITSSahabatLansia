"use client";

import Image from "next/image";
import Link from "next/link";
import { LevelBadge } from "@/components/GuideCards";
import { Icon } from "@/components/Icon";
import { useSettings } from "@/components/SettingsProvider";
import { SpeakButton } from "@/components/SpeakButton";
import { APP_URL, guides } from "@/content/guides";

export function GuideView({ slug }: { slug: string }) {
  const { lang, t, openTutor } = useSettings();
  const index = guides.findIndex((g) => g.slug === slug);
  const guide = guides[index];
  if (!guide) return null;
  const prev = guides[index - 1];
  const next = guides[index + 1];

  const fullText = [
    guide.title[lang],
    guide.summary[lang],
    ...guide.steps.map((s, i) => `${t("steps")} ${i + 1}. ${s.title[lang]}. ${s.body[lang]} ${s.warning?.[lang] ?? ""} ${s.tip?.[lang] ?? ""}`),
    guide.forHelpers?.[lang] ?? "",
  ].join(" ");

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 md:px-6 md:py-12">
      <Link href="/panduan" className="mb-6 inline-flex items-center gap-2 font-bold text-brand hover:underline">
        <Icon name="chevron-left" className="h-5 w-5" />
        {t("back")}
      </Link>

      <header className="mb-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <LevelBadge level={guide.level} />
          {guide.needsLogin && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-sm font-bold text-gray-700">
              <Icon name="lock" className="h-4 w-4" />
              {t("needsLogin")}
            </span>
          )}
        </div>
        <h1 className="mb-3 text-3xl font-bold leading-tight text-brand-ink md:text-4xl">{guide.title[lang]}</h1>
        <p className="mb-5 text-lg text-gray-700">{guide.summary[lang]}</p>
        <div className="flex flex-wrap gap-3">
          <SpeakButton id={`guide-${guide.slug}`} text={fullText} />
          <a
            href={`${APP_URL}${guide.appPath}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-brand px-4 py-2.5 font-bold text-white hover:bg-brand-ink"
          >
            {t("openInApp")}
            <Icon name="external" className="h-5 w-5" />
          </a>
        </div>
      </header>

      <h2 className="mb-4 text-2xl font-bold text-brand-ink">{t("steps")}</h2>
      <ol className="space-y-8">
        {guide.steps.map((step, i) => (
          <li key={i} className="relative pl-14">
            <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
              {i + 1}
            </span>
            <h3 className="mb-2 text-xl font-bold text-brand-ink">{step.title[lang]}</h3>
            <p className="mb-3 text-gray-800">{step.body[lang]}</p>
            {step.warning && (
              <div className="mb-3 flex gap-3 rounded-2xl border-2 border-red-200 bg-red-50 p-4 text-red-900" role="note">
                <Icon name="alert" className="mt-0.5 h-6 w-6 shrink-0" />
                <p>
                  <strong>{t("warning")}: </strong>
                  {step.warning[lang]}
                </p>
              </div>
            )}
            {step.tip && (
              <div className="mb-3 flex gap-3 rounded-2xl border border-amber-200 bg-brand-cream p-4 text-gray-800" role="note">
                <Icon name="bulb" className="mt-0.5 h-6 w-6 shrink-0 text-brand-accent" />
                <p>
                  <strong>{t("tip")}: </strong>
                  {step.tip[lang]}
                </p>
              </div>
            )}
            {step.image && (
              <figure className="mt-3">
                <Image
                  src={step.image.src}
                  alt={step.image.alt[lang]}
                  width={step.image.src.includes("laptop") ? 800 : 450}
                  height={step.image.src.includes("laptop") ? 500 : 974}
                  className={`rounded-3xl border border-gray-200 bg-white shadow-sm ${
                    step.image.src.includes("laptop") ? "w-full" : "mx-auto w-full max-w-[300px] sm:mx-0"
                  }`}
                />
                <figcaption className="mt-2 text-base text-gray-600">{step.image.alt[lang]}</figcaption>
              </figure>
            )}
          </li>
        ))}
      </ol>

      {guide.forHelpers && (
        <aside className="mt-10 rounded-3xl border border-brand-mint bg-white p-5">
          <h2 className="mb-2 flex items-center gap-2 text-xl font-bold text-brand-ink">
            <Icon name="family" />
            {t("forHelpers")}
          </h2>
          <p className="text-gray-800">{guide.forHelpers[lang]}</p>
        </aside>
      )}

      <div className="mt-10 rounded-3xl bg-brand-mint/60 p-5">
        <p className="mb-3 font-bold text-brand-ink">{t("tutorIntro")}</p>
        <button
          type="button"
          onClick={() => openTutor()}
          className="inline-flex items-center gap-2 rounded-2xl bg-brand px-5 py-3 font-bold text-white hover:bg-brand-ink"
        >
          <Icon name="chat" />
          {t("askTutor")}
        </button>
      </div>

      <nav className="mt-10 grid gap-3 sm:grid-cols-2" aria-label={t("allGuides")}>
        {prev ? (
          <Link href={`/panduan/${prev.slug}`} className="rounded-2xl border border-gray-200 bg-white p-4 hover:border-brand">
            <span className="flex items-center gap-1 text-sm text-gray-600">
              <Icon name="chevron-left" className="h-4 w-4" />
              {t("prev")}
            </span>
            <span className="font-bold text-brand">{prev.title[lang]}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/panduan/${next.slug}`} className="rounded-2xl border border-gray-200 bg-white p-4 text-right hover:border-brand">
            <span className="flex items-center justify-end gap-1 text-sm text-gray-600">
              {t("next")}
              <Icon name="chevron-right" className="h-4 w-4" />
            </span>
            <span className="font-bold text-brand">{next.title[lang]}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
