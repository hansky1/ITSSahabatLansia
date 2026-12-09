import type { Lang, Level } from "@/content/guides";

export const ui = {
  siteName: { id: "Panduan Sahabat Lansia", en: "Sahabat Lansia Guide" },
  siteTagline: {
    id: "Petunjuk pemakaian aplikasi Sahabat Lansia, langkah demi langkah",
    en: "Step-by-step instructions for using the Sahabat Lansia app",
  },
  home: { id: "Beranda", en: "Home" },
  allGuides: { id: "Semua Panduan", en: "All Guides" },
  askTutor: { id: "Tanya Tutor", en: "Ask the Tutor" },
  openApp: { id: "Buka Sahabat Lansia", en: "Open Sahabat Lansia" },
  openInApp: { id: "Buka halaman ini di aplikasi", en: "Open this page in the app" },
  heroTitle: {
    id: "Bingung memakai Sahabat Lansia? Kami pandu pelan-pelan.",
    en: "Not sure how to use Sahabat Lansia? We'll guide you, step by step.",
  },
  heroBody: {
    id: "Pilih panduan di bawah, atau langsung tanyakan ke Tutor. Tutor akan menjawab singkat dan menunjukkan halaman panduan yang tepat.",
    en: "Pick a guide below, or ask the Tutor directly. The Tutor gives a short answer and points you to the right guide page.",
  },
  heroAsk: { id: "Tanya Tutor sekarang", en: "Ask the Tutor now" },
  heroBrowse: { id: "Lihat semua panduan", en: "See all guides" },
  guidesTitle: { id: "Panduan per fitur", en: "Guides by feature" },
  guidesBody: {
    id: "Setiap panduan diberi tanda tingkat kesulitan supaya Anda bisa mulai dari yang mudah.",
    en: "Each guide shows a difficulty level so you can start with the easy ones.",
  },
  readGuide: { id: "Baca panduan", en: "Read guide" },
  steps: { id: "Langkah", en: "Steps" },
  needsLogin: { id: "Perlu masuk", en: "Sign-in needed" },
  tip: { id: "Tips", en: "Tip" },
  warning: { id: "Penting", en: "Important" },
  forHelpers: { id: "Untuk keluarga, kader, dan pengurus", en: "For family, kader, and staff" },
  back: { id: "Kembali ke semua panduan", en: "Back to all guides" },
  prev: { id: "Panduan sebelumnya", en: "Previous guide" },
  next: { id: "Panduan berikutnya", en: "Next guide" },
  listen: { id: "Dengarkan", en: "Listen" },
  stop: { id: "Berhenti", en: "Stop" },
  textSize: { id: "Ukuran teks", en: "Text size" },
  language: { id: "Bahasa", en: "Language" },
  settings: { id: "Ukuran teks dan bahasa", en: "Text size and language" },
  small: { id: "Teks kecil", en: "Small text" },
  medium: { id: "Teks sedang", en: "Medium text" },
  large: { id: "Teks besar", en: "Large text" },
  skip: { id: "Langsung ke isi utama", en: "Skip to main content" },
  footer: {
    id: "Panduan ini dibuat untuk membantu pengguna aplikasi Sahabat Lansia. Tutor AI bisa keliru; periksa lagi di aplikasinya.",
    en: "This guide helps people use the Sahabat Lansia app. The AI Tutor can make mistakes; double-check in the app.",
  },
  notFound: { id: "Halaman tidak ditemukan", en: "Page not found" },
  // Tutor
  tutorTitle: { id: "Tutor Panduan", en: "Guide Tutor" },
  tutorIntro: {
    id: "Halo! Saya Tutor Panduan. Tanyakan cara memakai fitur Sahabat Lansia, nanti saya tunjukkan panduannya.",
    en: "Hello! I'm the Guide Tutor. Ask how to use any Sahabat Lansia feature and I'll point you to the right guide.",
  },
  tutorScope: {
    id: "Tutor hanya menjawab soal cara memakai aplikasi Sahabat Lansia. Jangan tulis data pribadi, kode OTP, atau PIN di sini.",
    en: "The Tutor only answers questions about using the Sahabat Lansia app. Don't type personal data, OTP codes, or PINs here.",
  },
  tutorPlaceholder: { id: "Tulis pertanyaan Anda...", en: "Type your question..." },
  tutorSend: { id: "Kirim", en: "Send" },
  tutorSpeak: { id: "Bicara", en: "Speak" },
  tutorListening: { id: "Mendengarkan... sentuh lagi untuk berhenti", en: "Listening... tap again to stop" },
  tutorThinking: { id: "Tutor sedang menyiapkan jawaban...", en: "The Tutor is preparing an answer..." },
  tutorClose: { id: "Tutup", en: "Close" },
  tutorError: {
    id: "Maaf, Tutor sedang tidak bisa menjawab. Coba lagi sebentar lagi, atau buka panduan dari daftar.",
    en: "Sorry, the Tutor can't answer right now. Please try again shortly, or open a guide from the list.",
  },
  tutorSeeGuide: { id: "Lihat panduan", en: "See guide" },
  tutorNoMic: {
    id: "Browser ini belum mendukung input suara. Silakan ketik pertanyaan.",
    en: "This browser doesn't support voice input. Please type your question.",
  },
  tutorSuggestions: { id: "Contoh pertanyaan", en: "Sample questions" },
} satisfies Record<string, Record<Lang, string>>;

export const suggestions: Record<Lang, string[]> = {
  id: [
    "Bagaimana cara masuk ke aplikasi?",
    "Tulisannya terlalu kecil, bisa diperbesar?",
    "Tombol SOS dikirim ke siapa?",
    "Cara belajar WhatsApp di aplikasi ini?",
  ],
  en: [
    "How do I sign in to the app?",
    "The text is too small. Can I make it bigger?",
    "Who receives my SOS?",
    "How do I learn WhatsApp in this app?",
  ],
};

export const levelLabel: Record<Level, Record<Lang, string>> = {
  mudah: { id: "Mudah", en: "Easy" },
  sedang: { id: "Sedang", en: "Medium" },
  sulit: { id: "Perlu perhatian", en: "Needs care" },
};
