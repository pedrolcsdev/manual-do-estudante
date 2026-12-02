import Link from "next/link";
import { PublishedService } from "@/components/published-service";
import { ServiceDetail } from "@/components/service-detail";
import { ServiceList } from "@/components/service-list";
import { relatedServiceSlugs } from "@/content/related-services";
import { categories, services } from "@/content/services";
import { campusDirectory } from "@/content/campus-directory";
import { getSectorServices } from "@/lib/sector-services";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export default async function ServicePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ setor?: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return <PublishedService slug={slug} />;
  const { setor } = await searchParams;
  const origin = campusDirectory.find((item) => item.slug === setor && getSectorServices(item, [service]).length > 0);
  const category = categories.find((item) => item.slug === service.category)!;
  const related = relatedServiceSlugs[service.slug].map((relatedSlug) =>
    services.find((item) => item.slug === relatedSlug)!,
  );

  return (
    <PublishedService slug={slug}>
    <main className="mx-auto min-h-[70vh] max-w-6xl px-5 py-12 md:py-16">
      <Link
        href={origin ? `/setores/${origin.slug}` : `/categorias/${category.slug}`}
        className="back-link"
      >
        Voltar
      </Link>
      <div className="mt-8">
        <ServiceDetail service={service} />
      </div>
      <section
        aria-labelledby="orientacoes-relacionadas"
        className="mt-12 max-w-3xl rounded-xl bg-[#eef3f9] p-5 sm:p-7"
      >
        <h2
          id="orientacoes-relacionadas"
          className="mb-5 text-xl font-bold tracking-tight text-blue md:text-2xl"
        >
          Orientações relacionadas
        </h2>
        <ServiceList services={related} />
      </section>
    </main>
    </PublishedService>
  );
}
