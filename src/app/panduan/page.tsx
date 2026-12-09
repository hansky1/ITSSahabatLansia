import type { Metadata } from "next";
import { GuideListView } from "@/components/HomeView";

export const metadata: Metadata = { title: "Semua Panduan" };

export default function GuidesPage() {
  return <GuideListView />;
}
