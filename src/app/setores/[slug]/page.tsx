import type { Metadata } from "next";
import { PublishedSector } from "@/components/published-sector";
import { campusDirectory } from "@/content/campus-directory";

export function generateStaticParams() {
  return campusDirectory.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = campusDirectory.find((item) => item.slug === slug);
  return {
    title: sector
      ? `${sector.name} | Manual do Estudante`
      : "Setor | Manual do Estudante",
  };
}

export default async function SectorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PublishedSector slug={slug} />;
}
