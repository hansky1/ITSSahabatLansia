# ITS Sahabat Lansia

Web panduan (user guide) berbasis Intelligent Tutoring System untuk aplikasi [Sahabat Lansia](https://sahabatlansia.hakimhakim.workers.dev). Pengguna bisa membaca panduan per fitur, atau langsung bertanya ke **Tutor Panduan** (Gemini) yang menjawab singkat dan selalu memberi link ke halaman panduan yang relevan.

## Fitur

- Panduan langkah demi langkah untuk semua fitur Sahabat Lansia: Beranda dan menu, ukuran teks dan bahasa, Masuk, Belajar, game Istirahat Sejenak, Sobat Lansia, Terhubung, Pantau, Tentang dan Bantuan.
- Dua bahasa (Indonesia dan English) dan tiga ukuran teks, disimpan di perangkat tanpa login.
- Tampilan untuk HP (menu bawah) dan laptop (menu atas, panel tutor di samping), mengikuti warna dan font aplikasi Sahabat Lansia (Atkinson Hyperlegible).
- Tutor Panduan berbasis Gemini: hanya menjawab soal cara memakai aplikasi, menolak topik lain, selalu menyertakan link panduan.
- Text-to-speech (tombol Dengarkan) dan input suara (tombol Bicara) memakai Web Speech API bawaan browser.

## Menjalankan di komputer

```bash
npm install
cp .env.example .env.local   # lalu isi GEMINI_API_KEY
npm run dev
```

Buka http://localhost:3000.

## Deploy ke Vercel

Repo ini sudah siap di-import ke Vercel tanpa pengaturan tambahan (Next.js terdeteksi otomatis, `/api/tutor` jadi serverless function).

1. Buka https://vercel.com/new, login dengan GitHub, lalu pilih repo `ITSSahabatLansia` dan klik **Import**.
2. Di bagian **Environment Variables**, tambahkan `GEMINI_API_KEY` dengan API key dari Google AI Studio (centang Production dan Preview). Jangan pernah menaruh key di kode.
3. Klik **Deploy**. Setiap push ke `main` akan otomatis deploy ulang.

Catatan:
- `vercel.json` memasang region function ke `sin1` (Singapura) supaya dekat dengan pengguna di Indonesia.
- Jika env var diubah setelah deploy, lakukan **Redeploy** agar nilai baru terpakai.
- Pembatas 8 pertanyaan per menit dihitung per instance server, jadi di Vercel sifatnya hanya rem kasar. Untuk pemakaian lebih luas, tambahkan rate limit di Vercel Firewall.

## Environment variable

| Nama | Wajib | Keterangan |
| --- | --- | --- |
| `GEMINI_API_KEY` | Ya | API key dari Google AI Studio. Hanya dipakai di server (`/api/tutor`), tidak pernah dikirim ke browser. Jangan commit file `.env.local`. |
| `GEMINI_MODEL` | Tidak | Default `gemini-3.1-flash-lite`. |
| `GEMINI_FALLBACK_MODEL` | Tidak | Dipakai jika model utama gagal. Default `gemini-3.5-flash-lite`. |

Catatan tier gratis Gemini: limit dihitung per project dan bisa berubah; cek angkanya di Google AI Studio. Prompt di tier gratis bisa dipakai Google untuk meningkatkan produk, jadi tutor mengingatkan pengguna untuk tidak menulis data pribadi.

## Struktur

| Path | Isi |
| --- | --- |
| `src/content/guides.ts` | Seluruh isi panduan dua bahasa. Ubah di sini saat aplikasi Sahabat Lansia berubah. |
| `public/screenshots/` | Tangkapan layar aplikasi (diambil 9 Des 2026 dari web publik). |
| `src/lib/tutor.ts` | Prompt dan pemanggilan Gemini. Isi panduan dikirim sebagai satu-satunya sumber jawaban. |
| `src/app/api/tutor/route.ts` | Endpoint tutor, dengan batas 8 pertanyaan per menit per IP. |
| `src/components/` | Header, menu, panel tutor, tombol suara, tampilan panduan. |

## Perlu dilengkapi

- Tangkapan layar halaman setelah login (Terhubung, Pantau, kode OTP, materi terkunci). Saat ini panduannya ditulis dari keterangan resmi di aplikasi, tanpa gambar tampilan setelah masuk.
- Langkah detail menghubungkan keluarga dan menekan check-in/SOS setelah login perlu dicek ulang dengan aplikasi aslinya.
- Hosting: kini menargetkan Vercel (lihat bagian Deploy ke Vercel).
