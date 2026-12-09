// Isi panduan ITS Sahabat Lansia, dalam Bahasa Indonesia (id) dan Inggris (en).
// Sumber: halaman publik https://sahabatlansia.hakimhakim.workers.dev (dicek 9 Des 2026).
// Halaman yang perlu login belum punya tangkapan layar; lihat README bagian "Perlu dilengkapi".

export type Lang = "id" | "en";
export type Localized = Record<Lang, string>;
export type Level = "mudah" | "sedang" | "sulit";

export type Step = {
  title: Localized;
  body: Localized;
  image?: { src: string; alt: Localized };
  tip?: Localized;
  warning?: Localized;
};

export type Guide = {
  slug: string;
  icon: IconName;
  level: Level;
  title: Localized;
  summary: Localized;
  /** Alamat halaman terkait di aplikasi Sahabat Lansia. */
  appPath: string;
  needsLogin: boolean;
  /** Kata kunci tambahan untuk pencarian dan AI tutor. */
  keywords: string[];
  steps: Step[];
  /** Catatan untuk keluarga, kader, atau pengurus. */
  forHelpers?: Localized;
};

export type IconName =
  | "home"
  | "text"
  | "login"
  | "book"
  | "game"
  | "chat"
  | "family"
  | "shield"
  | "help";

export const APP_URL = "https://sahabatlansia.hakimhakim.workers.dev";

const shot = (file: string, id: string, en: string) => ({
  src: `/screenshots/${file}`,
  alt: { id, en },
});

