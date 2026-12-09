import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import { BottomNav, Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SettingsProvider } from "@/components/SettingsProvider";
import { SkipLink } from "@/components/SkipLink";
import { TutorPanel } from "@/components/TutorPanel";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Panduan Sahabat Lansia",
    template: "%s | Panduan Sahabat Lansia",
  },
  description: "Panduan pemakaian aplikasi Sahabat Lansia, langkah demi langkah, dengan Tutor AI.",
};

export const viewport: Viewport = {
  themeColor: "#0F766E",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-text-size="md" className={`${atkinson.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <SettingsProvider>
          <SkipLink />
          <Header />
          <main id="isi-utama" className="flex-1 pb-28 md:pb-12">
            {children}
          </main>
          <Footer />
          <BottomNav />
          <TutorPanel />
        </SettingsProvider>
      </body>
    </html>
  );
}
