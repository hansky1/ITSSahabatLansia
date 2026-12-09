"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "@/content/guides";

const voiceLang: Record<Lang, string> = { id: "id-ID", en: "en-US" };

/** Text-to-speech dengan Web Speech API bawaan browser. */
export function useSpeaker(lang: Lang) {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- dukungan browser hanya bisa dicek di klien
    setSupported("speechSynthesis" in window);
    // Saat tombol lain mulai membacakan, tombol ini kembali ke keadaan diam.
    const onOther = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setSpeakingId((cur) => (cur && cur !== id ? null : cur));
    };
    window.addEventListener("its-speak", onOther);
    return () => window.removeEventListener("its-speak", onOther);
  }, []);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeakingId(null);
  }, [supported]);

  const speak = useCallback(
    (id: string, text: string) => {
      if (!supported) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = voiceLang[lang];
      utter.rate = 0.9; // sedikit lebih pelan supaya mudah diikuti
      const voice = window.speechSynthesis
        .getVoices()
        .find((v) => v.lang.toLowerCase().startsWith(voiceLang[lang].slice(0, 2)));
      if (voice) utter.voice = voice;
      utter.onend = () => setSpeakingId((cur) => (cur === id ? null : cur));
      utter.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur));
      window.dispatchEvent(new CustomEvent("its-speak", { detail: id }));
      setSpeakingId(id);
      window.speechSynthesis.speak(utter);
    },
    [lang, supported],
  );

  useEffect(() => stop, [stop]);

  return { speak, stop, speakingId, supported };
}

// Tipe minimal untuk SpeechRecognition (belum ada di lib.dom TypeScript).
type RecognitionResultEvent = { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> };
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: RecognitionResultEvent) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};

/** Input suara (speech-to-text) dengan Web Speech API bawaan browser. */
export function useListener(lang: Lang, onText: (text: string, final: boolean) => void) {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(false);
  const recRef = useRef<Recognition | null>(null);
  const onTextRef = useRef(onText);

  useEffect(() => {
    onTextRef.current = onText;
  }, [onText]);

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- dukungan browser hanya bisa dicek di klien
    setSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
  }, []);

  const stop = useCallback(() => {
    recRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return false;
    const rec = new Ctor();
    rec.lang = voiceLang[lang];
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (e) => {
      let text = "";
      let final = false;
      for (let i = 0; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
        if (e.results[i].isFinal) final = true;
      }
      onTextRef.current(text, final);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    rec.start();
    setListening(true);
    return true;
  }, [lang]);

  return { start, stop, listening, supported };
}
