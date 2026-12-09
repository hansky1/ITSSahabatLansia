import { guides, type Lang } from "@/content/guides";

/** Pencocokan kata kunci sederhana, dipakai sebagai cadangan jika AI tidak memberi link. */
export function matchGuides(question: string, lang: Lang, limit = 2): string[] {
  const q = question.toLowerCase();
  const scored = guides
    .map((g) => {
      const words = [...g.keywords, ...g.title[lang].toLowerCase().split(/\s+/)];
      const score = words.reduce((acc, w) => (w.length > 3 && q.includes(w.toLowerCase()) ? acc + w.length : acc), 0);
      return { slug: g.slug, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.slug);
}
