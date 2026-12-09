"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { useSettings } from "@/components/SettingsProvider";
import { SpeakButton } from "@/components/SpeakButton";
import { getGuide } from "@/content/guides";
import { suggestions } from "@/lib/i18n";
import { useListener } from "@/lib/speech";

type Msg = { id: string; role: "user" | "tutor"; text: string; links?: string[]; error?: boolean };

export function TutorPanel() {
  const { t, lang, tutorOpen, openTutor, closeTutor, pendingQuestion, clearPendingQuestion } = useSettings();
  const pathname = usePathname();
  const currentSlug = pathname.startsWith("/panduan/") ? pathname.split("/")[2] : undefined;

  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [micNote, setMicNote] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const send = useCallback(
    async (raw: string) => {
      const question = raw.trim();
      if (!question || busy) return;
      setInput("");
      const history = messages.filter((m) => !m.error).map((m) => ({ role: m.role, text: m.text }));
      setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "user", text: question }]);
      setBusy(true);
      try {
        const res = await fetch("/api/tutor", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ question, lang, history, currentSlug }),
        });
        const data = await res.json();
        if (!res.ok) {
          setMessages((prev) => [
            ...prev,
            { id: crypto.randomUUID(), role: "tutor", text: t("tutorError"), links: data.links ?? [], error: true },
          ]);
        } else {
          setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "tutor", text: data.answer, links: data.links }]);
        }
      } catch {
        setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "tutor", text: t("tutorError"), error: true }]);
      } finally {
        setBusy(false);
      }
    },
    [busy, messages, lang, currentSlug, t],
  );

  const { start, stop, listening, supported: micSupported } = useListener(lang, (text, final) => {
    setInput(text);
    if (final) void send(text);
  });

  // Pertanyaan yang dikirim dari tombol lain (misalnya di Beranda).
  useEffect(() => {
    if (tutorOpen && pendingQuestion) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- pertanyaan datang dari luar panel (Beranda)
      void send(pendingQuestion);
      clearPendingQuestion();
    }
  }, [tutorOpen, pendingQuestion, send, clearPendingQuestion]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  useEffect(() => {
    if (!tutorOpen) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeTutor();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [tutorOpen, closeTutor]);

  return (
    <>
      {!tutorOpen && (
        <button
          type="button"
          onClick={() => openTutor()}
          className="fixed bottom-8 right-8 z-30 hidden items-center md:flex gap-2 rounded-full bg-brand px-5 py-4 text-lg font-bold text-white shadow-lg hover:bg-brand-ink"
        >
          <Icon name="chat" />
          {t("askTutor")}
        </button>
      )}

      {tutorOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/30 md:bg-black/20" onClick={closeTutor}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="tutor-title"
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full flex-col bg-brand-bg shadow-2xl md:max-w-md md:rounded-l-3xl"
          >
            <header className="flex items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3">
              <h2 id="tutor-title" className="flex items-center gap-2 text-xl font-bold text-brand-ink">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
                  <Icon name="chat" className="h-5 w-5" />
                </span>
                {t("tutorTitle")}
              </h2>
              <button
                type="button"
                onClick={closeTutor}
                className="flex h-12 items-center gap-1 rounded-2xl border-2 border-gray-200 px-3 font-bold text-brand-ink hover:border-brand"
              >
                <Icon name="close" className="h-5 w-5" />
                {t("tutorClose")}
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
              <p className="rounded-2xl border border-amber-200 bg-brand-cream px-4 py-3 text-base text-gray-700">{t("tutorScope")}</p>
              <Bubble role="tutor" text={t("tutorIntro")} id="intro" />
              {messages.length === 0 && (
                <div>
                  <p className="mb-2 font-bold text-gray-600">{t("tutorSuggestions")}</p>
                  <div className="flex flex-col gap-2">
                    {suggestions[lang].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => void send(s)}
                        className="rounded-2xl border-2 border-brand-mint bg-white px-4 py-3 text-left font-bold text-brand hover:border-brand"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((m) => (
                <Bubble key={m.id} id={m.id} role={m.role} text={m.text} links={m.links} onNavigate={closeTutor} />
              ))}
              {busy && (
                <p className="flex items-center gap-2 text-gray-600">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-brand" aria-hidden="true" />
                  {t("tutorThinking")}
                </p>
              )}
            </div>

            <form
              className="border-t border-gray-200 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
              onSubmit={(e) => {
                e.preventDefault();
                void send(input);
              }}
            >
              {micNote && <p className="mb-2 text-base text-red-700">{t("tutorNoMic")}</p>}
              {listening && <p className="mb-2 text-base font-bold text-brand">{t("tutorListening")}</p>}
              <label htmlFor="tutor-input" className="sr-only">
                {t("tutorPlaceholder")}
              </label>
              <textarea
                id="tutor-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send(input);
                  }
                }}
                rows={2}
                maxLength={500}
                placeholder={t("tutorPlaceholder")}
                className="mb-2 w-full resize-none rounded-2xl border-2 border-gray-200 px-4 py-3 focus:border-brand focus:outline-none"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (listening) return stop();
                    if (!micSupported) return setMicNote(true);
                    setMicNote(false);
                    start();
                  }}
                  aria-pressed={listening}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 font-bold ${
                    listening ? "bg-red-600 text-white" : "bg-brand text-white hover:bg-brand-ink"
                  }`}
                >
                  <Icon name={listening ? "stop" : "mic"} />
                  {listening ? t("stop") : t("tutorSpeak")}
                </button>
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-brand px-4 py-3 font-bold text-brand disabled:opacity-40"
                >
                  <Icon name="send" />
                  {t("tutorSend")}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}

function Bubble({
  id,
  role,
  text,
  links = [],
  onNavigate,
}: {
  id: string;
  role: "user" | "tutor";
  text: string;
  links?: string[];
  onNavigate?: () => void;
}) {
  const { lang, t } = useSettings();
  if (role === "user") {
    return (
      <div className="ml-10 rounded-3xl rounded-br-md bg-brand px-4 py-3 text-white">
        <p className="whitespace-pre-line">{text}</p>
      </div>
    );
  }
  return (
    <div className="mr-6 rounded-3xl rounded-bl-md border border-gray-200 bg-white px-4 py-3">
      <p className="whitespace-pre-line">{text}</p>
      {links.length > 0 && (
        <ul className="mt-3 space-y-2">
          {links.map((slug) => {
            const g = getGuide(slug);
            if (!g) return null;
            return (
              <li key={slug}>
                <Link
                  href={`/panduan/${slug}`}
                  onClick={onNavigate}
                  className="flex items-center justify-between gap-2 rounded-2xl bg-brand-soft px-4 py-3 font-bold text-brand hover:bg-brand-mint"
                >
                  <span>
                    <span className="block text-sm font-normal text-gray-600">{t("tutorSeeGuide")}</span>
                    {g.title[lang]}
                  </span>
                  <Icon name="arrow-right" className="h-5 w-5 shrink-0" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <div className="mt-3">
        <SpeakButton id={`msg-${id}`} text={text} compact />
      </div>
    </div>
  );
}
