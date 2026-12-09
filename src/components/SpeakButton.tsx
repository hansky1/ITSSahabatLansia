"use client";

import { Icon } from "@/components/Icon";
import { useSettings } from "@/components/SettingsProvider";
import { useSpeaker } from "@/lib/speech";

/** Tombol "Dengarkan" untuk membacakan teks dengan suara. */
export function SpeakButton({ id, text, compact = false }: { id: string; text: string; compact?: boolean }) {
  const { lang, t } = useSettings();
  const { speak, stop, speakingId, supported } = useSpeaker(lang);
  if (!supported) return null;
  const active = speakingId === id;
  return (
    <button
      type="button"
      onClick={() => (active ? stop() : speak(id, text))}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-2xl border-2 font-bold ${
        active ? "border-brand bg-brand text-white" : "border-brand-mint bg-white text-brand hover:border-brand"
      } ${compact ? "px-3 py-1.5 text-base" : "px-4 py-2.5"}`}
    >
      <Icon name={active ? "stop" : "speaker"} className="h-5 w-5" />
      {active ? t("stop") : t("listen")}
    </button>
  );
}
