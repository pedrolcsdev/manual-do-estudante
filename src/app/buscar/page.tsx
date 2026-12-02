import Link from "next/link";
import { SearchForm } from "@/components/search-form";
import { SearchResults } from "@/components/public-search-results";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";

  return (
    <main className="[overflow-wrap:anywhere] mx-auto min-h-[70vh] max-w-6xl px-5 py-12 md:py-16">
      <Link href="/" className="back-link">
        Voltar
      </Link>
      <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-blue md:text-6xl">
        Encontre sua orientação
      </h1>
      <SearchForm query={query} />
      <SearchResults query={query} />
    </main>
  );
}
