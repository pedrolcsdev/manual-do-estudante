import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicCategoryServices } from "@/components/public-search-results";
import { categories } from "@/content/services";

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-5 py-12 md:py-16">
      <Link href="/" className="back-link">
        Voltar
      </Link>
      <h1 className="mt-7 text-4xl font-extrabold tracking-tight text-blue md:text-6xl">
        {category.title}
      </h1>
      <p className="mb-8 mt-3 text-sm text-ink/70">
        Orientações disponíveis para esta necessidade.
      </p>
      <PublicCategoryServices category={slug} />
    </main>
  );
}
