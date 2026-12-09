import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideView } from "@/components/GuideView";
import { getGuide, guides } from "@/content/guides";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata(props: PageProps<"/panduan/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const guide = getGuide(slug);
  return guide ? { title: guide.title.id, description: guide.summary.id } : {};
}

export default async function GuidePage(props: PageProps<"/panduan/[slug]">) {
  const { slug } = await props.params;
  if (!getGuide(slug)) notFound();
  return <GuideView slug={slug} />;
}
