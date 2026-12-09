import { askTutor, type TutorMessage } from "@/lib/tutor";
import { matchGuides } from "@/lib/match";
import type { Lang } from "@/content/guides";

const MAX_QUESTION = 500;

// Dua percobaan model (utama + cadangan) masing-masing maksimal 30 detik.
export const maxDuration = 60;

// Pembatas sederhana per alamat IP (dalam memori, per instance server).
// Di Vercel (serverless) tiap instance punya hitungan sendiri, jadi ini hanya rem kasar.
// Cukup untuk tahap uji ~10 pengguna; untuk produksi pakai Vercel Firewall rate limit atau KV.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }

  let payload: { question?: unknown; lang?: unknown; history?: unknown; currentSlug?: unknown };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  const question = typeof payload.question === "string" ? payload.question.trim().slice(0, MAX_QUESTION) : "";
  const lang: Lang = payload.lang === "en" ? "en" : "id";
  const currentSlug = typeof payload.currentSlug === "string" ? payload.currentSlug.slice(0, 80) : undefined;
  const history: TutorMessage[] = Array.isArray(payload.history)
    ? payload.history
        .filter((m): m is TutorMessage => !!m && (m.role === "user" || m.role === "tutor") && typeof m.text === "string")
        .map((m) => ({ role: m.role, text: m.text.slice(0, 1000) }))
    : [];

  if (!question) return Response.json({ error: "empty" }, { status: 400 });

  try {
    const reply = await askTutor(question, lang, history, currentSlug);
    if (!reply.offTopic && reply.links.length === 0) {
      reply.links = matchGuides(question, lang);
    }
    return Response.json(reply);
  } catch (err) {
    console.error("[tutor]", err instanceof Error ? err.message : err);
    return Response.json({ error: "tutor_unavailable", links: matchGuides(question, lang) }, { status: 502 });
  }
}
