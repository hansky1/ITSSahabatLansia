"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon, Logo } from "@/components/Icon";
import { useSettings, type TextSize } from "@/components/SettingsProvider";
import type { Lang } from "@/content/guides";

const sizes: { value: TextSize; key: "small" | "medium" | "large"; cls: string }[] = [
  { value: "sm", key: "small", cls: "text-sm" },
  { value: "md", key: "medium", cls: "text-lg" },
  { value: "lg", key: "large", cls: "text-2xl" },
];

const langs: { value: Lang; label: string; flag: React.ReactNode }[] = [
  { value: "id", label: "Bahasa Indonesia", flag: <FlagId /> },
  { value: "en", label: "English", flag: <FlagEn /> },
];

export function Header() {
  const { t } = useSettings();
  const pathname = usePathname();
  const nav = [
    { href: "/", label: t("home"), icon: "home" as const, active: pathname === "/" },
    { href: "/panduan", label: t("allGuides"), icon: "list" as const, active: pathname.startsWith("/panduan") },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-3 rounded-xl" aria-label={t("siteName")}>
          <Logo className="h-9 w-9 shrink-0 md:h-10 md:w-10" />
          <span className="text-lg font-bold leading-tight text-brand-ink md:text-xl">{t("siteName")}</span>
        </Link>
        <nav className="hidden items-center gap-2 md:flex" aria-label="Menu">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 font-bold ${
                item.active ? "bg-brand-mint text-brand" : "text-brand-ink hover:bg-brand-soft"
              }`}
            >
              <Icon name={item.icon} className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </nav>
        <SettingsMenu />
      </div>
    </header>
  );
}

function SettingsMenu() {
  const { t, lang, setLang, textSize, setTextSize } = useSettings();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative shrink-0" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={t("settings")}
        className="relative flex h-14 min-w-14 items-center justify-center rounded-2xl border-2 border-brand-mint bg-white px-3 text-2xl font-bold text-brand-ink hover:border-brand"
      >
        A<span className="text-base">a</span>
        <span className="absolute -bottom-1 -right-1 h-6 w-6 overflow-hidden rounded-full border-2 border-white">
          {langs.find((l) => l.value === lang)?.flag}
        </span>
      </button>
      {open && (
        <div className="absolute right-0 top-full z-40 mt-2 w-[min(20rem,calc(100vw-2rem))] rounded-3xl border border-gray-200 bg-white p-5 shadow-xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-600">{t("textSize")}</p>
          <div className="mb-5 grid grid-cols-3 gap-1 rounded-2xl border-2 border-brand-mint p-1" role="group" aria-label={t("textSize")}>
            {sizes.map((s) => (
              <button
                key={s.value}
                type="button"
                aria-pressed={textSize === s.value}
                aria-label={t(s.key)}
                onClick={() => setTextSize(s.value)}
                className={`h-12 rounded-xl font-bold ${s.cls} ${textSize === s.value ? "bg-brand text-white" : "text-brand-ink hover:bg-brand-soft"}`}
              >
                A
              </button>
            ))}
          </div>
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-600">{t("language")}</p>
          <ul className="space-y-1">
            {langs.map((l) => (
              <li key={l.value}>
                <button
                  type="button"
                  onClick={() => {
                    setLang(l.value);
                    setOpen(false);
                  }}
                  aria-pressed={lang === l.value}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left font-bold ${lang === l.value ? "bg-brand-soft" : "hover:bg-brand-soft"}`}
                >
                  <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-gray-200">{l.flag}</span>
                  <span className="flex-1">{l.label}</span>
                  {lang === l.value && <span className="text-brand" aria-hidden="true">✓</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function FlagId() {
  return (
    <svg viewBox="0 0 2 2" className="h-full w-full" aria-hidden="true" preserveAspectRatio="none">
      <rect width="2" height="1" fill="#DC2626" />
      <rect y="1" width="2" height="1" fill="#fff" />
    </svg>
  );
}

function FlagEn() {
  return (
    <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="60" height="60" fill="#012169" />
      <path d="M0 0l60 60M60 0L0 60" stroke="#fff" strokeWidth="12" />
      <path d="M0 0l60 60M60 0L0 60" stroke="#C8102E" strokeWidth="5" />
      <path d="M30 0v60M0 30h60" stroke="#fff" strokeWidth="18" />
      <path d="M30 0v60M0 30h60" stroke="#C8102E" strokeWidth="10" />
    </svg>
  );
}

export function BottomNav() {
  const { t, openTutor } = useSettings();
  const pathname = usePathname();
  const item = "flex flex-1 flex-col items-center gap-1 py-2 text-sm font-bold";
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 flex border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
      aria-label="Menu"
    >
      <Link href="/" className={`${item} ${pathname === "/" ? "text-brand" : "text-brand-ink"}`} aria-current={pathname === "/" ? "page" : undefined}>
        <Icon name="home" />
        {t("home")}
      </Link>
      <Link
        href="/panduan"
        className={`${item} ${pathname.startsWith("/panduan") ? "text-brand" : "text-brand-ink"}`}
        aria-current={pathname.startsWith("/panduan") ? "page" : undefined}
      >
        <Icon name="list" />
        {t("allGuides")}
      </Link>
      <button type="button" className={`${item} text-brand-ink`} onClick={() => openTutor()}>
        <Icon name="chat" />
        {t("askTutor")}
      </button>
    </nav>
  );
}