export const guides: Guide[] = [
  {
    slug: "mengenal-aplikasi",
    icon: "home",
    level: "mudah",
    title: {
      id: "Mengenal Sahabat Lansia dan menu utama",
      en: "Getting to know Sahabat Lansia and the main menu",
    },
    summary: {
      id: "Apa saja isi aplikasi dan cara berpindah halaman di HP maupun laptop.",
      en: "What the app offers and how to move between pages on a phone or laptop.",
    },
    appPath: "/",
    needsLogin: false,
    keywords: ["beranda", "menu", "navigasi", "home", "awal", "buka aplikasi", "fitur"],
    steps: [
      {
        title: { id: "Buka alamat aplikasi", en: "Open the app address" },
        body: {
          id: "Buka browser di HP atau laptop (misalnya Chrome), lalu ketik alamat sahabatlansia.hakimhakim.workers.dev. Halaman pertama yang muncul adalah Beranda.",
          en: "Open a browser on your phone or laptop (for example Chrome), then type sahabatlansia.hakimhakim.workers.dev. The first page you see is the Home page.",
        },
        image: shot(
          "beranda.jpg",
          "Beranda Sahabat Lansia di HP, dengan tombol Mulai Belajar dan Tanya Sobat Lansia",
          "Sahabat Lansia home page on a phone, with the Start Learning and Ask Sobat Lansia buttons",
        ),
      },
      {
        title: { id: "Kenali empat fitur utama", en: "Know the four main features" },
        body: {
          id: "Belajar: materi WhatsApp, BPJS Kesehatan, dan mobile banking. Sobat Lansia: teman ngobrol berbasis AI. Terhubung: menghubungkan akun dengan keluarga. Pantau: check-in harian dan tombol SOS.",
          en: "Learn: lessons on WhatsApp, BPJS Kesehatan, and mobile banking. Sobat Lansia: an AI chat companion. Connect (Terhubung): link your account with family. Monitor (Pantau): daily check-in and an SOS button.",
        },
      },
      {
        title: { id: "Berpindah halaman di HP", en: "Moving between pages on a phone" },
        body: {
          id: "Di HP, menu ada di bagian bawah layar: Beranda, Belajar, Sobat Lansia, Terhubung, dan Pantau. Sentuh salah satunya untuk pindah halaman. Menu yang sedang dibuka berwarna hijau.",
          en: "On a phone, the menu sits at the bottom of the screen: Home, Learn, Sobat Lansia, Connect, and Monitor. Tap one to switch pages. The page you are on is shown in green.",
        },
        tip: {
          id: "Ikon gembok kecil di Terhubung dan Pantau artinya fitur itu perlu masuk (login) dulu.",
          en: "The small padlock on Connect and Monitor means you need to sign in first.",
        },
      },
      {
        title: { id: "Berpindah halaman di laptop", en: "Moving between pages on a laptop" },
        body: {
          id: "Di laptop, menu yang sama ada di bagian atas halaman, di bawah logo. Tombol Masuk ada di pojok kanan atas.",
          en: "On a laptop, the same menu is at the top of the page, below the logo. The Sign in (Masuk) button is at the top right.",
        },
        image: shot(
          "beranda-laptop.jpg",
          "Beranda Sahabat Lansia di laptop, menu ada di bagian atas",
          "Sahabat Lansia home page on a laptop, with the menu at the top",
        ),
      },
    ],
  },
  {
    slug: "ukuran-teks-dan-bahasa",
    icon: "text",
    level: "mudah",
    title: {
      id: "Memperbesar teks dan mengganti bahasa",
      en: "Making text bigger and changing the language",
    },
    summary: {
      id: "Atur ukuran tulisan supaya nyaman dibaca, dan pilih Bahasa Indonesia atau English.",
      en: "Set the text size so it is easy to read, and choose Bahasa Indonesia or English.",
    },
    appPath: "/",
    needsLogin: false,
    keywords: ["ukuran teks", "huruf besar", "tulisan kecil", "bahasa", "english", "inggris", "font", "Aa"],
    steps: [
      {
        title: { id: "Buka menu Aa", en: "Open the Aa menu" },
        body: {
          id: "Di HP, sentuh tombol bertuliskan \"Aa\" di bagian atas, di sebelah tombol Masuk. Di laptop, pilihan Ukuran teks dan Bahasa langsung terlihat di kanan atas.",
          en: "On a phone, tap the \"Aa\" button at the top, next to the Sign in button. On a laptop, the Text size and Language options are already visible at the top right.",
        },
        image: shot(
          "pengaturan-teks-bahasa.jpg",
          "Menu Aa terbuka, berisi pilihan Ukuran Teks dan Bahasa",
          "The Aa menu open, showing Text Size and Language options",
        ),
      },
      {
        title: { id: "Pilih ukuran teks", en: "Choose a text size" },
        body: {
          id: "Ada tiga huruf A: kecil, sedang, dan besar. Sentuh A yang paling besar kalau tulisan terasa terlalu kecil.",
          en: "There are three letters A: small, medium, and large. Tap the largest A if the text feels too small.",
        },
      },
      {
        title: { id: "Pilih bahasa", en: "Choose a language" },
        body: {
          id: "Di bagian Bahasa, sentuh Bahasa Indonesia atau English. Tanda centang menunjukkan bahasa yang sedang dipakai.",
          en: "Under Language, tap Bahasa Indonesia or English. A check mark shows the language in use.",
        },
      },
    ],
  },
  {
    slug: "masuk-dengan-nomor-hp",
    icon: "login",
    level: "sedang",
    title: { id: "Masuk (login) dengan nomor HP", en: "Signing in with your phone number" },
    summary: {
      id: "Masuk tanpa kata sandi: cukup nomor HP dan kode yang dikirim lewat SMS.",
      en: "Sign in without a password: just your phone number and a code sent by SMS.",
    },
    appPath: "/masuk",
    needsLogin: false,
    keywords: ["login", "masuk", "otp", "kode sms", "nomor telepon", "daftar", "akun", "sign in"],
    steps: [
      {
        title: { id: "Kapan perlu masuk?", en: "When do you need to sign in?" },
        body: {
          id: "Sebagian materi Belajar dan Sobat Lansia bisa dipakai tanpa masuk. Anda perlu masuk untuk menyimpan progres belajar, membuka materi yang terkunci, memakai Terhubung, dan Pantau.",
          en: "Some Learn lessons and Sobat Lansia work without signing in. You need to sign in to save your progress, open locked lessons, and use Connect and Monitor.",
        },
      },
      {
        title: { id: "Sentuh tombol Masuk", en: "Tap the Sign in button" },
        body: {
          id: "Sentuh tombol hijau Masuk di kanan atas. Halaman Masuk akan terbuka.",
          en: "Tap the green Sign in (Masuk) button at the top right. The sign-in page opens.",
        },
        image: shot(
          "masuk.jpg",
          "Halaman Masuk dengan kotak Nomor Telepon dan tombol Kirim Kode OTP",
          "Sign-in page with a Phone Number box and a Send OTP Code button",
        ),
      },
      {
        title: { id: "Ketik nomor HP", en: "Type your phone number" },
        body: {
          id: "Sentuh kotak Nomor Telepon, lalu ketik nomor HP Anda yang aktif, diawali 08. Setelah itu sentuh tombol Kirim Kode OTP.",
          en: "Tap the Phone Number box and type your active phone number, starting with 08. Then tap Send OTP Code (Kirim Kode OTP).",
        },
      },
      {
        title: { id: "Masukkan kode dari SMS", en: "Enter the code from the SMS" },
        body: {
          id: "Tunggu SMS berisi kode. Ketik kode itu di aplikasi Sahabat Lansia untuk menyelesaikan proses masuk.",
          en: "Wait for an SMS with a code. Type that code into the Sahabat Lansia app to finish signing in.",
        },
        warning: {
          id: "Kode OTP hanya untuk Anda ketik sendiri di aplikasi. Jangan berikan kode itu kepada siapa pun yang menelepon atau mengirim pesan, termasuk yang mengaku dari bank atau dari Sahabat Lansia.",
          en: "The OTP code is only for you to type into the app yourself. Never give it to anyone who calls or messages you, even if they claim to be from a bank or from Sahabat Lansia.",
        },
      },
    ],
  },
  {
    slug: "belajar-skill-digital",
    icon: "book",
    level: "mudah",
    title: { id: "Belajar skill digital", en: "Learning digital skills" },
    summary: {
      id: "Memilih topik, membuka materi, dan mengikuti langkah-langkahnya.",
      en: "Choosing a topic, opening a lesson, and following its steps.",
    },
    appPath: "/belajar",
    needsLogin: false,
    keywords: ["belajar", "materi", "topik", "whatsapp", "bpjs", "mobile jkn", "mobile banking", "bank", "pelajaran", "langkah"],
    steps: [
      {
        title: { id: "Buka halaman Belajar", en: "Open the Learn page" },
        body: {
          id: "Sentuh menu Belajar, atau tombol Mulai Belajar di Beranda. Ada 3 topik dengan total 9 materi, gratis dan tanpa batas waktu.",
          en: "Tap Learn (Belajar) in the menu, or Start Learning on the Home page. There are 3 topics with 9 lessons in total, free and with no time limit.",
        },
        image: shot(
          "belajar-topik.jpg",
          "Halaman Belajar dengan kartu topik WhatsApp dan BPJS Kesehatan",
          "Learn page with topic cards for WhatsApp and BPJS Kesehatan",
        ),
      },
      {
        title: { id: "Pilih topik", en: "Choose a topic" },
        body: {
          id: "Topik yang tersedia: WhatsApp (kirim pesan, foto, video call), BPJS Kesehatan (Mobile JKN), dan Mobile Banking (cek saldo, transfer, bayar tagihan). Sentuh Lihat Materi pada topik yang ingin dipelajari.",
          en: "Available topics: WhatsApp (messages, photos, video calls), BPJS Kesehatan (the Mobile JKN app), and Mobile Banking (check balance, transfer, pay bills). Tap See Lessons (Lihat Materi) on the topic you want.",
        },
        image: shot(
          "belajar-kategori.jpg",
          "Halaman topik WhatsApp dengan daftar materi",
          "WhatsApp topic page with its list of lessons",
        ),
      },
      {
        title: { id: "Buka materi dan ikuti langkahnya", en: "Open a lesson and follow the steps" },
        body: {
          id: "Sentuh judul materi. Di dalamnya ada bagian Langkah-Langkah yang bernomor. Baca pelan-pelan dan coba langsung di HP Anda. Materi bisa diulang kapan saja.",
          en: "Tap a lesson title. Inside is a numbered Steps section. Read slowly and try each step on your phone. You can repeat a lesson any time.",
        },
        image: shot(
          "belajar-materi-langkah.jpg",
          "Isi materi WhatsApp dengan tiga langkah bernomor",
          "A WhatsApp lesson with three numbered steps",
        ),
        tip: {
          id: "Materi bertuliskan \"Masuk untuk membuka\" perlu login dulu. Lihat panduan Masuk dengan nomor HP.",
          en: "Lessons marked \"Sign in to open\" (Masuk untuk membuka) need you to sign in first. See the guide on signing in.",
        },
      },
      {
        title: { id: "Lanjut ke materi berikutnya", en: "Go on to the next lesson" },
        body: {
          id: "Di akhir materi ada tombol Materi berikutnya. Kalau ingin kembali, sentuh tulisan Kembali di bagian atas.",
          en: "At the end of a lesson there is a Next lesson (Materi berikutnya) button. To go back, tap Back (Kembali) at the top.",
        },
      },
    ],
  },
  {
    slug: "game-istirahat-sejenak",
    icon: "game",
    level: "mudah",
    title: { id: "Main game Istirahat Sejenak", en: "Playing the Take a Break games" },
    summary: {
      id: "Tiga game ringan untuk melatih ingatan, tanpa perlu masuk akun.",
      en: "Three light games to exercise memory, no sign-in needed.",
    },
    appPath: "/belajar",
    needsLogin: false,
    keywords: ["game", "permainan", "cari perbedaan", "tebak lagu", "pasangkan kartu", "istirahat", "main"],
    steps: [
      {
        title: { id: "Temukan bagian Istirahat Sejenak", en: "Find the Take a Break section" },
        body: {
          id: "Di halaman Belajar, gulir ke bawah sampai bagian Istirahat Sejenak. Sentuh Main pada game yang dipilih.",
          en: "On the Learn page, scroll down to the Take a Break (Istirahat Sejenak) section. Tap Play (Main) on the game you want.",
        },
        image: shot(
          "game-pasangkan-kartu.jpg",
          "Game Pasangkan Kartu dengan pilihan tingkat kesulitan",
          "The Match the Cards game with difficulty options",
        ),
      },
      {
        title: { id: "Cari Perbedaan", en: "Spot the Difference" },
        body: {
          id: "Ada dua gambar yang hampir sama. Ketuk bagian yang berbeda, boleh di gambar kiri atau kanan. Kalau kesulitan, sentuh Beri Petunjuk.",
          en: "Two pictures look almost the same. Tap the parts that differ, on either picture. If you get stuck, tap Give a Hint (Beri Petunjuk).",
        },
      },
      {
        title: { id: "Tebak Lagu Lama", en: "Guess the Old Song" },
        body: {
          id: "Tebak judul lagu tahun 60-an. Kalau ragu, buka petunjuk satu per satu. Tidak ada batas waktu.",
          en: "Guess the title of a 1960s song. If unsure, open the hints one at a time. There is no time limit.",
        },
      },
      {
        title: { id: "Pasangkan Kartu", en: "Match the Cards" },
        body: {
          id: "Pilih tingkat Mudah (4 pasang) atau Sedang (6 pasang). Ketuk satu kartu, lalu kartu lain. Kalau gambarnya sama, kartu tetap terbuka.",
          en: "Choose Easy (4 pairs) or Medium (6 pairs). Tap one card, then another. If the pictures match, the cards stay open.",
        },
        tip: {
          id: "Tombol Suara nyala di atas game bisa disentuh untuk mematikan atau menyalakan suara.",
          en: "Tap the Sound on (Suara nyala) button above the game to turn sound off or on.",
        },
      },
    ],
  },
  {
    slug: "bertanya-ke-sobat-lansia",
    icon: "chat",
    level: "sedang",
    title: { id: "Bertanya ke Sobat Lansia", en: "Asking Sobat Lansia" },
    summary: {
      id: "Cara mengetik atau mengucapkan pertanyaan ke teman ngobrol AI di aplikasi.",
      en: "How to type or speak a question to the app's AI chat companion.",
    },
    appPath: "/sobat-lansia",
    needsLogin: false,
    keywords: ["sobat lansia", "chatbot", "tanya", "ai", "bicara", "suara", "ngobrol", "pertanyaan"],
    steps: [
      {
        title: { id: "Buka Sobat Lansia", en: "Open Sobat Lansia" },
        body: {
          id: "Sentuh menu Sobat Lansia, atau tombol Tanya Sobat Lansia di Beranda. Baca dulu kotak keterangan di bagian atas.",
          en: "Tap Sobat Lansia in the menu, or Ask Sobat Lansia on the Home page. Read the notice box at the top first.",
        },
        image: shot(
          "sobat-lansia.jpg",
          "Halaman Sobat Lansia dengan kotak keterangan, tombol Bicara, dan kotak ketik",
          "Sobat Lansia page with the notice box, the Speak button, and the text box",
        ),
      },
      {
        title: { id: "Ketik pertanyaan", en: "Type a question" },
        body: {
          id: "Sentuh kotak \"Ketik di sini\" di bagian bawah, tulis pertanyaan, lalu sentuh tombol kirim (ikon pesawat kertas). Anda juga bisa menyentuh salah satu contoh pertanyaan.",
          en: "Tap the \"Type here\" box at the bottom, write your question, then tap send (the paper plane icon). You can also tap one of the sample questions.",
        },
      },
      {
        title: { id: "Atau bertanya dengan suara", en: "Or ask by voice" },
        body: {
          id: "Sentuh tombol hijau Bicara, izinkan mikrofon jika diminta, lalu ucapkan pertanyaan Anda dengan jelas.",
          en: "Tap the green Speak (Bicara) button, allow the microphone if asked, then say your question clearly.",
        },
      },
      {
        title: { id: "Tunggu jawabannya", en: "Wait for the answer" },
        body: {
          id: "Menyiapkan jawaban bisa butuh sekitar satu menit. Jawaban diambil dari dokumen resmi dan disertai sumbernya. Tidak ada batas jumlah pertanyaan.",
          en: "An answer can take about a minute. Answers come from official documents and include their sources. There is no limit on the number of questions.",
        },
        warning: {
          id: "Sobat Lansia adalah AI dan bisa keliru, tidak memberi saran medis, dan tidak pernah meminta kode OTP, PIN, atau kata sandi.",
          en: "Sobat Lansia is an AI and can make mistakes, does not give medical advice, and never asks for an OTP code, PIN, or password.",
        },
        tip: {
          id: "Riwayat obrolan hanya tersimpan kalau Anda sudah masuk.",
          en: "Chat history is saved only when you are signed in.",
        },
      },
    ],
  },
  {
    slug: "terhubung-dengan-keluarga",
    icon: "family",
    level: "sulit",
    title: { id: "Terhubung dengan keluarga", en: "Connecting with family" },
    summary: {
      id: "Menghubungkan akun dengan keluarga yang Anda percaya, supaya mereka bisa melihat kabar Anda.",
      en: "Linking your account with family you trust, so they can see how you are doing.",
    },
    appPath: "/terhubung",
    needsLogin: true,
    keywords: ["terhubung", "keluarga", "anak", "cucu", "hubungkan", "berbagi progres", "family", "connect"],
    steps: [
      {
        title: { id: "Masuk terlebih dahulu", en: "Sign in first" },
        body: {
          id: "Fitur ini terkunci sebelum Anda masuk. Sentuh menu Terhubung, lalu sentuh Masuk dengan Nomor Telepon dan ikuti panduan Masuk.",
          en: "This feature is locked until you sign in. Tap Connect (Terhubung), then Sign in with Phone Number, and follow the sign-in guide.",
        },
        image: shot(
          "terhubung-terkunci.jpg",
          "Halaman Terhubung sebelum masuk, dengan ikon gembok",
          "The Connect page before signing in, with a padlock icon",
        ),
      },
      {
        title: { id: "Hubungkan dengan keluarga", en: "Link with family" },
        body: {
          id: "Setelah masuk, buka lagi menu Terhubung dan ikuti petunjuk di layar untuk menghubungkan akun dengan keluarga yang Anda percaya.",
          en: "After signing in, open Connect again and follow the on-screen instructions to link your account with family you trust.",
        },
        tip: {
          id: "Tangkapan layar halaman ini setelah masuk sedang disiapkan. Kalau bingung, minta bantuan keluarga atau kader.",
          en: "A screenshot of this page after sign-in is being prepared. If unsure, ask your family or a kader (community health volunteer) for help.",
        },
      },
      {
        title: { id: "Apa yang bisa dilihat keluarga?", en: "What can family see?" },
        body: {
          id: "Keluarga yang terhubung bisa melihat kabar check-in dan SOS Anda dari HP mereka, dan menerima SOS dari Anda. Anda juga bisa membagikan progres belajar kepada mereka.",
          en: "Linked family members can see your check-ins and SOS alerts from their phones, and receive your SOS. You can also share your learning progress with them.",
        },
      },
    ],
    forHelpers: {
      id: "Untuk keluarga: setelah terhubung, Anda menerima kabar check-in dan SOS dari lansia. Untuk pengurus Yayasan: jika lansia didampingi Yayasan, pengurus bisa melihat check-in, SOS, nomor HP keluarga, dan riwayat obrolan Sobat Lansia, serta bisa menekan SOS atas nama lansia.",
      en: "For family: once linked, you receive the older person's check-ins and SOS alerts. For foundation (Yayasan) staff: if the person is supported by a Yayasan, staff can see check-ins, SOS alerts, family phone numbers, and Sobat Lansia chat history, and can press SOS on their behalf.",
    },
  },
  {
    slug: "pantau-check-in-dan-sos",
    icon: "shield",
    level: "sulit",
    title: { id: "Pantau: check-in harian dan tombol SOS", en: "Monitor: daily check-in and the SOS button" },
    summary: {
      id: "Mengabari keluarga bahwa Anda baik-baik saja, dan meminta bantuan saat darurat.",
      en: "Letting family know you are fine, and asking for help in an emergency.",
    },
    appPath: "/pantau",
    needsLogin: true,
    keywords: ["pantau", "check-in", "checkin", "sos", "darurat", "bantuan", "emergency", "monitor", "keselamatan"],
    steps: [
      {
        title: { id: "Masuk terlebih dahulu", en: "Sign in first" },
        body: {
          id: "Sentuh menu Pantau. Jika belum masuk, sentuh Masuk dengan Nomor Telepon dan ikuti panduan Masuk.",
          en: "Tap Monitor (Pantau). If you are not signed in, tap Sign in with Phone Number and follow the sign-in guide.",
        },
        image: shot(
          "pantau-terkunci.jpg",
          "Halaman Pantau sebelum masuk, menjelaskan check-in harian dan tombol SOS",
          "The Monitor page before signing in, describing daily check-in and the SOS button",
        ),
      },
      {
        title: { id: "Check-in harian", en: "Daily check-in" },
        body: {
          id: "Setelah masuk, lakukan check-in setiap hari untuk mengabari keluarga bahwa Anda baik-baik saja. Cukup satu ketukan. Riwayat check-in tersimpan dan bisa dilihat keluarga.",
          en: "After signing in, check in every day to tell your family you are fine. It takes one tap. Your check-in history is saved and visible to family.",
        },
      },
      {
        title: { id: "Tombol SOS", en: "The SOS button" },
        body: {
          id: "Saat butuh bantuan, tekan tombol SOS. Pemberitahuan dikirim ke keluarga yang sudah Anda setujui di halaman Terhubung.",
          en: "When you need help, press the SOS button. An alert goes to the family members you approved on the Connect page.",
        },
        warning: {
          id: "SOS belum terhubung ke layanan darurat resmi (112 atau ambulans). Jika keadaan mendesak, hubungi layanan darurat resmi secara langsung.",
          en: "SOS is not yet connected to official emergency services (112 or an ambulance). In an urgent situation, call official emergency services directly.",
        },
      },
      {
        title: { id: "Pastikan keluarga sudah terhubung", en: "Make sure family is linked" },
        body: {
          id: "SOS dan check-in hanya sampai ke keluarga yang sudah terhubung. Atur dulu lewat panduan Terhubung dengan keluarga.",
          en: "SOS and check-ins only reach family who are already linked. Set this up first using the Connecting with family guide.",
        },
      },
    ],
    forHelpers: {
      id: "Untuk keluarga dan pengurus: bantu lansia menghubungkan akun dulu, lalu coba check-in bersama supaya mereka paham alurnya.",
      en: "For family and staff: help the older person link their account first, then try a check-in together so the flow is familiar.",
    },
  },
  {
    slug: "tentang-dan-bantuan",
    icon: "help",
    level: "mudah",
    title: { id: "Tentang aplikasi, keamanan data, dan bantuan", en: "About the app, data safety, and help" },
    summary: {
      id: "Jawaban pertanyaan umum, siapa yang bisa melihat data Anda, dan cara meminta bantuan.",
      en: "Common questions, who can see your data, and how to get help.",
    },
    appPath: "/tentang",
    needsLogin: false,
    keywords: ["tentang", "bantuan", "faq", "data", "privasi", "aman", "hubungi", "kontak", "umn", "canberra", "admin", "pengurus"],
    steps: [
      {
        title: { id: "Buka Tentang & Bantuan", en: "Open About & Help" },
        body: {
          id: "Gulir ke bagian paling bawah halaman mana saja, lalu sentuh Tentang & Bantuan.",
          en: "Scroll to the very bottom of any page, then tap About & Help (Tentang & Bantuan).",
        },
        image: shot(
          "tentang.jpg",
          "Halaman Tentang & Bantuan",
          "The About & Help page",
        ),
      },
      {
        title: { id: "Sahabat Lansia dan Sobat Lansia, apa bedanya?", en: "Sahabat Lansia vs. Sobat Lansia" },
        body: {
          id: "Sahabat Lansia adalah nama aplikasinya. Sobat Lansia adalah teman ngobrol berbasis AI di dalam aplikasi. Aplikasi ini luaran riset UMN dan University of Canberra.",
          en: "Sahabat Lansia is the name of the app. Sobat Lansia is the AI chat companion inside it. The app comes from research by UMN and the University of Canberra.",
        },
      },
      {
        title: { id: "Siapa yang bisa melihat data Anda?", en: "Who can see your data?" },
        body: {
          id: "Data check-in dan SOS hanya bisa dilihat keluarga yang Anda setujui dan admin sistem, dan tidak dibagikan ke pihak ketiga. Tombol Bicara memakai pengenal suara bawaan browser (misalnya Google di Chrome).",
          en: "Check-in and SOS data can only be seen by family you approve and system admins, and are not shared with third parties. The Speak button uses your browser's built-in speech recognition (for example Google in Chrome).",
        },
      },
      {
        title: { id: "Meminta bantuan", en: "Getting help" },
        body: {
          id: "Untuk bantuan sehari-hari, cara tercepat adalah menghubungi keluarga atau kader yang Anda kenal. Kontak tim Sahabat Lansia tercantum di bagian Hubungi Kami.",
          en: "For everyday help, the quickest way is to contact family or a kader you know. The Sahabat Lansia team's contact is listed under Contact Us (Hubungi Kami).",
        },
        tip: {
          id: "Pengurus memakai tautan Masuk Admin di bagian bawah halaman.",
          en: "Staff use the Admin sign-in (Masuk Admin) link at the bottom of the page.",
        },
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
