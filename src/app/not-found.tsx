import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="mb-4 text-3xl font-bold text-brand-ink">Halaman tidak ditemukan / Page not found</h1>
      <Link href="/" className="inline-block rounded-2xl bg-brand px-6 py-3 font-bold text-white">
        Beranda / Home
      </Link>
    </section>
  );
}
